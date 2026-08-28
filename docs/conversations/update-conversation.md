# Update Conversation

PUT https://services.leadconnectorhq.com/conversations/{conversationId}

Update the conversation details based on the conversation ID

## Authentication

**Scopes:** conversations.write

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
| `conversationId` | string | Yes | Conversation ID as string |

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
    "/conversations/{conversationId}": {
      "put": {
        "summary": "Update Conversation",
        "operationId": "updateConversation",
        "description": "Update the conversation details based on the conversation ID",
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
            "name": "conversationId",
            "required": true,
            "in": "path",
            "description": "Conversation ID as string",
            "schema": {
              "example": "tDtDnQdgm2LXpyiqYvZ6",
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/UpdateConversationDto"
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
                  "$ref": "#/components/schemas/GetConversationSuccessfulResponse"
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
          }
        },
        "security": [
          {
            "bearer": [
              "conversations.write"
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
      "UpdateConversationDto": {
        "type": "object",
        "properties": {
          "locationId": {
            "type": "string",
            "description": "Location ID as string",
            "example": "tDtDnQdgm2LXpyiqYvZ6"
          },
          "unreadCount": {
            "type": "number",
            "description": "Count of unread messages in the conversation",
            "example": 1
          },
          "starred": {
            "type": "boolean",
            "description": "Starred status of the conversation.",
            "example": true
          },
          "feedback": {
            "type": "object"
          }
        },
        "required": [
          "locationId"
        ],
        "title": "UpdateConversationDto"
      },
      "GetConversationSuccessfulResponse": {
        "type": "object",
        "properties": {
          "success": {
            "type": "boolean",
            "description": "Boolean value as the API response.",
            "example": true
          },
          "conversation": {
            "description": "Conversation data of the provided conversation ID.",
            "allOf": [
              {
                "type": "object",
                "properties": {
                  "id": {
                    "type": "string",
                    "description": "Contact ID as string",
                    "example": "tDtDnQdgm2LXpyiqYvZ6"
                  },
                  "locationId": {
                    "type": "string",
                    "description": "Location ID as string",
                    "example": "tDtDnQdgm2LXpyiqYvZ6"
                  },
                  "contactId": {
                    "type": "string",
                    "description": "Contact ID as string",
                    "example": "tDtDnQdgm2LXpyiqYvZ6"
                  },
                  "assignedTo": {
                    "type": "string",
                    "description": "Assigned User ID as string",
                    "example": "tDtDnQdgm2LXpyiqYvZ6"
                  },
                  "userId": {
                    "type": "string",
                    "description": "User ID as string",
                    "example": "tDtDnQdgm2LXpyiqYvZ6"
                  },
                  "lastMessageBody": {
                    "type": "string",
                    "description": "Last message body as string",
                    "example": "Hello, this is the message body"
                  },
                  "lastMessageDate": {
                    "type": "string",
                    "description": "Last message date as UTC",
                    "example": "1628008053263"
                  },
                  "lastMessageType": {
                    "type": "string",
                    "description": "Type of the last message sent/received in the conversation.",
                    "enum": [
                      "TYPE_CALL",
                      "TYPE_SMS",
                      "TYPE_EMAIL",
                      "TYPE_SMS_REVIEW_REQUEST",
                      "TYPE_WEBCHAT",
                      "TYPE_SMS_NO_SHOW_REQUEST",
                      "TYPE_CAMPAIGN_SMS",
                      "TYPE_CAMPAIGN_CALL",
                      "TYPE_CAMPAIGN_EMAIL",
                      "TYPE_CAMPAIGN_VOICEMAIL",
                      "TYPE_FACEBOOK",
                      "TYPE_CAMPAIGN_FACEBOOK",
                      "TYPE_CAMPAIGN_MANUAL_CALL",
                      "TYPE_CAMPAIGN_MANUAL_SMS",
                      "TYPE_GMB",
                      "TYPE_CAMPAIGN_GMB",
                      "TYPE_REVIEW",
                      "TYPE_INSTAGRAM",
                      "TYPE_WHATSAPP",
                      "TYPE_CUSTOM_SMS",
                      "TYPE_CUSTOM_EMAIL",
                      "TYPE_CUSTOM_PROVIDER_SMS",
                      "TYPE_CUSTOM_PROVIDER_EMAIL",
                      "TYPE_IVR_CALL",
                      "TYPE_ACTIVITY_CONTACT",
                      "TYPE_ACTIVITY_INVOICE",
                      "TYPE_ACTIVITY_PAYMENT",
                      "TYPE_ACTIVITY_OPPORTUNITY",
                      "TYPE_LIVE_CHAT",
                      "TYPE_LIVE_CHAT_INFO_MESSAGE",
                      "TYPE_ACTIVITY_APPOINTMENT",
                      "TYPE_FACEBOOK_COMMENT",
                      "TYPE_INSTAGRAM_COMMENT",
                      "TYPE_CUSTOM_CALL",
                      "TYPE_INTERNAL_COMMENT",
                      "TYPE_ACTIVITY_EMPLOYEE_ACTION_LOG"
                    ],
                    "example": "TYPE_CALL"
                  },
                  "unreadCount": {
                    "type": "number",
                    "description": "Count of unread messages in the conversation",
                    "example": 1
                  },
                  "inbox": {
                    "type": "boolean",
                    "description": "Inbox status of the conversation.",
                    "example": true
                  },
                  "starred": {
                    "type": "boolean",
                    "description": "Starred status of the conversation.",
                    "example": true
                  },
                  "deleted": {
                    "type": "boolean",
                    "description": "Deleted status of the conversation.",
                    "example": false
                  }
                },
                "required": [
                  "locationId",
                  "contactId",
                  "deleted"
                ],
                "title": "ConversationDto"
              }
            ]
          }
        },
        "required": [
          "success",
          "conversation"
        ],
        "title": "GetConversationSuccessfulResponse"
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
  "locationId": "tDtDnQdgm2LXpyiqYvZ6",
  "unreadCount": 1,
  "starred": true
};

const response = await ghl.conversations.updateConversation('<CONVERSATIONID>', body);
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

body = {
    "locationId": "tDtDnQdgm2LXpyiqYvZ6",
    "unreadCount": 1,
    "starred": true
}

response = await client.conversations.update_conversation('<CONVERSATIONID>', body=body)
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
    'locationId' => 'tDtDnQdgm2LXpyiqYvZ6',
    'unreadCount' => 1,
    'starred' => true
];

$response = $ghl->conversations->updateConversation('<CONVERSATIONID>', $body);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X PUT 'https://services.leadconnectorhq.com/conversations/<conversationId>' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "locationId": "tDtDnQdgm2LXpyiqYvZ6",
  "unreadCount": 1,
  "starred": true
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
      "locationId": "tDtDnQdgm2LXpyiqYvZ6",
      "unreadCount": 1,
      "starred": true
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/conversations/<conversationId>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/conversations/{conversationId}"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "locationId": "tDtDnQdgm2LXpyiqYvZ6",
    "unreadCount": 1,
    "starred": true
}

response = requests.put(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/conversations/<conversationId>',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'PUT',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "locationId": "tDtDnQdgm2LXpyiqYvZ6",
  "unreadCount": 1,
  "starred": true
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .put("https://services.leadconnectorhq.com/conversations/<conversationId>")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"locationId\":\"tDtDnQdgm2LXpyiqYvZ6\",\"unreadCount\":1,\"starred\":true}")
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
  url := "https://services.leadconnectorhq.com/conversations/<conversationId>"
  payload := strings.NewReader(`{
  "locationId": "tDtDnQdgm2LXpyiqYvZ6",
  "unreadCount": 1,
  "starred": true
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

url = URI("https://services.leadconnectorhq.com/conversations/<conversationId>")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Put.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "locationId": "tDtDnQdgm2LXpyiqYvZ6",
  "unreadCount": 1,
  "starred": true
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
  "unreadCount": 1,
  "starred": true
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/conversations/<conversationId>' -Method 'PUT' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
