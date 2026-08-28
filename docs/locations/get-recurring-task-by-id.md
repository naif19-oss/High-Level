# Get Recurring Task By Id

GET https://services.leadconnectorhq.com/locations/{locationId}/recurring-tasks/{id}

Get Recurring Task By Id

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
| `id` | string | Yes | Recurring Task Id |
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
    "/locations/{locationId}/recurring-tasks/{id}": {
      "get": {
        "summary": "Get Recurring Task By Id",
        "operationId": "getRecurringTaskById",
        "description": "Get Recurring Task By Id",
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
            "name": "id",
            "required": true,
            "in": "path",
            "description": "Recurring Task Id",
            "schema": {
              "example": "sx6wyHhbFdRXh302Lunr",
              "type": "string"
            }
          },
          {
            "name": "locationId",
            "required": true,
            "in": "path",
            "description": "Location Id",
            "schema": {
              "example": "sx6wyHhbFdRXh302Lunr",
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
                  "$ref": "#/components/schemas/RecurringTaskSingleResponseDTO"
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
      "RecurringTaskSingleResponseDTO": {
        "type": "object",
        "properties": {
          "recurringTask": {
            "description": "Recurring Tasks",
            "allOf": [
              {
                "type": "object",
                "properties": {
                  "id": {
                    "type": "string",
                    "example": "sx6wyHhbFdRXh302Lunr",
                    "description": "Recurring Task Id"
                  },
                  "title": {
                    "type": "string",
                    "example": "Task Name",
                    "description": "Name of the task"
                  },
                  "description": {
                    "type": "string",
                    "example": "Task Description",
                    "description": "Description of the task"
                  },
                  "locationId": {
                    "type": "string",
                    "example": "sx6wyHhbFdRXh302Lunr",
                    "description": "Location Id"
                  },
                  "updatedAt": {
                    "type": "string",
                    "example": "2021-04-15T10:00:00.000Z",
                    "description": "Updated At"
                  },
                  "createdAt": {
                    "type": "string",
                    "example": "2021-04-15T10:00:00.000Z",
                    "description": "Created At"
                  },
                  "rruleOptions": {
                    "example": {
                      "createTaskIfOverDue": false,
                      "interval": 1,
                      "intervalType": "hourly",
                      "startDate": "2024-10-29T12:34:03.000Z",
                      "dueAfterSeconds": 600,
                      "count": 550
                    },
                    "description": "Recurring rules",
                    "allOf": [
                      {
                        "type": "object",
                        "properties": {
                          "intervalType": {
                            "type": "string",
                            "enum": [
                              "yearly",
                              "monthly",
                              "weekly",
                              "daily",
                              "hourly"
                            ],
                            "example": "monthly"
                          },
                          "interval": {
                            "type": "number",
                            "example": 2
                          },
                          "startDate": {
                            "type": "string",
                            "example": "2021-09-30T00:00:00.000Z",
                            "description": "Start Date"
                          },
                          "endDate": {
                            "type": "string",
                            "example": "2021-09-30T00:00:00.000Z",
                            "description": "End Date"
                          },
                          "dayOfMonth": {
                            "type": "number",
                            "description": "1, 2, 3, ..., 27, 31",
                            "example": 15
                          },
                          "dayOfWeek": {
                            "type": "string",
                            "enum": [
                              "MO",
                              "TU",
                              "WE",
                              "TH",
                              "FR",
                              "SA",
                              "SU"
                            ],
                            "example": "MO"
                          },
                          "monthOfYear": {
                            "type": "number",
                            "description": "1, 2, ....., 11, 12",
                            "example": 1
                          },
                          "count": {
                            "type": "number",
                            "description": "Max number of task executions",
                            "example": 10
                          },
                          "createTaskIfOverDue": {
                            "type": "boolean",
                            "example": true,
                            "description": "Create Task If Over Due"
                          },
                          "dueAfterSeconds": {
                            "type": "number",
                            "example": 23404000,
                            "description": "Due after seconds"
                          }
                        },
                        "required": [
                          "intervalType",
                          "interval",
                          "startDate",
                          "dueAfterSeconds"
                        ],
                        "title": "CustomRRulesOptions"
                      }
                    ]
                  },
                  "totalOccurrence": {
                    "type": "number",
                    "example": 10,
                    "description": "Total Occurrence"
                  },
                  "deleted": {
                    "type": "boolean",
                    "example": false,
                    "description": "Deleted"
                  },
                  "assignedTo": {
                    "type": "string",
                    "example": "sx6wyHhbFdRXh302Lunr",
                    "description": "Assigned To"
                  },
                  "contactId": {
                    "type": "string",
                    "example": "v5cEPM428h8vShlRW1KT",
                    "description": "Contact Id"
                  }
                },
                "required": [
                  "id",
                  "title",
                  "description",
                  "locationId",
                  "updatedAt",
                  "createdAt",
                  "rruleOptions",
                  "totalOccurrence",
                  "deleted"
                ],
                "title": "RecurringTaskResponseDTO"
              }
            ]
          }
        },
        "required": [
          "recurringTask"
        ],
        "title": "RecurringTaskSingleResponseDTO"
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

const response = await ghl.locations.getRecurringTaskById('<ID>', '<LOCATIONID>');
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

response = await client.locations.get_recurring_task_by_id('<ID>', '<LOCATIONID>')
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

$response = $ghl->locations->getRecurringTaskById('<ID>', '<LOCATIONID>');
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X GET 'https://services.leadconnectorhq.com/locations/<locationId>/recurring-tasks/<id>' \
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
  const response = await fetch('https://services.leadconnectorhq.com/locations/<locationId>/recurring-tasks/<id>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/locations/{locationId}/recurring-tasks/{id}"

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
  CURLOPT_URL => 'https://services.leadconnectorhq.com/locations/<locationId>/recurring-tasks/<id>',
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
  .get("https://services.leadconnectorhq.com/locations/<locationId>/recurring-tasks/<id>")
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
  url := "https://services.leadconnectorhq.com/locations/<locationId>/recurring-tasks/<id>"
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

url = URI("https://services.leadconnectorhq.com/locations/<locationId>/recurring-tasks/<id>")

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

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/locations/<locationId>/recurring-tasks/<id>' -Method 'GET' -Headers $headers
$response | ConvertTo-Json
```
