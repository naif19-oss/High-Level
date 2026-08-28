# Get Snapshot Push between Dates

GET https://services.leadconnectorhq.com/snapshots/snapshot-status/{snapshotId}

Get list of sub-accounts snapshot pushed in time period

## Authentication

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
| `snapshotId` | string | Yes |  |

### Query Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `companyId` | string | Yes |  |
| `from` | string | Yes | Only accepts ISO 8601 format |
| `to` | string | Yes | Only accepts ISO 8601 format |
| `lastDoc` | string | Yes | Id for last document till what you want to skip |
| `limit` | string | No | Limit of documents to return. Default is 20 |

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
    "/snapshots/snapshot-status/{snapshotId}": {
      "get": {
        "summary": "Get Snapshot Push between Dates",
        "operationId": "getSnapshotPushBetweenDates",
        "description": "Get list of sub-accounts snapshot pushed in time period",
        "parameters": [
          {
            "name": "snapshotId",
            "required": true,
            "in": "path",
            "schema": {
              "type": "string",
              "example": "39It2BFz7EkNaNBALPif"
            }
          },
          {
            "name": "companyId",
            "required": true,
            "in": "query",
            "schema": {
              "type": "string",
              "example": "5D112kQsiKESj6rash"
            }
          },
          {
            "name": "from",
            "required": true,
            "description": "Only accepts ISO 8601 format",
            "in": "query",
            "schema": {
              "type": "string",
              "example": "2022-10-10T12:00:00Z or 2022-10-10"
            }
          },
          {
            "name": "to",
            "required": true,
            "description": "Only accepts ISO 8601 format",
            "in": "query",
            "schema": {
              "type": "string",
              "example": "2023-12-18T11:59:59Z or 2023-12-18"
            }
          },
          {
            "name": "lastDoc",
            "required": true,
            "description": "Id for last document till what you want to skip",
            "in": "query",
            "schema": {
              "type": "string",
              "example": "VUJO4Sw2TrDNZ5lx4wZg"
            }
          },
          {
            "name": "limit",
            "required": false,
            "description": "Limit of documents to return. Default is 20",
            "in": "query",
            "schema": {
              "type": "string",
              "example": "10"
            }
          },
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
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GetSnapshotPushStatusSuccessfulResponseDTO"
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
          }
        },
        "security": [
          {
            "Agency-Access": []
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
        "description": "Use the Access Token generated with user type as Location (OR) Personal Integration Token from Location.",
        "type": "http"
      },
      "Location-Access": {
        "scheme": "bearer",
        "bearerFormat": "JWT",
        "name": "Authorization",
        "in": "header",
        "description": "Use the Access Token generated with user type as Location (OR) Personal Integration Token from Location.",
        "type": "http"
      },
      "Agency-Access": {
        "scheme": "bearer",
        "bearerFormat": "JWT",
        "name": "Authorization",
        "in": "header",
        "description": "Use the Access Token generated with user type as Agency (OR) Personal Integration Token from Agency.",
        "type": "http"
      }
    },
    "schemas": {
      "GetSnapshotPushStatusSuccessfulResponseDTO": {
        "type": "object",
        "properties": {
          "data": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string",
                  "example": "1eM2UgkfaECOYyUdCo9Pa",
                  "description": "Document id"
                },
                "locationId": {
                  "type": "string",
                  "example": "BrKClvyvdxhJ9Mxz2pzQ",
                  "description": "Sub-account id"
                },
                "status": {
                  "type": "string",
                  "example": "processing",
                  "description": "Status of snapshot push"
                },
                "dateAdded": {
                  "format": "date-time",
                  "type": "string",
                  "example": "10/28/2022, 6:24:54 PM",
                  "description": "Timestamp of when snapshot processing starts for sub-account "
                }
              },
              "title": "SnapshotStatusSchema"
            }
          }
        },
        "title": "GetSnapshotPushStatusSuccessfulResponseDTO"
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

const response = await ghl.snapshots.getSnapshotPushBetweenDates('<SNAPSHOTID>', { companyId: '<COMPANYID>', from: '<FROM>', to: '<TO>', lastDoc: '<LASTDOC>' });
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

response = await client.snapshots.get_snapshot_push_between_dates('<SNAPSHOTID>', companyId='<COMPANYID>', from='<FROM>', to='<TO>', lastDoc='<LASTDOC>')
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

$response = $ghl->snapshots->getSnapshotPushBetweenDates('<SNAPSHOTID>', ['companyId' => '<COMPANYID>', 'from' => '<FROM>', 'to' => '<TO>', 'lastDoc' => '<LASTDOC>']);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X GET 'https://services.leadconnectorhq.com/snapshots/snapshot-status/<snapshotId>?companyId=<COMPANYID>&from=<FROM>&to=<TO>&lastDoc=<LASTDOC>' \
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
  const response = await fetch('https://services.leadconnectorhq.com/snapshots/snapshot-status/<snapshotId>?companyId=<COMPANYID>&from=<FROM>&to=<TO>&lastDoc=<LASTDOC>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/snapshots/snapshot-status/{snapshotId}"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

params = {
    "companyId": "<COMPANYID>",
    "from": "<FROM>",
    "to": "<TO>",
    "lastDoc": "<LASTDOC>"
}

response = requests.get(url, params=params, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/snapshots/snapshot-status/<snapshotId>?companyId=<COMPANYID>&from=<FROM>&to=<TO>&lastDoc=<LASTDOC>',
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
  .get("https://services.leadconnectorhq.com/snapshots/snapshot-status/<snapshotId>?companyId=<COMPANYID>&from=<FROM>&to=<TO>&lastDoc=<LASTDOC>")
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
  url := "https://services.leadconnectorhq.com/snapshots/snapshot-status/<snapshotId>?companyId=<COMPANYID>&from=<FROM>&to=<TO>&lastDoc=<LASTDOC>"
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

url = URI("https://services.leadconnectorhq.com/snapshots/snapshot-status/<snapshotId>?companyId=<COMPANYID>&from=<FROM>&to=<TO>&lastDoc=<LASTDOC>")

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

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/snapshots/snapshot-status/<snapshotId>?companyId=<COMPANYID>&from=<FROM>&to=<TO>&lastDoc=<LASTDOC>' -Method 'GET' -Headers $headers
$response | ConvertTo-Json
```
