# Create Blog Post

POST https://services.leadconnectorhq.com/blogs/posts

The "Create Blog Post" API allows you create blog post for any given blog site. Please use blogs/post.write

## Authentication

**Scopes:** blogs/post.write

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
    "/blogs/posts": {
      "post": {
        "summary": "Create Blog Post",
        "operationId": "createBlogPost",
        "description": "The \"Create Blog Post\" API allows you create blog post for any given blog site. Please use blogs/post.write",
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
              ]
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/CreateBlogPostParams"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/BlogPostCreateResponseWrapperDTO"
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
          }
        },
        "security": [
          {
            "Location-Access": [
              "blogs/post.write"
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
      "Agency-Access": {
        "scheme": "bearer",
        "bearerFormat": "JWT",
        "name": "Authorization",
        "in": "header",
        "description": "Use the Access Token generated with user type as Agency (OR) Private Integration Token of Agency.",
        "type": "http"
      }
    },
    "schemas": {
      "CreateBlogPostParams": {
        "type": "object",
        "properties": {
          "title": {
            "example": "Your blog title",
            "type": "string"
          },
          "locationId": {
            "example": "Location ID",
            "type": "string"
          },
          "blogId": {
            "example": "Blog ID",
            "type": "string",
            "description": "You can find the blog id from blog site dashboard link"
          },
          "imageUrl": {
            "example": "Image URl",
            "type": "string"
          },
          "description": {
            "example": "A short description",
            "type": "string"
          },
          "rawHTML": {
            "example": "<h1>Your blog content</h1>",
            "type": "string"
          },
          "status": {
            "type": "string",
            "example": "This can be PUBLISHED OR SCHEDULED OR ARCHIVED OR DRAFT",
            "schema": {
              "type": "string"
            },
            "enum": [
              "DRAFT",
              "PUBLISHED",
              "SCHEDULED",
              "ARCHIVED"
            ]
          },
          "imageAltText": {
            "example": "Alt text for your blog image",
            "type": "string"
          },
          "categories": {
            "example": [
              "9c48df2694a849b6089f9d0d3513efe",
              "6683abde331c041f32c07aee"
            ],
            "type": "array",
            "items": {
              "type": "string"
            },
            "description": "This needs to be array of category ids, which you can get from the category get api call."
          },
          "tags": {
            "example": [
              "blog",
              "seo"
            ],
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "author": {
            "example": "6683abde331c041f32c07aea",
            "type": "string",
            "description": "This needs to be author id, which you can get from the author get api call."
          },
          "urlSlug": {
            "example": "any-blog-post-url",
            "type": "string"
          },
          "canonicalLink": {
            "example": "https://tryghl.blog/post/testing-unsplash",
            "type": "string"
          },
          "publishedAt": {
            "example": "2025-02-05T18:30:47.000Z",
            "type": "string",
            "description": "Provide ISO timestamp"
          }
        },
        "required": [
          "title",
          "locationId",
          "blogId",
          "imageUrl",
          "description",
          "rawHTML",
          "status",
          "imageAltText",
          "categories",
          "author",
          "urlSlug",
          "publishedAt"
        ],
        "title": "CreateBlogPostParams"
      },
      "BlogPostCreateResponseWrapperDTO": {
        "type": "object",
        "properties": {
          "data": {
            "type": "object",
            "description": "Object containing response data of blog post create.",
            "properties": {
              "categories": {
                "example": [
                  "659ecabc4a37969a2b7cc370",
                  "6683abde331c041f32c07aee"
                ],
                "description": "Array of category IDs associated with the blog post",
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "tags": {
                "example": [
                  "Apple",
                  "Banana"
                ],
                "description": "Array of tags associated with the blog post",
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "archived": {
                "type": "boolean",
                "example": false,
                "description": "Indicates whether the blog post is archived"
              },
              "_id": {
                "type": "string",
                "example": "66c381b38be80858b9af62b6",
                "description": "Unique identifier of the blog post"
              },
              "title": {
                "type": "string",
                "example": "Banana is good source of energy",
                "description": "Title of the blog post"
              },
              "description": {
                "type": "string",
                "example": "Description",
                "description": "Description of the blog post"
              },
              "imageUrl": {
                "type": "string",
                "example": "https://storage.googleapis.com/ghl-test/fACm0Ojm5oC70G3DcFmE/media/66b5aa3b1745b2713a8d033f.jpeg",
                "description": "URL of the image associated with the blog post"
              },
              "status": {
                "type": "string",
                "example": "PUBLISHED",
                "description": "Publication status of the blog post"
              },
              "imageAltText": {
                "type": "string",
                "example": "alt",
                "description": "Alternative text for the blog post image"
              },
              "urlSlug": {
                "type": "string",
                "example": "banana-good-energy",
                "description": "URL slug for the blog post"
              },
              "canonicalLink": {
                "type": "string",
                "example": "https://blog.chatgpts.agency/post/test-8384",
                "description": "Canonical link of the blog post"
              },
              "author": {
                "type": "string",
                "example": "659ec9634a3796e4e47cc360",
                "description": "Identifier of the author of the blog post"
              },
              "publishedAt": {
                "type": "string",
                "example": "2024-08-19T17:14:57.000Z",
                "description": "Timestamp when the blog post was published"
              },
              "updatedAt": {
                "type": "string",
                "example": "2024-08-19T17:32:36.182Z",
                "description": "Timestamp when the blog post was last updated"
              }
            },
            "required": [
              "categories",
              "archived",
              "_id",
              "title",
              "description",
              "imageUrl",
              "status",
              "imageAltText",
              "urlSlug",
              "publishedAt",
              "updatedAt"
            ],
            "title": "BlogPostResponseDTO"
          }
        },
        "required": [
          "data"
        ],
        "title": "BlogPostCreateResponseWrapperDTO"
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
      }
    }
  }
}
```

## HighLevel SDK Examples

**Node.js** (`@gohighlevel/api-client`)

```javascript
import HighLevel from '@gohighlevel/api-client';

const ghl = new HighLevel({
  privateIntegrationToken: '<PRIVATE_INTEGRATION_TOKEN>'
});

const body = {
  "title": "Your blog title",
  "locationId": "Location ID",
  "blogId": "Blog ID",
  "imageUrl": "Image URl",
  "description": "A short description",
  "rawHTML": "<h1>Your blog content</h1>",
  "status": "This can be PUBLISHED OR SCHEDULED OR ARCHIVED OR DRAFT",
  "imageAltText": "Alt text for your blog image",
  "categories": [
    "9c48df2694a849b6089f9d0d3513efe",
    "6683abde331c041f32c07aee"
  ],
  "tags": [
    "blog",
    "seo"
  ],
  "author": "6683abde331c041f32c07aea",
  "urlSlug": "any-blog-post-url",
  "canonicalLink": "https://tryghl.blog/post/testing-unsplash",
  "publishedAt": "2025-02-05T18:30:47.000Z"
};

const response = await ghl.blogs.createBlogPost(body);
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

body = {
    "title": "Your blog title",
    "locationId": "Location ID",
    "blogId": "Blog ID",
    "imageUrl": "Image URl",
    "description": "A short description",
    "rawHTML": "<h1>Your blog content</h1>",
    "status": "This can be PUBLISHED OR SCHEDULED OR ARCHIVED OR DRAFT",
    "imageAltText": "Alt text for your blog image",
    "categories": [
        "9c48df2694a849b6089f9d0d3513efe",
        "6683abde331c041f32c07aee"
    ],
    "tags": [
        "blog",
        "seo"
    ],
    "author": "6683abde331c041f32c07aea",
    "urlSlug": "any-blog-post-url",
    "canonicalLink": "https://tryghl.blog/post/testing-unsplash",
    "publishedAt": "2025-02-05T18:30:47.000Z"
}

response = await client.blogs.create_blog_post(body=body)
print(response)
```

**PHP** (`gohighlevel/api-client`)

```php
<?php
require_once 'vendor/autoload.php';

use HighLevel\HighLevel;
use HighLevel\HighLevelConfig;

$config = new HighLevelConfig([
    'privateIntegrationToken' => '<PRIVATE_INTEGRATION_TOKEN>'
]);
$ghl = new HighLevel($config);

$body = [
    'title' => 'Your blog title',
    'locationId' => 'Location ID',
    'blogId' => 'Blog ID',
    'imageUrl' => 'Image URl',
    'description' => 'A short description',
    'rawHTML' => '<h1>Your blog content</h1>',
    'status' => 'This can be PUBLISHED OR SCHEDULED OR ARCHIVED OR DRAFT',
    'imageAltText' => 'Alt text for your blog image',
    'categories' => [
        '9c48df2694a849b6089f9d0d3513efe',
        '6683abde331c041f32c07aee'
    ],
    'tags' => [
        'blog',
        'seo'
    ],
    'author' => '6683abde331c041f32c07aea',
    'urlSlug' => 'any-blog-post-url',
    'canonicalLink' => 'https://tryghl.blog/post/testing-unsplash',
    'publishedAt' => '2025-02-05T18:30:47.000Z'
];

$response = $ghl->blogs->createBlogPost($body);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X POST 'https://services.leadconnectorhq.com/blogs/posts' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "title": "Your blog title",
  "locationId": "Location ID",
  "blogId": "Blog ID",
  "imageUrl": "Image URl",
  "description": "A short description",
  "rawHTML": "<h1>Your blog content</h1>",
  "status": "This can be PUBLISHED OR SCHEDULED OR ARCHIVED OR DRAFT",
  "imageAltText": "Alt text for your blog image",
  "categories": [
    "9c48df2694a849b6089f9d0d3513efe",
    "6683abde331c041f32c07aee"
  ],
  "tags": [
    "blog",
    "seo"
  ],
  "author": "6683abde331c041f32c07aea",
  "urlSlug": "any-blog-post-url",
  "canonicalLink": "https://tryghl.blog/post/testing-unsplash",
  "publishedAt": "2025-02-05T18:30:47.000Z"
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
      "title": "Your blog title",
      "locationId": "Location ID",
      "blogId": "Blog ID",
      "imageUrl": "Image URl",
      "description": "A short description",
      "rawHTML": "<h1>Your blog content</h1>",
      "status": "This can be PUBLISHED OR SCHEDULED OR ARCHIVED OR DRAFT",
      "imageAltText": "Alt text for your blog image",
      "categories": [
        "9c48df2694a849b6089f9d0d3513efe",
        "6683abde331c041f32c07aee"
      ],
      "tags": [
        "blog",
        "seo"
      ],
      "author": "6683abde331c041f32c07aea",
      "urlSlug": "any-blog-post-url",
      "canonicalLink": "https://tryghl.blog/post/testing-unsplash",
      "publishedAt": "2025-02-05T18:30:47.000Z"
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/blogs/posts', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/blogs/posts"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "title": "Your blog title",
    "locationId": "Location ID",
    "blogId": "Blog ID",
    "imageUrl": "Image URl",
    "description": "A short description",
    "rawHTML": "<h1>Your blog content</h1>",
    "status": "This can be PUBLISHED OR SCHEDULED OR ARCHIVED OR DRAFT",
    "imageAltText": "Alt text for your blog image",
    "categories": [
        "9c48df2694a849b6089f9d0d3513efe",
        "6683abde331c041f32c07aee"
    ],
    "tags": [
        "blog",
        "seo"
    ],
    "author": "6683abde331c041f32c07aea",
    "urlSlug": "any-blog-post-url",
    "canonicalLink": "https://tryghl.blog/post/testing-unsplash",
    "publishedAt": "2025-02-05T18:30:47.000Z"
}

response = requests.post(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/blogs/posts',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'POST',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "title": "Your blog title",
  "locationId": "Location ID",
  "blogId": "Blog ID",
  "imageUrl": "Image URl",
  "description": "A short description",
  "rawHTML": "<h1>Your blog content</h1>",
  "status": "This can be PUBLISHED OR SCHEDULED OR ARCHIVED OR DRAFT",
  "imageAltText": "Alt text for your blog image",
  "categories": [
    "9c48df2694a849b6089f9d0d3513efe",
    "6683abde331c041f32c07aee"
  ],
  "tags": [
    "blog",
    "seo"
  ],
  "author": "6683abde331c041f32c07aea",
  "urlSlug": "any-blog-post-url",
  "canonicalLink": "https://tryghl.blog/post/testing-unsplash",
  "publishedAt": "2025-02-05T18:30:47.000Z"
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .post("https://services.leadconnectorhq.com/blogs/posts")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"title\":\"Your blog title\",\"locationId\":\"Location ID\",\"blogId\":\"Blog ID\",\"imageUrl\":\"Image URl\",\"description\":\"A short description\",\"rawHTML\":\"<h1>Your blog content</h1>\",\"status\":\"This can be PUBLISHED OR SCHEDULED OR ARCHIVED OR DRAFT\",\"imageAltText\":\"Alt text for your blog image\",\"categories\":[\"9c48df2694a849b6089f9d0d3513efe\",\"6683abde331c041f32c07aee\"],\"tags\":[\"blog\",\"seo\"],\"author\":\"6683abde331c041f32c07aea\",\"urlSlug\":\"any-blog-post-url\",\"canonicalLink\":\"https://tryghl.blog/post/testing-unsplash\",\"publishedAt\":\"2025-02-05T18:30:47.000Z\"}")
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
  url := "https://services.leadconnectorhq.com/blogs/posts"
  payload := strings.NewReader(`{
  "title": "Your blog title",
  "locationId": "Location ID",
  "blogId": "Blog ID",
  "imageUrl": "Image URl",
  "description": "A short description",
  "rawHTML": "<h1>Your blog content</h1>",
  "status": "This can be PUBLISHED OR SCHEDULED OR ARCHIVED OR DRAFT",
  "imageAltText": "Alt text for your blog image",
  "categories": [
    "9c48df2694a849b6089f9d0d3513efe",
    "6683abde331c041f32c07aee"
  ],
  "tags": [
    "blog",
    "seo"
  ],
  "author": "6683abde331c041f32c07aea",
  "urlSlug": "any-blog-post-url",
  "canonicalLink": "https://tryghl.blog/post/testing-unsplash",
  "publishedAt": "2025-02-05T18:30:47.000Z"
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

url = URI("https://services.leadconnectorhq.com/blogs/posts")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Post.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "title": "Your blog title",
  "locationId": "Location ID",
  "blogId": "Blog ID",
  "imageUrl": "Image URl",
  "description": "A short description",
  "rawHTML": "<h1>Your blog content</h1>",
  "status": "This can be PUBLISHED OR SCHEDULED OR ARCHIVED OR DRAFT",
  "imageAltText": "Alt text for your blog image",
  "categories": [
    "9c48df2694a849b6089f9d0d3513efe",
    "6683abde331c041f32c07aee"
  ],
  "tags": [
    "blog",
    "seo"
  ],
  "author": "6683abde331c041f32c07aea",
  "urlSlug": "any-blog-post-url",
  "canonicalLink": "https://tryghl.blog/post/testing-unsplash",
  "publishedAt": "2025-02-05T18:30:47.000Z"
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
  "title": "Your blog title",
  "locationId": "Location ID",
  "blogId": "Blog ID",
  "imageUrl": "Image URl",
  "description": "A short description",
  "rawHTML": "<h1>Your blog content</h1>",
  "status": "This can be PUBLISHED OR SCHEDULED OR ARCHIVED OR DRAFT",
  "imageAltText": "Alt text for your blog image",
  "categories": [
    "9c48df2694a849b6089f9d0d3513efe",
    "6683abde331c041f32c07aee"
  ],
  "tags": [
    "blog",
    "seo"
  ],
  "author": "6683abde331c041f32c07aea",
  "urlSlug": "any-blog-post-url",
  "canonicalLink": "https://tryghl.blog/post/testing-unsplash",
  "publishedAt": "2025-02-05T18:30:47.000Z"
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/blogs/posts' -Method 'POST' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
