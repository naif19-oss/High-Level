# Task Search Filter

POST https://services.leadconnectorhq.com/locations/{locationId}/tasks/search

Task Search

## Authentication

**Scopes:** locations/tasks.readonly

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
    "/locations/{locationId}/tasks/search": {
      "post": {
        "summary": "Task Search Filter",
        "operationId": "taskSearchFilter",
        "description": "Task Search",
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
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/TaskSearchParamsDto"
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
                  "$ref": "#/components/schemas/LocationTaskListSuccessfulResponseDto"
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
              "locations/tasks.readonly"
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
      "TaskSearchParamsDto": {
        "type": "object",
        "properties": {
          "contactId": {
            "description": "Contact Ids",
            "example": [
              "dSMo5jnqkJyh8YeGXM7k",
              "j5WESpmRj816VtyUuWwh"
            ],
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "completed": {
            "type": "boolean",
            "description": "Task Completed Or Pending",
            "example": true
          },
          "assignedTo": {
            "description": "Assigned User Ids",
            "example": [
              "0004Mtfsd11SBU1mBPgd"
            ],
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "query": {
            "type": "string",
            "description": "Search Value",
            "example": "Task Name"
          },
          "limit": {
            "type": "number",
            "description": "Limit To Api",
            "example": 10,
            "default": 25
          },
          "skip": {
            "type": "number",
            "description": "Number Of Tasks To Skip",
            "default": 0,
            "example": 10
          },
          "businessId": {
            "type": "string",
            "description": "Bussiness Id",
            "example": "6348240b98722079e5417332"
          }
        },
        "title": "TaskSearchParamsDto"
      },
      "LocationTaskListSuccessfulResponseDto": {
        "type": "object",
        "properties": {
          "tasks": {
            "type": "array",
            "items": {
              "type": "array"
            }
          }
        },
        "title": "LocationTaskListSuccessfulResponseDto"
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
  "contactId": [
    "dSMo5jnqkJyh8YeGXM7k",
    "j5WESpmRj816VtyUuWwh"
  ],
  "completed": true,
  "assignedTo": [
    "0004Mtfsd11SBU1mBPgd"
  ],
  "query": "Task Name",
  "limit": 10,
  "skip": 10,
  "businessId": "6348240b98722079e5417332"
};

const response = await ghl.locations.taskSearchFilter('<LOCATIONID>', body);
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

body = {
    "contactId": [
        "dSMo5jnqkJyh8YeGXM7k",
        "j5WESpmRj816VtyUuWwh"
    ],
    "completed": true,
    "assignedTo": [
        "0004Mtfsd11SBU1mBPgd"
    ],
    "query": "Task Name",
    "limit": 10,
    "skip": 10,
    "businessId": "6348240b98722079e5417332"
}

response = await client.locations.task_search_filter('<LOCATIONID>', body=body)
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
    'contactId' => [
        'dSMo5jnqkJyh8YeGXM7k',
        'j5WESpmRj816VtyUuWwh'
    ],
    'completed' => true,
    'assignedTo' => [
        '0004Mtfsd11SBU1mBPgd'
    ],
    'query' => 'Task Name',
    'limit' => 10,
    'skip' => 10,
    'businessId' => '6348240b98722079e5417332'
];

$response = $ghl->locations->taskSearchFilter('<LOCATIONID>', $body);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X POST 'https://services.leadconnectorhq.com/locations/<locationId>/tasks/search' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "contactId": [
    "dSMo5jnqkJyh8YeGXM7k",
    "j5WESpmRj816VtyUuWwh"
  ],
  "completed": true,
  "assignedTo": [
    "0004Mtfsd11SBU1mBPgd"
  ],
  "query": "Task Name",
  "limit": 10,
  "skip": 10,
  "businessId": "6348240b98722079e5417332"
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
      "contactId": [
        "dSMo5jnqkJyh8YeGXM7k",
        "j5WESpmRj816VtyUuWwh"
      ],
      "completed": true,
      "assignedTo": [
        "0004Mtfsd11SBU1mBPgd"
      ],
      "query": "Task Name",
      "limit": 10,
      "skip": 10,
      "businessId": "6348240b98722079e5417332"
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/locations/<locationId>/tasks/search', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/locations/{locationId}/tasks/search"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "contactId": [
        "dSMo5jnqkJyh8YeGXM7k",
        "j5WESpmRj816VtyUuWwh"
    ],
    "completed": true,
    "assignedTo": [
        "0004Mtfsd11SBU1mBPgd"
    ],
    "query": "Task Name",
    "limit": 10,
    "skip": 10,
    "businessId": "6348240b98722079e5417332"
}

response = requests.post(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/locations/<locationId>/tasks/search',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'POST',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "contactId": [
    "dSMo5jnqkJyh8YeGXM7k",
    "j5WESpmRj816VtyUuWwh"
  ],
  "completed": true,
  "assignedTo": [
    "0004Mtfsd11SBU1mBPgd"
  ],
  "query": "Task Name",
  "limit": 10,
  "skip": 10,
  "businessId": "6348240b98722079e5417332"
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .post("https://services.leadconnectorhq.com/locations/<locationId>/tasks/search")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"contactId\":[\"dSMo5jnqkJyh8YeGXM7k\",\"j5WESpmRj816VtyUuWwh\"],\"completed\":true,\"assignedTo\":[\"0004Mtfsd11SBU1mBPgd\"],\"query\":\"Task Name\",\"limit\":10,\"skip\":10,\"businessId\":\"6348240b98722079e5417332\"}")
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
  url := "https://services.leadconnectorhq.com/locations/<locationId>/tasks/search"
  payload := strings.NewReader(`{
  "contactId": [
    "dSMo5jnqkJyh8YeGXM7k",
    "j5WESpmRj816VtyUuWwh"
  ],
  "completed": true,
  "assignedTo": [
    "0004Mtfsd11SBU1mBPgd"
  ],
  "query": "Task Name",
  "limit": 10,
  "skip": 10,
  "businessId": "6348240b98722079e5417332"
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

url = URI("https://services.leadconnectorhq.com/locations/<locationId>/tasks/search")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Post.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "contactId": [
    "dSMo5jnqkJyh8YeGXM7k",
    "j5WESpmRj816VtyUuWwh"
  ],
  "completed": true,
  "assignedTo": [
    "0004Mtfsd11SBU1mBPgd"
  ],
  "query": "Task Name",
  "limit": 10,
  "skip": 10,
  "businessId": "6348240b98722079e5417332"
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
  "contactId": [
    "dSMo5jnqkJyh8YeGXM7k",
    "j5WESpmRj816VtyUuWwh"
  ],
  "completed": true,
  "assignedTo": [
    "0004Mtfsd11SBU1mBPgd"
  ],
  "query": "Task Name",
  "limit": 10,
  "skip": 10,
  "businessId": "6348240b98722079e5417332"
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/locations/<locationId>/tasks/search' -Method 'POST' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
