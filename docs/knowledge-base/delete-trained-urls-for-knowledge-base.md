# Delete trained pages

DELETE https://services.leadconnectorhq.com/knowledge-bases/crawler

Removes trained website pages from a knowledge base so the AI no longer references them.
WHEN TO USE: use this when you need to drop specific or all trained URLs; use trainDiscoveredUrls to add pages; use getAllWebsiteUrlsDataByKnowledgeBase to list what is trained.
RETURNS: whether the delete succeeded.

## Authentication

**Scopes:** knowledge-bases.write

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
    "/knowledge-bases/crawler": {
      "delete": {
        "summary": "Delete trained pages",
        "operationId": "deleteTrainedPages",
        "description": "Removes trained website pages from a knowledge base so the AI no longer references them.\nWHEN TO USE: use this when you need to drop specific or all trained URLs; use trainDiscoveredUrls to add pages; use getAllWebsiteUrlsDataByKnowledgeBase to list what is trained.\nRETURNS: whether the delete succeeded.",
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
                "$ref": "#/components/schemas/BulkDeleteUrlsRequestBodyDTO"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Selected pages deleted successfully",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/DeleteWebsiteUrlResponseDTO"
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
              "knowledge-bases.write"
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
      "BulkDeleteUrlsRequestBodyDTO": {
        "type": "object",
        "properties": {
          "locationId": {
            "type": "string",
            "description": "Location ID as string",
            "example": "qIyivCmsuEOSnyoFYEej"
          },
          "knowledgeBaseId": {
            "type": "string",
            "description": "Knowledge base ID as string (optional)",
            "example": "I1rITlYLJofFosIqC4Np"
          },
          "urlIds": {
            "description": "List of URL ids",
            "example": [
              "689268c7a64d801ef7bb44aa"
            ],
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "deleteAll": {
            "type": "boolean",
            "description": "delete all flag",
            "example": false
          },
          "excludeUrlIds": {
            "description": "URL IDs to exclude from a deleteAll operation (select-all-minus-some flow)",
            "example": [
              "689268c7a64d801ef7bb44aa"
            ],
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "search": {
            "type": "string",
            "description": "Substring filter (case-insensitive) matched against `url` or `title` to scope deleteAll to filtered rows only. Mirrors the search semantics of the list endpoint.",
            "example": "blog"
          }
        },
        "required": [
          "locationId",
          "urlIds",
          "deleteAll"
        ],
        "title": "BulkDeleteUrlsRequestBodyDTO"
      },
      "DeleteWebsiteUrlResponseDTO": {
        "type": "object",
        "properties": {
          "success": {
            "type": "boolean",
            "description": "Indicates if the operation was successful",
            "example": true
          },
          "deletedCount": {
            "type": "number",
            "description": "Number of URLs deleted",
            "example": 2
          },
          "message": {
            "type": "string",
            "description": "Success message",
            "example": "URLs deleted successfully"
          }
        },
        "required": [
          "success",
          "deletedCount",
          "message"
        ],
        "title": "DeleteWebsiteUrlResponseDTO"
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
curl -L -X DELETE 'https://services.leadconnectorhq.com/knowledge-bases/crawler' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "locationId": "qIyivCmsuEOSnyoFYEej",
  "knowledgeBaseId": "I1rITlYLJofFosIqC4Np",
  "urlIds": [
    "689268c7a64d801ef7bb44aa"
  ],
  "deleteAll": false,
  "excludeUrlIds": [
    "689268c7a64d801ef7bb44aa"
  ],
  "search": "blog"
}'
```

**Node.js**

```javascript
const options = {
  method: 'DELETE',
  headers: {
    Authorization: 'Bearer <TOKEN>',
    Version: 'v3',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
      "locationId": "qIyivCmsuEOSnyoFYEej",
      "knowledgeBaseId": "I1rITlYLJofFosIqC4Np",
      "urlIds": [
        "689268c7a64d801ef7bb44aa"
      ],
      "deleteAll": false,
      "excludeUrlIds": [
        "689268c7a64d801ef7bb44aa"
      ],
      "search": "blog"
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/knowledge-bases/crawler', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/knowledge-bases/crawler"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "locationId": "qIyivCmsuEOSnyoFYEej",
    "knowledgeBaseId": "I1rITlYLJofFosIqC4Np",
    "urlIds": [
        "689268c7a64d801ef7bb44aa"
    ],
    "deleteAll": false,
    "excludeUrlIds": [
        "689268c7a64d801ef7bb44aa"
    ],
    "search": "blog"
}

response = requests.delete(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/knowledge-bases/crawler',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'DELETE',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "locationId": "qIyivCmsuEOSnyoFYEej",
  "knowledgeBaseId": "I1rITlYLJofFosIqC4Np",
  "urlIds": [
    "689268c7a64d801ef7bb44aa"
  ],
  "deleteAll": false,
  "excludeUrlIds": [
    "689268c7a64d801ef7bb44aa"
  ],
  "search": "blog"
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .delete("https://services.leadconnectorhq.com/knowledge-bases/crawler")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"locationId\":\"qIyivCmsuEOSnyoFYEej\",\"knowledgeBaseId\":\"I1rITlYLJofFosIqC4Np\",\"urlIds\":[\"689268c7a64d801ef7bb44aa\"],\"deleteAll\":false,\"excludeUrlIds\":[\"689268c7a64d801ef7bb44aa\"],\"search\":\"blog\"}")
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
  url := "https://services.leadconnectorhq.com/knowledge-bases/crawler"
  payload := strings.NewReader(`{
  "locationId": "qIyivCmsuEOSnyoFYEej",
  "knowledgeBaseId": "I1rITlYLJofFosIqC4Np",
  "urlIds": [
    "689268c7a64d801ef7bb44aa"
  ],
  "deleteAll": false,
  "excludeUrlIds": [
    "689268c7a64d801ef7bb44aa"
  ],
  "search": "blog"
}`)
  req, _ := http.NewRequest("DELETE", url, payload)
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

url = URI("https://services.leadconnectorhq.com/knowledge-bases/crawler")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Delete.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "locationId": "qIyivCmsuEOSnyoFYEej",
  "knowledgeBaseId": "I1rITlYLJofFosIqC4Np",
  "urlIds": [
    "689268c7a64d801ef7bb44aa"
  ],
  "deleteAll": false,
  "excludeUrlIds": [
    "689268c7a64d801ef7bb44aa"
  ],
  "search": "blog"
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
  "locationId": "qIyivCmsuEOSnyoFYEej",
  "knowledgeBaseId": "I1rITlYLJofFosIqC4Np",
  "urlIds": [
    "689268c7a64d801ef7bb44aa"
  ],
  "deleteAll": false,
  "excludeUrlIds": [
    "689268c7a64d801ef7bb44aa"
  ],
  "search": "blog"
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/knowledge-bases/crawler' -Method 'DELETE' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
