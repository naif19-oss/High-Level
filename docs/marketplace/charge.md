# Create a new wallet charge

POST https://services.leadconnectorhq.com/marketplace/billing/charges

Create a new wallet charge

## Authentication

**Scopes:** charges.write

**Auth Methods:** OAuth Access Token, Private Integration Token

**Token Types:** Sub-Account Token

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
    "/marketplace/billing/charges": {
      "post": {
        "summary": "Create a new wallet charge",
        "operationId": "createANewWalletCharge",
        "description": "Create a new wallet charge",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/RaiseChargeBodyDTO"
              }
            }
          }
        },
        "responses": {
          "201": {
            "description": "Charge created successfully",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CreateANewWalletChargeResponse"
                }
              }
            }
          },
          "400": {
            "description": "Bad request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CreateANewWalletChargeError400"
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
            "Location-Access-Only": [
              "charges.write"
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
      "RaiseChargeBodyDTO": {
        "type": "object",
        "properties": {
          "appId": {
            "type": "string",
            "description": "App ID of the App",
            "example": "6578278e879ad2646715ba9c"
          },
          "meterId": {
            "type": "string",
            "description": "Billing Meter ID (you can find this on your app's pricing page)",
            "example": "680b97022b4a34420f5f9b93"
          },
          "eventId": {
            "type": "string",
            "description": "Event ID / Transaction ID on your server's side. This will help you maintain the reference of the event/transaction on your end that you charged the customer for.",
            "example": "evt_abc123"
          },
          "userId": {
            "type": "string",
            "description": "User ID",
            "example": "user_abc123"
          },
          "locationId": {
            "type": "string",
            "description": "ID of the Sub-Account to be charged",
            "example": "ve9EPM428h8vShlRW1KT"
          },
          "companyId": {
            "type": "string",
            "description": "ID of the Agency the Sub-account belongs to",
            "example": "company_abc123"
          },
          "description": {
            "type": "string",
            "description": "Description of the charge",
            "example": "Charge for sending 10 SMS messages"
          },
          "price": {
            "type": "number",
            "description": "Price per unit to charge",
            "example": 0.01
          },
          "units": {
            "type": "number",
            "description": "Number of units to charge",
            "example": 10
          },
          "eventTime": {
            "type": "string",
            "description": "The timestamp when the event/transaction was performed. If blank, the billing timestamp will be set as the event time. ISO8601 Format.",
            "example": "2025-03-26T00:00:000Z"
          }
        },
        "required": [
          "appId",
          "meterId",
          "eventId",
          "locationId",
          "companyId",
          "description",
          "units"
        ],
        "title": "RaiseChargeBodyDTO"
      },
      "CreateANewWalletChargeResponse": {
        "type": "object",
        "properties": {
          "success": {
            "type": "boolean",
            "description": "Indicates whether the charge was created successfully",
            "example": true
          },
          "chargeId": {
            "type": "string",
            "description": "Unique identifier of the created charge",
            "example": "charge_123"
          }
        }
      },
      "CreateANewWalletChargeError400": {
        "type": "object",
        "properties": {
          "message": {
            "type": "string",
            "description": "Error message describing the bad request",
            "example": "Invalid request body"
          },
          "statusCode": {
            "type": "number",
            "description": "HTTP status code",
            "example": 400
          }
        }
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
  "appId": "6578278e879ad2646715ba9c",
  "meterId": "680b97022b4a34420f5f9b93",
  "eventId": "evt_abc123",
  "userId": "user_abc123",
  "locationId": "ve9EPM428h8vShlRW1KT",
  "companyId": "company_abc123",
  "description": "Charge for sending 10 SMS messages",
  "price": 0.01,
  "units": 10,
  "eventTime": "2025-03-26T00:00:000Z"
};

const response = await ghl.marketplace.createANewWalletCharge(body);
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

body = {
    "appId": "6578278e879ad2646715ba9c",
    "meterId": "680b97022b4a34420f5f9b93",
    "eventId": "evt_abc123",
    "userId": "user_abc123",
    "locationId": "ve9EPM428h8vShlRW1KT",
    "companyId": "company_abc123",
    "description": "Charge for sending 10 SMS messages",
    "price": 0.01,
    "units": 10,
    "eventTime": "2025-03-26T00:00:000Z"
}

response = await client.marketplace.create_a_new_wallet_charge(body=body)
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
    'appId' => '6578278e879ad2646715ba9c',
    'meterId' => '680b97022b4a34420f5f9b93',
    'eventId' => 'evt_abc123',
    'userId' => 'user_abc123',
    'locationId' => 've9EPM428h8vShlRW1KT',
    'companyId' => 'company_abc123',
    'description' => 'Charge for sending 10 SMS messages',
    'price' => 0.01,
    'units' => 10,
    'eventTime' => '2025-03-26T00:00:000Z'
];

$response = $ghl->marketplace->createANewWalletCharge($body);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X POST 'https://services.leadconnectorhq.com/marketplace/billing/charges' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: 2021-07-28' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "appId": "6578278e879ad2646715ba9c",
  "meterId": "680b97022b4a34420f5f9b93",
  "eventId": "evt_abc123",
  "userId": "user_abc123",
  "locationId": "ve9EPM428h8vShlRW1KT",
  "companyId": "company_abc123",
  "description": "Charge for sending 10 SMS messages",
  "price": 0.01,
  "units": 10,
  "eventTime": "2025-03-26T00:00:000Z"
}'
```

**Node.js**

```javascript
const options = {
  method: 'POST',
  headers: {
    Authorization: 'Bearer <TOKEN>',
    Version: '2021-07-28',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
      "appId": "6578278e879ad2646715ba9c",
      "meterId": "680b97022b4a34420f5f9b93",
      "eventId": "evt_abc123",
      "userId": "user_abc123",
      "locationId": "ve9EPM428h8vShlRW1KT",
      "companyId": "company_abc123",
      "description": "Charge for sending 10 SMS messages",
      "price": 0.01,
      "units": 10,
      "eventTime": "2025-03-26T00:00:000Z"
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/marketplace/billing/charges', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/marketplace/billing/charges"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "2021-07-28"
}

payload = {
    "appId": "6578278e879ad2646715ba9c",
    "meterId": "680b97022b4a34420f5f9b93",
    "eventId": "evt_abc123",
    "userId": "user_abc123",
    "locationId": "ve9EPM428h8vShlRW1KT",
    "companyId": "company_abc123",
    "description": "Charge for sending 10 SMS messages",
    "price": 0.01,
    "units": 10,
    "eventTime": "2025-03-26T00:00:000Z"
}

response = requests.post(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/marketplace/billing/charges',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'POST',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: 2021-07-28',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "appId": "6578278e879ad2646715ba9c",
  "meterId": "680b97022b4a34420f5f9b93",
  "eventId": "evt_abc123",
  "userId": "user_abc123",
  "locationId": "ve9EPM428h8vShlRW1KT",
  "companyId": "company_abc123",
  "description": "Charge for sending 10 SMS messages",
  "price": 0.01,
  "units": 10,
  "eventTime": "2025-03-26T00:00:000Z"
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .post("https://services.leadconnectorhq.com/marketplace/billing/charges")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "2021-07-28")
  .header("Content-Type", "application/json")
  .body("{\"appId\":\"6578278e879ad2646715ba9c\",\"meterId\":\"680b97022b4a34420f5f9b93\",\"eventId\":\"evt_abc123\",\"userId\":\"user_abc123\",\"locationId\":\"ve9EPM428h8vShlRW1KT\",\"companyId\":\"company_abc123\",\"description\":\"Charge for sending 10 SMS messages\",\"price\":0.01,\"units\":10,\"eventTime\":\"2025-03-26T00:00:000Z\"}")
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
  url := "https://services.leadconnectorhq.com/marketplace/billing/charges"
  payload := strings.NewReader(`{
  "appId": "6578278e879ad2646715ba9c",
  "meterId": "680b97022b4a34420f5f9b93",
  "eventId": "evt_abc123",
  "userId": "user_abc123",
  "locationId": "ve9EPM428h8vShlRW1KT",
  "companyId": "company_abc123",
  "description": "Charge for sending 10 SMS messages",
  "price": 0.01,
  "units": 10,
  "eventTime": "2025-03-26T00:00:000Z"
}`)
  req, _ := http.NewRequest("POST", url, payload)
  req.Header.Add("Authorization", "Bearer <TOKEN>")
  req.Header.Add("Version", "2021-07-28")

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

url = URI("https://services.leadconnectorhq.com/marketplace/billing/charges")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Post.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "2021-07-28"
request["Content-Type"] = "application/json"
request.body = '{
  "appId": "6578278e879ad2646715ba9c",
  "meterId": "680b97022b4a34420f5f9b93",
  "eventId": "evt_abc123",
  "userId": "user_abc123",
  "locationId": "ve9EPM428h8vShlRW1KT",
  "companyId": "company_abc123",
  "description": "Charge for sending 10 SMS messages",
  "price": 0.01,
  "units": 10,
  "eventTime": "2025-03-26T00:00:000Z"
}'

response = http.request(request)
puts response.read_body
```

**PowerShell**

```powershell
$headers = @{
  "Authorization" = "Bearer <TOKEN>"
  "Version" = "2021-07-28"
}

$body = '{
  "appId": "6578278e879ad2646715ba9c",
  "meterId": "680b97022b4a34420f5f9b93",
  "eventId": "evt_abc123",
  "userId": "user_abc123",
  "locationId": "ve9EPM428h8vShlRW1KT",
  "companyId": "company_abc123",
  "description": "Charge for sending 10 SMS messages",
  "price": 0.01,
  "units": 10,
  "eventTime": "2025-03-26T00:00:000Z"
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/marketplace/billing/charges' -Method 'POST' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
