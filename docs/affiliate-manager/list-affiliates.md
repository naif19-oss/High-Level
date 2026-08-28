# List Affiliates

GET https://services.leadconnectorhq.com/affiliate-manager/{locationId}/affiliates

Retrieve the list of affiliates for a location.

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
| `query` | string | No |  |
| `active` | string | No |  |
| `campaignId` | string | No |  |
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
    "/affiliate-manager/{locationId}/affiliates": {
      "get": {
        "summary": "List Affiliates",
        "operationId": "listAffiliates",
        "description": "Retrieve the list of affiliates for a location.",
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
            "name": "query",
            "required": false,
            "in": "query",
            "schema": {
              "example": "John",
              "type": "string"
            }
          },
          {
            "name": "active",
            "required": false,
            "in": "query",
            "schema": {
              "default": false,
              "example": true,
              "type": "string"
            }
          },
          {
            "name": "campaignId",
            "required": false,
            "in": "query",
            "schema": {
              "example": "63d376de11be1d26d38f7369",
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
                  "$ref": "#/components/schemas/ListAffiliatesResponseDto"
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
      "ListAffiliatesResponseDto": {
        "type": "object",
        "properties": {
          "affiliates": {
            "description": "Affiliate list",
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "_id": {
                  "type": "string",
                  "description": "Affiliate id",
                  "example": "63d147176c5bbc30e9e091a4"
                },
                "firstName": {
                  "type": "string",
                  "description": "Affiliate first name",
                  "example": "John"
                },
                "lastName": {
                  "type": "string",
                  "description": "Affiliate last name",
                  "example": "Doe"
                },
                "phone": {
                  "type": "string",
                  "description": "Affiliate phone number",
                  "example": "+1 888 888-8888"
                },
                "deleted": {
                  "type": "boolean",
                  "description": "Whether the affiliate is deleted",
                  "example": false
                },
                "locationId": {
                  "type": "string",
                  "description": "Location id",
                  "example": "ve9EPM428h8vShlRW1KT"
                },
                "active": {
                  "type": "boolean",
                  "description": "Whether the affiliate is active",
                  "example": true
                },
                "address": {
                  "type": "string",
                  "description": "Affiliate address",
                  "example": "123 Main St"
                },
                "avatar": {
                  "type": "string",
                  "description": "Affiliate avatar URL",
                  "example": "https://example.com/avatar.png"
                },
                "createdAt": {
                  "type": "string",
                  "description": "Created at timestamp",
                  "example": "2024-06-16T00:00:00.000Z"
                },
                "createdBy": {
                  "type": "object",
                  "description": "Created by audit info"
                },
                "facebookUrl": {
                  "type": "string",
                  "description": "Facebook URL",
                  "example": "https://facebook.com/johndoe"
                },
                "instagramUrl": {
                  "type": "string",
                  "description": "Instagram URL",
                  "example": "https://instagram.com/johndoe"
                },
                "linkedInUrl": {
                  "type": "string",
                  "description": "LinkedIn URL",
                  "example": "https://linkedin.com/in/johndoe"
                },
                "twitterUrl": {
                  "type": "string",
                  "description": "Twitter URL",
                  "example": "https://twitter.com/johndoe"
                },
                "youtubeUrl": {
                  "type": "string",
                  "description": "YouTube URL",
                  "example": "https://youtube.com/channel"
                },
                "websiteUrl": {
                  "type": "string",
                  "description": "Website URL",
                  "example": "https://example.com"
                },
                "contactId": {
                  "type": "string",
                  "description": "Contact id associated with the affiliate",
                  "example": "ve9EPM428h8vShlRW1KT"
                },
                "campaignIds": {
                  "description": "Campaign ids",
                  "example": [
                    "650173614761b33c46d33b19"
                  ],
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "vatId": {
                  "type": "string",
                  "description": "VAT ID",
                  "example": "VAT123"
                },
                "updatedAt": {
                  "type": "string",
                  "description": "Updated at timestamp",
                  "example": "2024-06-16T00:00:00.000Z"
                },
                "w8Form": {
                  "type": "string",
                  "description": "W8 form URL"
                },
                "w9Form": {
                  "type": "string",
                  "description": "W9 form URL"
                },
                "lastUpdatedBy": {
                  "type": "object",
                  "description": "Last updated by audit info"
                },
                "email": {
                  "type": "string",
                  "description": "Affiliate email",
                  "example": "john.doe@example.com"
                },
                "revenue": {
                  "type": "number",
                  "description": "Affiliate revenue",
                  "example": 1250.5
                },
                "customer": {
                  "type": "number",
                  "description": "Customer count",
                  "example": 15
                },
                "lead": {
                  "type": "number",
                  "description": "Lead count",
                  "example": 5
                },
                "droppedCustomer": {
                  "type": "number",
                  "description": "Dropped customer count",
                  "example": 2
                },
                "clickCount": {
                  "type": "number",
                  "description": "Click count",
                  "example": 100
                },
                "paid": {
                  "type": "number",
                  "description": "Paid amount",
                  "example": 500
                },
                "currency": {
                  "type": "string",
                  "description": "Currency code",
                  "example": "USD"
                },
                "owned": {
                  "type": "number",
                  "description": "Owned amount",
                  "example": 750
                }
              },
              "required": [
                "_id",
                "locationId",
                "email"
              ],
              "title": "OAuthAffiliateListItemResponseDto"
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
                    "description": "Total affiliates matching the applied filters",
                    "example": 42
                  }
                },
                "required": [
                  "count"
                ],
                "title": "AffiliateListMetaResponseDto"
              }
            ]
          }
        },
        "required": [
          "affiliates",
          "meta"
        ],
        "title": "ListAffiliatesResponseDto"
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
curl -L -X GET 'https://services.leadconnectorhq.com/affiliate-manager/<locationId>/affiliates' \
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
  const response = await fetch('https://services.leadconnectorhq.com/affiliate-manager/<locationId>/affiliates', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/affiliate-manager/{locationId}/affiliates"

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
  CURLOPT_URL => 'https://services.leadconnectorhq.com/affiliate-manager/<locationId>/affiliates',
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
  .get("https://services.leadconnectorhq.com/affiliate-manager/<locationId>/affiliates")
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
  url := "https://services.leadconnectorhq.com/affiliate-manager/<locationId>/affiliates"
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

url = URI("https://services.leadconnectorhq.com/affiliate-manager/<locationId>/affiliates")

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

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/affiliate-manager/<locationId>/affiliates' -Method 'GET' -Headers $headers
$response | ConvertTo-Json
```
