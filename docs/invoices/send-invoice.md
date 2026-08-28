# Send invoice

POST https://services.leadconnectorhq.com/invoices/{invoiceId}/send

API to send invoice by invoice id

## Authentication

**Scopes:** invoices.write, invoices.write

**Auth Methods:** OAuth Access Token, Private Integration Token

**Token Types:** Sub-Account Token, Agency Token

## Parameters

### Header Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `Version` | string | Yes | API Version |

### Path Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `invoiceId` | string | Yes | Invoice Id |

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
    "/invoices/{invoiceId}/send": {
      "post": {
        "summary": "Send invoice",
        "operationId": "sendInvoice",
        "description": "API to send invoice by invoice id",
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
            "name": "invoiceId",
            "required": true,
            "in": "path",
            "description": "Invoice Id",
            "schema": {
              "example": "6578278e879ad2646715ba9c",
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/SendInvoiceDto"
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
                  "$ref": "#/components/schemas/SendInvoicesResponseDto"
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
              "invoices.write"
            ]
          },
          {
            "Agency-Access": [
              "invoices.write"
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
      "SendInvoiceDto": {
        "type": "object",
        "properties": {
          "altId": {
            "type": "string",
            "description": "location Id / company Id based on altType",
            "example": "6578278e879ad2646715ba9c"
          },
          "altType": {
            "type": "string",
            "description": "Alt Type",
            "enum": [
              "location"
            ],
            "example": "location"
          },
          "userId": {
            "type": "string",
            "description": "Please ensure that the UserId corresponds to an authorized personnel, either by an employee ID or agency ID, to access this location. This account will serve as the primary channel for all future communications and updates.",
            "example": "6578278e879ad2646715ba9c"
          },
          "action": {
            "type": "string",
            "enum": [
              "sms_and_email",
              "send_manually",
              "email",
              "sms"
            ]
          },
          "liveMode": {
            "type": "boolean"
          },
          "sentFrom": {
            "description": "sender details for invoice, valid only if invoice is not sent manually",
            "allOf": [
              {
                "type": "object",
                "properties": {
                  "fromName": {
                    "type": "string",
                    "description": "Sender name to be used while sending email notification",
                    "example": "Alex"
                  },
                  "fromEmail": {
                    "type": "string",
                    "description": "Email id to be used while sending email notification",
                    "example": "alex@example.com"
                  }
                },
                "title": "InvoiceSettingsSenderConfigurationDto"
              }
            ]
          },
          "autoPayment": {
            "description": "auto-payment configuration",
            "allOf": [
              {
                "type": "object",
                "properties": {
                  "enable": {
                    "type": "boolean"
                  },
                  "type": {
                    "type": "string"
                  },
                  "paymentMethodId": {
                    "type": "string"
                  },
                  "customerId": {
                    "type": "string"
                  },
                  "card": {
                    "type": "object",
                    "properties": {
                      "brand": {
                        "type": "string"
                      },
                      "last4": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "brand",
                      "last4"
                    ],
                    "title": "CardDto"
                  },
                  "usBankAccount": {
                    "type": "object",
                    "properties": {
                      "bank_name": {
                        "type": "string"
                      },
                      "last4": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "bank_name",
                      "last4"
                    ],
                    "title": "USBankAccountDto"
                  },
                  "sepaDirectDebit": {
                    "type": "object",
                    "properties": {
                      "bank_code": {
                        "type": "string"
                      },
                      "last4": {
                        "type": "string"
                      },
                      "branch_code": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "bank_code",
                      "last4",
                      "branch_code"
                    ],
                    "title": "SepaDirectDebitDTO"
                  },
                  "bacsDirectDebit": {
                    "type": "object",
                    "properties": {
                      "sort_code": {
                        "type": "string"
                      },
                      "last4": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "sort_code",
                      "last4"
                    ],
                    "title": "BacsDirectDebitDTO"
                  },
                  "becsDirectDebit": {
                    "type": "object",
                    "properties": {
                      "bsb_number": {
                        "type": "string"
                      },
                      "last4": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "bsb_number",
                      "last4"
                    ],
                    "title": "BecsDirectDebitDTO"
                  },
                  "cardId": {
                    "type": "string"
                  },
                  "provider": {
                    "type": "object"
                  }
                },
                "required": [
                  "enable"
                ],
                "title": "AutoPaymentDetailsDto"
              }
            ]
          }
        },
        "required": [
          "altId",
          "altType",
          "userId",
          "action",
          "liveMode"
        ],
        "title": "SendInvoiceDto"
      },
      "SendInvoicesResponseDto": {
        "type": "object",
        "properties": {
          "invoice": {
            "type": "object",
            "properties": {
              "_id": {
                "type": "string",
                "description": "Invoice Id",
                "example": "6578278e879ad2646715ba9c"
              },
              "status": {
                "type": "string",
                "description": "Invoice Status",
                "example": "draft",
                "enum": [
                  "draft",
                  "sent",
                  "payment_processing",
                  "paid",
                  "void",
                  "partially_paid"
                ]
              },
              "liveMode": {
                "type": "boolean",
                "description": "Live Mode",
                "example": false
              },
              "amountPaid": {
                "type": "number",
                "description": "Amount Paid",
                "example": 0
              },
              "altId": {
                "type": "string",
                "description": "Location Id or Agency Id",
                "example": "6578278e879ad2646715ba9c"
              },
              "altType": {
                "type": "string",
                "enum": [
                  "location"
                ]
              },
              "name": {
                "type": "string",
                "description": "Name of the invoice",
                "example": "New Invoice"
              },
              "businessDetails": {
                "type": "object",
                "description": "Business Details",
                "example": {
                  "name": "Alex",
                  "address": {
                    "addressLine1": "9931 Beechwood",
                    "city": "St. Houston",
                    "state": "TX",
                    "countryCode": "USA",
                    "postalCode": "559-6993"
                  },
                  "phoneNo": "+1-214-559-6993",
                  "website": "www.example.com"
                }
              },
              "invoiceNumber": {
                "type": "number",
                "description": "Invoice Number",
                "example": "19"
              },
              "currency": {
                "type": "string",
                "description": "Currency",
                "example": "USD"
              },
              "contactDetails": {
                "type": "object",
                "description": "Contact Details",
                "example": {
                  "id": "c6tZZU0rJBf30ZXx9Gli",
                  "phoneNo": "+1-214-559-6993",
                  "email": "alex@example.com",
                  "customFields": [],
                  "name": "Alex",
                  "address": {
                    "countryCode": "US"
                  }
                }
              },
              "issueDate": {
                "type": "string",
                "description": "Issue date in YYYY-MM-DD format",
                "example": "2023-01-01"
              },
              "dueDate": {
                "type": "string",
                "description": "Due date in YYYY-MM-DD format",
                "example": "2023-01-01"
              },
              "discount": {
                "type": "object",
                "description": "Discount",
                "example": {
                  "type": "percentage",
                  "value": 0
                }
              },
              "invoiceItems": {
                "description": "Invoice Items",
                "example": [
                  {
                    "taxes": [],
                    "_id": "c6tZZU0rJBf30ZXx9Gli",
                    "productId": "c6tZZU0rJBf30ZXx9Gli",
                    "priceId": "c6tZZU0rJBf30ZXx9Gli",
                    "currency": "USD",
                    "name": "Macbook Pro",
                    "qty": 1,
                    "amount": 999
                  }
                ],
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "total": {
                "type": "number",
                "description": "Total Amount",
                "example": 999
              },
              "title": {
                "type": "string",
                "description": "Title",
                "example": "INVOICE"
              },
              "amountDue": {
                "type": "number",
                "description": "Total Amount Due",
                "example": 999
              },
              "createdAt": {
                "type": "string",
                "description": "created at",
                "example": "2023-12-12T09:27:42.355Z"
              },
              "updatedAt": {
                "type": "string",
                "description": "updated at",
                "example": "2023-12-12T09:27:42.355Z"
              },
              "automaticTaxesEnabled": {
                "type": "boolean",
                "description": "Automatic taxes enabled for the Invoice",
                "example": true
              },
              "automaticTaxesCalculated": {
                "type": "boolean",
                "description": "Is Automatic taxes calculated for the Invoice items",
                "example": true
              },
              "paymentSchedule": {
                "type": "object",
                "description": "split invoice into payment schedule summing up to full invoice amount"
              }
            },
            "required": [
              "_id",
              "status",
              "liveMode",
              "amountPaid",
              "altId",
              "altType",
              "name",
              "businessDetails",
              "invoiceNumber",
              "currency",
              "contactDetails",
              "issueDate",
              "dueDate",
              "invoiceItems",
              "total",
              "title",
              "amountDue",
              "createdAt",
              "updatedAt"
            ],
            "title": "DefaultInvoiceResponseDto"
          },
          "smsData": {
            "type": "object"
          },
          "emailData": {
            "type": "object"
          }
        },
        "required": [
          "invoice",
          "smsData",
          "emailData"
        ],
        "title": "SendInvoicesResponseDto"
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
  "altId": "6578278e879ad2646715ba9c",
  "altType": "location",
  "userId": "6578278e879ad2646715ba9c",
  "sentFrom": {
    "fromName": "Alex",
    "fromEmail": "alex@example.com"
  }
};

const response = await ghl.invoices.sendInvoice('<INVOICEID>', body);
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

body = {
    "altId": "6578278e879ad2646715ba9c",
    "altType": "location",
    "userId": "6578278e879ad2646715ba9c",
    "sentFrom": {
        "fromName": "Alex",
        "fromEmail": "alex@example.com"
    }
}

response = await client.invoices.send_invoice('<INVOICEID>', body=body)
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
    'altId' => '6578278e879ad2646715ba9c',
    'altType' => 'location',
    'userId' => '6578278e879ad2646715ba9c',
    'sentFrom' => [
        'fromName' => 'Alex',
        'fromEmail' => 'alex@example.com'
    ]
];

$response = $ghl->invoices->sendInvoice('<INVOICEID>', $body);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X POST 'https://services.leadconnectorhq.com/invoices/<invoiceId>/send' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "altId": "6578278e879ad2646715ba9c",
  "altType": "location",
  "userId": "6578278e879ad2646715ba9c",
  "sentFrom": {
    "fromName": "Alex",
    "fromEmail": "alex@example.com"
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
      "altId": "6578278e879ad2646715ba9c",
      "altType": "location",
      "userId": "6578278e879ad2646715ba9c",
      "sentFrom": {
        "fromName": "Alex",
        "fromEmail": "alex@example.com"
      }
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/invoices/<invoiceId>/send', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/invoices/{invoiceId}/send"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "altId": "6578278e879ad2646715ba9c",
    "altType": "location",
    "userId": "6578278e879ad2646715ba9c",
    "sentFrom": {
        "fromName": "Alex",
        "fromEmail": "alex@example.com"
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
  CURLOPT_URL => 'https://services.leadconnectorhq.com/invoices/<invoiceId>/send',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'POST',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "altId": "6578278e879ad2646715ba9c",
  "altType": "location",
  "userId": "6578278e879ad2646715ba9c",
  "sentFrom": {
    "fromName": "Alex",
    "fromEmail": "alex@example.com"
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
  .post("https://services.leadconnectorhq.com/invoices/<invoiceId>/send")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"altId\":\"6578278e879ad2646715ba9c\",\"altType\":\"location\",\"userId\":\"6578278e879ad2646715ba9c\",\"sentFrom\":{\"fromName\":\"Alex\",\"fromEmail\":\"alex@example.com\"}}")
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
  url := "https://services.leadconnectorhq.com/invoices/<invoiceId>/send"
  payload := strings.NewReader(`{
  "altId": "6578278e879ad2646715ba9c",
  "altType": "location",
  "userId": "6578278e879ad2646715ba9c",
  "sentFrom": {
    "fromName": "Alex",
    "fromEmail": "alex@example.com"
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

url = URI("https://services.leadconnectorhq.com/invoices/<invoiceId>/send")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Post.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "altId": "6578278e879ad2646715ba9c",
  "altType": "location",
  "userId": "6578278e879ad2646715ba9c",
  "sentFrom": {
    "fromName": "Alex",
    "fromEmail": "alex@example.com"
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
  "altId": "6578278e879ad2646715ba9c",
  "altType": "location",
  "userId": "6578278e879ad2646715ba9c",
  "sentFrom": {
    "fromName": "Alex",
    "fromEmail": "alex@example.com"
  }
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/invoices/<invoiceId>/send' -Method 'POST' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
