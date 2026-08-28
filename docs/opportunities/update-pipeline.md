# Update Pipeline

PUT https://services.leadconnectorhq.com/opportunities/pipelines/{pipelineId}

Updates an existing pipeline. The `stages` array is a full replacement — include the `id` field on existing stages to retain them, or omit it to create a new stage. You cannot remove all stages at once. Any opportunities in removed stages are automatically migrated to the lowest-position remaining stage. Pipeline and stage names must remain unique (case-insensitive) within the location. Documentation Link - https://doc.clickup.com/8631005/d/h/87cpx-709536/75a21483123abd7

## Authentication

**Scopes:** pipelines.write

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
| `pipelineId` | string | Yes | The unique identifier of the pipeline |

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
    "/opportunities/pipelines/{pipelineId}": {
      "put": {
        "summary": "Update Pipeline",
        "operationId": "updatePipeline",
        "description": "Updates an existing pipeline. The `stages` array is a full replacement — include the `id` field on existing stages to retain them, or omit it to create a new stage. You cannot remove all stages at once. Any opportunities in removed stages are automatically migrated to the lowest-position remaining stage. Pipeline and stage names must remain unique (case-insensitive) within the location. Documentation Link - https://doc.clickup.com/8631005/d/h/87cpx-709536/75a21483123abd7",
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
            "name": "pipelineId",
            "required": true,
            "in": "path",
            "description": "The unique identifier of the pipeline",
            "schema": {
              "example": "aWdODOBVOlH1RUFKWQke",
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/UpdatePipelineDto"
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
                  "$ref": "#/components/schemas/PipelinesResponseSchema"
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
            "bearer": [
              "pipelines.write"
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
      "UpdatePipelineDto": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "description": "Name of the pipeline",
            "example": "pipeline"
          },
          "stages": {
            "description": "List of stages belonging to this pipeline",
            "example": [
              {
                "name": "stage 1",
                "position": 1,
                "showInFunnel": true
              }
            ],
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "showInFunnel": {
            "type": "boolean",
            "description": "Whether the pipeline is shown in the funnel view",
            "example": false
          },
          "showInPieChart": {
            "type": "boolean",
            "description": "Whether the pipeline is shown in the pie chart view",
            "example": true
          },
          "useOpportunityProbability": {
            "type": "boolean",
            "description": "Whether stage-level win probability is enabled for this pipeline",
            "example": true
          },
          "colorRenderMode": {
            "type": "string",
            "enum": [
              "dot",
              "bg-tint",
              "none"
            ],
            "description": "How pipeline/stage colors are rendered",
            "example": "dot"
          }
        },
        "title": "UpdatePipelineDto"
      },
      "PipelinesResponseSchema": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "description": "Unique identifier of the pipeline",
            "example": "aWdODOBVOlH1RUFKWQke"
          },
          "name": {
            "type": "string",
            "description": "Name of the pipeline",
            "example": "new pipeline"
          },
          "stages": {
            "description": "Stages belonging to this pipeline",
            "example": [],
            "type": "array",
            "items": {
              "type": "array"
            }
          },
          "showInFunnel": {
            "type": "boolean",
            "description": "Whether the pipeline is shown in the funnel view",
            "example": false
          },
          "showInPieChart": {
            "type": "boolean",
            "description": "Whether the pipeline is shown in the pie chart view",
            "example": true
          },
          "locationId": {
            "type": "string",
            "description": "Identifier of the location (sub-account) this pipeline belongs to",
            "example": "VeMHYX28Satp2p7XVKbb"
          },
          "useOpportunityProbability": {
            "type": "boolean",
            "description": "Whether stage-level win probability is enabled for this pipeline",
            "example": true
          },
          "colorRenderMode": {
            "type": "string",
            "enum": [
              "dot",
              "bg-tint",
              "none"
            ],
            "description": "How pipeline/stage colors are rendered",
            "example": "dot"
          },
          "position": {
            "type": "string",
            "example": "a0V",
            "description": "Fractional-index key used to sort pipelines. Updated when the user reorders pipelines (via drag-and-drop or the reorder modal)."
          }
        },
        "title": "PipelinesResponseSchema"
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

const body = {
  "name": "pipeline",
  "stages": [
    {
      "name": "stage 1",
      "position": 1,
      "showInFunnel": true
    }
  ],
  "showInFunnel": false,
  "showInPieChart": true,
  "useOpportunityProbability": true,
  "colorRenderMode": "dot"
};

const response = await ghl.opportunities.updatePipeline('<PIPELINEID>', body);
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

body = {
    "name": "pipeline",
    "stages": [
        {
            "name": "stage 1",
            "position": 1,
            "showInFunnel": true
        }
    ],
    "showInFunnel": false,
    "showInPieChart": true,
    "useOpportunityProbability": true,
    "colorRenderMode": "dot"
}

response = await client.opportunities.update_pipeline('<PIPELINEID>', body=body)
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
    'name' => 'pipeline',
    'stages' => [
        [
            'name' => 'stage 1',
            'position' => 1,
            'showInFunnel' => true
        ]
    ],
    'showInFunnel' => false,
    'showInPieChart' => true,
    'useOpportunityProbability' => true,
    'colorRenderMode' => 'dot'
];

$response = $ghl->opportunities->updatePipeline('<PIPELINEID>', $body);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X PUT 'https://services.leadconnectorhq.com/opportunities/pipelines/<pipelineId>' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "name": "pipeline",
  "stages": [
    {
      "name": "stage 1",
      "position": 1,
      "showInFunnel": true
    }
  ],
  "showInFunnel": false,
  "showInPieChart": true,
  "useOpportunityProbability": true,
  "colorRenderMode": "dot"
}'
```

**Node.js**

```javascript
const options = {
  method: 'PUT',
  headers: {
    Authorization: 'Bearer <TOKEN>',
    Version: 'v3',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
      "name": "pipeline",
      "stages": [
        {
          "name": "stage 1",
          "position": 1,
          "showInFunnel": true
        }
      ],
      "showInFunnel": false,
      "showInPieChart": true,
      "useOpportunityProbability": true,
      "colorRenderMode": "dot"
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/opportunities/pipelines/<pipelineId>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/opportunities/pipelines/{pipelineId}"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "name": "pipeline",
    "stages": [
        {
            "name": "stage 1",
            "position": 1,
            "showInFunnel": true
        }
    ],
    "showInFunnel": false,
    "showInPieChart": true,
    "useOpportunityProbability": true,
    "colorRenderMode": "dot"
}

response = requests.put(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/opportunities/pipelines/<pipelineId>',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'PUT',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "name": "pipeline",
  "stages": [
    {
      "name": "stage 1",
      "position": 1,
      "showInFunnel": true
    }
  ],
  "showInFunnel": false,
  "showInPieChart": true,
  "useOpportunityProbability": true,
  "colorRenderMode": "dot"
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .put("https://services.leadconnectorhq.com/opportunities/pipelines/<pipelineId>")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"name\":\"pipeline\",\"stages\":[{\"name\":\"stage 1\",\"position\":1,\"showInFunnel\":true}],\"showInFunnel\":false,\"showInPieChart\":true,\"useOpportunityProbability\":true,\"colorRenderMode\":\"dot\"}")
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
  url := "https://services.leadconnectorhq.com/opportunities/pipelines/<pipelineId>"
  payload := strings.NewReader(`{
  "name": "pipeline",
  "stages": [
    {
      "name": "stage 1",
      "position": 1,
      "showInFunnel": true
    }
  ],
  "showInFunnel": false,
  "showInPieChart": true,
  "useOpportunityProbability": true,
  "colorRenderMode": "dot"
}`)
  req, _ := http.NewRequest("PUT", url, payload)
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

url = URI("https://services.leadconnectorhq.com/opportunities/pipelines/<pipelineId>")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Put.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "name": "pipeline",
  "stages": [
    {
      "name": "stage 1",
      "position": 1,
      "showInFunnel": true
    }
  ],
  "showInFunnel": false,
  "showInPieChart": true,
  "useOpportunityProbability": true,
  "colorRenderMode": "dot"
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
  "name": "pipeline",
  "stages": [
    {
      "name": "stage 1",
      "position": 1,
      "showInFunnel": true
    }
  ],
  "showInFunnel": false,
  "showInPieChart": true,
  "useOpportunityProbability": true,
  "colorRenderMode": "dot"
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/opportunities/pipelines/<pipelineId>' -Method 'PUT' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
