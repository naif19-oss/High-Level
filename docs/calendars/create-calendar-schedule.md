# Create event calendar availability schedule

POST https://services.leadconnectorhq.com/calendars/schedules/event-calendar/{calendarId}

Create a new availability schedule specifically for an event calendar. The calendar ID is provided in the path, and schedule rules and timezone are provided in the request body.

## Authentication

**Scopes:** calendars.write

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
| `calendarId` | string | Yes | Unique identifier of the event calendar |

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
    "/calendars/schedules/event-calendar/{calendarId}": {
      "post": {
        "summary": "Create event calendar availability schedule",
        "operationId": "createEventCalendarAvailabilitySchedule",
        "description": "Create a new availability schedule specifically for an event calendar. The calendar ID is provided in the path, and schedule rules and timezone are provided in the request body.",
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
            "description": "Unique identifier of the event calendar",
            "schema": {
              "example": "WvVX9LpvlBO6K506xLbp",
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/CreateEventCalendarScheduleDTO"
              }
            }
          }
        },
        "responses": {
          "201": {
            "description": "Schedule created successfully for the event calendar",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/EventCalendarScheduleWrapperDTO"
                }
              }
            }
          },
          "400": {
            "description": "Invalid request parameters",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/BadRequestDTO"
                }
              }
            }
          },
          "401": {
            "description": "User not authenticated",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UnauthorizedDTO"
                }
              }
            }
          },
          "404": {
            "description": "Event calendar with the specified ID was not found"
          },
          "422": {
            "description": "Validation errors in schedule rules or conflicting data",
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
              "calendars.write"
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
      "CreateEventCalendarScheduleDTO": {
        "type": "object",
        "properties": {
          "rules": {
            "description": "Schedule rules defining when the schedule is active",
            "example": [
              {
                "type": "wday",
                "day": "monday",
                "intervals": [
                  {
                    "from": "09:00",
                    "to": "17:00"
                  }
                ]
              }
            ],
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "type": {
                  "type": "string",
                  "enum": [
                    "wday",
                    "date"
                  ],
                  "description": "Type of schedule rule - weekday (recurring) or date (specific date)",
                  "example": "wday"
                },
                "intervals": {
                  "description": "Time intervals for the rule (e.g., 9 AM to 5 PM)",
                  "example": [
                    {
                      "from": "09:00",
                      "to": "17:00"
                    }
                  ],
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "from": {
                        "type": "string",
                        "description": "Start time in HH:MM format (24-hour format)",
                        "example": "09:00",
                        "pattern": "^([01]?[0-9]|2[0-3]):[0-5][0-9]$"
                      },
                      "to": {
                        "type": "string",
                        "description": "End time in HH:MM format (24-hour format)",
                        "example": "17:00",
                        "pattern": "^([01]?[0-9]|2[0-3]):[0-5][0-9]$"
                      }
                    },
                    "required": [
                      "from",
                      "to"
                    ],
                    "title": "ScheduleIntervalDTO"
                  }
                },
                "date": {
                  "type": "string",
                  "description": "Specific date in YYYY-MM-DD format (only for date-type rules)",
                  "example": "2023-04-15",
                  "pattern": "^\\d{4}-\\d{2}-\\d{2}$"
                },
                "day": {
                  "type": "string",
                  "enum": [
                    "sunday",
                    "monday",
                    "tuesday",
                    "wednesday",
                    "thursday",
                    "friday",
                    "saturday"
                  ],
                  "description": "Day of week (only for weekday-type rules)",
                  "example": "monday"
                }
              },
              "required": [
                "type",
                "intervals"
              ],
              "title": "ScheduleRuleDTO"
            }
          },
          "timezone": {
            "type": "string",
            "description": "Timezone for the schedule (IANA timezone identifier)",
            "example": "America/New_York",
            "pattern": "^[A-Za-z_]+/[A-Za-z_]+$"
          }
        },
        "required": [
          "rules",
          "timezone"
        ],
        "title": "CreateEventCalendarScheduleDTO"
      },
      "EventCalendarScheduleWrapperDTO": {
        "type": "object",
        "properties": {
          "schedule": {
            "description": "The event calendar schedule",
            "allOf": [
              {
                "type": "object",
                "properties": {
                  "timezone": {
                    "type": "string",
                    "description": "Timezone for the schedule (IANA timezone identifier)",
                    "example": "America/New_York"
                  },
                  "rules": {
                    "description": "Schedule rules defining when the schedule is active",
                    "type": "array",
                    "items": {
                      "type": "object",
                      "properties": {
                        "type": {
                          "type": "string",
                          "enum": [
                            "wday",
                            "date"
                          ],
                          "description": "Type of schedule rule - weekday (recurring) or date (specific date)",
                          "example": "wday"
                        },
                        "intervals": {
                          "description": "Time intervals for the rule (e.g., 9 AM to 5 PM)",
                          "example": [
                            {
                              "from": "09:00",
                              "to": "17:00"
                            }
                          ],
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "from": {
                                "type": "string",
                                "description": "Start time in HH:MM format (24-hour format)",
                                "example": "09:00",
                                "pattern": "^([01]?[0-9]|2[0-3]):[0-5][0-9]$"
                              },
                              "to": {
                                "type": "string",
                                "description": "End time in HH:MM format (24-hour format)",
                                "example": "17:00",
                                "pattern": "^([01]?[0-9]|2[0-3]):[0-5][0-9]$"
                              }
                            },
                            "required": [
                              "from",
                              "to"
                            ],
                            "title": "ScheduleIntervalDTO"
                          }
                        },
                        "date": {
                          "type": "string",
                          "description": "Specific date in YYYY-MM-DD format (only for date-type rules)",
                          "example": "2023-04-15",
                          "pattern": "^\\d{4}-\\d{2}-\\d{2}$"
                        },
                        "day": {
                          "type": "string",
                          "enum": [
                            "sunday",
                            "monday",
                            "tuesday",
                            "wednesday",
                            "thursday",
                            "friday",
                            "saturday"
                          ],
                          "description": "Day of week (only for weekday-type rules)",
                          "example": "monday"
                        }
                      },
                      "required": [
                        "type",
                        "intervals"
                      ],
                      "title": "ScheduleRuleDTO"
                    },
                    "example": [
                      {
                        "type": "weekday",
                        "day": "monday",
                        "intervals": [
                          {
                            "from": "09:00",
                            "to": "17:00"
                          }
                        ]
                      }
                    ]
                  },
                  "calendarId": {
                    "type": "string",
                    "description": "Calendar ID associated with the schedule",
                    "example": "WvVX9LpvlBO6K506xLbp"
                  },
                  "dateAdded": {
                    "type": "string",
                    "description": "Information about who created the schedule",
                    "example": "2023-01-15T10:30:00.000Z"
                  },
                  "dateUpdated": {
                    "type": "string",
                    "description": "Information about who last updated the schedule",
                    "example": "2023-01-20T14:45:00.000Z"
                  }
                },
                "required": [
                  "timezone",
                  "rules",
                  "calendarId"
                ],
                "title": "EventCalendarScheduleResponseDTO"
              }
            ],
            "example": {
              "timezone": "America/New_York",
              "rules": [
                {
                  "type": "weekday",
                  "day": "monday",
                  "intervals": [
                    {
                      "from": "09:00",
                      "to": "17:00"
                    }
                  ]
                }
              ],
              "calendarId": "WvVX9LpvlBO6K506xLbp"
            }
          }
        },
        "required": [
          "schedule"
        ],
        "title": "EventCalendarScheduleWrapperDTO"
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
  "rules": [
    {
      "type": "wday",
      "day": "monday",
      "intervals": [
        {
          "from": "09:00",
          "to": "17:00"
        }
      ]
    }
  ],
  "timezone": "America/New_York"
};

const response = await ghl.calendars.createEventCalendarAvailabilitySchedule('<CALENDARID>', body);
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

body = {
    "rules": [
        {
            "type": "wday",
            "day": "monday",
            "intervals": [
                {
                    "from": "09:00",
                    "to": "17:00"
                }
            ]
        }
    ],
    "timezone": "America/New_York"
}

response = await client.calendars.create_event_calendar_availability_schedule('<CALENDARID>', body=body)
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
    'rules' => [
        [
            'type' => 'wday',
            'day' => 'monday',
            'intervals' => [
                [
                    'from' => '09:00',
                    'to' => '17:00'
                ]
            ]
        ]
    ],
    'timezone' => 'America/New_York'
];

$response = $ghl->calendars->createEventCalendarAvailabilitySchedule('<CALENDARID>', $body);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X POST 'https://services.leadconnectorhq.com/calendars/schedules/event-calendar/<calendarId>' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "rules": [
    {
      "type": "wday",
      "day": "monday",
      "intervals": [
        {
          "from": "09:00",
          "to": "17:00"
        }
      ]
    }
  ],
  "timezone": "America/New_York"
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
      "rules": [
        {
          "type": "wday",
          "day": "monday",
          "intervals": [
            {
              "from": "09:00",
              "to": "17:00"
            }
          ]
        }
      ],
      "timezone": "America/New_York"
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/calendars/schedules/event-calendar/<calendarId>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/calendars/schedules/event-calendar/{calendarId}"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "rules": [
        {
            "type": "wday",
            "day": "monday",
            "intervals": [
                {
                    "from": "09:00",
                    "to": "17:00"
                }
            ]
        }
    ],
    "timezone": "America/New_York"
}

response = requests.post(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/calendars/schedules/event-calendar/<calendarId>',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'POST',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "rules": [
    {
      "type": "wday",
      "day": "monday",
      "intervals": [
        {
          "from": "09:00",
          "to": "17:00"
        }
      ]
    }
  ],
  "timezone": "America/New_York"
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .post("https://services.leadconnectorhq.com/calendars/schedules/event-calendar/<calendarId>")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"rules\":[{\"type\":\"wday\",\"day\":\"monday\",\"intervals\":[{\"from\":\"09:00\",\"to\":\"17:00\"}]}],\"timezone\":\"America/New_York\"}")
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
  url := "https://services.leadconnectorhq.com/calendars/schedules/event-calendar/<calendarId>"
  payload := strings.NewReader(`{
  "rules": [
    {
      "type": "wday",
      "day": "monday",
      "intervals": [
        {
          "from": "09:00",
          "to": "17:00"
        }
      ]
    }
  ],
  "timezone": "America/New_York"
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

url = URI("https://services.leadconnectorhq.com/calendars/schedules/event-calendar/<calendarId>")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Post.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "rules": [
    {
      "type": "wday",
      "day": "monday",
      "intervals": [
        {
          "from": "09:00",
          "to": "17:00"
        }
      ]
    }
  ],
  "timezone": "America/New_York"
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
  "rules": [
    {
      "type": "wday",
      "day": "monday",
      "intervals": [
        {
          "from": "09:00",
          "to": "17:00"
        }
      ]
    }
  ],
  "timezone": "America/New_York"
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/calendars/schedules/event-calendar/<calendarId>' -Method 'POST' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
