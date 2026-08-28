# Preview Sitemap URLs

POST https://services.leadconnectorhq.com/knowledge-bases/crawler/sitemap-preview

Returns a paginated, searchable list of sitemap URLs without starting a crawl.
WHEN TO USE: use this when you need to preview sitemap URLs before a crawl; use discoverWebsite to start discovery; use trainDiscoveredUrls after pages are found.
RETURNS: a paginated list of sitemap URLs.

## Authentication

**Scopes:** knowledge-bases.readonly

**Auth Methods:** OAuth Access Token, Private Integration Token

**Token Types:** Sub-Account Token

## Parameters

### Header Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `Version` | string | Yes | API Version |

## OpenAPI Specification

```json
{
  "openapi": "3.0.0",
  "info": {
    "title": "HighLevel API",
    "version": "2021-07-28"
  },
  "servers": [
    {
      "url": "https://services.leadconnectorhq.com"
    }
  ],
  "paths": {
    "/knowledge-bases/crawler/sitemap-preview": {
      "post": {
        "summary": "Preview Sitemap URLs",
        "operationId": "previewSitemapUrls",
        "description": "Returns a paginated, searchable list of sitemap URLs without starting a crawl.\nWHEN TO USE: use this when you need to preview sitemap URLs before a crawl; use discoverWebsite to start discovery; use trainDiscoveredUrls after pages are found.\nRETURNS: a paginated list of sitemap URLs.",
        "parameters": [
          {
            "name": "Version",
            "in": "header",
            "description": "API Version",
            "required": true,
            "schema": {
              "type": "string",
              "enum": [
                "v3"
              ],
              "example": "v3"
            },
            "example": "v3"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/SitemapPreviewRequestDTO"
              }
            }
          }
        },
        "responses": {
          "201": {
            "description": "Sitemap preview fetched successfully",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/SitemapPreviewResponseDTO"
                }
              }
            }
          },
          "400": {
            "description": "Bad Request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/BadRequestDTO"
                }
              }
            }
          },
          "401": {
            "description": "Unauthorized",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UnauthorizedDTO"
                }
              }
            }
          },
          "422": {
            "description": "Unprocessable Entity",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UnprocessableDTO"
                }
              }
            }
          },
          "500": {
            "description": "Internal Server Error",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/InternalServerErrorDTO"
                }
              }
            }
          }
        },
        "security": [
          {
            "Location-Access": [
              "knowledge-bases.readonly"
            ]
          }
        ]
      }
    }
  },
  "components": {
    "securitySchemes": {
      "bearer": {
        "scheme": "bearer",
        "bearerFormat": "JWT",
        "name": "Authorization",
        "in": "header",
        "description": "Use the Access Token generated with user type as Sub-Account (OR) Private Integration Token of Sub-Account.",
        "type": "http"
      },
      "Location-Access": {
        "scheme": "bearer",
        "bearerFormat": "JWT",
        "name": "Authorization",
        "in": "header",
        "description": "Use the Access Token generated with user type as Sub-Account (OR) Private Integration Token of Sub-Account.",
        "type": "http"
      },
      "Location-Access-Only": {
        "scheme": "bearer",
        "bearerFormat": "JWT",
        "name": "Authorization",
        "in": "header",
        "description": "Use the Access Token generated with user type as Sub-Account.",
        "type": "http"
      },
      "Agency-Access": {
        "scheme": "bearer",
        "bearerFormat": "JWT",
        "name": "Authorization",
        "in": "header",
        "description": "Use the Access Token generated with user type as Agency (OR) Private Integration Token of Agency.",
        "type": "http"
      },
      "Agency-Access-Only": {
        "scheme": "bearer",
        "bearerFormat": "JWT",
        "name": "Authorization",
        "in": "header",
        "description": "Use the Access Token generated with user type as Agency.",
        "type": "http"
      }
    },
    "schemas": {
      "SitemapPreviewRequestDTO": {
        "type": "object",
        "properties": {
          "locationId": {
            "type": "string",
            "description": "Location ID",
            "example": "tDtDnQdgm2LXpyiqYvZ6"
          },
          "knowledgeBaseId": {
            "type": "string",
            "description": "Knowledge base ID",
            "example": "tDtDnQdgm2LXpyiqYvZ6"
          },
          "url": {
            "type": "string",
            "description": "Website URL to preview sitemap for",
            "example": "https://example.com"
          },
          "option": {
            "type": "string",
            "description": "Crawl mode",
            "enum": [
              "Exact",
              "Path",
              "Domain"
            ],
            "example": "Path"
          },
          "page": {
            "type": "number",
            "description": "Page number (1-based)",
            "example": 1
          },
          "pageSize": {
            "type": "number",
            "description": "Number of URLs per page (10–200)",
            "example": 100
          },
          "search": {
            "type": "string",
            "description": "Substring filter applied to URLs",
            "example": "/blog"
          }
        },
        "required": [
          "locationId",
          "url",
          "option"
        ],
        "title": "SitemapPreviewRequestDTO"
      },
      "SitemapPreviewResponseDTO": {
        "type": "object",
        "properties": {
          "hasSitemap": {
            "type": "boolean",
            "description": "Whether a sitemap was found for the URL",
            "example": true
          },
          "reason": {
            "type": "string",
            "description": "Machine-readable reason when the preview is empty or degraded",
            "enum": [
              "NO_SITEMAP",
              "FETCH_FAILED",
              "FILTERED_EMPTY",
              "SEARCH_EMPTY"
            ],
            "example": "NO_SITEMAP"
          },
          "source": {
            "type": "string",
            "description": "Where the sitemap URL list came from",
            "enum": [
              "sitemap",
              "cache"
            ],
            "example": "sitemap"
          },
          "cached": {
            "type": "boolean",
            "description": "Whether the raw sitemap URL list was served from preview cache",
            "example": false
          },
          "urls": {
            "description": "Paginated slice of matching URLs",
            "example": [
              "https://example.com/page-1",
              "https://example.com/page-2"
            ],
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "total": {
            "type": "number",
            "description": "Total number of URLs after mode-filter and search",
            "example": 42
          },
          "page": {
            "type": "number",
            "description": "Current page number (1-based)",
            "example": 1
          },
          "pageSize": {
            "type": "number",
            "description": "Page size used",
            "example": 100
          },
          "totalSitemapUrls": {
            "type": "number",
            "description": "Total URLs found in the raw sitemap before mode/search filtering",
            "example": 150
          },
          "modeFilteredTotal": {
            "type": "number",
            "description": "Total URLs after Path/Domain mode filtering before search filtering",
            "example": 80
          }
        },
        "required": [
          "hasSitemap",
          "urls",
          "total",
          "page",
          "pageSize"
        ],
        "title": "SitemapPreviewResponseDTO"
      },
      "BadRequestDTO": {
        "type": "object",
        "properties": {
          "statusCode": {
            "type": "number",
            "example": 400
          },
          "message": {
            "type": "string",
            "example": "Bad Request"
          }
        },
        "title": "BadRequestDTO"
      },
      "UnauthorizedDTO": {
        "type": "object",
        "properties": {
          "statusCode": {
            "type": "number",
            "example": 401
          },
          "message": {
            "type": "string",
            "example": "Invalid token: access token is invalid"
          },
          "error": {
            "type": "string",
            "example": "Unauthorized"
          }
        },
        "title": "UnauthorizedDTO"
      },
      "UnprocessableDTO": {
        "type": "object",
        "properties": {
          "statusCode": {
            "type": "number",
            "example": 422
          },
          "message": {
            "example": [
              "Unprocessable Entity"
            ],
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "error": {
            "type": "string",
            "example": "Unprocessable Entity"
          }
        },
        "title": "UnprocessableDTO"
      },
      "InternalServerErrorDTO": {
        "type": "object",
        "properties": {
          "statusCode": {
            "type": "number",
            "description": "HTTP status code",
            "example": 500
          },
          "message": {
            "type": "string",
            "description": "Error message",
            "example": "Internal Server Error"
          }
        },
        "title": "InternalServerErrorDTO"
      }
    }
  }
}
```

## Code Examples

**cURL**

```bash
curl -L -X POST 'https://services.leadconnectorhq.com/knowledge-bases/crawler/sitemap-preview' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "locationId": "tDtDnQdgm2LXpyiqYvZ6",
  "knowledgeBaseId": "tDtDnQdgm2LXpyiqYvZ6",
  "url": "https://example.com",
  "option": "Path",
  "page": 1,
  "pageSize": 100,
  "search": "/blog"
}'
```

**Node.js**

```javascript
const options = {
  method: 'POST',
  headers: {
    Authorization: 'Bearer <TOKEN>',
    Version: 'v3',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
      "locationId": "tDtDnQdgm2LXpyiqYvZ6",
      "knowledgeBaseId": "tDtDnQdgm2LXpyiqYvZ6",
      "url": "https://example.com",
      "option": "Path",
      "page": 1,
      "pageSize": 100,
      "search": "/blog"
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/knowledge-bases/crawler/sitemap-preview', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/knowledge-bases/crawler/sitemap-preview"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "locationId": "tDtDnQdgm2LXpyiqYvZ6",
    "knowledgeBaseId": "tDtDnQdgm2LXpyiqYvZ6",
    "url": "https://example.com",
    "option": "Path",
    "page": 1,
    "pageSize": 100,
    "search": "/blog"
}

response = requests.post(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/knowledge-bases/crawler/sitemap-preview',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'POST',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "locationId": "tDtDnQdgm2LXpyiqYvZ6",
  "knowledgeBaseId": "tDtDnQdgm2LXpyiqYvZ6",
  "url": "https://example.com",
  "option": "Path",
  "page": 1,
  "pageSize": 100,
  "search": "/blog"
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .post("https://services.leadconnectorhq.com/knowledge-bases/crawler/sitemap-preview")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"locationId\":\"tDtDnQdgm2LXpyiqYvZ6\",\"knowledgeBaseId\":\"tDtDnQdgm2LXpyiqYvZ6\",\"url\":\"https://example.com\",\"option\":\"Path\",\"page\":1,\"pageSize\":100,\"search\":\"/blog\"}")
  .asString();
```

**Go**

```go
package main

import (
  "fmt"
  "net/http"
  "io"
  "strings"
)

func main() {
  url := "https://services.leadconnectorhq.com/knowledge-bases/crawler/sitemap-preview"
  payload := strings.NewReader(`{
  "locationId": "tDtDnQdgm2LXpyiqYvZ6",
  "knowledgeBaseId": "tDtDnQdgm2LXpyiqYvZ6",
  "url": "https://example.com",
  "option": "Path",
  "page": 1,
  "pageSize": 100,
  "search": "/blog"
}`)
  req, _ := http.NewRequest("POST", url, payload)
  req.Header.Add("Authorization", "Bearer <TOKEN>")
  req.Header.Add("Version", "v3")

  res, _ := http.DefaultClient.Do(req)
  defer res.Body.Close()
  body, _ := io.ReadAll(res.Body)
  fmt.Println(string(body))
}
```

**Ruby**

```ruby
require 'uri'
require 'net/http'

url = URI("https://services.leadconnectorhq.com/knowledge-bases/crawler/sitemap-preview")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Post.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "locationId": "tDtDnQdgm2LXpyiqYvZ6",
  "knowledgeBaseId": "tDtDnQdgm2LXpyiqYvZ6",
  "url": "https://example.com",
  "option": "Path",
  "page": 1,
  "pageSize": 100,
  "search": "/blog"
}'

response = http.request(request)
puts response.read_body
```

**PowerShell**

```powershell
$headers = @{
  "Authorization" = "Bearer <TOKEN>"
  "Version" = "v3"
}

$body = '{
  "locationId": "tDtDnQdgm2LXpyiqYvZ6",
  "knowledgeBaseId": "tDtDnQdgm2LXpyiqYvZ6",
  "url": "https://example.com",
  "option": "Path",
  "page": 1,
  "pageSize": 100,
  "search": "/blog"
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/knowledge-bases/crawler/sitemap-preview' -Method 'POST' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
