# List Agents

GET https://services.leadconnectorhq.com/agent-studio/agent

Lists all active agents for the specified location. locationId is required parameter to ensure optimal performance. Supports pagination using limit and offset. Optionally filter by isPublished=true to return only agents with a published production version.

## Authentication

**Scopes:** agent-studio.readonly

**Auth Methods:** OAuth Access Token, Private Integration Token

**Token Types:** Sub-Account Token

## Parameters

### Header Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `Version` | string | Yes | API Version |

### Query Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `locationId` | string | Yes |  |
| `isPublished` | string | No | Optional filter to return only agents with a published production version |
| `limit` | string | Yes |  |
| `offset` | string | Yes |  |
| `source` | string | No |  |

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
    "/agent-studio/agent": {
      "get": {
        "summary": "List Agents",
        "operationId": "listAgents",
        "description": "Lists all active agents for the specified location. locationId is required parameter to ensure optimal performance. Supports pagination using limit and offset. Optionally filter by isPublished=true to return only agents with a published production version.",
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
            "in": "query",
            "schema": {
              "type": "string"
            },
            "example": "C2QujeCh8ZnC7al2InWR"
          },
          {
            "name": "isPublished",
            "required": false,
            "in": "query",
            "description": "Optional filter to return only agents with a published production version",
            "schema": {
              "type": "string"
            },
            "example": "true"
          },
          {
            "name": "limit",
            "required": true,
            "in": "query",
            "schema": {
              "type": "string"
            },
            "example": "20"
          },
          {
            "name": "offset",
            "required": true,
            "in": "query",
            "schema": {
              "type": "string"
            },
            "example": "0"
          },
          {
            "name": "source",
            "required": false,
            "in": "query",
            "schema": {
              "type": "string"
            },
            "example": "api"
          }
        ],
        "responses": {
          "200": {
            "description": "Agents retrieved successfully",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GetPublishedAgentsResponseDTO"
                }
              }
            }
          },
          "400": {
            "description": "Bad Request - locationId is required",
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
          },
          "500": {
            "description": "Internal Server Error",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/InternalServerErrorDTO"
                }
              }
            }
          }
        },
        "security": [
          {
            "Location-Access": [
              "agent-studio.readonly"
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
      "GetPublishedAgentsResponseDTO": {
        "type": "object",
        "properties": {
          "success": {
            "type": "boolean",
            "description": "Success status",
            "example": true
          },
          "message": {
            "type": "string",
            "description": "Response message",
            "example": "Agents retrieved successfully"
          },
          "agents": {
            "type": "array",
            "description": "List of agents with metadata",
            "example": [
              {
                "agentId": "p1q2r3s4t5u6v7w8x9y0z1a2",
                "name": "Marketing Assistant",
                "description": "AI agent specialized in marketing strategy and content creation",
                "locationId": "C2QujeCh8ZnC7al2InWR",
                "status": "active",
                "createdAt": "2024-01-15T10:30:00.000Z",
                "updatedAt": "2024-02-20T14:45:00.000Z"
              },
              {
                "agentId": "b3c4d5e6f7g8h9i0j1k2l3m4",
                "name": "Customer Support Bot",
                "description": "AI agent for handling customer inquiries and support tickets",
                "locationId": "C2QujeCh8ZnC7al2InWR",
                "status": "active",
                "createdAt": "2024-01-10T09:15:00.000Z",
                "updatedAt": "2024-02-18T16:20:00.000Z"
              }
            ],
            "items": {
              "type": "object",
              "properties": {
                "agentId": {
                  "type": "string",
                  "description": "Agent ID"
                },
                "name": {
                  "type": "string",
                  "description": "Agent name"
                },
                "description": {
                  "type": "string",
                  "description": "Agent description"
                },
                "locationId": {
                  "type": "string",
                  "description": "Location ID"
                },
                "status": {
                  "type": "string",
                  "description": "Agent status (always \"active\")"
                },
                "createdAt": {
                  "type": "string",
                  "description": "Creation timestamp"
                },
                "updatedAt": {
                  "type": "string",
                  "description": "Last update timestamp"
                }
              }
            }
          },
          "pagination": {
            "type": "object",
            "description": "Pagination metadata",
            "example": {
              "total": 25,
              "limit": 20,
              "offset": 0,
              "hasMore": true
            },
            "properties": {
              "total": {
                "type": "number",
                "description": "Total number of agents"
              },
              "limit": {
                "type": "number",
                "description": "Number of agents per page"
              },
              "offset": {
                "type": "number",
                "description": "Starting position"
              },
              "hasMore": {
                "type": "boolean",
                "description": "Whether more agents exist"
              }
            }
          }
        },
        "required": [
          "success",
          "message",
          "agents",
          "pagination"
        ],
        "title": "GetPublishedAgentsResponseDTO"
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
      },
      "InternalServerErrorDTO": {
        "type": "object",
        "properties": {
          "statusCode": {
            "type": "number",
            "example": 500
          },
          "message": {
            "type": "string",
            "example": "Internal Server Error"
          }
        },
        "title": "InternalServerErrorDTO"
      }
    }
  }
}
```

## Code Examples

**cURL**

```bash
curl -L -X GET 'https://services.leadconnectorhq.com/agent-studio/agent?locationId=<LOCATIONID>&limit=<LIMIT>&offset=<OFFSET>' \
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
  const response = await fetch('https://services.leadconnectorhq.com/agent-studio/agent?locationId=<LOCATIONID>&limit=<LIMIT>&offset=<OFFSET>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/agent-studio/agent"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

params = {
    "locationId": "<LOCATIONID>",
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
  CURLOPT_URL => 'https://services.leadconnectorhq.com/agent-studio/agent?locationId=<LOCATIONID>&limit=<LIMIT>&offset=<OFFSET>',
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
  .get("https://services.leadconnectorhq.com/agent-studio/agent?locationId=<LOCATIONID>&limit=<LIMIT>&offset=<OFFSET>")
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
  url := "https://services.leadconnectorhq.com/agent-studio/agent?locationId=<LOCATIONID>&limit=<LIMIT>&offset=<OFFSET>"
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

url = URI("https://services.leadconnectorhq.com/agent-studio/agent?locationId=<LOCATIONID>&limit=<LIMIT>&offset=<OFFSET>")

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

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/agent-studio/agent?locationId=<LOCATIONID>&limit=<LIMIT>&offset=<OFFSET>' -Method 'GET' -Headers $headers
$response | ConvertTo-Json
```
