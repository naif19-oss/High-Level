# Get Appointments for Contact

GET https://services.leadconnectorhq.com/contacts/{contactId}/appointments

Get Appointments for Contact

## Authentication

**Scopes:** contacts.readonly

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
    "/contacts/{contactId}/appointments": {
      "get": {
        "summary": "Get Appointments for Contact",
        "operationId": "getAppointmentsForContact",
        "description": "Get Appointments for Contact",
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
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GetEventsSuccessfulResponseDto"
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
              "contacts.readonly"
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
      "GetEventsSuccessfulResponseDto": {
        "type": "object",
        "properties": {
          "events": {
            "description": "List of appointments",
            "example": [
              {
                "id": "YS3jaqqeehkR2Is80miy",
                "calendarId": "YlWd2wuCAZQzh2cH1fVZ",
                "status": "booked",
                "title": "Test",
                "assignedUserId": "YlWd2wuCAZQzh2cH1fVZ",
                "notes": "test",
                "startTime": "2021-07-16 11:00:00",
                "endTime": "2021-07-16 11:30:00"
              }
            ],
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "Unique identifier of the appointment",
                  "example": "YS3jaqqeehkR2Is80miy"
                },
                "calendarId": {
                  "type": "string",
                  "description": "Calendar Id associated with the appointment",
                  "example": "YlWd2wuCAZQzh2cH1fVZ"
                },
                "status": {
                  "type": "string",
                  "description": "Status of the appointment",
                  "example": "booked"
                },
                "title": {
                  "type": "string",
                  "description": "Title of the appointment",
                  "example": "Test"
                },
                "assignedUserId": {
                  "type": "string",
                  "description": "User Id assigned to the appointment",
                  "example": "YlWd2wuCAZQzh2cH1fVZ"
                },
                "notes": {
                  "type": "string",
                  "description": "Notes for the appointment",
                  "example": "test"
                },
                "startTime": {
                  "type": "string",
                  "description": "Start time of the appointment",
                  "example": "2021-07-16 11:00:00"
                },
                "endTime": {
                  "type": "string",
                  "description": "End time of the appointment",
                  "example": "2021-07-16 11:30:00"
                },
                "address": {
                  "type": "string",
                  "description": "Address for the appointment",
                  "example": "Address"
                },
                "locationId": {
                  "type": "string",
                  "description": "Location Id of the appointment",
                  "example": "YlWd2wuCAZQzh2cH1fVZ"
                },
                "contactId": {
                  "type": "string",
                  "description": "Contact Id associated with the appointment",
                  "example": "YlWd2wuCAZQzh2cH1fVZ"
                },
                "groupId": {
                  "type": "string",
                  "description": "Group Id of the appointment",
                  "example": "YlWd2wuCAZQzh2cH1fVZ"
                },
                "appointmentStatus": {
                  "type": "string",
                  "description": "Appointment status",
                  "example": "booked"
                },
                "users": {
                  "description": "List of user Ids assigned to the appointment",
                  "example": [
                    "YlWd2wuCAZQzh2cH1fVZ",
                    "YlWd2wuCAZQzh2cH1fVZ"
                  ],
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "dateAdded": {
                  "type": "string",
                  "description": "Date the appointment was created",
                  "example": "2021-07-16 11:00:00"
                },
                "dateUpdated": {
                  "type": "string",
                  "description": "Date the appointment was last updated",
                  "example": "2021-07-16 11:30:00"
                },
                "assignedResources": {
                  "description": "List of resource Ids assigned to the appointment",
                  "example": [
                    "YlWd2wuCAZQzh2cH1fVZ",
                    "YlWd2wuCAZQzh2cH1fVZ"
                  ],
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              },
              "title": "GetEventSchema"
            }
          }
        },
        "title": "GetEventsSuccessfulResponseDto"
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

const response = await ghl.contacts.getAppointmentsForContact('<CONTACTID>');
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

response = await client.contacts.get_appointments_for_contact('<CONTACTID>')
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

$response = $ghl->contacts->getAppointmentsForContact('<CONTACTID>');
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X GET 'https://services.leadconnectorhq.com/contacts/<contactId>/appointments' \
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
  const response = await fetch('https://services.leadconnectorhq.com/contacts/<contactId>/appointments', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/contacts/{contactId}/appointments"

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
  CURLOPT_URL => 'https://services.leadconnectorhq.com/contacts/<contactId>/appointments',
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
  .get("https://services.leadconnectorhq.com/contacts/<contactId>/appointments")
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
  url := "https://services.leadconnectorhq.com/contacts/<contactId>/appointments"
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

url = URI("https://services.leadconnectorhq.com/contacts/<contactId>/appointments")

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

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/contacts/<contactId>/appointments' -Method 'GET' -Headers $headers
$response | ConvertTo-Json
```
