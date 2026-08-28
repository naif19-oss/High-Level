# Upsert Opportunity

POST https://services.leadconnectorhq.com/opportunities/upsert

Upsert Opportunity

## Authentication

**Scopes:** opportunities.write

**Auth Methods:** OAuth Access Token, Private Integration Token

**Token Types:** Sub-Account Token

## Parameters

### Header Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `Version` | string | Yes | API Version |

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
    "/opportunities/upsert": {
      "post": {
        "summary": "Upsert Opportunity",
        "operationId": "upsertOpportunity",
        "description": "Upsert Opportunity",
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
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/UpsertOpportunityDto"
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
                  "$ref": "#/components/schemas/UpsertOpportunitySuccessfulResponseDto"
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
              "opportunities.write"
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
      "UpsertOpportunityDto": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "description": "opportunityId",
            "example": "yWQobCRIhRguQtD2llvk"
          },
          "pipelineId": {
            "type": "string",
            "description": "pipeline Id",
            "example": "bCkKGpDsyPP4peuKowkG"
          },
          "locationId": {
            "type": "string",
            "description": "locationId",
            "example": "CLu7BaljjqrEjBGKTNNe"
          },
          "followers": {
            "description": "contactId",
            "example": "LiKJ2vnRg5ETM8Z19K7",
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "isRemoveAllFollowers": {
            "type": "boolean",
            "description": "isRemoveAllFollowers",
            "example": true
          },
          "followersActionType": {
            "type": "string",
            "description": "followers action type",
            "enum": [
              "add",
              "remove"
            ],
            "example": "add"
          },
          "name": {
            "type": "string",
            "description": "name",
            "example": "opportunity name"
          },
          "status": {
            "type": "string",
            "description": "Current status of the opportunity",
            "enum": [
              "open",
              "won",
              "lost",
              "abandoned",
              "all"
            ],
            "example": "open"
          },
          "pipelineStageId": {
            "type": "string",
            "description": "Identifier of the pipeline stage",
            "example": "7915dedc-8f18-44d5-8bc3-77c04e994a10"
          },
          "monetaryValue": {
            "type": "object",
            "description": "Monetary value of the opportunity",
            "example": 220
          },
          "forecastExpectedCloseDate": {
            "type": "string",
            "description": "Expected close date. Supported formats: YYYY/MM/DD, MM/DD/YYYY, YYYY-MM-DD, MM-DD-YYYY, YYYY.MM.DD, MM.DD.YYYY, or ISO 8601",
            "example": "2026-04-23"
          },
          "forecastProbability": {
            "type": "number",
            "description": "Forecast probability",
            "example": 20
          },
          "assignedTo": {
            "type": "string",
            "description": "Identifier of the user the opportunity is assigned to",
            "example": "082goXVW3lIExEQPOnd3"
          },
          "lostReasonId": {
            "type": "string",
            "description": "lost reason Id",
            "example": "CLu7BaljjqrEjBGKTNNe"
          }
        },
        "required": [
          "pipelineId",
          "locationId",
          "followers",
          "isRemoveAllFollowers",
          "followersActionType"
        ],
        "title": "UpsertOpportunityDto"
      },
      "UpsertOpportunitySuccessfulResponseDto": {
        "type": "object",
        "properties": {
          "opportunity": {
            "type": "object",
            "description": "Updated / New Opportunity",
            "example": {}
          },
          "new": {
            "type": "boolean",
            "description": "Indicates whether the opportunity was newly created (true) or updated (false)",
            "example": true
          }
        },
        "required": [
          "opportunity",
          "new"
        ],
        "title": "UpsertOpportunitySuccessfulResponseDto"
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
  "id": "yWQobCRIhRguQtD2llvk",
  "pipelineId": "bCkKGpDsyPP4peuKowkG",
  "locationId": "CLu7BaljjqrEjBGKTNNe",
  "followers": "LiKJ2vnRg5ETM8Z19K7",
  "isRemoveAllFollowers": true,
  "followersActionType": "add",
  "name": "opportunity name",
  "status": "open",
  "pipelineStageId": "7915dedc-8f18-44d5-8bc3-77c04e994a10",
  "monetaryValue": 220,
  "forecastExpectedCloseDate": "2026-04-23",
  "forecastProbability": 20,
  "assignedTo": "082goXVW3lIExEQPOnd3",
  "lostReasonId": "CLu7BaljjqrEjBGKTNNe"
};

const response = await ghl.opportunities.upsertOpportunity(body);
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

body = {
    "id": "yWQobCRIhRguQtD2llvk",
    "pipelineId": "bCkKGpDsyPP4peuKowkG",
    "locationId": "CLu7BaljjqrEjBGKTNNe",
    "followers": "LiKJ2vnRg5ETM8Z19K7",
    "isRemoveAllFollowers": true,
    "followersActionType": "add",
    "name": "opportunity name",
    "status": "open",
    "pipelineStageId": "7915dedc-8f18-44d5-8bc3-77c04e994a10",
    "monetaryValue": 220,
    "forecastExpectedCloseDate": "2026-04-23",
    "forecastProbability": 20,
    "assignedTo": "082goXVW3lIExEQPOnd3",
    "lostReasonId": "CLu7BaljjqrEjBGKTNNe"
}

response = await client.opportunities.upsert_opportunity(body=body)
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
    'id' => 'yWQobCRIhRguQtD2llvk',
    'pipelineId' => 'bCkKGpDsyPP4peuKowkG',
    'locationId' => 'CLu7BaljjqrEjBGKTNNe',
    'followers' => 'LiKJ2vnRg5ETM8Z19K7',
    'isRemoveAllFollowers' => true,
    'followersActionType' => 'add',
    'name' => 'opportunity name',
    'status' => 'open',
    'pipelineStageId' => '7915dedc-8f18-44d5-8bc3-77c04e994a10',
    'monetaryValue' => 220,
    'forecastExpectedCloseDate' => '2026-04-23',
    'forecastProbability' => 20,
    'assignedTo' => '082goXVW3lIExEQPOnd3',
    'lostReasonId' => 'CLu7BaljjqrEjBGKTNNe'
];

$response = $ghl->opportunities->upsertOpportunity($body);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X POST 'https://services.leadconnectorhq.com/opportunities/upsert' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "id": "yWQobCRIhRguQtD2llvk",
  "pipelineId": "bCkKGpDsyPP4peuKowkG",
  "locationId": "CLu7BaljjqrEjBGKTNNe",
  "followers": "LiKJ2vnRg5ETM8Z19K7",
  "isRemoveAllFollowers": true,
  "followersActionType": "add",
  "name": "opportunity name",
  "status": "open",
  "pipelineStageId": "7915dedc-8f18-44d5-8bc3-77c04e994a10",
  "monetaryValue": 220,
  "forecastExpectedCloseDate": "2026-04-23",
  "forecastProbability": 20,
  "assignedTo": "082goXVW3lIExEQPOnd3",
  "lostReasonId": "CLu7BaljjqrEjBGKTNNe"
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
      "id": "yWQobCRIhRguQtD2llvk",
      "pipelineId": "bCkKGpDsyPP4peuKowkG",
      "locationId": "CLu7BaljjqrEjBGKTNNe",
      "followers": "LiKJ2vnRg5ETM8Z19K7",
      "isRemoveAllFollowers": true,
      "followersActionType": "add",
      "name": "opportunity name",
      "status": "open",
      "pipelineStageId": "7915dedc-8f18-44d5-8bc3-77c04e994a10",
      "monetaryValue": 220,
      "forecastExpectedCloseDate": "2026-04-23",
      "forecastProbability": 20,
      "assignedTo": "082goXVW3lIExEQPOnd3",
      "lostReasonId": "CLu7BaljjqrEjBGKTNNe"
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/opportunities/upsert', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/opportunities/upsert"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "id": "yWQobCRIhRguQtD2llvk",
    "pipelineId": "bCkKGpDsyPP4peuKowkG",
    "locationId": "CLu7BaljjqrEjBGKTNNe",
    "followers": "LiKJ2vnRg5ETM8Z19K7",
    "isRemoveAllFollowers": true,
    "followersActionType": "add",
    "name": "opportunity name",
    "status": "open",
    "pipelineStageId": "7915dedc-8f18-44d5-8bc3-77c04e994a10",
    "monetaryValue": 220,
    "forecastExpectedCloseDate": "2026-04-23",
    "forecastProbability": 20,
    "assignedTo": "082goXVW3lIExEQPOnd3",
    "lostReasonId": "CLu7BaljjqrEjBGKTNNe"
}

response = requests.post(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/opportunities/upsert',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'POST',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "id": "yWQobCRIhRguQtD2llvk",
  "pipelineId": "bCkKGpDsyPP4peuKowkG",
  "locationId": "CLu7BaljjqrEjBGKTNNe",
  "followers": "LiKJ2vnRg5ETM8Z19K7",
  "isRemoveAllFollowers": true,
  "followersActionType": "add",
  "name": "opportunity name",
  "status": "open",
  "pipelineStageId": "7915dedc-8f18-44d5-8bc3-77c04e994a10",
  "monetaryValue": 220,
  "forecastExpectedCloseDate": "2026-04-23",
  "forecastProbability": 20,
  "assignedTo": "082goXVW3lIExEQPOnd3",
  "lostReasonId": "CLu7BaljjqrEjBGKTNNe"
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .post("https://services.leadconnectorhq.com/opportunities/upsert")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"id\":\"yWQobCRIhRguQtD2llvk\",\"pipelineId\":\"bCkKGpDsyPP4peuKowkG\",\"locationId\":\"CLu7BaljjqrEjBGKTNNe\",\"followers\":\"LiKJ2vnRg5ETM8Z19K7\",\"isRemoveAllFollowers\":true,\"followersActionType\":\"add\",\"name\":\"opportunity name\",\"status\":\"open\",\"pipelineStageId\":\"7915dedc-8f18-44d5-8bc3-77c04e994a10\",\"monetaryValue\":220,\"forecastExpectedCloseDate\":\"2026-04-23\",\"forecastProbability\":20,\"assignedTo\":\"082goXVW3lIExEQPOnd3\",\"lostReasonId\":\"CLu7BaljjqrEjBGKTNNe\"}")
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
  url := "https://services.leadconnectorhq.com/opportunities/upsert"
  payload := strings.NewReader(`{
  "id": "yWQobCRIhRguQtD2llvk",
  "pipelineId": "bCkKGpDsyPP4peuKowkG",
  "locationId": "CLu7BaljjqrEjBGKTNNe",
  "followers": "LiKJ2vnRg5ETM8Z19K7",
  "isRemoveAllFollowers": true,
  "followersActionType": "add",
  "name": "opportunity name",
  "status": "open",
  "pipelineStageId": "7915dedc-8f18-44d5-8bc3-77c04e994a10",
  "monetaryValue": 220,
  "forecastExpectedCloseDate": "2026-04-23",
  "forecastProbability": 20,
  "assignedTo": "082goXVW3lIExEQPOnd3",
  "lostReasonId": "CLu7BaljjqrEjBGKTNNe"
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

url = URI("https://services.leadconnectorhq.com/opportunities/upsert")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Post.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "id": "yWQobCRIhRguQtD2llvk",
  "pipelineId": "bCkKGpDsyPP4peuKowkG",
  "locationId": "CLu7BaljjqrEjBGKTNNe",
  "followers": "LiKJ2vnRg5ETM8Z19K7",
  "isRemoveAllFollowers": true,
  "followersActionType": "add",
  "name": "opportunity name",
  "status": "open",
  "pipelineStageId": "7915dedc-8f18-44d5-8bc3-77c04e994a10",
  "monetaryValue": 220,
  "forecastExpectedCloseDate": "2026-04-23",
  "forecastProbability": 20,
  "assignedTo": "082goXVW3lIExEQPOnd3",
  "lostReasonId": "CLu7BaljjqrEjBGKTNNe"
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
  "id": "yWQobCRIhRguQtD2llvk",
  "pipelineId": "bCkKGpDsyPP4peuKowkG",
  "locationId": "CLu7BaljjqrEjBGKTNNe",
  "followers": "LiKJ2vnRg5ETM8Z19K7",
  "isRemoveAllFollowers": true,
  "followersActionType": "add",
  "name": "opportunity name",
  "status": "open",
  "pipelineStageId": "7915dedc-8f18-44d5-8bc3-77c04e994a10",
  "monetaryValue": 220,
  "forecastExpectedCloseDate": "2026-04-23",
  "forecastProbability": 20,
  "assignedTo": "082goXVW3lIExEQPOnd3",
  "lostReasonId": "CLu7BaljjqrEjBGKTNNe"
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/opportunities/upsert' -Method 'POST' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
