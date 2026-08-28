# Get Conversation Channel

GET https://services.leadconnectorhq.com/locations/{locationId}/conversationChannels/{type}

Get the conversation channel providers configured for a location by type (SMS or Email)

## Authentication

**Scopes:** locations.readonly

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
| `type` | string | Yes | Channel type to retrieve providers for |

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
    "/locations/{locationId}/conversationChannels/{type}": {
      "get": {
        "summary": "Get Conversation Channel",
        "operationId": "getConversationChannel",
        "description": "Get the conversation channel providers configured for a location by type (SMS or Email)",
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
            "in": "path",
            "description": "Location Id",
            "example": "ve9EPM428h8vShlRW1KT",
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "type",
            "required": true,
            "in": "path",
            "description": "Channel type to retrieve providers for",
            "schema": {
              "type": "string",
              "enum": [
                "SMS",
                "Email"
              ]
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Retrieved all the conversation channels",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GetConversationChannelListSuccessfulResponseDto"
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
              "locations.readonly"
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
      "GetConversationChannelListSuccessfulResponseDto": {
        "type": "object",
        "properties": {
          "conversationChannel": {
            "type": "object",
            "properties": {
              "SMS": {
                "type": "array",
                "description": "List of SMS providers configured for this location",
                "items": {
                  "type": "object",
                  "properties": {
                    "conversationProvider": {
                      "type": "object",
                      "properties": {
                        "_id": {
                          "type": "string",
                          "description": "Provider ID",
                          "example": "twilio_provider"
                        },
                        "name": {
                          "type": "string",
                          "description": "Provider name",
                          "example": "Twilio"
                        },
                        "type": {
                          "type": "string",
                          "description": "Provider type",
                          "enum": [
                            "SMS",
                            "Email"
                          ],
                          "example": "SMS"
                        },
                        "default": {
                          "type": "boolean",
                          "description": "Whether this is the default provider",
                          "example": true
                        }
                      },
                      "required": [
                        "_id",
                        "name",
                        "type",
                        "default"
                      ],
                      "title": "ConversationProviderSchema"
                    }
                  },
                  "required": [
                    "conversationProvider"
                  ],
                  "title": "ConversationChannelEntrySchema"
                }
              },
              "Email": {
                "type": "array",
                "description": "List of Email providers configured for this location",
                "items": {
                  "type": "object",
                  "properties": {
                    "conversationProvider": {
                      "type": "object",
                      "properties": {
                        "_id": {
                          "type": "string",
                          "description": "Provider ID",
                          "example": "twilio_provider"
                        },
                        "name": {
                          "type": "string",
                          "description": "Provider name",
                          "example": "Twilio"
                        },
                        "type": {
                          "type": "string",
                          "description": "Provider type",
                          "enum": [
                            "SMS",
                            "Email"
                          ],
                          "example": "SMS"
                        },
                        "default": {
                          "type": "boolean",
                          "description": "Whether this is the default provider",
                          "example": true
                        }
                      },
                      "required": [
                        "_id",
                        "name",
                        "type",
                        "default"
                      ],
                      "title": "ConversationProviderSchema"
                    }
                  },
                  "required": [
                    "conversationProvider"
                  ],
                  "title": "ConversationChannelEntrySchema"
                }
              }
            },
            "title": "ConversationChannelSchema"
          }
        },
        "required": [
          "conversationChannel"
        ],
        "title": "GetConversationChannelListSuccessfulResponseDto"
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

const response = await ghl.locations.getConversationChannel('<LOCATIONID>', '<TYPE>');
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

response = await client.locations.get_conversation_channel('<LOCATIONID>', '<TYPE>')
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

$response = $ghl->locations->getConversationChannel('<LOCATIONID>', '<TYPE>');
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X GET 'https://services.leadconnectorhq.com/locations/<locationId>/conversationChannels/<type>' \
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
  const response = await fetch('https://services.leadconnectorhq.com/locations/<locationId>/conversationChannels/<type>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/locations/{locationId}/conversationChannels/{type}"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

response = requests.get(url, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/locations/<locationId>/conversationChannels/<type>',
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
  .get("https://services.leadconnectorhq.com/locations/<locationId>/conversationChannels/<type>")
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
  url := "https://services.leadconnectorhq.com/locations/<locationId>/conversationChannels/<type>"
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

url = URI("https://services.leadconnectorhq.com/locations/<locationId>/conversationChannels/<type>")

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

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/locations/<locationId>/conversationChannels/<type>' -Method 'GET' -Headers $headers
$response | ConvertTo-Json
```
