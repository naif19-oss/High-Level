# Create new integration

POST https://services.leadconnectorhq.com/payments/custom-provider/provider

API to create a new association for an app and location

## Authentication

**Scopes:** payments/custom-provider.write

**Auth Methods:** OAuth Access Token, Private Integration Token

**Token Types:** Sub-Account Token

## Parameters

### Header Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `Version` | string | Yes | API Version |

### Query Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `locationId` | string | Yes | Location id |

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
    "/payments/custom-provider/provider": {
      "post": {
        "summary": "Create new integration",
        "operationId": "createNewIntegration",
        "description": "API to create a new association for an app and location",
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
            "name": "locationId",
            "required": true,
            "in": "query",
            "description": "Location id",
            "schema": {
              "example": "Lk3nlfk4lxlelVEwcW",
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/CreateCustomProvidersDto"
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
                  "$ref": "#/components/schemas/CreateCustomProvidersResponseSchema"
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
            "Location-Access": [
              "payments/custom-provider.write"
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
      "CreateCustomProvidersDto": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "description": "The name of the custom provider",
            "example": "Company Paypal Integration"
          },
          "description": {
            "type": "string",
            "description": "Description of payment gateway. Shown on the payments integrations page as subtext",
            "example": "This payment gateway supports payments in India via UPI, Net banking, cards and wallets."
          },
          "paymentsUrl": {
            "type": "string",
            "description": "This url will be loaded in iFrame to start a payment session.",
            "example": "https://testpayment.paypal.com"
          },
          "queryUrl": {
            "type": "string",
            "description": "The url used for querying payments related events. Ex. verify, refund, subscription etc.",
            "example": "https://testsubscription.paypal.com"
          },
          "imageUrl": {
            "type": "string",
            "description": "Public image url for logo of the payment gateway displayed on the payments integrations page.",
            "example": "https://testsubscription.paypal.com"
          },
          "supportsSubscriptionSchedule": {
            "type": "boolean",
            "description": "Whether the config supports subscription schedule or not. true represents config supports subscription schedule",
            "example": true
          }
        },
        "required": [
          "name",
          "description",
          "paymentsUrl",
          "queryUrl",
          "imageUrl",
          "supportsSubscriptionSchedule"
        ],
        "title": "CreateCustomProvidersDto"
      },
      "CreateCustomProvidersResponseSchema": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "description": "The name of the custom provider",
            "example": "Company Paypal Integration"
          },
          "description": {
            "type": "string",
            "description": "Description of payment gateway. Shown on the payments integrations page as subtext",
            "example": "This payment gateway supports payments in India via UPI, Net banking, cards and wallets."
          },
          "paymentsUrl": {
            "type": "string",
            "description": "This url will be loaded in iFrame to start a payment session.",
            "example": "https://testpayment.paypal.com"
          },
          "queryUrl": {
            "type": "string",
            "description": "The url used for querying payments related events. Ex. verify, refund, subscription etc.",
            "example": "https://testsubscription.paypal.com"
          },
          "imageUrl": {
            "type": "string",
            "description": "Public image url for logo of the payment gateway displayed on the payments integrations page.",
            "example": "https://testsubscription.paypal.com"
          },
          "_id": {
            "type": "string",
            "description": "The unique identifier for the custom provider.",
            "example": "662a44ad19a2a44d3cd9d749"
          },
          "locationId": {
            "type": "string",
            "description": "Location id",
            "example": "Lk3nlfk4lxlelVEwcW"
          },
          "marketplaceAppId": {
            "type": "string",
            "description": "The application id of marketplace",
            "example": "65f0b217a05c774da7f1efa5"
          },
          "paymentProvider": {
            "type": "object",
            "description": "Payment provider details.",
            "example": "{ live: { liveMode: true }, test: { liveMode: false, apiKey: \"y5ZQxryRFXZHvUJZdLXXXXXX\", publishableKey: \"rzp_test_zPRoVMLOa0A9wo\" }}"
          },
          "deleted": {
            "type": "boolean",
            "description": "Whether the config is deleted or not. true represents config is deleted",
            "example": true
          },
          "createdAt": {
            "format": "date-time",
            "type": "string",
            "description": "The creation timestamp of the custom provider.",
            "example": "2023-11-20T10:23:36.515Z"
          },
          "updatedAt": {
            "format": "date-time",
            "type": "string",
            "description": "The last update timestamp of the custom provider.",
            "example": "2024-01-23T09:57:04.846Z"
          },
          "traceId": {
            "type": "string",
            "description": "Trace id of the custom provider.",
            "example": "302d2cf4-1ba0-4bf5-bc3b-f8fa76fda58a"
          }
        },
        "required": [
          "name",
          "description",
          "paymentsUrl",
          "queryUrl",
          "imageUrl",
          "_id",
          "locationId",
          "marketplaceAppId",
          "deleted",
          "createdAt",
          "updatedAt"
        ],
        "title": "CreateCustomProvidersResponseSchema"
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
  "name": "Company Paypal Integration",
  "description": "This payment gateway supports payments in India via UPI, Net banking, cards and wallets.",
  "paymentsUrl": "https://testpayment.paypal.com",
  "queryUrl": "https://testsubscription.paypal.com",
  "imageUrl": "https://testsubscription.paypal.com",
  "supportsSubscriptionSchedule": true
};

const response = await ghl.payments.createNewIntegration({ locationId: '<LOCATIONID>' }, body);
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

body = {
    "name": "Company Paypal Integration",
    "description": "This payment gateway supports payments in India via UPI, Net banking, cards and wallets.",
    "paymentsUrl": "https://testpayment.paypal.com",
    "queryUrl": "https://testsubscription.paypal.com",
    "imageUrl": "https://testsubscription.paypal.com",
    "supportsSubscriptionSchedule": true
}

response = await client.payments.create_new_integration(locationId='<LOCATIONID>', body=body)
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
    'name' => 'Company Paypal Integration',
    'description' => 'This payment gateway supports payments in India via UPI, Net banking, cards and wallets.',
    'paymentsUrl' => 'https://testpayment.paypal.com',
    'queryUrl' => 'https://testsubscription.paypal.com',
    'imageUrl' => 'https://testsubscription.paypal.com',
    'supportsSubscriptionSchedule' => true
];

$response = $ghl->payments->createNewIntegration(['locationId' => '<LOCATIONID>'], $body);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X POST 'https://services.leadconnectorhq.com/payments/custom-provider/provider?locationId=<LOCATIONID>' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "name": "Company Paypal Integration",
  "description": "This payment gateway supports payments in India via UPI, Net banking, cards and wallets.",
  "paymentsUrl": "https://testpayment.paypal.com",
  "queryUrl": "https://testsubscription.paypal.com",
  "imageUrl": "https://testsubscription.paypal.com",
  "supportsSubscriptionSchedule": true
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
      "name": "Company Paypal Integration",
      "description": "This payment gateway supports payments in India via UPI, Net banking, cards and wallets.",
      "paymentsUrl": "https://testpayment.paypal.com",
      "queryUrl": "https://testsubscription.paypal.com",
      "imageUrl": "https://testsubscription.paypal.com",
      "supportsSubscriptionSchedule": true
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/payments/custom-provider/provider?locationId=<LOCATIONID>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/payments/custom-provider/provider"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

params = {
    "locationId": "<LOCATIONID>"
}

payload = {
    "name": "Company Paypal Integration",
    "description": "This payment gateway supports payments in India via UPI, Net banking, cards and wallets.",
    "paymentsUrl": "https://testpayment.paypal.com",
    "queryUrl": "https://testsubscription.paypal.com",
    "imageUrl": "https://testsubscription.paypal.com",
    "supportsSubscriptionSchedule": true
}

response = requests.post(url, params=params, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/payments/custom-provider/provider?locationId=<LOCATIONID>',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'POST',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "name": "Company Paypal Integration",
  "description": "This payment gateway supports payments in India via UPI, Net banking, cards and wallets.",
  "paymentsUrl": "https://testpayment.paypal.com",
  "queryUrl": "https://testsubscription.paypal.com",
  "imageUrl": "https://testsubscription.paypal.com",
  "supportsSubscriptionSchedule": true
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .post("https://services.leadconnectorhq.com/payments/custom-provider/provider?locationId=<LOCATIONID>")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"name\":\"Company Paypal Integration\",\"description\":\"This payment gateway supports payments in India via UPI, Net banking, cards and wallets.\",\"paymentsUrl\":\"https://testpayment.paypal.com\",\"queryUrl\":\"https://testsubscription.paypal.com\",\"imageUrl\":\"https://testsubscription.paypal.com\",\"supportsSubscriptionSchedule\":true}")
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
  url := "https://services.leadconnectorhq.com/payments/custom-provider/provider?locationId=<LOCATIONID>"
  payload := strings.NewReader(`{
  "name": "Company Paypal Integration",
  "description": "This payment gateway supports payments in India via UPI, Net banking, cards and wallets.",
  "paymentsUrl": "https://testpayment.paypal.com",
  "queryUrl": "https://testsubscription.paypal.com",
  "imageUrl": "https://testsubscription.paypal.com",
  "supportsSubscriptionSchedule": true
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

url = URI("https://services.leadconnectorhq.com/payments/custom-provider/provider?locationId=<LOCATIONID>")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Post.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "name": "Company Paypal Integration",
  "description": "This payment gateway supports payments in India via UPI, Net banking, cards and wallets.",
  "paymentsUrl": "https://testpayment.paypal.com",
  "queryUrl": "https://testsubscription.paypal.com",
  "imageUrl": "https://testsubscription.paypal.com",
  "supportsSubscriptionSchedule": true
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
  "name": "Company Paypal Integration",
  "description": "This payment gateway supports payments in India via UPI, Net banking, cards and wallets.",
  "paymentsUrl": "https://testpayment.paypal.com",
  "queryUrl": "https://testsubscription.paypal.com",
  "imageUrl": "https://testsubscription.paypal.com",
  "supportsSubscriptionSchedule": true
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/payments/custom-provider/provider?locationId=<LOCATIONID>' -Method 'POST' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
