# List templates

GET https://services.leadconnectorhq.com/invoices/template

API to get list of templates

## Authentication

**Scopes:** invoices/template.readonly, invoices/template.readonly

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
| `limit` | string | Yes | Limit the number of items to return |
| `offset` | string | Yes | Number of items to skip |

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
    "/invoices/template": {
      "get": {
        "summary": "List templates",
        "operationId": "listTemplates",
        "description": "API to get list of templates",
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
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ListTemplatesResponseDto"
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
              "invoices/template.readonly"
            ]
          },
          {
            "Agency-Access": [
              "invoices/template.readonly"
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
      "ListTemplatesResponseDto": {
        "type": "object",
        "properties": {
          "data": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "_id": {
                  "type": "string",
                  "description": "Template Id",
                  "example": "6578278e879ad2646715ba9c"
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
                  "description": "Name of the Template",
                  "example": "New Template"
                },
                "businessDetails": {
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
                  },
                  "allOf": [
                    {
                      "type": "object",
                      "properties": {
                        "logoUrl": {
                          "type": "string",
                          "description": "Business Logo URL",
                          "example": "https://example.com/logo.png"
                        },
                        "name": {
                          "type": "string",
                          "description": "Business Name",
                          "example": "ABC Corp."
                        },
                        "phoneNo": {
                          "type": "string",
                          "description": "Business Phone Number",
                          "example": "+1-214-559-6993"
                        },
                        "address": {
                          "description": "Business Address",
                          "example": "9931 Beechwood, TX",
                          "allOf": [
                            {
                              "type": "object",
                              "properties": {
                                "addressLine1": {
                                  "type": "string",
                                  "description": "Address Line 1",
                                  "example": "9931 Beechwood"
                                },
                                "addressLine2": {
                                  "type": "string",
                                  "description": "Address Line 2",
                                  "example": "Beechwood"
                                },
                                "city": {
                                  "type": "string",
                                  "description": "City",
                                  "example": "St. Houston"
                                },
                                "state": {
                                  "type": "string",
                                  "description": "State",
                                  "example": "TX"
                                },
                                "countryCode": {
                                  "type": "string",
                                  "description": "Country Code",
                                  "example": "US"
                                },
                                "postalCode": {
                                  "type": "string",
                                  "description": "Postal Code",
                                  "example": "559-6993"
                                }
                              },
                              "title": "AddressDto"
                            }
                          ]
                        },
                        "website": {
                          "type": "string",
                          "description": "Business Website Link",
                          "example": "wwww.example.com"
                        },
                        "customValues": {
                          "description": "Custom Values",
                          "type": "array",
                          "items": {
                            "type": "string"
                          }
                        }
                      },
                      "title": "BusinessDetailsDto"
                    }
                  ]
                },
                "currency": {
                  "type": "string",
                  "description": "Currency",
                  "example": "USD"
                },
                "discount": {
                  "description": "Discount",
                  "example": {
                    "type": "percentage",
                    "value": 0
                  },
                  "allOf": [
                    {
                      "type": "object",
                      "properties": {
                        "value": {
                          "type": "number",
                          "description": "Discount Value",
                          "example": 10,
                          "default": 0
                        },
                        "type": {
                          "type": "string",
                          "description": "Discount type",
                          "enum": [
                            "percentage",
                            "fixed"
                          ],
                          "example": "percentage",
                          "default": "percentage"
                        },
                        "validOnProductIds": {
                          "description": "Product Ids on which discount is applicable",
                          "example": "[ '6579751d56f60276e5bd4154' ]",
                          "type": "array",
                          "items": {
                            "type": "string"
                          }
                        }
                      },
                      "required": [
                        "type"
                      ],
                      "title": "DiscountDto"
                    }
                  ]
                },
                "items": {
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
                "invoiceNumberPrefix": {
                  "type": "string",
                  "description": "prefix for invoice number",
                  "example": "INV-"
                },
                "total": {
                  "type": "number",
                  "description": "Total Amount",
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
                }
              },
              "required": [
                "_id",
                "altId",
                "altType",
                "name",
                "businessDetails",
                "currency",
                "items",
                "total",
                "createdAt",
                "updatedAt"
              ],
              "title": "GetTemplateResponseDto"
            }
          },
          "totalCount": {
            "type": "number",
            "description": "Total number of Templates",
            "example": 100
          }
        },
        "required": [
          "data",
          "totalCount"
        ],
        "title": "ListTemplatesResponseDto"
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

const response = await ghl.invoices.listTemplates({ altId: '<ALTID>', altType: '<ALTTYPE>', limit: '<LIMIT>', offset: '<OFFSET>' });
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

response = await client.invoices.list_templates(altId='<ALTID>', altType='<ALTTYPE>', limit='<LIMIT>', offset='<OFFSET>')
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

$response = $ghl->invoices->listTemplates(['altId' => '<ALTID>', 'altType' => '<ALTTYPE>', 'limit' => '<LIMIT>', 'offset' => '<OFFSET>']);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X GET 'https://services.leadconnectorhq.com/invoices/template?altId=<ALTID>&altType=<ALTTYPE>&limit=<LIMIT>&offset=<OFFSET>' \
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
  const response = await fetch('https://services.leadconnectorhq.com/invoices/template?altId=<ALTID>&altType=<ALTTYPE>&limit=<LIMIT>&offset=<OFFSET>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/invoices/template"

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
  CURLOPT_URL => 'https://services.leadconnectorhq.com/invoices/template?altId=<ALTID>&altType=<ALTTYPE>&limit=<LIMIT>&offset=<OFFSET>',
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
  .get("https://services.leadconnectorhq.com/invoices/template?altId=<ALTID>&altType=<ALTTYPE>&limit=<LIMIT>&offset=<OFFSET>")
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
  url := "https://services.leadconnectorhq.com/invoices/template?altId=<ALTID>&altType=<ALTTYPE>&limit=<LIMIT>&offset=<OFFSET>"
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

url = URI("https://services.leadconnectorhq.com/invoices/template?altId=<ALTID>&altType=<ALTTYPE>&limit=<LIMIT>&offset=<OFFSET>")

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

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/invoices/template?altId=<ALTID>&altType=<ALTTYPE>&limit=<LIMIT>&offset=<OFFSET>' -Method 'GET' -Headers $headers
$response | ConvertTo-Json
```
