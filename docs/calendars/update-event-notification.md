# Update notification

PUT https://services.leadconnectorhq.com/calendars/{calendarId}/notifications/{notificationId}

Update Event notification by id

## Authentication

**Scopes:** calendars/events.write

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
| `calendarId` | string | Yes | Calendar ID |
| `notificationId` | string | Yes | Notification ID |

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
    "/calendars/{calendarId}/notifications/{notificationId}": {
      "put": {
        "summary": "Update notification",
        "operationId": "updateNotification",
        "description": "Update Event notification by id",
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
            "name": "calendarId",
            "required": true,
            "in": "path",
            "schema": {
              "type": "string",
              "example": "ocQHyuzHvysMo5N5VsXc"
            },
            "description": "Calendar ID"
          },
          {
            "name": "notificationId",
            "required": true,
            "in": "path",
            "schema": {
              "type": "string",
              "example": "ocQHyuzHvysMo5N5VsXc"
            },
            "description": "Notification ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/UpdateCalendarNotificationsDTO"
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
                  "$ref": "#/components/schemas/CalendarNotificationDeleteResponseDTO"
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
              "calendars/events.write"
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
      "UpdateCalendarNotificationsDTO": {
        "type": "object",
        "properties": {
          "receiverType": {
            "type": "string",
            "description": "Notification recipient type",
            "enum": [
              "contact",
              "guest",
              "assignedUser",
              "emails",
              "phoneNumbers",
              "business"
            ],
            "example": "user"
          },
          "additionalEmailIds": {
            "description": "Additional email addresses to receive notifications.",
            "example": [
              "example1@email.com",
              "example2@email.com"
            ],
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "additionalPhoneNumbers": {
            "description": "Additional phone numbers to receive notifications.",
            "example": [
              "+919876744444",
              "+919876744445"
            ],
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "selectedUsers": {
            "description": "Selected users for in-App and business email notifications. Supports user IDs and special keyword \"sub_account_admin\"",
            "example": [
              "userId1",
              "userId2",
              "sub_account_admin"
            ],
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "channel": {
            "type": "string",
            "description": "Notification channel",
            "enum": [
              "email",
              "inApp",
              "sms",
              "whatsapp"
            ],
            "example": "email"
          },
          "notificationType": {
            "type": "string",
            "description": "Notification type",
            "enum": [
              "booked",
              "confirmation",
              "cancellation",
              "reminder",
              "followup",
              "reschedule"
            ],
            "example": "confirmation"
          },
          "isActive": {
            "type": "boolean",
            "description": "Is the notification active",
            "default": true,
            "example": true
          },
          "deleted": {
            "type": "boolean",
            "description": "Marks the notification as deleted (soft delete)",
            "default": false,
            "example": false
          },
          "templateId": {
            "type": "string",
            "description": "Template ID for email notification",
            "example": "MwPcayliwcdoUFzvbTok"
          },
          "body": {
            "type": "string",
            "description": "Body  for email notification. Not necessary for in-App notification",
            "example": "Your appointment has been confirmed."
          },
          "subject": {
            "type": "string",
            "description": "Subject  for email notification. Not necessary for in-App notification",
            "example": "Appointment Confirmation"
          },
          "afterTime": {
            "description": "Specifies the time after which the follow-up notification should be sent. This is not required for other notification types.",
            "example": [
              {
                "timeOffset": 1,
                "unit": "hours"
              }
            ],
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "timeOffset": {
                  "type": "number",
                  "description": "Time offset value for the notification schedule",
                  "example": 1
                },
                "unit": {
                  "type": "string",
                  "description": "Unit of time for the offset",
                  "example": "hours"
                }
              },
              "title": "SchedulesDTO"
            }
          },
          "beforeTime": {
            "description": "Specifies the time before which the reminder notification should be sent. This is not required for other notification types.",
            "example": [
              {
                "timeOffset": 1,
                "unit": "hours"
              }
            ],
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "timeOffset": {
                  "type": "number",
                  "description": "Time offset value for the notification schedule",
                  "example": 1
                },
                "unit": {
                  "type": "string",
                  "description": "Unit of time for the offset",
                  "example": "hours"
                }
              },
              "title": "SchedulesDTO"
            }
          },
          "fromAddress": {
            "type": "string",
            "description": "From address for email notification",
            "example": "notifications@example.com"
          },
          "fromNumber": {
            "type": "string",
            "description": "from number for sms notification",
            "example": "+15551234567"
          },
          "fromName": {
            "type": "string",
            "description": "From name for email/sms notification",
            "example": "Acme Scheduling"
          }
        },
        "title": "UpdateCalendarNotificationsDTO"
      },
      "CalendarNotificationDeleteResponseDTO": {
        "type": "object",
        "properties": {
          "message": {
            "type": "string",
            "description": "Result of delete/update operation",
            "example": "Notification deleted successfully"
          }
        },
        "required": [
          "message"
        ],
        "title": "CalendarNotificationDeleteResponseDTO"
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
  "receiverType": "user",
  "additionalEmailIds": [
    "example1@email.com",
    "example2@email.com"
  ],
  "additionalPhoneNumbers": [
    "+919876744444",
    "+919876744445"
  ],
  "selectedUsers": [
    "userId1",
    "userId2",
    "sub_account_admin"
  ],
  "channel": "email",
  "notificationType": "confirmation",
  "isActive": true,
  "deleted": false,
  "templateId": "MwPcayliwcdoUFzvbTok",
  "body": "Your appointment has been confirmed.",
  "subject": "Appointment Confirmation",
  "afterTime": [
    {
      "timeOffset": 1,
      "unit": "hours"
    }
  ],
  "beforeTime": [
    {
      "timeOffset": 1,
      "unit": "hours"
    }
  ],
  "fromAddress": "notifications@example.com",
  "fromNumber": "+15551234567",
  "fromName": "Acme Scheduling"
};

const response = await ghl.calendars.updateNotification('<CALENDARID>', '<NOTIFICATIONID>', body);
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

body = {
    "receiverType": "user",
    "additionalEmailIds": [
        "example1@email.com",
        "example2@email.com"
    ],
    "additionalPhoneNumbers": [
        "+919876744444",
        "+919876744445"
    ],
    "selectedUsers": [
        "userId1",
        "userId2",
        "sub_account_admin"
    ],
    "channel": "email",
    "notificationType": "confirmation",
    "isActive": true,
    "deleted": false,
    "templateId": "MwPcayliwcdoUFzvbTok",
    "body": "Your appointment has been confirmed.",
    "subject": "Appointment Confirmation",
    "afterTime": [
        {
            "timeOffset": 1,
            "unit": "hours"
        }
    ],
    "beforeTime": [
        {
            "timeOffset": 1,
            "unit": "hours"
        }
    ],
    "fromAddress": "notifications@example.com",
    "fromNumber": "+15551234567",
    "fromName": "Acme Scheduling"
}

response = await client.calendars.update_notification('<CALENDARID>', '<NOTIFICATIONID>', body=body)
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
    'receiverType' => 'user',
    'additionalEmailIds' => [
        'example1@email.com',
        'example2@email.com'
    ],
    'additionalPhoneNumbers' => [
        '+919876744444',
        '+919876744445'
    ],
    'selectedUsers' => [
        'userId1',
        'userId2',
        'sub_account_admin'
    ],
    'channel' => 'email',
    'notificationType' => 'confirmation',
    'isActive' => true,
    'deleted' => false,
    'templateId' => 'MwPcayliwcdoUFzvbTok',
    'body' => 'Your appointment has been confirmed.',
    'subject' => 'Appointment Confirmation',
    'afterTime' => [
        [
            'timeOffset' => 1,
            'unit' => 'hours'
        ]
    ],
    'beforeTime' => [
        [
            'timeOffset' => 1,
            'unit' => 'hours'
        ]
    ],
    'fromAddress' => 'notifications@example.com',
    'fromNumber' => '+15551234567',
    'fromName' => 'Acme Scheduling'
];

$response = $ghl->calendars->updateNotification('<CALENDARID>', '<NOTIFICATIONID>', $body);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X PUT 'https://services.leadconnectorhq.com/calendars/<calendarId>/notifications/<notificationId>' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "receiverType": "user",
  "additionalEmailIds": [
    "example1@email.com",
    "example2@email.com"
  ],
  "additionalPhoneNumbers": [
    "+919876744444",
    "+919876744445"
  ],
  "selectedUsers": [
    "userId1",
    "userId2",
    "sub_account_admin"
  ],
  "channel": "email",
  "notificationType": "confirmation",
  "isActive": true,
  "deleted": false,
  "templateId": "MwPcayliwcdoUFzvbTok",
  "body": "Your appointment has been confirmed.",
  "subject": "Appointment Confirmation",
  "afterTime": [
    {
      "timeOffset": 1,
      "unit": "hours"
    }
  ],
  "beforeTime": [
    {
      "timeOffset": 1,
      "unit": "hours"
    }
  ],
  "fromAddress": "notifications@example.com",
  "fromNumber": "+15551234567",
  "fromName": "Acme Scheduling"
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
      "receiverType": "user",
      "additionalEmailIds": [
        "example1@email.com",
        "example2@email.com"
      ],
      "additionalPhoneNumbers": [
        "+919876744444",
        "+919876744445"
      ],
      "selectedUsers": [
        "userId1",
        "userId2",
        "sub_account_admin"
      ],
      "channel": "email",
      "notificationType": "confirmation",
      "isActive": true,
      "deleted": false,
      "templateId": "MwPcayliwcdoUFzvbTok",
      "body": "Your appointment has been confirmed.",
      "subject": "Appointment Confirmation",
      "afterTime": [
        {
          "timeOffset": 1,
          "unit": "hours"
        }
      ],
      "beforeTime": [
        {
          "timeOffset": 1,
          "unit": "hours"
        }
      ],
      "fromAddress": "notifications@example.com",
      "fromNumber": "+15551234567",
      "fromName": "Acme Scheduling"
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/calendars/<calendarId>/notifications/<notificationId>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/calendars/{calendarId}/notifications/{notificationId}"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "receiverType": "user",
    "additionalEmailIds": [
        "example1@email.com",
        "example2@email.com"
    ],
    "additionalPhoneNumbers": [
        "+919876744444",
        "+919876744445"
    ],
    "selectedUsers": [
        "userId1",
        "userId2",
        "sub_account_admin"
    ],
    "channel": "email",
    "notificationType": "confirmation",
    "isActive": true,
    "deleted": false,
    "templateId": "MwPcayliwcdoUFzvbTok",
    "body": "Your appointment has been confirmed.",
    "subject": "Appointment Confirmation",
    "afterTime": [
        {
            "timeOffset": 1,
            "unit": "hours"
        }
    ],
    "beforeTime": [
        {
            "timeOffset": 1,
            "unit": "hours"
        }
    ],
    "fromAddress": "notifications@example.com",
    "fromNumber": "+15551234567",
    "fromName": "Acme Scheduling"
}

response = requests.put(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/calendars/<calendarId>/notifications/<notificationId>',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'PUT',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "receiverType": "user",
  "additionalEmailIds": [
    "example1@email.com",
    "example2@email.com"
  ],
  "additionalPhoneNumbers": [
    "+919876744444",
    "+919876744445"
  ],
  "selectedUsers": [
    "userId1",
    "userId2",
    "sub_account_admin"
  ],
  "channel": "email",
  "notificationType": "confirmation",
  "isActive": true,
  "deleted": false,
  "templateId": "MwPcayliwcdoUFzvbTok",
  "body": "Your appointment has been confirmed.",
  "subject": "Appointment Confirmation",
  "afterTime": [
    {
      "timeOffset": 1,
      "unit": "hours"
    }
  ],
  "beforeTime": [
    {
      "timeOffset": 1,
      "unit": "hours"
    }
  ],
  "fromAddress": "notifications@example.com",
  "fromNumber": "+15551234567",
  "fromName": "Acme Scheduling"
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .put("https://services.leadconnectorhq.com/calendars/<calendarId>/notifications/<notificationId>")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"receiverType\":\"user\",\"additionalEmailIds\":[\"example1@email.com\",\"example2@email.com\"],\"additionalPhoneNumbers\":[\"+919876744444\",\"+919876744445\"],\"selectedUsers\":[\"userId1\",\"userId2\",\"sub_account_admin\"],\"channel\":\"email\",\"notificationType\":\"confirmation\",\"isActive\":true,\"deleted\":false,\"templateId\":\"MwPcayliwcdoUFzvbTok\",\"body\":\"Your appointment has been confirmed.\",\"subject\":\"Appointment Confirmation\",\"afterTime\":[{\"timeOffset\":1,\"unit\":\"hours\"}],\"beforeTime\":[{\"timeOffset\":1,\"unit\":\"hours\"}],\"fromAddress\":\"notifications@example.com\",\"fromNumber\":\"+15551234567\",\"fromName\":\"Acme Scheduling\"}")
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
  url := "https://services.leadconnectorhq.com/calendars/<calendarId>/notifications/<notificationId>"
  payload := strings.NewReader(`{
  "receiverType": "user",
  "additionalEmailIds": [
    "example1@email.com",
    "example2@email.com"
  ],
  "additionalPhoneNumbers": [
    "+919876744444",
    "+919876744445"
  ],
  "selectedUsers": [
    "userId1",
    "userId2",
    "sub_account_admin"
  ],
  "channel": "email",
  "notificationType": "confirmation",
  "isActive": true,
  "deleted": false,
  "templateId": "MwPcayliwcdoUFzvbTok",
  "body": "Your appointment has been confirmed.",
  "subject": "Appointment Confirmation",
  "afterTime": [
    {
      "timeOffset": 1,
      "unit": "hours"
    }
  ],
  "beforeTime": [
    {
      "timeOffset": 1,
      "unit": "hours"
    }
  ],
  "fromAddress": "notifications@example.com",
  "fromNumber": "+15551234567",
  "fromName": "Acme Scheduling"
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

url = URI("https://services.leadconnectorhq.com/calendars/<calendarId>/notifications/<notificationId>")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Put.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "receiverType": "user",
  "additionalEmailIds": [
    "example1@email.com",
    "example2@email.com"
  ],
  "additionalPhoneNumbers": [
    "+919876744444",
    "+919876744445"
  ],
  "selectedUsers": [
    "userId1",
    "userId2",
    "sub_account_admin"
  ],
  "channel": "email",
  "notificationType": "confirmation",
  "isActive": true,
  "deleted": false,
  "templateId": "MwPcayliwcdoUFzvbTok",
  "body": "Your appointment has been confirmed.",
  "subject": "Appointment Confirmation",
  "afterTime": [
    {
      "timeOffset": 1,
      "unit": "hours"
    }
  ],
  "beforeTime": [
    {
      "timeOffset": 1,
      "unit": "hours"
    }
  ],
  "fromAddress": "notifications@example.com",
  "fromNumber": "+15551234567",
  "fromName": "Acme Scheduling"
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
  "receiverType": "user",
  "additionalEmailIds": [
    "example1@email.com",
    "example2@email.com"
  ],
  "additionalPhoneNumbers": [
    "+919876744444",
    "+919876744445"
  ],
  "selectedUsers": [
    "userId1",
    "userId2",
    "sub_account_admin"
  ],
  "channel": "email",
  "notificationType": "confirmation",
  "isActive": true,
  "deleted": false,
  "templateId": "MwPcayliwcdoUFzvbTok",
  "body": "Your appointment has been confirmed.",
  "subject": "Appointment Confirmation",
  "afterTime": [
    {
      "timeOffset": 1,
      "unit": "hours"
    }
  ],
  "beforeTime": [
    {
      "timeOffset": 1,
      "unit": "hours"
    }
  ],
  "fromAddress": "notifications@example.com",
  "fromNumber": "+15551234567",
  "fromName": "Acme Scheduling"
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/calendars/<calendarId>/notifications/<notificationId>' -Method 'PUT' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
