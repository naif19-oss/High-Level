# GET all or email/sms templates

GET https://services.leadconnectorhq.com/locations/{locationId}/templates

GET all or email/sms templates

## Authentication

**Scopes:** locations/templates.readonly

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

### Query Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `deleted` | boolean | No |  |
| `skip` | string | No |  |
| `limit` | string | No |  |
| `type` | string | No |  |
| `originId` | string | Yes | Origin Id |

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
    "/locations/{locationId}/templates": {
      "get": {
        "summary": "GET all or email/sms templates",
        "operationId": "getAllOrEmailsmsTemplates",
        "description": "GET all or email/sms templates",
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
            "name": "deleted",
            "required": false,
            "in": "query",
            "example": false,
            "schema": {
              "default": false,
              "type": "boolean"
            }
          },
          {
            "name": "skip",
            "required": false,
            "in": "query",
            "example": "1",
            "schema": {
              "default": "0",
              "type": "string"
            }
          },
          {
            "name": "limit",
            "required": false,
            "in": "query",
            "example": "25",
            "schema": {
              "default": "25",
              "type": "string"
            }
          },
          {
            "name": "type",
            "required": false,
            "in": "query",
            "schema": {
              "enum": [
                "sms",
                "email",
                "whatsapp"
              ],
              "type": "string"
            }
          },
          {
            "name": "originId",
            "required": true,
            "in": "query",
            "description": "Origin Id",
            "example": "ve9EPM428h8vShlRW1KT",
            "schema": {
              "type": "string"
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
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GetTemplatesSuccessfulResponseDto"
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
              "locations/templates.readonly"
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
      }
    },
    "schemas": {
      "GetTemplatesSuccessfulResponseDto": {
        "type": "object",
        "properties": {
          "templates": {
            "type": "array",
            "items": {
              "oneOf": [
                {
                  "type": "object",
                  "properties": {
                    "id": {
                      "type": "string",
                      "example": "2yMwhgTNO19bpintqrap"
                    },
                    "name": {
                      "type": "string",
                      "example": "sms template"
                    },
                    "type": {
                      "type": "string",
                      "example": "sms"
                    },
                    "template": {
                      "type": "object",
                      "properties": {
                        "body": {
                          "type": "string",
                          "example": "sms body"
                        },
                        "attachments": {
                          "example": [],
                          "type": "array",
                          "items": {
                            "type": "array"
                          }
                        }
                      },
                      "title": "SmsTemplateSchema"
                    },
                    "dateAdded": {
                      "type": "string",
                      "example": "2022-01-27T12:31:19.679Z"
                    },
                    "locationId": {
                      "type": "string",
                      "example": "ve9EPM428h8vShlRW1KT"
                    },
                    "urlAttachments": {
                      "example": [],
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "title": "GetSmsTemplateResponseSchema"
                },
                {
                  "type": "object",
                  "properties": {
                    "id": {
                      "type": "string",
                      "example": "2yMwhgTNO19bpintqrap"
                    },
                    "name": {
                      "type": "string",
                      "example": "email template"
                    },
                    "type": {
                      "type": "string",
                      "example": "email"
                    },
                    "dateAdded": {
                      "type": "string",
                      "example": "2022-01-27T12:31:19.679Z"
                    },
                    "template": {
                      "type": "object",
                      "properties": {
                        "subject": {
                          "type": "string",
                          "example": "subject text"
                        },
                        "attachments": {
                          "example": [],
                          "type": "array",
                          "items": {
                            "type": "array"
                          }
                        },
                        "html": {
                          "type": "string",
                          "example": "<html><head><style>body{font-family: sans-serif;}</style></head><body>testing</body></html>"
                        }
                      },
                      "title": "EmailTemplateSchema"
                    },
                    "locationId": {
                      "type": "string",
                      "example": "ve9EPM428h8vShlRW1KT"
                    }
                  },
                  "title": "GetEmailTemplateResponseSchema"
                }
              ]
            }
          },
          "totalCount": {
            "type": "number",
            "example": 100
          }
        },
        "title": "GetTemplatesSuccessfulResponseDto"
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

const response = await ghl.locations.getAllOrEmailsmsTemplates('<LOCATIONID>', { originId: '<ORIGINID>' });
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

response = await client.locations.get_all_or_emailsms_templates('<LOCATIONID>', originId='<ORIGINID>')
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

$response = $ghl->locations->getAllOrEmailsmsTemplates('<LOCATIONID>', ['originId' => '<ORIGINID>']);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X GET 'https://services.leadconnectorhq.com/locations/<locationId>/templates?originId=<ORIGINID>' \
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
  const response = await fetch('https://services.leadconnectorhq.com/locations/<locationId>/templates?originId=<ORIGINID>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/locations/{locationId}/templates"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

params = {
    "originId": "<ORIGINID>"
}

response = requests.get(url, params=params, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/locations/<locationId>/templates?originId=<ORIGINID>',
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
  .get("https://services.leadconnectorhq.com/locations/<locationId>/templates?originId=<ORIGINID>")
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
  url := "https://services.leadconnectorhq.com/locations/<locationId>/templates?originId=<ORIGINID>"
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

url = URI("https://services.leadconnectorhq.com/locations/<locationId>/templates?originId=<ORIGINID>")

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

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/locations/<locationId>/templates?originId=<ORIGINID>' -Method 'GET' -Headers $headers
$response | ConvertTo-Json
```
