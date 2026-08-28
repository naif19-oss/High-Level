# Get conversation forms

GET https://services.leadconnectorhq.com/ad-publishing/facebook/conversation-forms

Retrieve Facebook conversation lead forms for a location. Without `limit` the response is a plain array. When `limit` is provided (max 100) the response is a paginated `{ conversationForms, paging }` envelope; pass `after` (from `paging.next`) to fetch the next batch.

## Authentication

**Scopes:** adPublishing.readonly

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
| `locationId` | string | Yes | Location identifier |
| `limit` | string | No | Page size for a paginated fetch (max 100). When set, the response is a { conversationForms, paging } envelope instead of a plain array. |
| `after` | string | No | Opaque cursor for the next batch, taken from the previous response paging.next |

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
    "/ad-publishing/facebook/conversation-forms": {
      "get": {
        "summary": "Get conversation forms",
        "operationId": "getConversationForms",
        "description": "Retrieve Facebook conversation lead forms for a location. Without `limit` the response is a plain array. When `limit` is provided (max 100) the response is a paginated `{ conversationForms, paging }` envelope; pass `after` (from `paging.next`) to fetch the next batch.",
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
            "in": "query",
            "description": "Location identifier",
            "schema": {
              "example": "loc_abc123",
              "type": "string"
            }
          },
          {
            "name": "limit",
            "required": false,
            "in": "query",
            "description": "Page size for a paginated fetch (max 100). When set, the response is a { conversationForms, paging } envelope instead of a plain array.",
            "schema": {
              "example": "25",
              "type": "string"
            }
          },
          {
            "name": "after",
            "required": false,
            "in": "query",
            "description": "Opaque cursor for the next batch, taken from the previous response paging.next",
            "schema": {
              "example": "25",
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "A plain array of conversation forms (default), or a { conversationForms, paging } envelope when `limit` is provided. Sorted newest first in both cases.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GetConversationFormsResponse"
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
              "adPublishing.readonly"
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
      "GetConversationFormsResponse": {
        "oneOf": [
          {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "Conversation form id",
                  "example": "6a831fb01aa9a84ff992aefc"
                },
                "name": {
                  "type": "string",
                  "description": "Form name",
                  "example": "Untitled form 17 Aug 26, 08:20 PM"
                },
                "text": {
                  "type": "string",
                  "description": "Opening message shown when the conversation starts",
                  "example": "Hi there! Please let us know how we can help you."
                },
                "locationId": {
                  "type": "string",
                  "description": "Owning location",
                  "example": "fRMewNQIxSyZ5R4nQyit"
                },
                "questions": {
                  "description": "Prompt and canned-reply pairs",
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "question": {
                        "type": "string",
                        "description": "Prompt offered to the user as a tappable reply",
                        "example": "Your question"
                      },
                      "response": {
                        "type": "string",
                        "description": "Canned answer sent when the prompt is chosen. Omitted entirely on some records and an empty string on others, so treat missing and blank as the same thing.",
                        "example": "Click the link below to view the product page."
                      },
                      "_id": {
                        "type": "string",
                        "description": "Mongo subdocument id. Internal — do not depend on it.",
                        "example": "6a831fb01aa9a84ff992aefd"
                      }
                    },
                    "required": [
                      "question"
                    ],
                    "title": "FacebookConversationFormQuestionDTO"
                  }
                },
                "createdAt": {
                  "type": "string",
                  "description": "Creation time, ISO-8601",
                  "example": "2026-08-17T14:50:24.444Z"
                },
                "updatedAt": {
                  "type": "string",
                  "description": "Last modification time, ISO-8601",
                  "example": "2026-08-17T14:50:24.444Z"
                }
              },
              "required": [
                "id",
                "name",
                "text",
                "locationId",
                "questions",
                "createdAt",
                "updatedAt"
              ],
              "title": "FacebookConversationFormDTO"
            }
          },
          {
            "type": "object",
            "properties": {
              "conversationForms": {
                "description": "Page of Facebook conversation forms, newest first",
                "type": "array",
                "items": {
                  "type": "object",
                  "properties": {
                    "id": {
                      "type": "string",
                      "description": "Conversation form id",
                      "example": "6a831fb01aa9a84ff992aefc"
                    },
                    "name": {
                      "type": "string",
                      "description": "Form name",
                      "example": "Untitled form 17 Aug 26, 08:20 PM"
                    },
                    "text": {
                      "type": "string",
                      "description": "Opening message shown when the conversation starts",
                      "example": "Hi there! Please let us know how we can help you."
                    },
                    "locationId": {
                      "type": "string",
                      "description": "Owning location",
                      "example": "fRMewNQIxSyZ5R4nQyit"
                    },
                    "questions": {
                      "description": "Prompt and canned-reply pairs",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "question": {
                            "type": "string",
                            "description": "Prompt offered to the user as a tappable reply",
                            "example": "Your question"
                          },
                          "response": {
                            "type": "string",
                            "description": "Canned answer sent when the prompt is chosen. Omitted entirely on some records and an empty string on others, so treat missing and blank as the same thing.",
                            "example": "Click the link below to view the product page."
                          },
                          "_id": {
                            "type": "string",
                            "description": "Mongo subdocument id. Internal — do not depend on it.",
                            "example": "6a831fb01aa9a84ff992aefd"
                          }
                        },
                        "required": [
                          "question"
                        ],
                        "title": "FacebookConversationFormQuestionDTO"
                      }
                    },
                    "createdAt": {
                      "type": "string",
                      "description": "Creation time, ISO-8601",
                      "example": "2026-08-17T14:50:24.444Z"
                    },
                    "updatedAt": {
                      "type": "string",
                      "description": "Last modification time, ISO-8601",
                      "example": "2026-08-17T14:50:24.444Z"
                    }
                  },
                  "required": [
                    "id",
                    "name",
                    "text",
                    "locationId",
                    "questions",
                    "createdAt",
                    "updatedAt"
                  ],
                  "title": "FacebookConversationFormDTO"
                }
              },
              "paging": {
                "description": "Pagination cursor",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "next": {
                        "type": "string",
                        "description": "Cursor for the next page of results, or null when there are no more pages",
                        "example": "QVFIU...",
                        "nullable": true
                      }
                    },
                    "required": [
                      "next"
                    ],
                    "title": "FacebookPagingDTO"
                  }
                ]
              }
            },
            "required": [
              "conversationForms",
              "paging"
            ],
            "title": "PaginatedFacebookConversationFormsDTO"
          }
        ]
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
curl -L -X GET 'https://services.leadconnectorhq.com/ad-publishing/facebook/conversation-forms?locationId=<LOCATIONID>' \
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
  const response = await fetch('https://services.leadconnectorhq.com/ad-publishing/facebook/conversation-forms?locationId=<LOCATIONID>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/ad-publishing/facebook/conversation-forms"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

params = {
    "locationId": "<LOCATIONID>"
}

response = requests.get(url, params=params, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/ad-publishing/facebook/conversation-forms?locationId=<LOCATIONID>',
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
  .get("https://services.leadconnectorhq.com/ad-publishing/facebook/conversation-forms?locationId=<LOCATIONID>")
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
  url := "https://services.leadconnectorhq.com/ad-publishing/facebook/conversation-forms?locationId=<LOCATIONID>"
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

url = URI("https://services.leadconnectorhq.com/ad-publishing/facebook/conversation-forms?locationId=<LOCATIONID>")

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

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/ad-publishing/facebook/conversation-forms?locationId=<LOCATIONID>' -Method 'GET' -Headers $headers
$response | ConvertTo-Json
```
