# Get Company

GET https://services.leadconnectorhq.com/companies/{companyId}

Get Comapny

## Authentication

**Scopes:** companies.readonly

**Auth Methods:** OAuth Access Token, Private Integration Token

**Token Types:** Agency Token

## Parameters

### Header Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `Version` | string | Yes | API Version |

### Path Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `companyId` | string | Yes |  |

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
    "/companies/{companyId}": {
      "get": {
        "summary": "Get Company",
        "operationId": "getCompany",
        "description": "Get Comapny",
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
            "required": true,
            "in": "path",
            "schema": {
              "example": "ve9EPM428h8vShlRW1KT",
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
                  "$ref": "#/components/schemas/GetCompanyByIdSuccessfulResponseDto"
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
              "companies.readonly"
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
      "GetCompanyByIdSuccessfulResponseDto": {
        "type": "object",
        "properties": {
          "company": {
            "type": "object",
            "properties": {
              "id": {
                "type": "string",
                "example": "seD4PfOuKoVMLkEZqohJ"
              },
              "name": {
                "type": "string",
                "example": "Tesla inc"
              },
              "email": {
                "type": "string",
                "example": "john@deo.com"
              },
              "logoUrl": {
                "type": "string",
                "example": "https://firebasestorage.googleapis.com/v0/b/highlevel-staging.appspot.com/o/companyPhotos%2F5DP4iH6HLkQsiKESj6rh.gif?alt=media&token=2aec9720-59a7-46af-a187-d4a2774ee873"
              },
              "phone": {
                "type": "string",
                "example": "+1202-555-0107"
              },
              "website": {
                "type": "string",
                "example": "https://www.tesla.com"
              },
              "domain": {
                "type": "string",
                "example": "https://app.myawesomedomain.com"
              },
              "spareDomain": {
                "type": "string",
                "example": "link.msgsndr.com"
              },
              "privacyPolicy": {
                "type": "string",
                "example": "https://app.gohighlevel.com/privacy_policy"
              },
              "termsConditions": {
                "type": "string",
                "example": "https://app.gohighlevel.com/terms-of-service"
              },
              "address": {
                "type": "string",
                "example": "3500 Deer Creek Road"
              },
              "city": {
                "type": "string",
                "example": "Palo Alto"
              },
              "postalCode": {
                "type": "string",
                "example": "94304"
              },
              "country": {
                "type": "string",
                "example": "US"
              },
              "state": {
                "type": "string",
                "example": "CA"
              },
              "timezone": {
                "type": "string",
                "example": "US/Central"
              },
              "relationshipNumber": {
                "type": "string",
                "example": "x-xxx-xxx"
              },
              "subdomain": {
                "type": "string",
                "example": "https://app.myawesomedomain.com/subdomain"
              },
              "plan": {
                "type": "number",
                "example": 1
              },
              "currency": {
                "type": "string",
                "example": ""
              },
              "customerType": {
                "type": "string",
                "example": "agency"
              },
              "termsOfServiceVersion": {
                "type": "string",
                "example": "06/01/2022"
              },
              "termsOfServiceAcceptedBy": {
                "type": "string",
                "example": "SDfdf355Dfggdee"
              },
              "twilioTrialMode": {
                "type": "boolean",
                "example": true
              },
              "twilioFreeCredits": {
                "type": "number",
                "example": 100
              },
              "termsOfServiceAcceptedDate": {
                "type": "string",
                "example": ""
              },
              "privacyPolicyVersion": {
                "type": "string",
                "example": "06/01/2022"
              },
              "privacyPolicyAcceptedBy": {
                "type": "string",
                "example": "SDfdf355Dfggdee"
              },
              "privacyPolicyAcceptedDate": {
                "type": "string",
                "example": ""
              },
              "affiliatePolicyVersion": {
                "type": "string",
                "example": "06/01/2022"
              },
              "affiliatePolicyAcceptedBy": {
                "type": "string",
                "example": "SDfdf355Dfggdee"
              },
              "affiliatePolicyAcceptedDate": {
                "type": "string",
                "example": ""
              },
              "isReselling": {
                "type": "boolean",
                "example": true
              },
              "onboardingInfo": {
                "example": "",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "pending": {
                        "type": "boolean",
                        "example": "true"
                      },
                      "haveWebsite": {
                        "type": "boolean",
                        "example": ""
                      },
                      "websiteUrl": {
                        "type": "string",
                        "example": ""
                      },
                      "industryServed": {
                        "type": "string",
                        "example": ""
                      },
                      "customerCount": {
                        "type": "string",
                        "example": ""
                      },
                      "tools": {
                        "example": "",
                        "type": "array",
                        "items": {
                          "type": "string"
                        }
                      },
                      "location": {
                        "type": "boolean",
                        "example": ""
                      },
                      "conversationDemo": {
                        "type": "boolean",
                        "example": ""
                      },
                      "locationId": {
                        "type": "string",
                        "example": ""
                      },
                      "snapshotId": {
                        "type": "string",
                        "example": ""
                      },
                      "planId": {
                        "type": "string",
                        "description": "Selected agency plan unique plan Id",
                        "example": "plan_EOi37NLV12u68i"
                      },
                      "affiliateSignup": {
                        "type": "boolean",
                        "description": "Set to true if it is from affiliate",
                        "example": true
                      },
                      "hasJoinedKickoffCall": {
                        "type": "boolean",
                        "description": "Set to true if user joined onboarding call",
                        "example": true
                      },
                      "kickoffActionTaken": {
                        "type": "boolean",
                        "description": "Set to true if user joined onboarding call",
                        "example": true
                      },
                      "hasJoinedImplementationCall": {
                        "type": "boolean",
                        "description": "Set to true if user joined implementation call",
                        "example": true
                      },
                      "version": {
                        "type": "string",
                        "description": "This helps in A/B tracking of onboarding flow",
                        "example": "1"
                      },
                      "metaData": {
                        "type": "object",
                        "description": "metaData for onboarding",
                        "example": true
                      }
                    },
                    "required": [
                      "pending"
                    ],
                    "title": "IOnboardingDto"
                  }
                ]
              },
              "upgradeEnabledForClients": {
                "type": "boolean",
                "example": true,
                "description": "Flag to set if upgrade plan is enabled"
              },
              "cancelEnabledForClients": {
                "type": "boolean",
                "example": true,
                "description": "Flag to set if cancel plan is enabled"
              },
              "autoSuspendEnabled": {
                "type": "boolean",
                "example": true,
                "description": "Flag to set if auto suspend is enabled"
              },
              "saasSettings": {
                "type": "object",
                "example": {
                  "agencyDashboardVisibleTo": "string",
                  "stripeConnectInitiatedBy": "string"
                },
                "description": "Saas Settings"
              },
              "stripeConnectId": {
                "type": "string",
                "example": ""
              },
              "enableDepreciatedFeatures": {
                "type": "boolean",
                "example": true
              },
              "premiumUpgraded": {
                "type": "boolean",
                "description": "If you want to enable / disable Priority Support for any agency. Default value is false.",
                "example": false,
                "default": false
              },
              "status": {
                "type": "string",
                "example": "active-trial"
              },
              "locationCount": {
                "type": "number",
                "example": 10
              },
              "disableEmailService": {
                "type": "boolean",
                "example": false
              },
              "referralId": {
                "type": "string",
                "example": "john-doe-21"
              },
              "isEnterpriseAccount": {
                "type": "boolean",
                "example": true
              },
              "businessNiche": {
                "type": "string",
                "example": "Accounting School",
                "description": "The business niche in which the agency is operating"
              },
              "businessCategory": {
                "type": "string",
                "example": "Automotive",
                "description": "Business category"
              },
              "businessAffinityGroup": {
                "type": "string",
                "example": "Vehicle Dealerships",
                "description": "The affinity group of the agency"
              },
              "isSandboxAccount": {
                "type": "boolean",
                "example": true
              },
              "enableNewSubAccountDefaultData": {
                "type": "boolean",
                "example": false,
                "description": "Flag to determine if new sub-accounts should use default data"
              }
            },
            "title": "GetCompanyByIdSchema"
          }
        },
        "title": "GetCompanyByIdSuccessfulResponseDto"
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

const response = await ghl.companies.getCompany('<COMPANYID>');
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

response = await client.companies.get_company('<COMPANYID>')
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

$response = $ghl->companies->getCompany('<COMPANYID>');
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X GET 'https://services.leadconnectorhq.com/companies/<companyId>' \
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
  const response = await fetch('https://services.leadconnectorhq.com/companies/<companyId>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/companies/{companyId}"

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
  CURLOPT_URL => 'https://services.leadconnectorhq.com/companies/<companyId>',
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
  .get("https://services.leadconnectorhq.com/companies/<companyId>")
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
  url := "https://services.leadconnectorhq.com/companies/<companyId>"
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

url = URI("https://services.leadconnectorhq.com/companies/<companyId>")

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

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/companies/<companyId>' -Method 'GET' -Headers $headers
$response | ConvertTo-Json
```
