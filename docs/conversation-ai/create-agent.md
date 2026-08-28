# Create an Agent

POST https://services.leadconnectorhq.com/conversation-ai/agents

Creates a new AI agent for the location. The agent will be created with the specified configuration including name, role, actions, and behavior settings.

## Authentication

**Scopes:** conversation-ai.write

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
    "/conversation-ai/agents": {
      "post": {
        "summary": "Create an Agent",
        "operationId": "createAnAgent",
        "description": "Creates a new AI agent for the location. The agent will be created with the specified configuration including name, role, actions, and behavior settings.",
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
                "$ref": "#/components/schemas/CreateEmployeeDto"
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
                  "$ref": "#/components/schemas/EmployeeResponseDTO"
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
              "conversation-ai.write"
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
      "CreateEmployeeDto": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "example": "John Doe",
            "description": "Name of the agent."
          },
          "businessName": {
            "type": "string",
            "example": "Tech Corp",
            "description": "Name of the business the agent represents."
          },
          "mode": {
            "type": "string",
            "enum": [
              "off",
              "suggestive",
              "auto-pilot"
            ],
            "example": "auto-pilot",
            "default": "off",
            "description": "Mode of operation - OFF, SUGGESTIVE, or AUTO_PILOT"
          },
          "channels": {
            "type": "array",
            "example": [
              "SMS",
              "Live_Chat",
              "WhatsApp"
            ],
            "description": "Communication channels the agent can operate on",
            "items": {
              "type": "string",
              "enum": [
                "IG",
                "FB",
                "SMS",
                "WebChat",
                "WhatsApp",
                "Live_Chat"
              ]
            }
          },
          "isPrimary": {
            "type": "boolean",
            "example": true,
            "default": false,
            "description": "Indicates if this agent is a primary agent."
          },
          "waitTime": {
            "type": "number",
            "example": 2,
            "default": 2,
            "description": "Wait time before agent responds (max 5 for minutes, 300 for seconds)"
          },
          "waitTimeUnit": {
            "type": "string",
            "enum": [
              "minutes",
              "seconds"
            ],
            "example": "seconds",
            "default": "seconds",
            "description": "Unit for wait time - SECONDS or MINUTES"
          },
          "sleepEnabled": {
            "type": "boolean",
            "example": false,
            "default": false,
            "description": "Indicates if sleep functionality is enabled.",
            "deprecated": true
          },
          "sleepTime": {
            "type": "number",
            "example": 2,
            "description": "Duration of sleep period (required if sleepEnabled is true). Set to null for indefinite sleep. (max 2880 for minutes, 172800 for seconds, 48 for hours)"
          },
          "sleepTimeUnit": {
            "type": "string",
            "enum": [
              "hours",
              "minutes",
              "seconds"
            ],
            "example": "hours",
            "description": "Unit of sleep time - HOURS, MINUTES, or SECONDS (required if sleepEnabled is true). Set to null for indefinite sleep."
          },
          "personality": {
            "type": "string",
            "example": "Friendly and helpful",
            "description": "Personality traits of the agent."
          },
          "goal": {
            "type": "string",
            "example": "Assist customers with inquiries.",
            "description": "The goal of the agent."
          },
          "instructions": {
            "type": "string",
            "example": "Provide  customer service.",
            "description": "Instructions for the agent."
          },
          "autoPilotMaxMessages": {
            "type": "number",
            "example": 75,
            "default": 75,
            "description": "Maximum number of messages in auto-pilot mode before requiring human intervention. (max: 100, min: 1)"
          },
          "knowledgeBaseIds": {
            "description": "Array of knowledge base IDs associated with this agent.",
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "respondToImages": {
            "type": "boolean",
            "example": true,
            "default": false,
            "description": "Allow agent to respond to images"
          },
          "respondToAudio": {
            "type": "boolean",
            "example": true,
            "default": false,
            "description": "Allow agent to respond to audio"
          },
          "sleepOnManualMessage": {
            "type": "boolean",
            "example": false,
            "description": "Enable sleep when a manual outbound message is sent."
          },
          "sleepOnWorkflowMessage": {
            "type": "boolean",
            "example": false,
            "description": "Enable sleep when a workflow outbound message is sent."
          }
        },
        "required": [
          "name",
          "personality",
          "goal",
          "instructions"
        ],
        "title": "CreateEmployeeDto"
      },
      "EmployeeResponseDTO": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "example": "emp_123",
            "description": "Unique identifier for the agent."
          },
          "name": {
            "type": "string",
            "example": "John Doe",
            "description": "Name of the agent."
          },
          "businessName": {
            "type": "string",
            "example": "Tech Corp",
            "description": "Name of the business the agent represents."
          },
          "mode": {
            "type": "string",
            "enum": [
              "off",
              "suggestive",
              "auto-pilot"
            ],
            "example": "auto-pilot",
            "description": "Current operating mode of the agent."
          },
          "channels": {
            "type": "array",
            "example": [
              "SMS",
              "Live_Chat"
            ],
            "description": "Communication channels the agent operates on.",
            "items": {
              "type": "string",
              "enum": [
                "IG",
                "FB",
                "SMS",
                "WebChat",
                "WhatsApp",
                "Live_Chat"
              ]
            }
          },
          "waitTime": {
            "type": "number",
            "example": 30,
            "description": "Wait time before agent responds."
          },
          "waitTimeUnit": {
            "type": "string",
            "enum": [
              "minutes",
              "seconds"
            ],
            "example": "seconds",
            "description": "Unit for wait time."
          },
          "sleepEnabled": {
            "type": "boolean",
            "example": false,
            "description": "Indicates if sleep functionality is enabled.",
            "deprecated": true
          },
          "sleepTime": {
            "type": "number",
            "example": 2,
            "description": "Duration of sleep period."
          },
          "sleepTimeUnit": {
            "type": "string",
            "enum": [
              "hours",
              "minutes",
              "seconds"
            ],
            "example": "hours",
            "description": "Unit of sleep time."
          },
          "actions": {
            "description": "List of actions associated with this agent.",
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string",
                  "example": "actionId123",
                  "description": "Unique identifier for the action."
                },
                "type": {
                  "type": "string",
                  "example": "triggerWorkflow",
                  "description": "type of action.",
                  "enum": [
                    "triggerWorkflow",
                    "updateContactField",
                    "appointmentBooking",
                    "stopBot",
                    "humanHandOver",
                    "advancedFollowup",
                    "transferBot"
                  ]
                }
              },
              "required": [
                "id",
                "type"
              ],
              "title": "ActionsIdDto"
            }
          },
          "isPrimary": {
            "type": "boolean",
            "example": false,
            "description": "Indicates if this agent is a primary agent."
          },
          "autoPilotMaxMessages": {
            "type": "number",
            "example": 25,
            "description": "Maximum number of messages in auto-pilot mode before requiring human intervention."
          },
          "goal": {
            "type": "string",
            "example": "Assist customers with inquiries",
            "description": "The goal of the agent."
          },
          "personality": {
            "type": "string",
            "example": "Friendly and helpful",
            "description": "Personality traits of the agent."
          },
          "instructions": {
            "type": "string",
            "example": "Provide excellent customer service",
            "description": "Instructions for the agent."
          },
          "knowledgeBaseIds": {
            "example": [
              "kb_123",
              "kb_456"
            ],
            "description": "Array of knowledge base IDs associated with this agent.",
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "sleepOnManualMessage": {
            "type": "boolean",
            "example": false,
            "description": "Whether the bot sleeps on manual outbound messages."
          },
          "sleepOnWorkflowMessage": {
            "type": "boolean",
            "example": false,
            "description": "Whether the bot sleeps on workflow outbound messages."
          }
        },
        "required": [
          "id",
          "name",
          "mode",
          "channels",
          "waitTime",
          "waitTimeUnit",
          "sleepEnabled",
          "actions",
          "isPrimary",
          "autoPilotMaxMessages"
        ],
        "title": "EmployeeResponseDTO"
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

## Code Examples

**cURL**

```bash
curl -L -X POST 'https://services.leadconnectorhq.com/conversation-ai/agents' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "name": "John Doe",
  "businessName": "Tech Corp",
  "mode": "auto-pilot",
  "channels": [
    "SMS",
    "Live_Chat",
    "WhatsApp"
  ],
  "isPrimary": true,
  "waitTime": 2,
  "waitTimeUnit": "seconds",
  "sleepEnabled": false,
  "sleepTime": 2,
  "sleepTimeUnit": "hours",
  "personality": "Friendly and helpful",
  "goal": "Assist customers with inquiries.",
  "instructions": "Provide  customer service.",
  "autoPilotMaxMessages": 75,
  "knowledgeBaseIds": [],
  "respondToImages": true,
  "respondToAudio": true,
  "sleepOnManualMessage": false,
  "sleepOnWorkflowMessage": false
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
      "name": "John Doe",
      "businessName": "Tech Corp",
      "mode": "auto-pilot",
      "channels": [
        "SMS",
        "Live_Chat",
        "WhatsApp"
      ],
      "isPrimary": true,
      "waitTime": 2,
      "waitTimeUnit": "seconds",
      "sleepEnabled": false,
      "sleepTime": 2,
      "sleepTimeUnit": "hours",
      "personality": "Friendly and helpful",
      "goal": "Assist customers with inquiries.",
      "instructions": "Provide  customer service.",
      "autoPilotMaxMessages": 75,
      "knowledgeBaseIds": [],
      "respondToImages": true,
      "respondToAudio": true,
      "sleepOnManualMessage": false,
      "sleepOnWorkflowMessage": false
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/conversation-ai/agents', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/conversation-ai/agents"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "name": "John Doe",
    "businessName": "Tech Corp",
    "mode": "auto-pilot",
    "channels": [
        "SMS",
        "Live_Chat",
        "WhatsApp"
    ],
    "isPrimary": true,
    "waitTime": 2,
    "waitTimeUnit": "seconds",
    "sleepEnabled": false,
    "sleepTime": 2,
    "sleepTimeUnit": "hours",
    "personality": "Friendly and helpful",
    "goal": "Assist customers with inquiries.",
    "instructions": "Provide  customer service.",
    "autoPilotMaxMessages": 75,
    "knowledgeBaseIds": [],
    "respondToImages": true,
    "respondToAudio": true,
    "sleepOnManualMessage": false,
    "sleepOnWorkflowMessage": false
}

response = requests.post(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/conversation-ai/agents',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'POST',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "name": "John Doe",
  "businessName": "Tech Corp",
  "mode": "auto-pilot",
  "channels": [
    "SMS",
    "Live_Chat",
    "WhatsApp"
  ],
  "isPrimary": true,
  "waitTime": 2,
  "waitTimeUnit": "seconds",
  "sleepEnabled": false,
  "sleepTime": 2,
  "sleepTimeUnit": "hours",
  "personality": "Friendly and helpful",
  "goal": "Assist customers with inquiries.",
  "instructions": "Provide  customer service.",
  "autoPilotMaxMessages": 75,
  "knowledgeBaseIds": [],
  "respondToImages": true,
  "respondToAudio": true,
  "sleepOnManualMessage": false,
  "sleepOnWorkflowMessage": false
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .post("https://services.leadconnectorhq.com/conversation-ai/agents")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"name\":\"John Doe\",\"businessName\":\"Tech Corp\",\"mode\":\"auto-pilot\",\"channels\":[\"SMS\",\"Live_Chat\",\"WhatsApp\"],\"isPrimary\":true,\"waitTime\":2,\"waitTimeUnit\":\"seconds\",\"sleepEnabled\":false,\"sleepTime\":2,\"sleepTimeUnit\":\"hours\",\"personality\":\"Friendly and helpful\",\"goal\":\"Assist customers with inquiries.\",\"instructions\":\"Provide  customer service.\",\"autoPilotMaxMessages\":75,\"knowledgeBaseIds\":[],\"respondToImages\":true,\"respondToAudio\":true,\"sleepOnManualMessage\":false,\"sleepOnWorkflowMessage\":false}")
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
  url := "https://services.leadconnectorhq.com/conversation-ai/agents"
  payload := strings.NewReader(`{
  "name": "John Doe",
  "businessName": "Tech Corp",
  "mode": "auto-pilot",
  "channels": [
    "SMS",
    "Live_Chat",
    "WhatsApp"
  ],
  "isPrimary": true,
  "waitTime": 2,
  "waitTimeUnit": "seconds",
  "sleepEnabled": false,
  "sleepTime": 2,
  "sleepTimeUnit": "hours",
  "personality": "Friendly and helpful",
  "goal": "Assist customers with inquiries.",
  "instructions": "Provide  customer service.",
  "autoPilotMaxMessages": 75,
  "knowledgeBaseIds": [],
  "respondToImages": true,
  "respondToAudio": true,
  "sleepOnManualMessage": false,
  "sleepOnWorkflowMessage": false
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

url = URI("https://services.leadconnectorhq.com/conversation-ai/agents")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Post.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "name": "John Doe",
  "businessName": "Tech Corp",
  "mode": "auto-pilot",
  "channels": [
    "SMS",
    "Live_Chat",
    "WhatsApp"
  ],
  "isPrimary": true,
  "waitTime": 2,
  "waitTimeUnit": "seconds",
  "sleepEnabled": false,
  "sleepTime": 2,
  "sleepTimeUnit": "hours",
  "personality": "Friendly and helpful",
  "goal": "Assist customers with inquiries.",
  "instructions": "Provide  customer service.",
  "autoPilotMaxMessages": 75,
  "knowledgeBaseIds": [],
  "respondToImages": true,
  "respondToAudio": true,
  "sleepOnManualMessage": false,
  "sleepOnWorkflowMessage": false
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
  "name": "John Doe",
  "businessName": "Tech Corp",
  "mode": "auto-pilot",
  "channels": [
    "SMS",
    "Live_Chat",
    "WhatsApp"
  ],
  "isPrimary": true,
  "waitTime": 2,
  "waitTimeUnit": "seconds",
  "sleepEnabled": false,
  "sleepTime": 2,
  "sleepTimeUnit": "hours",
  "personality": "Friendly and helpful",
  "goal": "Assist customers with inquiries.",
  "instructions": "Provide  customer service.",
  "autoPilotMaxMessages": 75,
  "knowledgeBaseIds": [],
  "respondToImages": true,
  "respondToAudio": true,
  "sleepOnManualMessage": false,
  "sleepOnWorkflowMessage": false
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/conversation-ai/agents' -Method 'POST' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
