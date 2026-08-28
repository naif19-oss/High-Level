# Get conversion pixels

GET https://services.leadconnectorhq.com/ad-publishing/facebook/pixels

Retrieve Facebook conversion pixels for a location. `channel` selects between two unrelated behaviours. For `FACEBOOK` (the default) the response is `{ items, total }`, or a paginated `{ items, paging }` envelope when `limit` (max 100) is given — pass `after` from `paging.next` for the next batch — and `projection` (comma-separated, from `createdAt`, `fbIsCrmPixel`, `fbPixelCode`, `fbPixelId`, `name`, `type`) narrows each item. For `IG` the response is instead a bare array of Instagram datasets carrying only an id, and `limit`, `after`, and `projection` are ignored.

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
| `channel` | string | No | Channel type |
| `pageId` | string | No | Facebook page ID |
| `igUserId` | string | No | Instagram user ID |
| `limit` | string | No | Page size for a paginated fetch (max 100, FACEBOOK channel only). When set, the response is a { items, paging } envelope instead of { items, total }. |
| `after` | string | No | Opaque cursor for the next batch, taken from the previous response paging.next |
| `projection` | array | No | Fields to return on each item, comma-separated (e.g. ?projection=name,fbPixelId). When set, only the requested fields are returned. Selectable fields: createdAt, fbIsCrmPixel, fbPixelCode, fbPixelId, name, type — any other value is rejected. Omit the param entirely to receive the full item as-is. |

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
    "/ad-publishing/facebook/pixels": {
      "get": {
        "summary": "Get conversion pixels",
        "operationId": "getConversionPixels",
        "description": "Retrieve Facebook conversion pixels for a location. `channel` selects between two unrelated behaviours. For `FACEBOOK` (the default) the response is `{ items, total }`, or a paginated `{ items, paging }` envelope when `limit` (max 100) is given — pass `after` from `paging.next` for the next batch — and `projection` (comma-separated, from `createdAt`, `fbIsCrmPixel`, `fbPixelCode`, `fbPixelId`, `name`, `type`) narrows each item. For `IG` the response is instead a bare array of Instagram datasets carrying only an id, and `limit`, `after`, and `projection` are ignored.",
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
            "name": "channel",
            "required": false,
            "in": "query",
            "description": "Channel type",
            "schema": {
              "example": "FACEBOOK",
              "enum": [
                "IG",
                "FACEBOOK"
              ],
              "type": "string"
            }
          },
          {
            "name": "pageId",
            "required": false,
            "in": "query",
            "description": "Facebook page ID",
            "schema": {
              "example": "123456789",
              "type": "string"
            }
          },
          {
            "name": "igUserId",
            "required": false,
            "in": "query",
            "description": "Instagram user ID",
            "schema": {
              "example": "ig_user_123",
              "type": "string"
            }
          },
          {
            "name": "limit",
            "required": false,
            "in": "query",
            "description": "Page size for a paginated fetch (max 100, FACEBOOK channel only). When set, the response is a { items, paging } envelope instead of { items, total }.",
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
              "example": "QVFIU...",
              "type": "string"
            }
          },
          {
            "name": "projection",
            "required": false,
            "in": "query",
            "description": "Fields to return on each item, comma-separated (e.g. ?projection=name,fbPixelId). When set, only the requested fields are returned. Selectable fields: createdAt, fbIsCrmPixel, fbPixelCode, fbPixelId, name, type — any other value is rejected. Omit the param entirely to receive the full item as-is.",
            "schema": {
              "example": [
                "fbIsCrmPixel",
                "fbPixelCode"
              ],
              "type": "array",
              "items": {
                "type": "string",
                "enum": [
                  "createdAt",
                  "fbIsCrmPixel",
                  "fbPixelCode",
                  "fbPixelId",
                  "name",
                  "type"
                ]
              }
            }
          }
        ],
        "responses": {
          "200": {
            "description": "For channel FACEBOOK, an { items, total } object or an { items, paging } envelope when `limit` is given. For channel IG, a bare array of Instagram datasets, empty when no connected Instagram account matched.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GetConversionPixelsResponse"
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
      "GetConversionPixelsResponse": {
        "oneOf": [
          {
            "type": "object",
            "properties": {
              "items": {
                "description": "Every pixel on the ad account",
                "type": "array",
                "items": {
                  "type": "object",
                  "properties": {
                    "name": {
                      "type": "string",
                      "description": "Pixel (dataset) name as set in Meta",
                      "example": "AdPublishing - Staging's Pixel"
                    },
                    "fbPixelId": {
                      "type": "string",
                      "description": "Meta pixel id",
                      "example": "2107520276278738"
                    },
                    "fbIsCrmPixel": {
                      "type": "boolean",
                      "description": "Whether this pixel is wired to CRM lead events. `type` is derived from this flag alone, so the two fields never disagree — they are the same signal in two spellings.",
                      "example": true
                    },
                    "type": {
                      "type": "string",
                      "description": "Derived from `fbIsCrmPixel`: `LEAD_EVENT` when true, `FUNNEL_EVENT` when false.",
                      "enum": [
                        "LEAD_EVENT",
                        "FUNNEL_EVENT"
                      ],
                      "example": "LEAD_EVENT"
                    },
                    "fbPixelCode": {
                      "type": "string",
                      "description": "Ready-to-embed Meta base-code snippet, returned as a raw HTML string containing `<script>` and `<noscript>` tags. It is generated by Meta for embedding as-is; do not render it as page content.",
                      "example": "<!-- Facebook Pixel Code -->\n<script>...fbq('init', '2107520276278738');...</script>\n<!-- End Facebook Pixel Code -->"
                    },
                    "createdAt": {
                      "type": "string",
                      "description": "Creation time in the Facebook timestamp format, not ISO-8601",
                      "example": "2024-03-21T05:29:10+0000"
                    }
                  },
                  "title": "FacebookConversionPixelDTO"
                }
              },
              "total": {
                "type": "number",
                "description": "Number of entries in `items`",
                "example": 48
              }
            },
            "required": [
              "items",
              "total"
            ],
            "title": "FacebookConversionPixelListDTO"
          },
          {
            "type": "object",
            "properties": {
              "items": {
                "description": "Page of Facebook conversion pixels. Unlike the unpaginated branch this envelope has no `total` — walk `paging.next` to reach the rest.",
                "type": "array",
                "items": {
                  "type": "object",
                  "properties": {
                    "name": {
                      "type": "string",
                      "description": "Pixel (dataset) name as set in Meta",
                      "example": "AdPublishing - Staging's Pixel"
                    },
                    "fbPixelId": {
                      "type": "string",
                      "description": "Meta pixel id",
                      "example": "2107520276278738"
                    },
                    "fbIsCrmPixel": {
                      "type": "boolean",
                      "description": "Whether this pixel is wired to CRM lead events. `type` is derived from this flag alone, so the two fields never disagree — they are the same signal in two spellings.",
                      "example": true
                    },
                    "type": {
                      "type": "string",
                      "description": "Derived from `fbIsCrmPixel`: `LEAD_EVENT` when true, `FUNNEL_EVENT` when false.",
                      "enum": [
                        "LEAD_EVENT",
                        "FUNNEL_EVENT"
                      ],
                      "example": "LEAD_EVENT"
                    },
                    "fbPixelCode": {
                      "type": "string",
                      "description": "Ready-to-embed Meta base-code snippet, returned as a raw HTML string containing `<script>` and `<noscript>` tags. It is generated by Meta for embedding as-is; do not render it as page content.",
                      "example": "<!-- Facebook Pixel Code -->\n<script>...fbq('init', '2107520276278738');...</script>\n<!-- End Facebook Pixel Code -->"
                    },
                    "createdAt": {
                      "type": "string",
                      "description": "Creation time in the Facebook timestamp format, not ISO-8601",
                      "example": "2024-03-21T05:29:10+0000"
                    }
                  },
                  "title": "FacebookConversionPixelDTO"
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
              "items",
              "paging"
            ],
            "title": "PaginatedFacebookPixelsDTO"
          },
          {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "Instagram dataset id",
                  "example": "1101151398601016"
                }
              },
              "required": [
                "id"
              ],
              "title": "FacebookInstagramDatasetDTO"
            }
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
curl -L -X GET 'https://services.leadconnectorhq.com/ad-publishing/facebook/pixels?locationId=<LOCATIONID>' \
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
  const response = await fetch('https://services.leadconnectorhq.com/ad-publishing/facebook/pixels?locationId=<LOCATIONID>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/ad-publishing/facebook/pixels"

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
  CURLOPT_URL => 'https://services.leadconnectorhq.com/ad-publishing/facebook/pixels?locationId=<LOCATIONID>',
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
  .get("https://services.leadconnectorhq.com/ad-publishing/facebook/pixels?locationId=<LOCATIONID>")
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
  url := "https://services.leadconnectorhq.com/ad-publishing/facebook/pixels?locationId=<LOCATIONID>"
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

url = URI("https://services.leadconnectorhq.com/ad-publishing/facebook/pixels?locationId=<LOCATIONID>")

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

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/ad-publishing/facebook/pixels?locationId=<LOCATIONID>' -Method 'GET' -Headers $headers
$response | ConvertTo-Json
```
