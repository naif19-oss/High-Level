# Update a watermark template by ID

PUT https://services.leadconnectorhq.com/social-media-posting/{locationId}/watermarks/{templateId}

Update the config on an existing watermark template — image URL, position, scale, opacity, padding, template name, or the connected accounts it applies to. Updating `accountIds` re-binds the template to a different set of accounts; use the [Get Accounts](./get-account) endpoint to look up account IDs.

## Authentication

**Scopes:** socialplanner/watermarks.write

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
| `templateId` | string | Yes | Watermark template ID |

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
    "/social-media-posting/{locationId}/watermarks/{templateId}": {
      "put": {
        "summary": "Update a watermark template by ID",
        "operationId": "updateAWatermarkTemplateById",
        "description": "Update the config on an existing watermark template — image URL, position, scale, opacity, padding, template name, or the connected accounts it applies to. Updating `accountIds` re-binds the template to a different set of accounts; use the [Get Accounts](./get-account) endpoint to look up account IDs.",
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
          },
          {
            "name": "templateId",
            "required": true,
            "in": "path",
            "description": "Watermark template ID",
            "example": "665f1bac78fda9b6c5f48012",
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
                "$ref": "#/components/schemas/UpdateWatermarkTemplateRequestDTO"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Watermark template successfully updated",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WatermarkTemplateResponseDTO"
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
            "bearer": [
              "socialplanner/watermarks.write"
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
      "UpdateWatermarkTemplateRequestDTO": {
        "type": "object",
        "description": "All fields are optional; only the fields you send will be updated.",
        "properties": {
          "position": {
            "type": "string",
            "description": "Watermark position on the target image",
            "enum": [
              "top-left",
              "top-center",
              "top-right",
              "left-center",
              "center",
              "right-center",
              "bottom-left",
              "bottom-center",
              "bottom-right"
            ],
            "example": "top-left"
          },
          "scale": {
            "type": "number",
            "description": "Scale factor between 0 and 1",
            "example": 0.5
          },
          "opacity": {
            "type": "number",
            "description": "Opacity between 0 and 1",
            "example": 0.7
          },
          "padding": {
            "type": "boolean",
            "description": "Whether padding is applied around the watermark",
            "example": true
          },
          "templateName": {
            "type": "string",
            "description": "Name of the watermark template",
            "example": "DefaultTemplate"
          },
          "accountIds": {
            "type": "array",
            "description": "Connected account IDs to re-bind this template to. Sending this replaces the current binding entirely. Use the [Get Accounts](./get-account) endpoint to look up account IDs.",
            "items": {
              "type": "string"
            },
            "example": [
              "507f1f77bcf86cd799439011",
              "507f1f77bcf86cd799439012"
            ]
          },
          "deleted": {
            "type": "boolean",
            "description": "Set true to soft-delete this template",
            "example": false
          }
        },
        "title": "UpdateWatermarkTemplateRequestDTO"
      },
      "WatermarkTemplateResponseDTO": {
        "type": "object",
        "required": [
          "success",
          "statusCode",
          "message"
        ],
        "properties": {
          "success": {
            "type": "boolean",
            "description": "Success or Failure",
            "example": true
          },
          "statusCode": {
            "type": "number",
            "description": "Status Code",
            "example": 200
          },
          "message": {
            "type": "string",
            "description": "Message",
            "example": "Fetched Watermark Template"
          },
          "results": {
            "description": "Watermark template",
            "allOf": [
              {
                "type": "object",
                "description": "Watermark template shape returned by watermark endpoints",
                "properties": {
                  "_id": {
                    "type": "string",
                    "description": "Template ID",
                    "example": "665f1bac78fda9b6c5f48012"
                  },
                  "watermarkImageUrl": {
                    "type": "string",
                    "description": "Watermark image URL",
                    "example": "http://example.com/watermark.png"
                  },
                  "position": {
                    "type": "string",
                    "description": "Watermark position on the target image",
                    "enum": [
                      "top-left",
                      "top-center",
                      "top-right",
                      "left-center",
                      "center",
                      "right-center",
                      "bottom-left",
                      "bottom-center",
                      "bottom-right"
                    ],
                    "example": "top-left"
                  },
                  "scale": {
                    "type": "number",
                    "description": "Scale factor between 0 and 1",
                    "example": 0.5
                  },
                  "opacity": {
                    "type": "number",
                    "description": "Opacity between 0 and 1",
                    "example": 0.7
                  },
                  "padding": {
                    "type": "boolean",
                    "description": "Whether padding is applied around the watermark",
                    "example": true
                  },
                  "templateName": {
                    "type": "string",
                    "description": "Name of the watermark template",
                    "example": "DefaultTemplate"
                  },
                  "locationId": {
                    "type": "string",
                    "description": "Location ID this template belongs to",
                    "example": "ve9EPM428h8vShlRW1KT"
                  },
                  "createdBy": {
                    "type": "string",
                    "description": "User ID that created the template",
                    "example": "Lx1EI6YIgQYMQi0ytFXv"
                  },
                  "accountIds": {
                    "type": "array",
                    "description": "Connected account IDs the template is bound to. These IDs map user accounts to this template at post-publish time. Use the [Get Accounts](./get-account) endpoint to look up account IDs.",
                    "items": {
                      "type": "string"
                    },
                    "example": [
                      "507f1f77bcf86cd799439011",
                      "507f1f77bcf86cd799439012"
                    ]
                  },
                  "deleted": {
                    "type": "boolean",
                    "description": "Soft-delete flag",
                    "example": false
                  },
                  "createdAt": {
                    "type": "string",
                    "format": "date-time",
                    "example": "2024-07-24T10:21:00.123Z"
                  },
                  "updatedAt": {
                    "type": "string",
                    "format": "date-time",
                    "example": "2024-07-24T10:21:00.123Z"
                  }
                },
                "title": "WatermarkTemplateSchema"
              }
            ]
          }
        },
        "title": "WatermarkTemplateResponseDTO"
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
  "position": "top-left",
  "scale": 0.5,
  "opacity": 0.7,
  "padding": true,
  "templateName": "DefaultTemplate",
  "accountIds": [
    "507f1f77bcf86cd799439011",
    "507f1f77bcf86cd799439012"
  ],
  "deleted": false
};

const response = await ghl.socialMediaPosting.updateAWatermarkTemplateById('<LOCATIONID>', '<TEMPLATEID>', body);
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

body = {
    "position": "top-left",
    "scale": 0.5,
    "opacity": 0.7,
    "padding": true,
    "templateName": "DefaultTemplate",
    "accountIds": [
        "507f1f77bcf86cd799439011",
        "507f1f77bcf86cd799439012"
    ],
    "deleted": false
}

response = await client.socialMediaPosting.update_a_watermark_template_by_id('<LOCATIONID>', '<TEMPLATEID>', body=body)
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
    'position' => 'top-left',
    'scale' => 0.5,
    'opacity' => 0.7,
    'padding' => true,
    'templateName' => 'DefaultTemplate',
    'accountIds' => [
        '507f1f77bcf86cd799439011',
        '507f1f77bcf86cd799439012'
    ],
    'deleted' => false
];

$response = $ghl->socialMediaPosting->updateAWatermarkTemplateById('<LOCATIONID>', '<TEMPLATEID>', $body);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X PUT 'https://services.leadconnectorhq.com/social-media-posting/<locationId>/watermarks/<templateId>' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "position": "top-left",
  "scale": 0.5,
  "opacity": 0.7,
  "padding": true,
  "templateName": "DefaultTemplate",
  "accountIds": [
    "507f1f77bcf86cd799439011",
    "507f1f77bcf86cd799439012"
  ],
  "deleted": false
}'
```

**Node.js**

```javascript
const options = {
  method: 'PUT',
  headers: {
    Authorization: 'Bearer <TOKEN>',
    Version: 'v3',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
      "position": "top-left",
      "scale": 0.5,
      "opacity": 0.7,
      "padding": true,
      "templateName": "DefaultTemplate",
      "accountIds": [
        "507f1f77bcf86cd799439011",
        "507f1f77bcf86cd799439012"
      ],
      "deleted": false
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/social-media-posting/<locationId>/watermarks/<templateId>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/social-media-posting/{locationId}/watermarks/{templateId}"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "position": "top-left",
    "scale": 0.5,
    "opacity": 0.7,
    "padding": true,
    "templateName": "DefaultTemplate",
    "accountIds": [
        "507f1f77bcf86cd799439011",
        "507f1f77bcf86cd799439012"
    ],
    "deleted": false
}

response = requests.put(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/social-media-posting/<locationId>/watermarks/<templateId>',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'PUT',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "position": "top-left",
  "scale": 0.5,
  "opacity": 0.7,
  "padding": true,
  "templateName": "DefaultTemplate",
  "accountIds": [
    "507f1f77bcf86cd799439011",
    "507f1f77bcf86cd799439012"
  ],
  "deleted": false
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .put("https://services.leadconnectorhq.com/social-media-posting/<locationId>/watermarks/<templateId>")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"position\":\"top-left\",\"scale\":0.5,\"opacity\":0.7,\"padding\":true,\"templateName\":\"DefaultTemplate\",\"accountIds\":[\"507f1f77bcf86cd799439011\",\"507f1f77bcf86cd799439012\"],\"deleted\":false}")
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
  url := "https://services.leadconnectorhq.com/social-media-posting/<locationId>/watermarks/<templateId>"
  payload := strings.NewReader(`{
  "position": "top-left",
  "scale": 0.5,
  "opacity": 0.7,
  "padding": true,
  "templateName": "DefaultTemplate",
  "accountIds": [
    "507f1f77bcf86cd799439011",
    "507f1f77bcf86cd799439012"
  ],
  "deleted": false
}`)
  req, _ := http.NewRequest("PUT", url, payload)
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

url = URI("https://services.leadconnectorhq.com/social-media-posting/<locationId>/watermarks/<templateId>")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Put.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "position": "top-left",
  "scale": 0.5,
  "opacity": 0.7,
  "padding": true,
  "templateName": "DefaultTemplate",
  "accountIds": [
    "507f1f77bcf86cd799439011",
    "507f1f77bcf86cd799439012"
  ],
  "deleted": false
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
  "position": "top-left",
  "scale": 0.5,
  "opacity": 0.7,
  "padding": true,
  "templateName": "DefaultTemplate",
  "accountIds": [
    "507f1f77bcf86cd799439011",
    "507f1f77bcf86cd799439012"
  ],
  "deleted": false
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/social-media-posting/<locationId>/watermarks/<templateId>' -Method 'PUT' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
