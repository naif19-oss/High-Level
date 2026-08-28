# Search Object Records

POST https://services.leadconnectorhq.com/objects/{schemaKey}/records/search

Supported Objects are custom objects and standard objects like "business". Documentation Link - https://doc.clickup.com/8631005/d/h/87cpx-277156/93bf0c2e23177b0/87cpx-379336

## Authentication

**Scopes:** objects/record.readonly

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
| `schemaKey` | string | No | custom object key |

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
    "/objects/{schemaKey}/records/search": {
      "post": {
        "summary": "Search Object Records",
        "operationId": "searchObjectRecords",
        "description": "Supported Objects are custom objects and standard objects like \"business\". Documentation Link - https://doc.clickup.com/8631005/d/h/87cpx-277156/93bf0c2e23177b0/87cpx-379336",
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
            "name": "schemaKey",
            "required": false,
            "in": "path",
            "description": "custom object key",
            "schema": {
              "example": "632c34b4c9b7da3358ac9891",
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/SearchRecordsBody"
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
                  "$ref": "#/components/schemas/SearchRecordResponseDTO"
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
              "objects/record.readonly"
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
      "SearchRecordsBody": {
        "type": "object",
        "properties": {
          "locationId": {
            "type": "string",
            "description": "Location Id",
            "example": "ve9EPM428h8vShlRW1KT"
          },
          "page": {
            "type": "number",
            "description": "Page",
            "example": 1
          },
          "pageLimit": {
            "type": "number",
            "description": "Page Limit",
            "example": 10
          },
          "query": {
            "type": "string",
            "example": "Buddy",
            "description": "Pass this query parameter to search using your searchable properties. For example, if you have a custom object called “Pets” and have configured “name” as a searchable property, you can pass name:Buddy to search for pets with the name “Buddy.”"
          },
          "searchAfter": {
            "example": [
              "sx6wyHhbFdRXh302Lunr",
              "sx6wyHhbFdRXh302Lunr"
            ],
            "type": "array",
            "items": {
              "type": "string"
            }
          }
        },
        "required": [
          "locationId",
          "page",
          "pageLimit",
          "query",
          "searchAfter"
        ],
        "title": "SearchRecordsBody"
      },
      "SearchRecordResponseDTO": {
        "type": "object",
        "properties": {
          "records": {
            "description": "Records",
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string",
                  "example": "661c06b4ffde146bdb469442",
                  "description": "id of the record"
                },
                "owner": {
                  "description": "Owner (User's id). Limited to 1 for now . Only supported for custom objects for now",
                  "example": [
                    "sx6wyHhbFdRXh302Lunr"
                  ],
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "followers": {
                  "description": "Follower (User's ids). Limited to 10 and supported for custom objects for now",
                  "example": [
                    "sx6wyHhbFdRXh302Lunr",
                    "v5cEPM428h8vShlRW1KT"
                  ],
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "properties": {
                  "type": "string",
                  "example": {
                    "customer_number": 1424,
                    "ticket_name": "Customer not able login",
                    "phone_number": "+917000000000",
                    "money": {
                      "currency": "default",
                      "value": 100
                    },
                    "type_of_ticket": "doubt",
                    "section_of_app": [
                      "contacts",
                      "smartlist"
                    ],
                    "recieved_on": "2024-07-11",
                    "my_files": [
                      {
                        "url": "---url_of_file---"
                      }
                    ],
                    "my_textbox_list.option_a": "Value 1",
                    "my_textbox_list.option_b": "Value 2"
                  },
                  "description": "Properties of the record"
                },
                "createdAt": {
                  "type": "string",
                  "description": "Date and time when the object was added",
                  "format": "date-time"
                },
                "updatedAt": {
                  "type": "string",
                  "description": "Date and time when the object was last updated",
                  "format": "date-time"
                },
                "locationId": {
                  "type": "string",
                  "description": "Location Id",
                  "example": "ve9EPM428h8vShlRW1KT"
                },
                "objectId": {
                  "type": "string",
                  "description": "ObjectId Id",
                  "example": "6d6f6e676f5f6576656e7473"
                },
                "objectKey": {
                  "type": "string",
                  "description": "ObjectId key",
                  "example": "custom_objects.pet"
                },
                "createdBy": {
                  "description": "Created By Meta",
                  "allOf": [
                    {
                      "type": "object",
                      "properties": {
                        "channel": {
                          "type": "string",
                          "description": "Creation Channel",
                          "example": "WEB_USER"
                        },
                        "createdAt": {
                          "type": "string",
                          "description": "Created At",
                          "example": "2025-01-02T09:35:39.032Z"
                        },
                        "source": {
                          "type": "string",
                          "description": "From where the record was created",
                          "example": "PUBLIC_API"
                        },
                        "sourceId": {
                          "type": "string",
                          "description": "User/Resource Id",
                          "example": "26653146-ec82-435d-8a99-84ecdb7fde13"
                        }
                      },
                      "required": [
                        "channel",
                        "createdAt",
                        "source",
                        "sourceId"
                      ],
                      "title": "CreatedByResponseDTO"
                    }
                  ]
                },
                "lastUpdatedBy": {
                  "description": "Last Updated By Meta",
                  "allOf": [
                    {
                      "type": "object",
                      "properties": {
                        "channel": {
                          "type": "string",
                          "description": "Creation Channel",
                          "example": "WEB_USER"
                        },
                        "createdAt": {
                          "type": "string",
                          "description": "Created At",
                          "example": "2025-01-02T09:35:39.032Z"
                        },
                        "source": {
                          "type": "string",
                          "description": "From where the record was created",
                          "example": "PUBLIC_API"
                        },
                        "sourceId": {
                          "type": "string",
                          "description": "User/Resource Id",
                          "example": "26653146-ec82-435d-8a99-84ecdb7fde13"
                        }
                      },
                      "required": [
                        "channel",
                        "createdAt",
                        "source",
                        "sourceId"
                      ],
                      "title": "CreatedByResponseDTO"
                    }
                  ]
                },
                "searchAfter": {
                  "example": [
                    1738683828372,
                    "67a235b49b289431bcf657f8"
                  ],
                  "type": "array",
                  "items": {
                    "type": "number"
                  }
                }
              },
              "required": [
                "id",
                "owner",
                "followers",
                "properties",
                "createdAt",
                "updatedAt",
                "locationId",
                "objectId",
                "objectKey",
                "createdBy",
                "lastUpdatedBy",
                "searchAfter"
              ],
              "title": "RecordResponseDTO"
            }
          },
          "total": {
            "type": "number",
            "description": "Total Number of records",
            "example": 20
          }
        },
        "required": [
          "total"
        ],
        "title": "SearchRecordResponseDTO"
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
  "locationId": "ve9EPM428h8vShlRW1KT",
  "page": 1,
  "pageLimit": 10,
  "query": "Buddy",
  "searchAfter": [
    "sx6wyHhbFdRXh302Lunr",
    "sx6wyHhbFdRXh302Lunr"
  ]
};

const response = await ghl.objects.searchObjectRecords('<SCHEMAKEY>', body);
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

body = {
    "locationId": "ve9EPM428h8vShlRW1KT",
    "page": 1,
    "pageLimit": 10,
    "query": "Buddy",
    "searchAfter": [
        "sx6wyHhbFdRXh302Lunr",
        "sx6wyHhbFdRXh302Lunr"
    ]
}

response = await client.objects.search_object_records('<SCHEMAKEY>', body=body)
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
    'locationId' => 've9EPM428h8vShlRW1KT',
    'page' => 1,
    'pageLimit' => 10,
    'query' => 'Buddy',
    'searchAfter' => [
        'sx6wyHhbFdRXh302Lunr',
        'sx6wyHhbFdRXh302Lunr'
    ]
];

$response = $ghl->objects->searchObjectRecords('<SCHEMAKEY>', $body);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X POST 'https://services.leadconnectorhq.com/objects/<schemaKey>/records/search' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "locationId": "ve9EPM428h8vShlRW1KT",
  "page": 1,
  "pageLimit": 10,
  "query": "Buddy",
  "searchAfter": [
    "sx6wyHhbFdRXh302Lunr",
    "sx6wyHhbFdRXh302Lunr"
  ]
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
      "locationId": "ve9EPM428h8vShlRW1KT",
      "page": 1,
      "pageLimit": 10,
      "query": "Buddy",
      "searchAfter": [
        "sx6wyHhbFdRXh302Lunr",
        "sx6wyHhbFdRXh302Lunr"
      ]
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/objects/<schemaKey>/records/search', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/objects/{schemaKey}/records/search"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "locationId": "ve9EPM428h8vShlRW1KT",
    "page": 1,
    "pageLimit": 10,
    "query": "Buddy",
    "searchAfter": [
        "sx6wyHhbFdRXh302Lunr",
        "sx6wyHhbFdRXh302Lunr"
    ]
}

response = requests.post(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/objects/<schemaKey>/records/search',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'POST',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "locationId": "ve9EPM428h8vShlRW1KT",
  "page": 1,
  "pageLimit": 10,
  "query": "Buddy",
  "searchAfter": [
    "sx6wyHhbFdRXh302Lunr",
    "sx6wyHhbFdRXh302Lunr"
  ]
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .post("https://services.leadconnectorhq.com/objects/<schemaKey>/records/search")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"locationId\":\"ve9EPM428h8vShlRW1KT\",\"page\":1,\"pageLimit\":10,\"query\":\"Buddy\",\"searchAfter\":[\"sx6wyHhbFdRXh302Lunr\",\"sx6wyHhbFdRXh302Lunr\"]}")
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
  url := "https://services.leadconnectorhq.com/objects/<schemaKey>/records/search"
  payload := strings.NewReader(`{
  "locationId": "ve9EPM428h8vShlRW1KT",
  "page": 1,
  "pageLimit": 10,
  "query": "Buddy",
  "searchAfter": [
    "sx6wyHhbFdRXh302Lunr",
    "sx6wyHhbFdRXh302Lunr"
  ]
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

url = URI("https://services.leadconnectorhq.com/objects/<schemaKey>/records/search")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Post.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "locationId": "ve9EPM428h8vShlRW1KT",
  "page": 1,
  "pageLimit": 10,
  "query": "Buddy",
  "searchAfter": [
    "sx6wyHhbFdRXh302Lunr",
    "sx6wyHhbFdRXh302Lunr"
  ]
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
  "locationId": "ve9EPM428h8vShlRW1KT",
  "page": 1,
  "pageLimit": 10,
  "query": "Buddy",
  "searchAfter": [
    "sx6wyHhbFdRXh302Lunr",
    "sx6wyHhbFdRXh302Lunr"
  ]
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/objects/<schemaKey>/records/search' -Method 'POST' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
