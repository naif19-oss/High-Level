const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

/**
 * Parses CLI arguments
 */
function parseArgs() {
  const args = process.argv.slice(2);
  const config = {
    urls: [],
    file: null,
    out: './docs',
    headless: true,
    crawlSidebar: false,
    category: null
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--url' || arg === '-u') {
      config.urls.push(args[++i]);
    } else if (arg === '--urls') {
      while (i + 1 < args.length && !args[i + 1].startsWith('-')) {
        config.urls.push(args[++i]);
      }
    } else if (arg === '--file' || arg === '-f') {
      config.file = args[++i];
    } else if (arg === '--out' || arg === '-o' || arg === '--folder' || arg === '-d') {
      config.out = args[++i];
    } else if (arg === '--headful' || arg === '--visible') {
      config.headless = false;
    } else if (arg === '--headless') {
      config.headless = "new";
    } else if (arg === '--sidebar' || arg === '--crawl') {
      config.crawlSidebar = true;
    } else if (arg === '--category' || arg === '-c') {
      config.category = args[++i];
    } else if (!arg.startsWith('-') && !config.urls.length) {
      config.urls.push(arg);
    }
  }

  if (config.file && fs.existsSync(config.file)) {
    const lines = fs.readFileSync(config.file, 'utf-8')
      .split('\n')
      .map(l => l.trim())
      .filter(l => l && !l.startsWith('#'));
    config.urls.push(...lines);
  }

  return config;
}

/**
 * Derives a clean filename from the URL or markdown title
 */
function deriveFilename(url, markdown) {
  try {
    const parsed = new URL(url);
    const parts = parsed.pathname.replace(/\/$/, '').split('/');
    const lastPart = parts[parts.length - 1];
    if (lastPart && lastPart !== 'docs' && lastPart !== 'ghl') {
      return `${lastPart}.md`;
    }
  } catch (e) {}

  if (markdown) {
    const match = markdown.match(/^#\s+(.+)$/m);
    if (match) {
      return match[1].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '.md';
    }
  }

  return 'endpoint_doc.md';
}

/**
 * Scrapes a documentation page (endpoint or overview page)
 */
async function scrapeDocPage(page, url) {
  console.log(`\n[+] Navigating to: ${url}`);
  
  try {
    await page.goto(url, {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  } catch (err) {
    console.warn(`[!] Navigation notice: ${err.message}`);
  }

  // Reset copied state
  await page.evaluate(() => {
    window.__copiedText = null;
  });

  // Check for "Copy for LLM" button
  const hasLlmButton = await page.waitForFunction(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    return buttons.some(b => 
      (b.title && b.title.includes("LLM context")) ||
      (b.innerText && b.innerText.trim().toLowerCase().includes("copy for llm")) ||
      (b.textContent && b.textContent.toLowerCase().includes("copy for llm"))
    );
  }, { timeout: 6000 }).catch(() => false);

  if (hasLlmButton) {
    // Click button
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const btn = buttons.find(b => 
        (b.title && b.title.includes("LLM context")) ||
        (b.innerText && b.innerText.trim().toLowerCase().includes("copy for llm")) ||
        (b.textContent && b.textContent.toLowerCase().includes("copy for llm"))
      );
      if (btn) btn.click();
    });

    let markdown = null;
    for (let i = 0; i < 20; i++) {
      await new Promise(r => setTimeout(r, 200));
      markdown = await page.evaluate(() => window.__copiedText);
      if (markdown && markdown.length > 50) break;
    }

    if (!markdown) {
      try {
        markdown = await page.evaluate(async () => await navigator.clipboard.readText());
      } catch (e) {}
    }

    if (markdown) {
      return { type: 'endpoint', markdown, childLinks: [] };
    }
  }

  // Fallback: If not an endpoint with LLM button, it's an overview / guide page.
  // Extract the article markdown and find child links on the page.
  console.log(`[i] Category or guide page detected. Extracting overview & child endpoint links...`);
  
  const pageData = await page.evaluate(() => {
    const article = document.querySelector('article') || document.querySelector('main');
    const title = (document.querySelector('h1') ? document.querySelector('h1').innerText : document.title) || 'Documentation';
    
    // Find all links to sub-endpoints inside main content or sidebar
    const linkEls = Array.from(document.querySelectorAll('article a[href], main a[href], nav.menu a[href]'));
    const childLinks = [];
    const currentPath = window.location.pathname.replace(/\/$/, '');

    for (const a of linkEls) {
      const href = a.getAttribute('href');
      if (href && href.startsWith('/docs/ghl/') && href !== currentPath && !href.includes('#')) {
        childLinks.push(window.location.origin + href);
      }
    }

    let bodyText = article ? article.innerText : document.body.innerText;

    return {
      title,
      bodyText,
      childLinks: [...new Set(childLinks)]
    };
  });

  const overviewMarkdown = `# ${pageData.title}\n\n> Source: ${url}\n\n${pageData.bodyText}\n`;
  return { type: 'overview', markdown: overviewMarkdown, childLinks: pageData.childLinks };
}

async function main() {
  const config = parseArgs();

  if (config.urls.length === 0 && !config.category) {
    console.log(`
=============================================================================
             HighLevel API Documentation Scraper (Puppeteer Bot)
=============================================================================

Usage:
  node ghl_docs_bot.js --url <URL> --out <FOLDER_OR_FILE> [options]

Options:
  --url, -u <URL>          Target API documentation URL (endpoint or category)
  --urls <URL1> <URL2>...  List of target URLs to scrape
  --file, -f <FILE>        Text file containing URLs (one per line)
  --out, -o <PATH>         Target folder
  --headful, --visible     Run browser in visible mode (default is headless)
  --headless               Run browser in background headless mode

Examples:
  node ghl_docs_bot.js --url "https://marketplace.gohighlevel.com/docs/ghl/contacts/lookup-contact/" --out "./docs/contacts"
  node ghl_docs_bot.js --url "https://marketplace.gohighlevel.com/docs/ghl/ad-publishing/facebook-integration" --out "./docs/ad-publishing"
=============================================================================
`);
    process.exit(1);
  }

  console.log(`[+] Launching Puppeteer browser (headless: ${config.headless})...`);
  const browser = await puppeteer.launch({
    headless: config.headless,
    defaultViewport: null,
    args: ['--start-maximized', '--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });

  // Hook navigator.clipboard to reliably capture formatted LLM markdown
  await page.evaluateOnNewDocument(() => {
    window.__copiedText = null;
    if (!navigator.clipboard) navigator.clipboard = {};
    const orig = navigator.clipboard.writeText;
    navigator.clipboard.writeText = async (text) => {
      window.__copiedText = text;
      if (orig) {
        try { await orig.call(navigator.clipboard, text); } catch (e) {}
      }
      return Promise.resolve();
    };
  });

  const visited = new Set();
  const queue = [...config.urls];

  console.log(`\n[+] Starting scraping queue with ${queue.length} URL(s)...`);

  while (queue.length > 0) {
    const url = queue.shift();
    const cleanUrl = url.replace(/\/$/, '');
    if (visited.has(cleanUrl)) continue;
    visited.add(cleanUrl);

    try {
      const result = await scrapeDocPage(page, url);
      if (!result || !result.markdown) continue;

      // Determine output filepath
      let targetPath = path.resolve(config.out);
      if (!config.out.endsWith('.md') || visited.size > 1) {
        if (!fs.existsSync(targetPath)) {
          fs.mkdirSync(targetPath, { recursive: true });
        }
        const filename = deriveFilename(url, result.markdown);
        targetPath = path.join(targetPath, filename);
      } else {
        const parentDir = path.dirname(targetPath);
        if (!fs.existsSync(parentDir)) {
          fs.mkdirSync(parentDir, { recursive: true });
        }
      }

      fs.writeFileSync(targetPath, result.markdown, 'utf-8');
      console.log(`[✔] Saved (${result.type}): ${targetPath}`);
      console.log(`    Size: ${Buffer.byteLength(result.markdown, 'utf-8')} bytes, Lines: ${result.markdown.split('\n').length}`);

      // If it's an overview page with child endpoint links, add them to queue!
      if (result.type === 'overview' && result.childLinks && result.childLinks.length > 0) {
        console.log(`[+] Auto-discovered ${result.childLinks.length} child endpoint(s) to fetch:`);
        for (const childUrl of result.childLinks) {
          if (!visited.has(childUrl.replace(/\/$/, ''))) {
            console.log(`    -> Queued: ${childUrl}`);
            queue.push(childUrl);
          }
        }
      }
    } catch (err) {
      console.error(`[-] Error scraping ${url}:`, err.message);
    }
  }

  await browser.close();
  console.log(`\n=============================================================`);
  console.log(`[✔] Completed! All documentation saved to: ${path.resolve(config.out)}`);
  console.log(`=============================================================`);
}

main().catch(err => {
  console.error("Fatal error:", err);
  process.exit(1);
});
