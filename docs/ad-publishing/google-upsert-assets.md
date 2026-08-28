# Upsert assets

POST https://services.leadconnectorhq.com/ad-publishing/google/assets

Create or update Google Ads creative assets

## Authentication

**Scopes:** adPublishing.write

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
    "/ad-publishing/google/assets": {
      "post": {
        "summary": "Upsert assets",
        "operationId": "upsertAssets",
        "description": "Create or update Google Ads creative assets",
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
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/UpsertAssetsDTO"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Resource name of the created or updated asset",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GoogleResourceNameDTO"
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
              "adPublishing.write"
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
      "UpsertAssetsDTO": {
        "type": "object",
        "properties": {
          "locationId": {
            "type": "string",
            "description": "Location identifier",
            "example": "loc_abc123"
          },
          "type": {
            "type": "string",
            "description": "Asset type to create or update",
            "example": "CALL",
            "enum": [
              "CALL",
              "SITELINK"
            ]
          },
          "payload": {
            "description": "Asset payload — shape depends on the type field: CallAssetPayload (CALL) or SitelinkAssetPayload (SITELINK)",
            "oneOf": [
              {
                "type": "object",
                "properties": {
                  "phoneNumber": {
                    "type": "string",
                    "description": "Phone number for call ads",
                    "example": "+14155551234"
                  },
                  "countryCode": {
                    "type": "string",
                    "description": "Two-letter ISO country code",
                    "example": "US"
                  },
                  "callConversionAction": {
                    "type": "string",
                    "description": "Call conversion action resource name",
                    "example": "customers/123/conversionActions/456"
                  },
                  "adScheduleTargets": {
                    "description": "Ad schedule targets restricting when the call asset is shown",
                    "example": [
                      {
                        "startMinute": "ZERO",
                        "endMinute": "ZERO",
                        "dayOfWeek": "MONDAY",
                        "startHour": 9,
                        "endHour": 17
                      }
                    ],
                    "type": "array",
                    "items": {
                      "type": "object",
                      "properties": {
                        "startMinute": {
                          "type": "string",
                          "description": "Minute mark the schedule starts at",
                          "example": "ZERO",
                          "enum": [
                            "ZERO",
                            "FIFTEEN",
                            "THIRTY",
                            "FORTY_FIVE"
                          ]
                        },
                        "endMinute": {
                          "type": "string",
                          "description": "Minute mark the schedule ends at",
                          "example": "ZERO",
                          "enum": [
                            "ZERO",
                            "FIFTEEN",
                            "THIRTY",
                            "FORTY_FIVE"
                          ]
                        },
                        "dayOfWeek": {
                          "type": "string",
                          "description": "Day of the week for this schedule",
                          "example": "MONDAY",
                          "enum": [
                            "MONDAY",
                            "TUESDAY",
                            "WEDNESDAY",
                            "THURSDAY",
                            "FRIDAY",
                            "SATURDAY",
                            "SUNDAY"
                          ]
                        },
                        "startHour": {
                          "type": "number",
                          "description": "Start hour in 24h format (0-23)",
                          "example": 9
                        },
                        "endHour": {
                          "type": "number",
                          "description": "End hour in 24h format (0-23)",
                          "example": 17
                        }
                      },
                      "required": [
                        "startMinute",
                        "endMinute",
                        "dayOfWeek",
                        "startHour",
                        "endHour"
                      ],
                      "title": "AdScheduleTargetDTO"
                    }
                  },
                  "resourceName": {
                    "type": "string",
                    "description": "Google Ads resource name for an existing call asset",
                    "example": "customers/123/assets/456"
                  }
                },
                "required": [
                  "phoneNumber",
                  "countryCode"
                ],
                "title": "CallAssetPayloadDTO"
              },
              {
                "type": "object",
                "properties": {
                  "resourceName": {
                    "type": "string",
                    "description": "Google Ads resource name for an existing sitelink asset",
                    "example": "customers/123/assets/456"
                  },
                  "linkText": {
                    "type": "string",
                    "description": "Sitelink display text",
                    "example": "Pricing"
                  },
                  "finalUrls": {
                    "type": "string",
                    "description": "Final landing page URL",
                    "example": "https://example.com/pricing"
                  },
                  "description1": {
                    "type": "string",
                    "description": "First description line",
                    "example": "See our plans and pricing"
                  },
                  "description2": {
                    "type": "string",
                    "description": "Second description line",
                    "example": "Starting at $9/month"
                  },
                  "startDate": {
                    "type": "string",
                    "description": "Start date for the sitelink (YYYY-MM-DD)",
                    "example": "2024-01-01"
                  },
                  "endDate": {
                    "type": "string",
                    "description": "End date for the sitelink (YYYY-MM-DD)",
                    "example": "2024-12-31"
                  },
                  "adScheduleTargets": {
                    "description": "Ad schedule targets restricting when the sitelink is shown",
                    "example": [
                      {
                        "startMinute": "ZERO",
                        "endMinute": "ZERO",
                        "dayOfWeek": "MONDAY",
                        "startHour": 9,
                        "endHour": 17
                      }
                    ],
                    "type": "array",
                    "items": {
                      "type": "object",
                      "properties": {
                        "startMinute": {
                          "type": "string",
                          "description": "Minute mark the schedule starts at",
                          "example": "ZERO",
                          "enum": [
                            "ZERO",
                            "FIFTEEN",
                            "THIRTY",
                            "FORTY_FIVE"
                          ]
                        },
                        "endMinute": {
                          "type": "string",
                          "description": "Minute mark the schedule ends at",
                          "example": "ZERO",
                          "enum": [
                            "ZERO",
                            "FIFTEEN",
                            "THIRTY",
                            "FORTY_FIVE"
                          ]
                        },
                        "dayOfWeek": {
                          "type": "string",
                          "description": "Day of the week for this schedule",
                          "example": "MONDAY",
                          "enum": [
                            "MONDAY",
                            "TUESDAY",
                            "WEDNESDAY",
                            "THURSDAY",
                            "FRIDAY",
                            "SATURDAY",
                            "SUNDAY"
                          ]
                        },
                        "startHour": {
                          "type": "number",
                          "description": "Start hour in 24h format (0-23)",
                          "example": 9
                        },
                        "endHour": {
                          "type": "number",
                          "description": "End hour in 24h format (0-23)",
                          "example": 17
                        }
                      },
                      "required": [
                        "startMinute",
                        "endMinute",
                        "dayOfWeek",
                        "startHour",
                        "endHour"
                      ],
                      "title": "AdScheduleTargetDTO"
                    }
                  }
                },
                "required": [
                  "linkText",
                  "finalUrls"
                ],
                "title": "SitelinkAssetPayloadDTO"
              }
            ],
            "example": {
              "phoneNumber": "+14155551234",
              "countryCode": "US"
            }
          }
        },
        "required": [
          "locationId",
          "type",
          "payload"
        ],
        "title": "UpsertAssetsDTO"
      },
      "GoogleResourceNameDTO": {
        "type": "object",
        "properties": {
          "resourceName": {
            "type": "string",
            "description": "Resource name of the created or updated record",
            "example": "customers/6776452901/conversionActions/7142718149"
          }
        },
        "required": [
          "resourceName"
        ],
        "title": "GoogleResourceNameDTO"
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
curl -L -X POST 'https://services.leadconnectorhq.com/ad-publishing/google/assets' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "locationId": "loc_abc123",
  "type": "CALL",
  "payload": {
    "phoneNumber": "+14155551234",
    "countryCode": "US"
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
      "locationId": "loc_abc123",
      "type": "CALL",
      "payload": {
        "phoneNumber": "+14155551234",
        "countryCode": "US"
      }
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/ad-publishing/google/assets', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/ad-publishing/google/assets"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "locationId": "loc_abc123",
    "type": "CALL",
    "payload": {
        "phoneNumber": "+14155551234",
        "countryCode": "US"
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
  CURLOPT_URL => 'https://services.leadconnectorhq.com/ad-publishing/google/assets',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'POST',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "locationId": "loc_abc123",
  "type": "CALL",
  "payload": {
    "phoneNumber": "+14155551234",
    "countryCode": "US"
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
  .post("https://services.leadconnectorhq.com/ad-publishing/google/assets")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"locationId\":\"loc_abc123\",\"type\":\"CALL\",\"payload\":{\"phoneNumber\":\"+14155551234\",\"countryCode\":\"US\"}}")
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
  url := "https://services.leadconnectorhq.com/ad-publishing/google/assets"
  payload := strings.NewReader(`{
  "locationId": "loc_abc123",
  "type": "CALL",
  "payload": {
    "phoneNumber": "+14155551234",
    "countryCode": "US"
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

url = URI("https://services.leadconnectorhq.com/ad-publishing/google/assets")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Post.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "locationId": "loc_abc123",
  "type": "CALL",
  "payload": {
    "phoneNumber": "+14155551234",
    "countryCode": "US"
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
  "locationId": "loc_abc123",
  "type": "CALL",
  "payload": {
    "phoneNumber": "+14155551234",
    "countryCode": "US"
  }
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/ad-publishing/google/assets' -Method 'POST' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
