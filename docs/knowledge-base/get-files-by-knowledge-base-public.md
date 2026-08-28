# Get all files by knowledge base

GET https://services.leadconnectorhq.com/knowledge-bases/files

Lists files uploaded to a knowledge base, with optional pagination and name search.
WHEN TO USE: use this when you need to see uploaded documents; use uploadFile to add a file; use getFileById for one file; use deleteFile to remove one.
RETURNS: the file list for the knowledge base.

## Authentication

**Scopes:** knowledge-bases.readonly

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
| `knowledgeBaseId` | string | Yes | knowledge base id |
| `limit` | number | No | Maximum number of files to return |
| `lastFileId` | string | No | Last file id, used for pagination |
| `offset` | number | No | Zero-based offset for search-mode pagination. Ignored when lastFileId is provided. |
| `search` | string | No | Case-insensitive substring to match against the file name. |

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
    "/knowledge-bases/files": {
      "get": {
        "summary": "Get all files by knowledge base",
        "operationId": "getAllFilesByKnowledgeBase",
        "description": "Lists files uploaded to a knowledge base, with optional pagination and name search.\nWHEN TO USE: use this when you need to see uploaded documents; use uploadFile to add a file; use getFileById for one file; use deleteFile to remove one.\nRETURNS: the file list for the knowledge base.",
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
            },
            "example": "v3"
          },
          {
            "name": "knowledgeBaseId",
            "required": true,
            "in": "query",
            "description": "knowledge base id",
            "schema": {
              "example": "ocQHyuzHvysMo5N5VsXc",
              "type": "string"
            }
          },
          {
            "name": "limit",
            "required": false,
            "in": "query",
            "description": "Maximum number of files to return",
            "schema": {
              "default": 10,
              "example": 10,
              "type": "number"
            }
          },
          {
            "name": "lastFileId",
            "required": false,
            "in": "query",
            "description": "Last file id, used for pagination",
            "schema": {
              "example": "ocQHyuzHvysMo5N5VsXc",
              "type": "string"
            }
          },
          {
            "name": "offset",
            "required": false,
            "in": "query",
            "description": "Zero-based offset for search-mode pagination. Ignored when lastFileId is provided.",
            "schema": {
              "default": 0,
              "example": 0,
              "type": "number"
            }
          },
          {
            "name": "search",
            "required": false,
            "in": "query",
            "description": "Case-insensitive substring to match against the file name.",
            "schema": {
              "example": "invoice",
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "List of files by knowledge base",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GetAllFilesResponseDTO"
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
              "knowledge-bases.readonly"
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
      "GetAllFilesResponseDTO": {
        "type": "object",
        "properties": {
          "success": {
            "type": "boolean",
            "description": "success",
            "example": true
          },
          "data": {
            "description": "data",
            "type": "object",
            "example": {
              "files": [],
              "count": 0
            },
            "properties": {
              "files": {
                "description": "Uploaded files for the knowledge base",
                "type": "array",
                "example": [],
                "items": {
                  "type": "object",
                  "properties": {
                    "createdAt": {
                      "type": "string",
                      "description": "File creation timestamp",
                      "example": "2025-08-25T11:44:29.904Z"
                    },
                    "deleted": {
                      "type": "boolean",
                      "description": "Whether the file is deleted",
                      "example": false
                    },
                    "name": {
                      "type": "string",
                      "description": "Original file name",
                      "example": "test.docx"
                    },
                    "locationId": {
                      "type": "string",
                      "description": "Location identifier",
                      "example": "qIyivCmsuEOSnyoFYEej"
                    },
                    "knowledgeBaseId": {
                      "type": "string",
                      "description": "Knowledge base identifier",
                      "example": "byP7JUyYiHC2EdbpSpdB"
                    },
                    "size": {
                      "type": "number",
                      "description": "File size in bytes",
                      "example": 6471
                    },
                    "mimeType": {
                      "type": "string",
                      "description": "MIME type of the file",
                      "example": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    },
                    "encoding": {
                      "type": "string",
                      "description": "File encoding",
                      "example": "7bit"
                    },
                    "status": {
                      "type": "string",
                      "description": "File processing status",
                      "example": "PROCESSED",
                      "enum": [
                        "UPLOADED",
                        "DELETED",
                        "PROCESSING",
                        "CHUNKING",
                        "PROCESSED",
                        "FAILED",
                        "EXTRACTING_CONTENT"
                      ]
                    },
                    "updatedAt": {
                      "type": "string",
                      "description": "File last update timestamp",
                      "example": "2025-08-25T11:46:36.238Z"
                    },
                    "id": {
                      "type": "string",
                      "description": "File unique identifier",
                      "example": "iX0Ybt39yeZ7oEphewiM"
                    },
                    "importedFrom": {
                      "type": "string",
                      "description": "Source of the file import",
                      "enum": [
                        "LOCAL",
                        "GOOGLE_DRIVE"
                      ],
                      "example": "LOCAL"
                    },
                    "driveFileId": {
                      "type": "string",
                      "description": "Google Drive file ID (present for GOOGLE_DRIVE imports)",
                      "example": "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms"
                    },
                    "driveConnectionId": {
                      "type": "string",
                      "description": "OAuth connection ID used for the Google Drive import",
                      "example": "ocQHyuzHvysMo5N5VsXc"
                    }
                  },
                  "required": [
                    "createdAt",
                    "deleted",
                    "name",
                    "locationId",
                    "knowledgeBaseId",
                    "size",
                    "mimeType",
                    "encoding",
                    "status",
                    "updatedAt",
                    "id"
                  ],
                  "title": "FileDetailsDTO"
                }
              },
              "count": {
                "type": "number",
                "description": "Total number of files matching the query",
                "example": 0
              }
            }
          }
        },
        "required": [
          "success",
          "data"
        ],
        "title": "GetAllFilesResponseDTO"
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
            "description": "HTTP status code",
            "example": 500
          },
          "message": {
            "type": "string",
            "description": "Error message",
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
curl -L -X GET 'https://services.leadconnectorhq.com/knowledge-bases/files?knowledgeBaseId=<KNOWLEDGEBASEID>' \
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
  const response = await fetch('https://services.leadconnectorhq.com/knowledge-bases/files?knowledgeBaseId=<KNOWLEDGEBASEID>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/knowledge-bases/files"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

params = {
    "knowledgeBaseId": "<KNOWLEDGEBASEID>"
}

response = requests.get(url, params=params, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/knowledge-bases/files?knowledgeBaseId=<KNOWLEDGEBASEID>',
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
  .get("https://services.leadconnectorhq.com/knowledge-bases/files?knowledgeBaseId=<KNOWLEDGEBASEID>")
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
  url := "https://services.leadconnectorhq.com/knowledge-bases/files?knowledgeBaseId=<KNOWLEDGEBASEID>"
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

url = URI("https://services.leadconnectorhq.com/knowledge-bases/files?knowledgeBaseId=<KNOWLEDGEBASEID>")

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

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/knowledge-bases/files?knowledgeBaseId=<KNOWLEDGEBASEID>' -Method 'GET' -Headers $headers
$response | ConvertTo-Json
```
