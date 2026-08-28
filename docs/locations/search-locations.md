# Search

GET https://services.leadconnectorhq.com/locations/search

Search Sub-Account (Formerly Location)

## Authentication

**Scopes:** locations.readonly, locations.readonly

**Auth Methods:** OAuth Access Token, Private Integration Token

**Token Types:** Agency Token, Sub-Account Token

## Parameters

### Header Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `Version` | string | Yes | API Version |

### Query Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `companyId` | string | No | The company/agency id on which you want to perform the search |
| `skip` | string | No | The value by which the results should be skipped. Default will be 0 |
| `limit` | string | No | The value by which the results should be limited. Default will be 10 |
| `order` | string | No | The order in which the results should be returned - Allowed values asc, desc. Default will be asc |
| `email` | string | No |  |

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
    "/locations/search": {
      "get": {
        "summary": "Search",
        "operationId": "search",
        "description": "Search Sub-Account (Formerly Location)",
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
            "name": "companyId",
            "required": false,
            "in": "query",
            "description": "The company/agency id on which you want to perform the search",
            "example": "5DP4iH6HLkQsiKESj6rh",
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "skip",
            "required": false,
            "in": "query",
            "example": "1",
            "description": "The value by which the results should be skipped. Default will be 0",
            "schema": {
              "default": "0",
              "type": "string"
            }
          },
          {
            "name": "limit",
            "required": false,
            "in": "query",
            "example": "10",
            "description": "The value by which the results should be limited. Default will be 10",
            "schema": {
              "default": "10",
              "type": "string"
            }
          },
          {
            "name": "order",
            "required": false,
            "in": "query",
            "example": "asc",
            "description": "The order in which the results should be returned - Allowed values asc, desc. Default will be asc",
            "schema": {
              "default": "asc",
              "type": "string"
            }
          },
          {
            "name": "email",
            "required": false,
            "in": "query",
            "example": "johndoe@mail.com",
            "schema": {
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
                  "$ref": "#/components/schemas/SearchSuccessfulResponseDto"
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
            "Agency-Access": [
              "locations.readonly"
            ]
          },
          {
            "Location-Access": [
              "locations.readonly"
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
      }
    },
    "schemas": {
      "SearchSuccessfulResponseDto": {
        "type": "object",
        "properties": {
          "locations": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "Location Id",
                  "example": "ve9EPM428h8vShlRW1KT"
                },
                "name": {
                  "type": "string",
                  "example": "Mark Shoes",
                  "description": "The name for the sub-account/location"
                },
                "phone": {
                  "type": "string",
                  "example": "+1410039940",
                  "description": "The phone number of the business for which sub-account is created"
                },
                "email": {
                  "type": "string",
                  "example": "john.doe@mail.com",
                  "description": "The email for the sub-account/location"
                },
                "address": {
                  "type": "string",
                  "example": "4th fleet street",
                  "description": "The address of the business for which sub-account is created"
                },
                "city": {
                  "type": "string",
                  "example": "New York",
                  "description": "The city where the business is located for which sub-account is created"
                },
                "state": {
                  "type": "string",
                  "example": "Illinois",
                  "description": "The state in which the business operates for which sub-account is created"
                },
                "country": {
                  "type": "string",
                  "example": "US",
                  "description": "The country in which the business is present for which sub-account is created"
                },
                "postalCode": {
                  "type": "string",
                  "example": "567654",
                  "description": "The postal code of the business for which sub-account is created"
                },
                "website": {
                  "type": "string",
                  "example": "https://yourwebsite.com",
                  "description": "The website of the business for which sub-account is created"
                },
                "timezone": {
                  "type": "string",
                  "example": "US/Central",
                  "description": "The timezone of the business for which sub-account is created"
                },
                "settings": {
                  "description": "The default settings for location",
                  "allOf": [
                    {
                      "type": "object",
                      "properties": {
                        "allowDuplicateContact": {
                          "type": "boolean",
                          "example": false
                        },
                        "allowDuplicateOpportunity": {
                          "type": "boolean",
                          "example": false
                        },
                        "allowFacebookNameMerge": {
                          "type": "boolean",
                          "example": false
                        },
                        "disableContactTimezone": {
                          "type": "boolean",
                          "example": false
                        }
                      },
                      "title": "SettingsSchema"
                    }
                  ]
                },
                "social": {
                  "description": "The social media links for location",
                  "allOf": [
                    {
                      "type": "object",
                      "properties": {
                        "facebookUrl": {
                          "type": "string",
                          "description": "Facebook URL",
                          "example": "https://www.facebook.com/"
                        },
                        "googlePlus": {
                          "type": "string",
                          "description": "Googleplus URL",
                          "example": "https://www.googleplus.com/"
                        },
                        "linkedIn": {
                          "type": "string",
                          "description": "LinkedIn URL",
                          "example": "https://www.linkedIn.com/"
                        },
                        "foursquare": {
                          "type": "string",
                          "description": "Foursquare URL",
                          "example": "https://www.foursquare.com/"
                        },
                        "twitter": {
                          "type": "string",
                          "description": "Twitter URL",
                          "example": "https://www.foutwitterrsquare.com/"
                        },
                        "yelp": {
                          "type": "string",
                          "description": "Yelp URL",
                          "example": "https://www.yelp.com/"
                        },
                        "instagram": {
                          "type": "string",
                          "description": "Instagram URL",
                          "example": "https://www.instagram.com/"
                        },
                        "youtube": {
                          "type": "string",
                          "description": "Instagram URL",
                          "example": "https://www.youtube.com/"
                        },
                        "pinterest": {
                          "type": "string",
                          "description": "Instagram URL",
                          "example": "https://www.pinterest.com/"
                        },
                        "blogRss": {
                          "type": "string",
                          "description": "Instagram URL",
                          "example": "https://www.blogRss.com/"
                        },
                        "googlePlacesId": {
                          "type": "string",
                          "description": "Google Business Places ID",
                          "example": "ChIJJGPdVbQTrjsRGUkefteUeFk"
                        }
                      },
                      "title": "SocialSchema"
                    }
                  ]
                }
              },
              "title": "GetLocationSchema"
            }
          }
        },
        "title": "SearchSuccessfulResponseDto"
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

const response = await ghl.locations.search();
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

response = await client.locations.search()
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

$response = $ghl->locations->search();
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X GET 'https://services.leadconnectorhq.com/locations/search' \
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
  const response = await fetch('https://services.leadconnectorhq.com/locations/search', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/locations/search"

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
  CURLOPT_URL => 'https://services.leadconnectorhq.com/locations/search',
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
  .get("https://services.leadconnectorhq.com/locations/search")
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
  url := "https://services.leadconnectorhq.com/locations/search"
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

url = URI("https://services.leadconnectorhq.com/locations/search")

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

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/locations/search' -Method 'GET' -Headers $headers
$response | ConvertTo-Json
```
