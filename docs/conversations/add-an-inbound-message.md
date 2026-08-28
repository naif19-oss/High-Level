# Add an inbound message

POST https://services.leadconnectorhq.com/conversations/messages/inbound

Post the necessary fields for the API to add a new inbound message. <br /><br />**Note:** Either `conversationId` or `contactId` is required

## Authentication

**Scopes:** conversations/message.write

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
    "/conversations/messages/inbound": {
      "post": {
        "summary": "Add an inbound message",
        "operationId": "addAnInboundMessage",
        "description": "Post the necessary fields for the API to add a new inbound message. <br /><br />**Note:** Either `conversationId` or `contactId` is required",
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
                "$ref": "#/components/schemas/ProcessMessageBodyDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created the message",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ProcessMessageResponseDto"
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
              "conversations/message.write"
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
      "ProcessMessageBodyDto": {
        "type": "object",
        "properties": {
          "type": {
            "type": "string",
            "description": "Message Type",
            "example": "SMS",
            "enum": [
              "SMS",
              "Email",
              "WhatsApp",
              "GMB",
              "IG",
              "FB",
              "Custom",
              "WebChat",
              "Live_Chat",
              "Call"
            ]
          },
          "attachments": {
            "description": "Array of attachments",
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "message": {
            "type": "string",
            "description": "Message Body"
          },
          "conversationId": {
            "type": "string",
            "description": "Conversation Id",
            "example": "ve9EPM428h8vShlRW1KT"
          },
          "contactId": {
            "type": "string",
            "description": "Contact Id",
            "example": "ve9EPM428h8vShlRW1KT"
          },
          "conversationProviderId": {
            "type": "string",
            "description": "Conversation Provider Id",
            "example": "61d6d1f9cdac7612faf80753"
          },
          "html": {
            "type": "string",
            "description": "HTML Body of Email"
          },
          "subject": {
            "type": "string",
            "description": "Subject of the Email"
          },
          "emailFrom": {
            "type": "string",
            "description": "Email address to send from. This field is associated with the contact record and cannot be dynamically changed.",
            "example": "sender@company.com"
          },
          "emailTo": {
            "type": "string",
            "description": "Recipient email address. This field is associated with the contact record and cannot be dynamically changed."
          },
          "emailCc": {
            "description": "List of email address to CC",
            "example": [
              "john1@doe.com",
              "john2@doe.com"
            ],
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "emailBcc": {
            "description": "List of email address to BCC",
            "example": [
              "john1@doe.com",
              "john2@doe.com"
            ],
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "emailMessageId": {
            "type": "string",
            "description": "Send the email message id for which this email should be threaded. This is for replying to a specific email"
          },
          "altId": {
            "type": "string",
            "description": "external mail provider's message id",
            "example": "61d6d1f9cdac7612faf80753"
          },
          "direction": {
            "type": "object",
            "description": "Message direction, if required can be set manually, default is outbound",
            "default": "outbound",
            "example": [
              "outbound",
              "inbound"
            ]
          },
          "date": {
            "format": "date-time",
            "type": "string",
            "description": "Date of the inbound message"
          },
          "call": {
            "description": "Phone call dialer and receiver information",
            "allOf": [
              {
                "type": "object",
                "properties": {
                  "to": {
                    "type": "string",
                    "description": "Phone number of the receiver",
                    "example": "+15037081210"
                  },
                  "from": {
                    "type": "string",
                    "description": "Phone number of the dialer",
                    "example": "+15037081210"
                  },
                  "status": {
                    "type": "string",
                    "description": "Call status",
                    "example": "completed",
                    "enum": [
                      "pending",
                      "completed",
                      "answered",
                      "busy",
                      "no-answer",
                      "failed",
                      "canceled",
                      "voicemail"
                    ]
                  }
                },
                "title": "CallDataDTO"
              }
            ]
          }
        },
        "required": [
          "type",
          "conversationProviderId"
        ],
        "title": "ProcessMessageBodyDto"
      },
      "ProcessMessageResponseDto": {
        "type": "object",
        "properties": {
          "success": {
            "type": "boolean"
          },
          "conversationId": {
            "type": "string",
            "description": "Conversation ID.",
            "example": "ABC12h2F6uBrIkfXYazb"
          },
          "messageId": {
            "type": "string",
            "description": "This is the main Message ID",
            "example": "t22c6DQcTDf3MjRhwf77"
          },
          "message": {
            "type": "string"
          },
          "contactId": {
            "type": "string"
          },
          "dateAdded": {
            "format": "date-time",
            "type": "string"
          },
          "emailMessageId": {
            "type": "string"
          }
        },
        "required": [
          "success",
          "conversationId",
          "messageId",
          "message"
        ],
        "title": "ProcessMessageResponseDto"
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
  "type": "SMS",
  "attachments": [],
  "conversationId": "ve9EPM428h8vShlRW1KT",
  "contactId": "ve9EPM428h8vShlRW1KT",
  "conversationProviderId": "61d6d1f9cdac7612faf80753",
  "emailFrom": "sender@company.com",
  "emailCc": [
    "john1@doe.com",
    "john2@doe.com"
  ],
  "emailBcc": [
    "john1@doe.com",
    "john2@doe.com"
  ],
  "altId": "61d6d1f9cdac7612faf80753",
  "direction": [
    "outbound",
    "inbound"
  ],
  "call": {
    "to": "+15037081210",
    "from": "+15037081210",
    "status": "completed"
  }
};

const response = await ghl.conversations.addAnInboundMessage(body);
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

body = {
    "type": "SMS",
    "attachments": [],
    "conversationId": "ve9EPM428h8vShlRW1KT",
    "contactId": "ve9EPM428h8vShlRW1KT",
    "conversationProviderId": "61d6d1f9cdac7612faf80753",
    "emailFrom": "sender@company.com",
    "emailCc": [
        "john1@doe.com",
        "john2@doe.com"
    ],
    "emailBcc": [
        "john1@doe.com",
        "john2@doe.com"
    ],
    "altId": "61d6d1f9cdac7612faf80753",
    "direction": [
        "outbound",
        "inbound"
    ],
    "call": {
        "to": "+15037081210",
        "from": "+15037081210",
        "status": "completed"
    }
}

response = await client.conversations.add_an_inbound_message(body=body)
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
    'type' => 'SMS',
    'attachments' => [],
    'conversationId' => 've9EPM428h8vShlRW1KT',
    'contactId' => 've9EPM428h8vShlRW1KT',
    'conversationProviderId' => '61d6d1f9cdac7612faf80753',
    'emailFrom' => 'sender@company.com',
    'emailCc' => [
        'john1@doe.com',
        'john2@doe.com'
    ],
    'emailBcc' => [
        'john1@doe.com',
        'john2@doe.com'
    ],
    'altId' => '61d6d1f9cdac7612faf80753',
    'direction' => [
        'outbound',
        'inbound'
    ],
    'call' => [
        'to' => '+15037081210',
        'from' => '+15037081210',
        'status' => 'completed'
    ]
];

$response = $ghl->conversations->addAnInboundMessage($body);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X POST 'https://services.leadconnectorhq.com/conversations/messages/inbound' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "type": "SMS",
  "attachments": [],
  "conversationId": "ve9EPM428h8vShlRW1KT",
  "contactId": "ve9EPM428h8vShlRW1KT",
  "conversationProviderId": "61d6d1f9cdac7612faf80753",
  "emailFrom": "sender@company.com",
  "emailCc": [
    "john1@doe.com",
    "john2@doe.com"
  ],
  "emailBcc": [
    "john1@doe.com",
    "john2@doe.com"
  ],
  "altId": "61d6d1f9cdac7612faf80753",
  "direction": [
    "outbound",
    "inbound"
  ],
  "call": {
    "to": "+15037081210",
    "from": "+15037081210",
    "status": "completed"
  }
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
      "type": "SMS",
      "attachments": [],
      "conversationId": "ve9EPM428h8vShlRW1KT",
      "contactId": "ve9EPM428h8vShlRW1KT",
      "conversationProviderId": "61d6d1f9cdac7612faf80753",
      "emailFrom": "sender@company.com",
      "emailCc": [
        "john1@doe.com",
        "john2@doe.com"
      ],
      "emailBcc": [
        "john1@doe.com",
        "john2@doe.com"
      ],
      "altId": "61d6d1f9cdac7612faf80753",
      "direction": [
        "outbound",
        "inbound"
      ],
      "call": {
        "to": "+15037081210",
        "from": "+15037081210",
        "status": "completed"
      }
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/conversations/messages/inbound', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/conversations/messages/inbound"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "type": "SMS",
    "attachments": [],
    "conversationId": "ve9EPM428h8vShlRW1KT",
    "contactId": "ve9EPM428h8vShlRW1KT",
    "conversationProviderId": "61d6d1f9cdac7612faf80753",
    "emailFrom": "sender@company.com",
    "emailCc": [
        "john1@doe.com",
        "john2@doe.com"
    ],
    "emailBcc": [
        "john1@doe.com",
        "john2@doe.com"
    ],
    "altId": "61d6d1f9cdac7612faf80753",
    "direction": [
        "outbound",
        "inbound"
    ],
    "call": {
        "to": "+15037081210",
        "from": "+15037081210",
        "status": "completed"
    }
}

response = requests.post(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/conversations/messages/inbound',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'POST',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "type": "SMS",
  "attachments": [],
  "conversationId": "ve9EPM428h8vShlRW1KT",
  "contactId": "ve9EPM428h8vShlRW1KT",
  "conversationProviderId": "61d6d1f9cdac7612faf80753",
  "emailFrom": "sender@company.com",
  "emailCc": [
    "john1@doe.com",
    "john2@doe.com"
  ],
  "emailBcc": [
    "john1@doe.com",
    "john2@doe.com"
  ],
  "altId": "61d6d1f9cdac7612faf80753",
  "direction": [
    "outbound",
    "inbound"
  ],
  "call": {
    "to": "+15037081210",
    "from": "+15037081210",
    "status": "completed"
  }
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .post("https://services.leadconnectorhq.com/conversations/messages/inbound")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"type\":\"SMS\",\"attachments\":[],\"conversationId\":\"ve9EPM428h8vShlRW1KT\",\"contactId\":\"ve9EPM428h8vShlRW1KT\",\"conversationProviderId\":\"61d6d1f9cdac7612faf80753\",\"emailFrom\":\"sender@company.com\",\"emailCc\":[\"john1@doe.com\",\"john2@doe.com\"],\"emailBcc\":[\"john1@doe.com\",\"john2@doe.com\"],\"altId\":\"61d6d1f9cdac7612faf80753\",\"direction\":[\"outbound\",\"inbound\"],\"call\":{\"to\":\"+15037081210\",\"from\":\"+15037081210\",\"status\":\"completed\"}}")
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
  url := "https://services.leadconnectorhq.com/conversations/messages/inbound"
  payload := strings.NewReader(`{
  "type": "SMS",
  "attachments": [],
  "conversationId": "ve9EPM428h8vShlRW1KT",
  "contactId": "ve9EPM428h8vShlRW1KT",
  "conversationProviderId": "61d6d1f9cdac7612faf80753",
  "emailFrom": "sender@company.com",
  "emailCc": [
    "john1@doe.com",
    "john2@doe.com"
  ],
  "emailBcc": [
    "john1@doe.com",
    "john2@doe.com"
  ],
  "altId": "61d6d1f9cdac7612faf80753",
  "direction": [
    "outbound",
    "inbound"
  ],
  "call": {
    "to": "+15037081210",
    "from": "+15037081210",
    "status": "completed"
  }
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

url = URI("https://services.leadconnectorhq.com/conversations/messages/inbound")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Post.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "type": "SMS",
  "attachments": [],
  "conversationId": "ve9EPM428h8vShlRW1KT",
  "contactId": "ve9EPM428h8vShlRW1KT",
  "conversationProviderId": "61d6d1f9cdac7612faf80753",
  "emailFrom": "sender@company.com",
  "emailCc": [
    "john1@doe.com",
    "john2@doe.com"
  ],
  "emailBcc": [
    "john1@doe.com",
    "john2@doe.com"
  ],
  "altId": "61d6d1f9cdac7612faf80753",
  "direction": [
    "outbound",
    "inbound"
  ],
  "call": {
    "to": "+15037081210",
    "from": "+15037081210",
    "status": "completed"
  }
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
  "type": "SMS",
  "attachments": [],
  "conversationId": "ve9EPM428h8vShlRW1KT",
  "contactId": "ve9EPM428h8vShlRW1KT",
  "conversationProviderId": "61d6d1f9cdac7612faf80753",
  "emailFrom": "sender@company.com",
  "emailCc": [
    "john1@doe.com",
    "john2@doe.com"
  ],
  "emailBcc": [
    "john1@doe.com",
    "john2@doe.com"
  ],
  "altId": "61d6d1f9cdac7612faf80753",
  "direction": [
    "outbound",
    "inbound"
  ],
  "call": {
    "to": "+15037081210",
    "from": "+15037081210",
    "status": "completed"
  }
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/conversations/messages/inbound' -Method 'POST' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
