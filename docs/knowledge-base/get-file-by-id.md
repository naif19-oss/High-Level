# Get file by id

GET https://services.leadconnectorhq.com/knowledge-bases/files/{fileId}

Retrieves one uploaded file by id for the authenticated location.
WHEN TO USE: use this when you need to inspect a single file; use getFilesByKnowledgeBasePublic to list files; use deleteFile to remove it.
RETURNS: uploaded file details for that file id.

## Authentication

**Scopes:** knowledge-bases.readonly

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
| `fileId` | string | Yes | File ID to retrieve |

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
    "/knowledge-bases/files/{fileId}": {
      "get": {
        "summary": "Get file by id",
        "operationId": "getFileById",
        "description": "Retrieves one uploaded file by id for the authenticated location.\nWHEN TO USE: use this when you need to inspect a single file; use getFilesByKnowledgeBasePublic to list files; use deleteFile to remove it.\nRETURNS: uploaded file details for that file id.",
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
            "name": "fileId",
            "required": true,
            "in": "path",
            "description": "File ID to retrieve",
            "schema": {
              "example": "ocQHyuzHvysMo5N5VsXc",
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Returns uploaded file details by file id",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GetFileByIdResponseDTO"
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
      "GetFileByIdResponseDTO": {
        "type": "object",
        "properties": {
          "success": {
            "type": "boolean",
            "description": "success",
            "example": true
          },
          "data": {
            "description": "data",
            "example": {
              "id": "iX0Ybt39yeZ7oEphewiM",
              "name": "test.docx",
              "locationId": "qIyivCmsuEOSnyoFYEej",
              "knowledgeBaseId": "byP7JUyYiHC2EdbpSpdB",
              "size": 6471,
              "mimeType": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
              "encoding": "7bit",
              "status": "PROCESSED",
              "deleted": false,
              "createdAt": "2025-08-25T11:44:29.904Z",
              "updatedAt": "2025-08-25T11:46:36.238Z"
            },
            "allOf": [
              {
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
            ]
          }
        },
        "required": [
          "success",
          "data"
        ],
        "title": "GetFileByIdResponseDTO"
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
curl -L -X GET 'https://services.leadconnectorhq.com/knowledge-bases/files/<fileId>' \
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
  const response = await fetch('https://services.leadconnectorhq.com/knowledge-bases/files/<fileId>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/knowledge-bases/files/{fileId}"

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
  CURLOPT_URL => 'https://services.leadconnectorhq.com/knowledge-bases/files/<fileId>',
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
  .get("https://services.leadconnectorhq.com/knowledge-bases/files/<fileId>")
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
  url := "https://services.leadconnectorhq.com/knowledge-bases/files/<fileId>"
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

url = URI("https://services.leadconnectorhq.com/knowledge-bases/files/<fileId>")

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

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/knowledge-bases/files/<fileId>' -Method 'GET' -Headers $headers
$response | ConvertTo-Json
```
