# Train discovered website pages and ingest into the knowledge base

POST https://services.leadconnectorhq.com/knowledge-bases/crawler/train

Queues selected discovered pages so the AI ingests their content into the knowledge base.
WHEN TO USE: use this when discoverWebsite has already found pages; use discoverWebsite to crawl first; use deleteTrainedUrlsForKnowledgeBase to untrain pages.
RETURNS: whether training was queued, a status message, and the URL ids that were accepted.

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
    "/knowledge-bases/crawler/train": {
      "post": {
        "summary": "Train discovered website pages and ingest into the knowledge base",
        "operationId": "trainDiscoveredWebsitePagesAndIngestIntoTheKnowledgeBase",
        "description": "Queues selected discovered pages so the AI ingests their content into the knowledge base.\nWHEN TO USE: use this when discoverWebsite has already found pages; use discoverWebsite to crawl first; use deleteTrainedUrlsForKnowledgeBase to untrain pages.\nRETURNS: whether training was queued, a status message, and the URL ids that were accepted.",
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
                "$ref": "#/components/schemas/TrainSelectedUrlsPublicDTO"
              }
            }
          }
        },
        "responses": {
          "201": {
            "description": "Pages trained successfully",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/TrainDiscoveredUrlsResponseDTO"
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
      "TrainSelectedUrlsPublicDTO": {
        "type": "object",
        "properties": {
          "locationId": {
            "type": "string",
            "description": "Location ID as string",
            "example": "jNtgzTfHnLKErAWswvVE"
          },
          "knowledgeBaseId": {
            "type": "string",
            "description": "Knowledge base ID as string",
            "example": "RXzAdYGknD2phAoln3Jl"
          },
          "operationId": {
            "type": "string",
            "description": "Operation ID as string",
            "example": "689267ba9d8d63ea160ee9c7"
          },
          "urlIds": {
            "description": "List of URL IDs to train",
            "example": [
              "689267ccb27254d92da17b69"
            ],
            "type": "array",
            "items": {
              "type": "string"
            }
          }
        },
        "required": [
          "locationId",
          "knowledgeBaseId",
          "operationId",
          "urlIds"
        ],
        "title": "TrainSelectedUrlsPublicDTO"
      },
      "TrainDiscoveredUrlsResponseDTO": {
        "type": "object",
        "properties": {
          "success": {
            "type": "boolean",
            "description": "Indicates if the operation was successful",
            "example": true
          },
          "message": {
            "type": "string",
            "description": "Success message",
            "example": "Training queued for 3 URLs"
          },
          "urlIds": {
            "description": "Array of URL IDs that were queued for training",
            "example": [
              "url_123",
              "url_456",
              "url_789"
            ],
            "type": "array",
            "items": {
              "type": "string"
            }
          }
        },
        "required": [
          "success",
          "message",
          "urlIds"
        ],
        "title": "TrainDiscoveredUrlsResponseDTO"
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
curl -L -X POST 'https://services.leadconnectorhq.com/knowledge-bases/crawler/train' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "locationId": "jNtgzTfHnLKErAWswvVE",
  "knowledgeBaseId": "RXzAdYGknD2phAoln3Jl",
  "operationId": "689267ba9d8d63ea160ee9c7",
  "urlIds": [
    "689267ccb27254d92da17b69"
  ]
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
      "locationId": "jNtgzTfHnLKErAWswvVE",
      "knowledgeBaseId": "RXzAdYGknD2phAoln3Jl",
      "operationId": "689267ba9d8d63ea160ee9c7",
      "urlIds": [
        "689267ccb27254d92da17b69"
      ]
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/knowledge-bases/crawler/train', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/knowledge-bases/crawler/train"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "locationId": "jNtgzTfHnLKErAWswvVE",
    "knowledgeBaseId": "RXzAdYGknD2phAoln3Jl",
    "operationId": "689267ba9d8d63ea160ee9c7",
    "urlIds": [
        "689267ccb27254d92da17b69"
    ]
}

response = requests.post(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/knowledge-bases/crawler/train',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'POST',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "locationId": "jNtgzTfHnLKErAWswvVE",
  "knowledgeBaseId": "RXzAdYGknD2phAoln3Jl",
  "operationId": "689267ba9d8d63ea160ee9c7",
  "urlIds": [
    "689267ccb27254d92da17b69"
  ]
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .post("https://services.leadconnectorhq.com/knowledge-bases/crawler/train")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"locationId\":\"jNtgzTfHnLKErAWswvVE\",\"knowledgeBaseId\":\"RXzAdYGknD2phAoln3Jl\",\"operationId\":\"689267ba9d8d63ea160ee9c7\",\"urlIds\":[\"689267ccb27254d92da17b69\"]}")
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
  url := "https://services.leadconnectorhq.com/knowledge-bases/crawler/train"
  payload := strings.NewReader(`{
  "locationId": "jNtgzTfHnLKErAWswvVE",
  "knowledgeBaseId": "RXzAdYGknD2phAoln3Jl",
  "operationId": "689267ba9d8d63ea160ee9c7",
  "urlIds": [
    "689267ccb27254d92da17b69"
  ]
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

url = URI("https://services.leadconnectorhq.com/knowledge-bases/crawler/train")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Post.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "locationId": "jNtgzTfHnLKErAWswvVE",
  "knowledgeBaseId": "RXzAdYGknD2phAoln3Jl",
  "operationId": "689267ba9d8d63ea160ee9c7",
  "urlIds": [
    "689267ccb27254d92da17b69"
  ]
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
  "locationId": "jNtgzTfHnLKErAWswvVE",
  "knowledgeBaseId": "RXzAdYGknD2phAoln3Jl",
  "operationId": "689267ba9d8d63ea160ee9c7",
  "urlIds": [
    "689267ccb27254d92da17b69"
  ]
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/knowledge-bases/crawler/train' -Method 'POST' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
