# List Commissions

GET https://services.leadconnectorhq.com/affiliate-manager/{locationId}/commissions

Retrieve the list of commissions for a location.

## Authentication

**Scopes:** affiliate-manager.readonly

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
| `locationId` | string | Yes | Location Id |

### Query Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `campaignId` | string | No | Campaign Id |
| `affiliateId` | string | No | Affiliate Id |
| `status` | string | No | Status |
| `query` | string | No | Query |
| `skip` | number | No |  |
| `limit` | number | No | Maximum number of records to return. Maximum allowed value is 100. |
| `fromDate` | string | No |  |
| `toDate` | string | No |  |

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
    "/affiliate-manager/{locationId}/commissions": {
      "get": {
        "summary": "List Commissions",
        "operationId": "listCommissions",
        "description": "Retrieve the list of commissions for a location.",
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
            "name": "locationId",
            "required": true,
            "in": "path",
            "description": "Location Id",
            "schema": {
              "example": "ve9EPM428h8vShlRW1KT",
              "type": "string"
            }
          },
          {
            "name": "campaignId",
            "required": false,
            "in": "query",
            "description": "Campaign Id",
            "schema": {
              "example": "6385d230f6d19db03eef6fb2",
              "type": "string"
            }
          },
          {
            "name": "affiliateId",
            "required": false,
            "in": "query",
            "description": "Affiliate Id",
            "schema": {
              "example": "6385d230f6d19db03eef6fb2",
              "type": "string"
            }
          },
          {
            "name": "status",
            "required": false,
            "in": "query",
            "description": "Status",
            "schema": {
              "example": "pending",
              "type": "string"
            }
          },
          {
            "name": "query",
            "required": false,
            "in": "query",
            "description": "Query",
            "schema": {
              "example": "affiliate@gmail.com",
              "type": "string"
            }
          },
          {
            "name": "skip",
            "required": false,
            "in": "query",
            "schema": {
              "default": 0,
              "example": 1,
              "type": "number"
            }
          },
          {
            "name": "limit",
            "required": false,
            "in": "query",
            "description": "Maximum number of records to return. Maximum allowed value is 100.",
            "schema": {
              "default": 10,
              "example": 10,
              "type": "number"
            }
          },
          {
            "name": "fromDate",
            "required": false,
            "in": "query",
            "schema": {
              "example": "2023-10-01",
              "type": "string"
            }
          },
          {
            "name": "toDate",
            "required": false,
            "in": "query",
            "schema": {
              "example": "2023-10-01",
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
                  "$ref": "#/components/schemas/GetCommissionListResponseDto"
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
              "affiliate-manager.readonly"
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
      "GetCommissionListResponseDto": {
        "type": "object",
        "properties": {
          "commissions": {
            "description": "Commission list",
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "_id": {
                  "type": "string",
                  "description": "Commission id",
                  "example": "6385d230f6d19db03eef6fb2"
                },
                "productId": {
                  "type": "string",
                  "description": "Product id",
                  "example": "6385d230f6d19db03eef6fb2"
                },
                "productName": {
                  "type": "string",
                  "description": "Product name",
                  "example": "Basic Plan"
                },
                "qty": {
                  "type": "number",
                  "description": "Quantity",
                  "example": 1
                },
                "productCommission": {
                  "type": "number",
                  "description": "Product commission amount",
                  "example": 25
                },
                "commissionAmount": {
                  "type": "number",
                  "description": "Commission amount",
                  "example": 25
                },
                "amount": {
                  "type": "number",
                  "description": "Base amount",
                  "example": 100
                },
                "unitDiscount": {
                  "type": "number",
                  "description": "Unit discount",
                  "example": 5
                },
                "campaignName": {
                  "type": "string",
                  "description": "Campaign name",
                  "example": "Summer Promo"
                },
                "commission": {
                  "type": "number",
                  "description": "Commission percentage or value",
                  "example": 25
                },
                "commissionType": {
                  "type": "string",
                  "description": "Commission type",
                  "example": "percentage"
                },
                "transactionAt": {
                  "type": "string",
                  "description": "Transaction time",
                  "example": "2024-06-16T00:00:00.000Z"
                },
                "transactionId": {
                  "type": "string",
                  "description": "Transaction id",
                  "example": "txn_123"
                },
                "affiliateId": {
                  "type": "string",
                  "description": "Affiliate id",
                  "example": "6385d230f6d19db03eef6fb2"
                },
                "payoutId": {
                  "type": "string",
                  "description": "Payout id",
                  "example": "6385d230f6d19db03eef6fb2"
                },
                "status": {
                  "type": "string",
                  "description": "Commission status",
                  "example": "pending"
                },
                "currency": {
                  "type": "string",
                  "description": "Currency",
                  "example": "USD"
                },
                "isTrial": {
                  "type": "boolean",
                  "description": "Whether the item is a trial commission",
                  "example": false
                },
                "customer": {
                  "description": "Customer details",
                  "allOf": [
                    {
                      "type": "object",
                      "properties": {
                        "_id": {
                          "type": "string",
                          "description": "Customer id",
                          "example": "6385d230f6d19db03eef6fb2"
                        },
                        "firstName": {
                          "type": "string",
                          "description": "Customer first name",
                          "example": "John"
                        },
                        "lastName": {
                          "type": "string",
                          "description": "Customer last name",
                          "example": "Doe"
                        },
                        "email": {
                          "type": "string",
                          "description": "Customer email",
                          "example": "john@example.com"
                        },
                        "type": {
                          "type": "string",
                          "description": "Customer type",
                          "example": "customer"
                        }
                      },
                      "title": "CommissionCustomerResponseDto"
                    }
                  ]
                },
                "createdAt": {
                  "type": "string",
                  "description": "Created at",
                  "example": "2024-06-16T00:00:00.000Z"
                },
                "eventId": {
                  "type": "string",
                  "description": "Event id",
                  "example": "evt_123"
                },
                "campaign": {
                  "description": "Campaign details",
                  "allOf": [
                    {
                      "type": "object",
                      "properties": {
                        "id": {
                          "type": "string",
                          "description": "Campaign id",
                          "example": "6385d230f6d19db03eef6fb2"
                        },
                        "name": {
                          "type": "string",
                          "description": "Campaign name",
                          "example": "Summer Promo"
                        },
                        "liveMode": {
                          "type": "boolean",
                          "description": "Whether the campaign is in live mode",
                          "example": true
                        }
                      },
                      "title": "CommissionCampaignResponseDto"
                    }
                  ]
                },
                "affiliate": {
                  "description": "Affiliate details",
                  "allOf": [
                    {
                      "type": "object",
                      "properties": {
                        "_id": {
                          "type": "string",
                          "description": "Affiliate id",
                          "example": "6385d230f6d19db03eef6fb2"
                        },
                        "name": {
                          "type": "string",
                          "description": "Affiliate display name",
                          "example": "John Doe"
                        },
                        "email": {
                          "type": "string",
                          "description": "Affiliate email",
                          "example": "affiliate@example.com"
                        }
                      },
                      "title": "CommissionAffiliateResponseDto"
                    }
                  ]
                },
                "dueAt": {
                  "type": "string",
                  "description": "Due date",
                  "example": "2024-06-30T00:00:00.000Z"
                },
                "liveMode": {
                  "type": "boolean",
                  "description": "Whether the commission is in live mode",
                  "example": true
                },
                "tier": {
                  "type": "number",
                  "description": "Commission tier",
                  "example": 1
                }
              },
              "required": [
                "_id"
              ],
              "title": "CommissionListItemResponseDto"
            }
          },
          "meta": {
            "description": "Pagination metadata",
            "allOf": [
              {
                "type": "object",
                "properties": {
                  "count": {
                    "type": "number",
                    "description": "Total commissions matching the filters",
                    "example": 42
                  }
                },
                "required": [
                  "count"
                ],
                "title": "CommissionListMetaResponseDto"
              }
            ]
          }
        },
        "required": [
          "commissions"
        ],
        "title": "GetCommissionListResponseDto"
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
curl -L -X GET 'https://services.leadconnectorhq.com/affiliate-manager/<locationId>/commissions' \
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
  const response = await fetch('https://services.leadconnectorhq.com/affiliate-manager/<locationId>/commissions', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/affiliate-manager/{locationId}/commissions"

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
  CURLOPT_URL => 'https://services.leadconnectorhq.com/affiliate-manager/<locationId>/commissions',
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
  .get("https://services.leadconnectorhq.com/affiliate-manager/<locationId>/commissions")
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
  url := "https://services.leadconnectorhq.com/affiliate-manager/<locationId>/commissions"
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

url = URI("https://services.leadconnectorhq.com/affiliate-manager/<locationId>/commissions")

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

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/affiliate-manager/<locationId>/commissions' -Method 'GET' -Headers $headers
$response | ConvertTo-Json
```
