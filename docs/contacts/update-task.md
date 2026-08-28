# Update Task

PUT https://services.leadconnectorhq.com/contacts/{contactId}/tasks/{taskId}

Update Task

## Authentication

**Scopes:** contacts.write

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
| `contactId` | string | Yes | Contact Id |
| `taskId` | string | Yes | Task Id |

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
    "/contacts/{contactId}/tasks/{taskId}": {
      "put": {
        "summary": "Update Task",
        "operationId": "updateTask",
        "description": "Update Task",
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
            }
          },
          {
            "name": "contactId",
            "required": true,
            "in": "path",
            "description": "Contact Id",
            "schema": {
              "type": "string",
              "example": "ve9EPM428h8vShlRW1KT"
            }
          },
          {
            "name": "taskId",
            "required": true,
            "in": "path",
            "description": "Task Id",
            "schema": {
              "type": "string",
              "example": "ocQHyuzHvysMo5N5VsXc"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/UpdateTaskBody"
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
                  "$ref": "#/components/schemas/TaskByIsSuccessfulResponseDto"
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
              "contacts.write"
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
      "UpdateTaskBody": {
        "type": "object",
        "properties": {
          "title": {
            "type": "string",
            "description": "Title of the task",
            "example": "First Task"
          },
          "body": {
            "type": "string",
            "description": "Body or description of the task",
            "example": "loram ipsum"
          },
          "dueDate": {
            "type": "string",
            "description": "Due date of the task (ISO 8601 format)",
            "example": "2020-10-25T11:00:00Z"
          },
          "completed": {
            "type": "boolean",
            "description": "Whether the task is completed",
            "example": true
          },
          "assignedTo": {
            "type": "string",
            "description": "User Id to whom the task is assigned",
            "example": "hxHGVRb1YJUscrCB8eXK"
          }
        },
        "title": "UpdateTaskBody"
      },
      "TaskByIsSuccessfulResponseDto": {
        "type": "object",
        "properties": {
          "task": {
            "description": "Task details",
            "example": {
              "id": "lJpzYrWdpkC2hX6t2yue",
              "title": "test",
              "body": "testing",
              "assignedTo": "tesTUcmRxWrjqzJS8EjkxNK",
              "dueDate": "2021-07-08T02:30:00.000Z",
              "completed": true,
              "contactId": "lJpzYrWdpkC2hX6t2yue"
            },
            "allOf": [
              {
                "type": "object",
                "properties": {
                  "id": {
                    "type": "string",
                    "description": "Unique identifier of the task",
                    "example": "lJpzYrWdpkC2hX6t2yue"
                  },
                  "title": {
                    "type": "string",
                    "description": "Title of the task",
                    "example": "test"
                  },
                  "body": {
                    "type": "string",
                    "description": "Body or description of the task",
                    "example": "testing"
                  },
                  "assignedTo": {
                    "type": "string",
                    "description": "User Id to whom the task is assigned",
                    "example": "tesTUcmRxWrjqzJS8EjkxNKting"
                  },
                  "dueDate": {
                    "type": "string",
                    "description": "Due date of the task (ISO 8601 format)",
                    "example": "2021-07-08T02:30:00.000Z"
                  },
                  "completed": {
                    "type": "boolean",
                    "description": "Whether the task is completed",
                    "example": true
                  },
                  "contactId": {
                    "type": "string",
                    "description": "Contact Id associated with the task",
                    "example": "lJpzYrWdpkC2hX6t2yue"
                  }
                },
                "title": "TaskSchema"
              }
            ]
          }
        },
        "title": "TaskByIsSuccessfulResponseDto"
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
  "title": "First Task",
  "body": "loram ipsum",
  "dueDate": "2020-10-25T11:00:00Z",
  "completed": true,
  "assignedTo": "hxHGVRb1YJUscrCB8eXK"
};

const response = await ghl.contacts.updateTask('<CONTACTID>', '<TASKID>', body);
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

body = {
    "title": "First Task",
    "body": "loram ipsum",
    "dueDate": "2020-10-25T11:00:00Z",
    "completed": true,
    "assignedTo": "hxHGVRb1YJUscrCB8eXK"
}

response = await client.contacts.update_task('<CONTACTID>', '<TASKID>', body=body)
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
    'title' => 'First Task',
    'body' => 'loram ipsum',
    'dueDate' => '2020-10-25T11:00:00Z',
    'completed' => true,
    'assignedTo' => 'hxHGVRb1YJUscrCB8eXK'
];

$response = $ghl->contacts->updateTask('<CONTACTID>', '<TASKID>', $body);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X PUT 'https://services.leadconnectorhq.com/contacts/<contactId>/tasks/<taskId>' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "title": "First Task",
  "body": "loram ipsum",
  "dueDate": "2020-10-25T11:00:00Z",
  "completed": true,
  "assignedTo": "hxHGVRb1YJUscrCB8eXK"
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
      "title": "First Task",
      "body": "loram ipsum",
      "dueDate": "2020-10-25T11:00:00Z",
      "completed": true,
      "assignedTo": "hxHGVRb1YJUscrCB8eXK"
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/contacts/<contactId>/tasks/<taskId>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/contacts/{contactId}/tasks/{taskId}"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "title": "First Task",
    "body": "loram ipsum",
    "dueDate": "2020-10-25T11:00:00Z",
    "completed": true,
    "assignedTo": "hxHGVRb1YJUscrCB8eXK"
}

response = requests.put(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/contacts/<contactId>/tasks/<taskId>',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'PUT',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "title": "First Task",
  "body": "loram ipsum",
  "dueDate": "2020-10-25T11:00:00Z",
  "completed": true,
  "assignedTo": "hxHGVRb1YJUscrCB8eXK"
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .put("https://services.leadconnectorhq.com/contacts/<contactId>/tasks/<taskId>")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"title\":\"First Task\",\"body\":\"loram ipsum\",\"dueDate\":\"2020-10-25T11:00:00Z\",\"completed\":true,\"assignedTo\":\"hxHGVRb1YJUscrCB8eXK\"}")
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
  url := "https://services.leadconnectorhq.com/contacts/<contactId>/tasks/<taskId>"
  payload := strings.NewReader(`{
  "title": "First Task",
  "body": "loram ipsum",
  "dueDate": "2020-10-25T11:00:00Z",
  "completed": true,
  "assignedTo": "hxHGVRb1YJUscrCB8eXK"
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

url = URI("https://services.leadconnectorhq.com/contacts/<contactId>/tasks/<taskId>")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Put.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "title": "First Task",
  "body": "loram ipsum",
  "dueDate": "2020-10-25T11:00:00Z",
  "completed": true,
  "assignedTo": "hxHGVRb1YJUscrCB8eXK"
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
  "title": "First Task",
  "body": "loram ipsum",
  "dueDate": "2020-10-25T11:00:00Z",
  "completed": true,
  "assignedTo": "hxHGVRb1YJUscrCB8eXK"
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/contacts/<contactId>/tasks/<taskId>' -Method 'PUT' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
