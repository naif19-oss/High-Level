# Update Service Location

PUT https://services.leadconnectorhq.com/calendars/services/locations/{serviceLocationId}

Update an existing service location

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
| `serviceLocationId` | string | Yes | Unique Service Location ID |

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
    "/calendars/services/locations/{serviceLocationId}": {
      "put": {
        "summary": "Update Service Location",
        "operationId": "updateServiceLocation",
        "description": "Update an existing service location",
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
            "name": "serviceLocationId",
            "required": true,
            "in": "path",
            "description": "Unique Service Location ID",
            "schema": {
              "example": "IkqiJlXJ7o9h61tCHHod",
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/UpdateServiceLocationDTO"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Service location updated successfully",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ServiceLocationResponseDTO"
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
            "description": "User not authenticated",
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
      "UpdateServiceLocationDTO": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "description": "Location name",
            "example": "California Location"
          },
          "slug": {
            "type": "string",
            "description": "Updated URL-friendly slug identifier",
            "example": "midtown-wellness-therapy-studio"
          },
          "phone": {
            "type": "string",
            "description": "Updated contact phone number",
            "example": "+1-212-555-0199"
          },
          "address": {
            "type": "string",
            "description": "Use a full street address when locationType is offline. Use a user-facing label when locationType is ask_booker.",
            "example": "789 5th Avenue, Floor 5, New York, NY 10022"
          },
          "coverImage": {
            "type": "string",
            "description": "Updated URL of the cover image",
            "example": "https://storage.example.com/locations/midtown-wellness-studio/cover-v2.jpg"
          },
          "locationType": {
            "type": "string",
            "description": "Location type",
            "example": "offline",
            "enum": [
              "offline",
              "ask_booker"
            ]
          }
        },
        "title": "UpdateServiceLocationDTO"
      },
      "ServiceLocationResponseDTO": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "description": "Service Location ID",
            "example": "65e5f6dfacf123513228d384"
          },
          "locationId": {
            "type": "string",
            "description": "Location ID",
            "example": "0007BWpSzSwfiuSl0tR2"
          },
          "name": {
            "type": "string",
            "description": "Location name",
            "example": "Downtown Wellness Center"
          },
          "slug": {
            "type": "string",
            "description": "Unique URL-friendly identifier for the service location",
            "example": "downtown-wellness-center"
          },
          "isActive": {
            "type": "boolean",
            "description": "Whether location is active",
            "example": true,
            "default": true
          },
          "isPrivate": {
            "type": "boolean",
            "description": "Whether location is private (not shown publicly)",
            "example": false,
            "default": false
          },
          "coverImage": {
            "type": "string",
            "description": "URL of the cover image displayed for this location",
            "example": "https://storage.example.com/locations/downtown-wellness-center/cover.jpg"
          },
          "locationType": {
            "type": "string",
            "description": "Location type",
            "example": "offline",
            "enum": [
              "offline",
              "ask_booker"
            ]
          },
          "address": {
            "type": "string",
            "description": "Use a full street address when locationType is offline. Use a user-facing label when locationType is ask_booker.",
            "example": "456 Market Street, Suite 200, San Francisco, CA 94105"
          },
          "phone": {
            "type": "string",
            "description": "Contact phone number for the service location",
            "example": "+1-415-555-0198"
          }
        },
        "required": [
          "id",
          "locationId",
          "name",
          "slug"
        ],
        "title": "ServiceLocationResponseDTO"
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
  "name": "California Location",
  "slug": "midtown-wellness-therapy-studio",
  "phone": "+1-212-555-0199",
  "address": "789 5th Avenue, Floor 5, New York, NY 10022",
  "coverImage": "https://storage.example.com/locations/midtown-wellness-studio/cover-v2.jpg",
  "locationType": "offline"
};

const response = await ghl.calendars.updateServiceLocation('<SERVICELOCATIONID>', body);
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

body = {
    "name": "California Location",
    "slug": "midtown-wellness-therapy-studio",
    "phone": "+1-212-555-0199",
    "address": "789 5th Avenue, Floor 5, New York, NY 10022",
    "coverImage": "https://storage.example.com/locations/midtown-wellness-studio/cover-v2.jpg",
    "locationType": "offline"
}

response = await client.calendars.update_service_location('<SERVICELOCATIONID>', body=body)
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
    'name' => 'California Location',
    'slug' => 'midtown-wellness-therapy-studio',
    'phone' => '+1-212-555-0199',
    'address' => '789 5th Avenue, Floor 5, New York, NY 10022',
    'coverImage' => 'https://storage.example.com/locations/midtown-wellness-studio/cover-v2.jpg',
    'locationType' => 'offline'
];

$response = $ghl->calendars->updateServiceLocation('<SERVICELOCATIONID>', $body);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X PUT 'https://services.leadconnectorhq.com/calendars/services/locations/<serviceLocationId>' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "name": "California Location",
  "slug": "midtown-wellness-therapy-studio",
  "phone": "+1-212-555-0199",
  "address": "789 5th Avenue, Floor 5, New York, NY 10022",
  "coverImage": "https://storage.example.com/locations/midtown-wellness-studio/cover-v2.jpg",
  "locationType": "offline"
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
      "name": "California Location",
      "slug": "midtown-wellness-therapy-studio",
      "phone": "+1-212-555-0199",
      "address": "789 5th Avenue, Floor 5, New York, NY 10022",
      "coverImage": "https://storage.example.com/locations/midtown-wellness-studio/cover-v2.jpg",
      "locationType": "offline"
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/calendars/services/locations/<serviceLocationId>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/calendars/services/locations/{serviceLocationId}"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "name": "California Location",
    "slug": "midtown-wellness-therapy-studio",
    "phone": "+1-212-555-0199",
    "address": "789 5th Avenue, Floor 5, New York, NY 10022",
    "coverImage": "https://storage.example.com/locations/midtown-wellness-studio/cover-v2.jpg",
    "locationType": "offline"
}

response = requests.put(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/calendars/services/locations/<serviceLocationId>',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'PUT',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "name": "California Location",
  "slug": "midtown-wellness-therapy-studio",
  "phone": "+1-212-555-0199",
  "address": "789 5th Avenue, Floor 5, New York, NY 10022",
  "coverImage": "https://storage.example.com/locations/midtown-wellness-studio/cover-v2.jpg",
  "locationType": "offline"
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .put("https://services.leadconnectorhq.com/calendars/services/locations/<serviceLocationId>")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"name\":\"California Location\",\"slug\":\"midtown-wellness-therapy-studio\",\"phone\":\"+1-212-555-0199\",\"address\":\"789 5th Avenue, Floor 5, New York, NY 10022\",\"coverImage\":\"https://storage.example.com/locations/midtown-wellness-studio/cover-v2.jpg\",\"locationType\":\"offline\"}")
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
  url := "https://services.leadconnectorhq.com/calendars/services/locations/<serviceLocationId>"
  payload := strings.NewReader(`{
  "name": "California Location",
  "slug": "midtown-wellness-therapy-studio",
  "phone": "+1-212-555-0199",
  "address": "789 5th Avenue, Floor 5, New York, NY 10022",
  "coverImage": "https://storage.example.com/locations/midtown-wellness-studio/cover-v2.jpg",
  "locationType": "offline"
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

url = URI("https://services.leadconnectorhq.com/calendars/services/locations/<serviceLocationId>")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Put.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "name": "California Location",
  "slug": "midtown-wellness-therapy-studio",
  "phone": "+1-212-555-0199",
  "address": "789 5th Avenue, Floor 5, New York, NY 10022",
  "coverImage": "https://storage.example.com/locations/midtown-wellness-studio/cover-v2.jpg",
  "locationType": "offline"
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
  "name": "California Location",
  "slug": "midtown-wellness-therapy-studio",
  "phone": "+1-212-555-0199",
  "address": "789 5th Avenue, Floor 5, New York, NY 10022",
  "coverImage": "https://storage.example.com/locations/midtown-wellness-studio/cover-v2.jpg",
  "locationType": "offline"
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/calendars/services/locations/<serviceLocationId>' -Method 'PUT' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
