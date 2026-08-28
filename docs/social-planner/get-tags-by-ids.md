# Get tags by ids

POST https://services.leadconnectorhq.com/social-media-posting/{locationId}/tags/details

Retrieve specific tags by their IDs

## Authentication

**Auth Methods:** OAuth Access Token, Private Integration Token

**Token Types:** Sub-Account Token

## Parameters

### Header Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `Version` | string | Yes | API Version |

### Path Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `locationId` | string | Yes | Location Id |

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
    "/social-media-posting/{locationId}/tags/details": {
      "post": {
        "summary": "Get tags by ids",
        "operationId": "getTagsByIds",
        "description": "Retrieve specific tags by their IDs",
        "parameters": [
          {
            "name": "Version",
            "in": "header",
            "description": "API Version",
            "required": true,
            "example": "v3",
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
            "in": "path",
            "description": "Location Id",
            "example": "ve9EPM428h8vShlRW1KT",
            "schema": {
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/UpdateTagDTO"
              }
            }
          }
        },
        "responses": {
          "201": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GetTagsByIdResponseDTO"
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
            "bearer": []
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
      "UpdateTagDTO": {
        "type": "object",
        "properties": {
          "tagIds": {
            "description": "Array of Tag Ids",
            "example": [
              "65fbdcfecc884f07e645ea8b"
            ],
            "type": "array",
            "items": {
              "type": "string"
            }
          }
        },
        "required": [
          "tagIds"
        ],
        "title": "UpdateTagDTO"
      },
      "GetTagsByIdResponseDTO": {
        "type": "object",
        "properties": {
          "success": {
            "type": "boolean",
            "description": "Success or Failure",
            "example": true
          },
          "statusCode": {
            "type": "number",
            "description": "Status Code",
            "example": 201
          },
          "message": {
            "type": "string",
            "description": "Message",
            "example": "Fetched Tags by Tag IDs"
          },
          "results": {
            "description": "Requested Results",
            "allOf": [
              {
                "type": "object",
                "properties": {
                  "tags": {
                    "description": "Social Media Tag Data",
                    "type": "array",
                    "items": {
                      "type": "object",
                      "properties": {
                        "tag": {
                          "type": "string",
                          "description": "Tag Name",
                          "example": "Primary Tag"
                        },
                        "locationId": {
                          "type": "string",
                          "description": "Location Id",
                          "example": "Lx1EI6YIgQYMQi0ytFXv"
                        },
                        "_id": {
                          "type": "string",
                          "description": "MongoDB document ID",
                          "example": "Lx1EI6YIgQYMQi0ytFXv"
                        },
                        "createdBy": {
                          "type": "string",
                          "description": "Created By User Id",
                          "example": "Lx1EI6YIgQYMQi0ytFXv"
                        },
                        "deleted": {
                          "type": "boolean",
                          "description": "Deleted boolean value",
                          "example": false
                        },
                        "createdAt": {
                          "format": "date-time",
                          "type": "string",
                          "example": "2023-08-02T00:00:00.000Z",
                          "description": "Date when the record was created"
                        },
                        "updatedAt": {
                          "format": "date-time",
                          "type": "string",
                          "example": "2023-08-02T00:00:00.000Z",
                          "description": "Date when the record was last updated"
                        }
                      },
                      "title": "SocialMediaTagSchema"
                    },
                    "example": [
                      {
                        "tag": "Primary Tag",
                        "locationId": "Lx1EI6YIgQYMQi0ytFXv",
                        "_id": "Lx1EI6YIgQYMQi0ytFXv",
                        "createdBy": "Lx1EI6YIgQYMQi0ytFXv",
                        "deleted": false,
                        "createdAt": "2023-08-02T00:00:00.000Z",
                        "updatedAt": "2023-08-02T00:00:00.000Z"
                      }
                    ]
                  },
                  "count": {
                    "type": "number",
                    "description": "Count",
                    "example": 3
                  }
                },
                "required": [
                  "tags"
                ],
                "title": "GetTagsByIdResponseSchema"
              }
            ],
            "example": {
              "tags": [
                {
                  "tag": "Primary Tag",
                  "locationId": "Lx1EI6YIgQYMQi0ytFXv",
                  "_id": "Lx1EI6YIgQYMQi0ytFXv",
                  "createdBy": "Lx1EI6YIgQYMQi0ytFXv",
                  "deleted": false,
                  "createdAt": "2023-08-02T00:00:00.000Z",
                  "updatedAt": "2023-08-02T00:00:00.000Z"
                }
              ],
              "count": 3
            }
          }
        },
        "required": [
          "success",
          "statusCode",
          "message"
        ],
        "title": "GetTagsByIdResponseDTO"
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
  "tagIds": [
    "65fbdcfecc884f07e645ea8b"
  ]
};

const response = await ghl.socialMediaPosting.getTagsByIds('<LOCATIONID>', body);
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

body = {
    "tagIds": [
        "65fbdcfecc884f07e645ea8b"
    ]
}

response = await client.socialMediaPosting.get_tags_by_ids('<LOCATIONID>', body=body)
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
    'tagIds' => [
        '65fbdcfecc884f07e645ea8b'
    ]
];

$response = $ghl->socialMediaPosting->getTagsByIds('<LOCATIONID>', $body);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X POST 'https://services.leadconnectorhq.com/social-media-posting/<locationId>/tags/details' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "tagIds": [
    "65fbdcfecc884f07e645ea8b"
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
      "tagIds": [
        "65fbdcfecc884f07e645ea8b"
      ]
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/social-media-posting/<locationId>/tags/details', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/social-media-posting/{locationId}/tags/details"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "tagIds": [
        "65fbdcfecc884f07e645ea8b"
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
  CURLOPT_URL => 'https://services.leadconnectorhq.com/social-media-posting/<locationId>/tags/details',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'POST',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "tagIds": [
    "65fbdcfecc884f07e645ea8b"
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
  .post("https://services.leadconnectorhq.com/social-media-posting/<locationId>/tags/details")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"tagIds\":[\"65fbdcfecc884f07e645ea8b\"]}")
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
  url := "https://services.leadconnectorhq.com/social-media-posting/<locationId>/tags/details"
  payload := strings.NewReader(`{
  "tagIds": [
    "65fbdcfecc884f07e645ea8b"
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

url = URI("https://services.leadconnectorhq.com/social-media-posting/<locationId>/tags/details")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Post.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "tagIds": [
    "65fbdcfecc884f07e645ea8b"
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
  "tagIds": [
    "65fbdcfecc884f07e645ea8b"
  ]
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/social-media-posting/<locationId>/tags/details' -Method 'POST' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
