# List invoices

GET https://services.leadconnectorhq.com/invoices/

API to get list of invoices

## Authentication

**Scopes:** invoices.readonly, invoices.readonly

**Auth Methods:** OAuth Access Token, Private Integration Token

**Token Types:** Sub-Account Token, Agency Token

## Parameters

### Header Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `Version` | string | Yes | API Version |

### Query Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `altId` | string | Yes | location Id / company Id based on altType |
| `altType` | string | Yes | Alt Type |
| `status` | string | No | status to be filtered |
| `startAt` | string | No | startAt in YYYY-MM-DD format |
| `endAt` | string | No | endAt in YYYY-MM-DD format |
| `search` | string | No | To search for an invoice by id / name / email / phoneNo |
| `paymentMode` | string | No | payment mode |
| `contactId` | string | No | Contact ID for the invoice |
| `limit` | string | Yes | Limit the number of items to return |
| `offset` | string | Yes | Number of items to skip |
| `sortField` | string | No | The field on which sorting should be applied |
| `sortOrder` | string | No | The order of sort which should be applied for the sortField |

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
    "/invoices/": {
      "get": {
        "summary": "List invoices",
        "operationId": "listInvoices",
        "description": "API to get list of invoices",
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
            "name": "altId",
            "required": true,
            "in": "query",
            "description": "location Id / company Id based on altType",
            "schema": {
              "example": "6578278e879ad2646715ba9c",
              "type": "string"
            }
          },
          {
            "name": "altType",
            "required": true,
            "in": "query",
            "description": "Alt Type",
            "schema": {
              "example": "location",
              "enum": [
                "location"
              ],
              "type": "string"
            }
          },
          {
            "name": "status",
            "required": false,
            "in": "query",
            "description": "status to be filtered",
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "startAt",
            "required": false,
            "in": "query",
            "description": "startAt in YYYY-MM-DD format",
            "schema": {
              "example": "2023-01-01",
              "type": "string"
            }
          },
          {
            "name": "endAt",
            "required": false,
            "in": "query",
            "description": "endAt in YYYY-MM-DD format",
            "schema": {
              "example": "2023-01-01",
              "type": "string"
            }
          },
          {
            "name": "search",
            "required": false,
            "in": "query",
            "description": "To search for an invoice by id / name / email / phoneNo",
            "schema": {
              "example": "Alex",
              "type": "string"
            }
          },
          {
            "name": "paymentMode",
            "required": false,
            "in": "query",
            "description": "payment mode",
            "schema": {
              "example": "live",
              "enum": [
                "default",
                "live",
                "test"
              ],
              "type": "string"
            }
          },
          {
            "name": "contactId",
            "required": false,
            "in": "query",
            "description": "Contact ID for the invoice",
            "schema": {
              "example": "AmuzcoPBpgKeccNsFlib",
              "type": "string"
            }
          },
          {
            "name": "limit",
            "required": true,
            "in": "query",
            "description": "Limit the number of items to return",
            "schema": {
              "example": 10,
              "type": "string"
            }
          },
          {
            "name": "offset",
            "required": true,
            "in": "query",
            "description": "Number of items to skip",
            "schema": {
              "example": 10,
              "type": "string"
            }
          },
          {
            "name": "sortField",
            "required": false,
            "in": "query",
            "description": "The field on which sorting should be applied",
            "schema": {
              "example": "issueDate",
              "enum": [
                "issueDate"
              ],
              "type": "string"
            }
          },
          {
            "name": "sortOrder",
            "required": false,
            "in": "query",
            "description": "The order of sort which should be applied for the sortField",
            "schema": {
              "example": "descend",
              "enum": [
                "ascend",
                "descend"
              ],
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
                  "$ref": "#/components/schemas/ListInvoicesResponseDto"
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
              "invoices.readonly"
            ]
          },
          {
            "Agency-Access": [
              "invoices.readonly"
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
      "ListInvoicesResponseDto": {
        "type": "object",
        "properties": {
          "invoices": {
            "type": "array",
            "items": {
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
                },
                "totalSummary": {
                  "type": "object",
                  "properties": {
                    "subTotal": {
                      "type": "number",
                      "description": "subTotal",
                      "example": 999
                    },
                    "discount": {
                      "type": "number",
                      "description": "discount",
                      "example": 0
                    },
                    "tax": {
                      "type": "number",
                      "description": "tax",
                      "example": 0
                    }
                  },
                  "required": [
                    "subTotal",
                    "discount",
                    "tax"
                  ],
                  "title": "TotalSummaryDto"
                },
                "remindersConfiguration": {
                  "description": "Reminders Configuration",
                  "allOf": [
                    {
                      "type": "object",
                      "properties": {
                        "reminderExecutionDetailsList": {
                          "description": "List of reminders",
                          "allOf": [
                            {
                              "type": "object",
                              "properties": {},
                              "title": "ReminderExecutionDetailsList"
                            }
                          ]
                        },
                        "reminderSettings": {
                          "description": "Reminder settings",
                          "allOf": [
                            {
                              "type": "object",
                              "properties": {
                                "defaultEmailTemplateId": {
                                  "type": "string",
                                  "description": "default template Id of reminder",
                                  "example": "dhwjqi2899012990w2u"
                                },
                                "reminders": {
                                  "description": "List of reminders",
                                  "type": "array",
                                  "items": {
                                    "type": "object",
                                    "properties": {
                                      "enabled": {
                                        "type": "boolean",
                                        "description": "Flag indicating if the reminder is enabled or not",
                                        "example": true
                                      },
                                      "emailTemplate": {
                                        "type": "string",
                                        "description": "Email template to be used for sending reminders",
                                        "example": "default"
                                      },
                                      "smsTemplate": {
                                        "type": "string",
                                        "description": "SMS template to be used for sending reminders",
                                        "example": "default"
                                      },
                                      "emailSubject": {
                                        "type": "string",
                                        "description": "Subject of the reminder",
                                        "example": "Reminder"
                                      },
                                      "reminderId": {
                                        "type": "string",
                                        "description": "Unique identifier for the reminder",
                                        "example": "9333e45f-a27d-4659-90e5-76c5ef06d094"
                                      },
                                      "reminderName": {
                                        "type": "string",
                                        "description": "Name of the reminder",
                                        "example": "Special Reminder"
                                      },
                                      "reminderTime": {
                                        "type": "string",
                                        "description": "Time condition for the reminder",
                                        "example": "before",
                                        "enum": [
                                          "before",
                                          "after"
                                        ]
                                      },
                                      "intervalType": {
                                        "type": "string",
                                        "description": "Interval type for the reminder",
                                        "example": "daily",
                                        "enum": [
                                          "yearly",
                                          "monthly",
                                          "weekly",
                                          "daily",
                                          "hourly",
                                          "minutely",
                                          "secondly"
                                        ]
                                      },
                                      "maxReminders": {
                                        "type": "number",
                                        "description": "Maximum number of reminders that can be sent",
                                        "example": 3
                                      },
                                      "reminderInvoiceCondition": {
                                        "type": "string",
                                        "description": "Condition for sending the reminder",
                                        "example": "invoice_sent",
                                        "enum": [
                                          "invoice_sent",
                                          "invoice_overdue"
                                        ]
                                      },
                                      "reminderNumber": {
                                        "type": "number",
                                        "description": "frequency gap of the reminder to exeucte",
                                        "example": 10
                                      },
                                      "startTime": {
                                        "type": "string",
                                        "description": "Business Hour Start Time",
                                        "example": "9:00 AM"
                                      },
                                      "endTime": {
                                        "type": "string",
                                        "description": "Business Hour End Time",
                                        "example": "5:00 PM"
                                      },
                                      "timezone": {
                                        "type": "string",
                                        "description": "Timezone at which reminder will be sent",
                                        "example": "businessTZ"
                                      }
                                    },
                                    "required": [
                                      "enabled",
                                      "emailTemplate",
                                      "smsTemplate",
                                      "emailSubject",
                                      "reminderId",
                                      "reminderName",
                                      "reminderTime",
                                      "intervalType",
                                      "maxReminders",
                                      "reminderInvoiceCondition",
                                      "reminderNumber"
                                    ],
                                    "title": "ReminderDto"
                                  }
                                }
                              },
                              "required": [
                                "defaultEmailTemplateId",
                                "reminders"
                              ],
                              "title": "ReminderSettingsDto"
                            }
                          ]
                        }
                      },
                      "required": [
                        "reminderExecutionDetailsList",
                        "reminderSettings"
                      ],
                      "title": "RemindersConfigurationDto"
                    }
                  ]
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
                "updatedAt",
                "totalSummary"
              ],
              "title": "GetInvoiceResponseDto"
            }
          },
          "total": {
            "type": "number",
            "description": "Total number of invoices",
            "example": 100
          }
        },
        "required": [
          "invoices",
          "total"
        ],
        "title": "ListInvoicesResponseDto"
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

const response = await ghl.invoices.listInvoices({ altId: '<ALTID>', altType: '<ALTTYPE>', limit: '<LIMIT>', offset: '<OFFSET>' });
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

response = await client.invoices.list_invoices(altId='<ALTID>', altType='<ALTTYPE>', limit='<LIMIT>', offset='<OFFSET>')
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

$response = $ghl->invoices->listInvoices(['altId' => '<ALTID>', 'altType' => '<ALTTYPE>', 'limit' => '<LIMIT>', 'offset' => '<OFFSET>']);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X GET 'https://services.leadconnectorhq.com/invoices/?altId=<ALTID>&altType=<ALTTYPE>&limit=<LIMIT>&offset=<OFFSET>' \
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
  const response = await fetch('https://services.leadconnectorhq.com/invoices/?altId=<ALTID>&altType=<ALTTYPE>&limit=<LIMIT>&offset=<OFFSET>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/invoices/"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

params = {
    "altId": "<ALTID>",
    "altType": "<ALTTYPE>",
    "limit": "<LIMIT>",
    "offset": "<OFFSET>"
}

response = requests.get(url, params=params, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/invoices/?altId=<ALTID>&altType=<ALTTYPE>&limit=<LIMIT>&offset=<OFFSET>',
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
  .get("https://services.leadconnectorhq.com/invoices/?altId=<ALTID>&altType=<ALTTYPE>&limit=<LIMIT>&offset=<OFFSET>")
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
  url := "https://services.leadconnectorhq.com/invoices/?altId=<ALTID>&altType=<ALTTYPE>&limit=<LIMIT>&offset=<OFFSET>"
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

url = URI("https://services.leadconnectorhq.com/invoices/?altId=<ALTID>&altType=<ALTTYPE>&limit=<LIMIT>&offset=<OFFSET>")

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

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/invoices/?altId=<ALTID>&altType=<ALTTYPE>&limit=<LIMIT>&offset=<OFFSET>' -Method 'GET' -Headers $headers
$response | ConvertTo-Json
```
