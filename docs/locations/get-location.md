# Get Sub-Account (Formerly Location)

GET https://services.leadconnectorhq.com/locations/{locationId}

Get details of a Sub-Account (Formerly Location) by passing the sub-account id

## Authentication

**Scopes:** locations.readonly, locations.readonly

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
| `locationId` | string | Yes | Location Id |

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
    "/locations/{locationId}": {
      "get": {
        "summary": "Get Sub-Account (Formerly Location)",
        "operationId": "getSubaccountFormerlyLocation",
        "description": "Get details of a Sub-Account (Formerly Location) by passing the sub-account id",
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
            "in": "path",
            "description": "Location Id",
            "example": "ve9EPM428h8vShlRW1KT",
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
                  "$ref": "#/components/schemas/GetLocationByIdSuccessfulResponseDto"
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
              "locations.readonly"
            ]
          },
          {
            "Agency-Access": [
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
      "GetLocationByIdSuccessfulResponseDto": {
        "type": "object",
        "properties": {
          "location": {
            "type": "object",
            "properties": {
              "id": {
                "type": "string",
                "example": "ve9EPM428h8vShlRW1KT"
              },
              "companyId": {
                "type": "string",
                "example": "5DP4iH6HLkQsiKESj6rh"
              },
              "name": {
                "type": "string",
                "example": "dentist"
              },
              "domain": {
                "type": "string",
                "example": "test.msgsndr.com"
              },
              "address": {
                "type": "string",
                "example": "ganthi nagar, gyanbabu chauk motihati"
              },
              "city": {
                "type": "string",
                "example": "motihari"
              },
              "state": {
                "type": "string",
                "example": "Loca"
              },
              "logoUrl": {
                "type": "string",
                "example": "https://dummyimage.com/o/locationPhotos%2Fve9EPM428h8vShlRW1KT.jpeg"
              },
              "country": {
                "type": "string",
                "example": "IN"
              },
              "postalCode": {
                "type": "string",
                "example": "567654"
              },
              "website": {
                "type": "string",
                "example": "https://gohighlevel.com/"
              },
              "timezone": {
                "type": "string",
                "example": "America/Chicago"
              },
              "firstName": {
                "type": "string",
                "example": "Dr. Rane"
              },
              "lastName": {
                "type": "string",
                "example": "deo"
              },
              "email": {
                "type": "string",
                "example": "rane@due.com"
              },
              "phone": {
                "type": "string",
                "example": "+919039160788"
              },
              "business": {
                "type": "object",
                "properties": {
                  "name": {
                    "type": "string",
                    "example": "dentist"
                  },
                  "address": {
                    "type": "string",
                    "example": "MIG 14, Delhi"
                  },
                  "city": {
                    "type": "string",
                    "example": "delhi"
                  },
                  "state": {
                    "type": "string",
                    "example": "delhi"
                  },
                  "country": {
                    "type": "string",
                    "example": "IN"
                  },
                  "postalCode": {
                    "type": "string",
                    "example": "567654"
                  },
                  "website": {
                    "type": "string",
                    "example": "https://gohighlevel.com/"
                  },
                  "timezone": {
                    "type": "string",
                    "example": "America/Chicago"
                  },
                  "logoUrl": {
                    "type": "string",
                    "example": "https://dummyimage.com/o/locationPhotos%2Fve9EPM428h8vShlRW1KT.jpeg"
                  }
                },
                "title": "BusinessSchema"
              },
              "social": {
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
              },
              "settings": {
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
              },
              "reseller": {
                "type": "object"
              }
            },
            "title": "GetLocationByIdSchema"
          }
        },
        "title": "GetLocationByIdSuccessfulResponseDto"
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

const response = await ghl.locations.getSubaccountFormerlyLocation('<LOCATIONID>');
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

response = await client.locations.get_subaccount_formerly_location('<LOCATIONID>')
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

$response = $ghl->locations->getSubaccountFormerlyLocation('<LOCATIONID>');
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X GET 'https://services.leadconnectorhq.com/locations/<locationId>' \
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
  const response = await fetch('https://services.leadconnectorhq.com/locations/<locationId>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/locations/{locationId}"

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
  CURLOPT_URL => 'https://services.leadconnectorhq.com/locations/<locationId>',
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
  .get("https://services.leadconnectorhq.com/locations/<locationId>")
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
  url := "https://services.leadconnectorhq.com/locations/<locationId>"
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

url = URI("https://services.leadconnectorhq.com/locations/<locationId>")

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

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/locations/<locationId>' -Method 'GET' -Headers $headers
$response | ConvertTo-Json
```
