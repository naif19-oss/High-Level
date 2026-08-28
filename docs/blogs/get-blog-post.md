# Get Blog posts by Blog ID

GET https://services.leadconnectorhq.com/blogs/posts/all

The "Get Blog posts by Blog ID" API allows you get blog posts for any given blog site using blog ID.Please use blogs/posts.readonly

## Authentication

**Scopes:** blogs/posts.readonly

**Auth Methods:** OAuth Access Token, Private Integration Token

**Token Types:** Sub-Account Token

## Parameters

### Header Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `Version` | string | Yes | API Version |

### Query Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `locationId` | string | Yes |  |
| `blogId` | string | Yes |  |
| `limit` | number | Yes |  |
| `offset` | number | Yes |  |
| `searchTerm` | string | No | search for any post by name |
| `status` | string | No |  |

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
    "/blogs/posts/all": {
      "get": {
        "summary": "Get Blog posts by Blog ID",
        "operationId": "getBlogPostsByBlogId",
        "description": "The \"Get Blog posts by Blog ID\" API allows you get blog posts for any given blog site using blog ID.Please use blogs/posts.readonly",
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
          },
          {
            "name": "locationId",
            "required": true,
            "in": "query",
            "example": "ve9EPM428h8vShlRW1KT",
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "blogId",
            "required": true,
            "example": "66f429b8afdce84227a4610d",
            "in": "query",
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "limit",
            "required": true,
            "example": 4,
            "in": "query",
            "schema": {
              "type": "number"
            }
          },
          {
            "name": "offset",
            "required": true,
            "example": 0,
            "in": "query",
            "schema": {
              "type": "number"
            }
          },
          {
            "name": "searchTerm",
            "required": false,
            "description": "search for any post by name",
            "example": "ai news",
            "in": "query",
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "status",
            "required": false,
            "example": "PUBLISHED",
            "in": "query",
            "schema": {
              "enum": [
                "ALL",
                "PUBLISHED",
                "SCHEDULED",
                "ARCHIVED",
                "DRAFT"
              ],
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/BlogPostGetResponseWrapperDTO"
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
              "blogs/posts.readonly"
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
      "BlogPostGetResponseWrapperDTO": {
        "type": "object",
        "properties": {
          "blogs": {
            "type": "array",
            "description": "Object containing response data of blog posts",
            "items": {
              "type": "object",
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
          }
        },
        "required": [
          "blogs"
        ],
        "title": "BlogPostGetResponseWrapperDTO"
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

const response = await ghl.blogs.getBlogPostsByBlogId({ locationId: '<LOCATIONID>', blogId: '<BLOGID>', limit: '<LIMIT>', offset: '<OFFSET>' });
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

response = await client.blogs.get_blog_posts_by_blog_id(locationId='<LOCATIONID>', blogId='<BLOGID>', limit='<LIMIT>', offset='<OFFSET>')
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

$response = $ghl->blogs->getBlogPostsByBlogId(['locationId' => '<LOCATIONID>', 'blogId' => '<BLOGID>', 'limit' => '<LIMIT>', 'offset' => '<OFFSET>']);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X GET 'https://services.leadconnectorhq.com/blogs/posts/all?locationId=<LOCATIONID>&blogId=<BLOGID>&limit=<LIMIT>&offset=<OFFSET>' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3'
```

**Node.js**

```javascript
const options = {
  method: 'GET',
  headers: {
    Authorization: 'Bearer <TOKEN>',
    Version: 'v3'
  }
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/blogs/posts/all?locationId=<LOCATIONID>&blogId=<BLOGID>&limit=<LIMIT>&offset=<OFFSET>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/blogs/posts/all"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

params = {
    "locationId": "<LOCATIONID>",
    "blogId": "<BLOGID>",
    "limit": "<LIMIT>",
    "offset": "<OFFSET>"
}

response = requests.get(url, params=params, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/blogs/posts/all?locationId=<LOCATIONID>&blogId=<BLOGID>&limit=<LIMIT>&offset=<OFFSET>',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'GET',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
  ],
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .get("https://services.leadconnectorhq.com/blogs/posts/all?locationId=<LOCATIONID>&blogId=<BLOGID>&limit=<LIMIT>&offset=<OFFSET>")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .asString();
```

**Go**

```go
package main

import (
  "fmt"
  "net/http"
  "io"
)

func main() {
  url := "https://services.leadconnectorhq.com/blogs/posts/all?locationId=<LOCATIONID>&blogId=<BLOGID>&limit=<LIMIT>&offset=<OFFSET>"
  req, _ := http.NewRequest("GET", url, nil)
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

url = URI("https://services.leadconnectorhq.com/blogs/posts/all?locationId=<LOCATIONID>&blogId=<BLOGID>&limit=<LIMIT>&offset=<OFFSET>")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Get.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"

response = http.request(request)
puts response.read_body
```

**PowerShell**

```powershell
$headers = @{
  "Authorization" = "Bearer <TOKEN>"
  "Version" = "v3"
}

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/blogs/posts/all?locationId=<LOCATIONID>&blogId=<BLOGID>&limit=<LIMIT>&offset=<OFFSET>' -Method 'GET' -Headers $headers
$response | ConvertTo-Json
```
