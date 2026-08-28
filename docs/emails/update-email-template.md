# Update an email template

PATCH https://services.leadconnectorhq.com/emails/locations/{locationId}/templates/{templateId}

Update email template

## Authentication

**Scopes:** emails/templates.write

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
| `locationId` | string | Yes | Location ID |
| `templateId` | string | Yes | Template ID |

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
    "/emails/locations/{locationId}/templates/{templateId}": {
      "patch": {
        "summary": "Update an email template",
        "operationId": "updateAnEmailTemplate",
        "description": "Update email template",
        "parameters": [
          {
            "name": "locationId",
            "required": true,
            "in": "path",
            "description": "Location ID",
            "schema": {
              "example": "ve9EPM428h8vShlRW1KT",
              "type": "string"
            }
          },
          {
            "name": "templateId",
            "required": true,
            "in": "path",
            "description": "Template ID",
            "schema": {
              "example": "zYy3YOUuHxgomU1uYJty",
              "type": "string"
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
                "$ref": "#/components/schemas/UpdateTemplatePublicV2BodyDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UpdateTemplatePublicV2ResponseDto"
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
          "403": {
            "description": "The token does not have access to this location",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/InvalidLocationDTO"
                }
              }
            }
          },
          "404": {
            "description": "Not Found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/NotFoundDTO"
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
            "Location-Access": [
              "emails/templates.write"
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
      "UpdateTemplatePublicV2BodyDto": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "description": "Template name",
            "example": "Newsletter Template"
          },
          "editorContent": {
            "type": "string",
            "description": "Editor content to update. Required only when updating template content, and must be provided together with editorType. Provide HTML or plain-text string content.",
            "example": "<html><body>Hello World</body></html>"
          },
          "editorType": {
            "type": "string",
            "description": "Type of editor content. Required only when updating template content, and must be provided together with editorContent.",
            "enum": [
              "html",
              "text"
            ],
            "example": "html"
          },
          "previewText": {
            "type": "string",
            "description": "Preview text",
            "example": "Email preview text"
          },
          "subjectLine": {
            "type": "string",
            "description": "Email subject line",
            "example": "Welcome to our newsletter"
          },
          "fromName": {
            "type": "string",
            "description": "Sender name",
            "example": "John Doe"
          },
          "fromEmail": {
            "type": "string",
            "description": "Sender email address",
            "example": "john@example.com"
          },
          "archived": {
            "type": "boolean",
            "description": "Whether template is archived",
            "example": false
          },
          "parentFolderId": {
            "type": "string",
            "description": "Parent folder ID. Pass `null` to move template to the root level.",
            "example": "67f15c2ae99226d5bcccb8f0"
          },
          "userId": {
            "type": "string",
            "description": "ID of the user performing this action",
            "example": "507f1f77bcf86cd799439011"
          }
        },
        "title": "UpdateTemplatePublicV2BodyDto"
      },
      "UpdateTemplatePublicV2ResponseDto": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "description": "Template ID",
            "example": "507f1f77bcf86cd799439011"
          },
          "name": {
            "type": "string",
            "description": "Template name",
            "example": "My Email Template"
          },
          "archived": {
            "type": "boolean",
            "description": "Whether template is archived",
            "example": false
          },
          "fromName": {
            "type": "string",
            "description": "Sender name",
            "example": "John Doe"
          },
          "fromEmail": {
            "type": "string",
            "description": "Sender email address",
            "example": "john@example.com"
          },
          "subjectLine": {
            "type": "string",
            "description": "Email subject line",
            "example": "Welcome to our newsletter"
          },
          "previewText": {
            "type": "string",
            "description": "Preview text",
            "example": "Check out our latest updates"
          },
          "previewUrl": {
            "type": "string",
            "description": "Preview URL",
            "example": "https://example.com/preview/template123"
          },
          "editorType": {
            "type": "string",
            "description": "Template type",
            "enum": [
              "html",
              "text"
            ],
            "example": "html"
          },
          "isPlainText": {
            "type": "boolean",
            "description": "Whether template is plain text",
            "example": false
          },
          "parentFolderId": {
            "type": "string",
            "description": "Parent folder ID",
            "example": "67f15c2ae99226d5bcccb8f0"
          },
          "updatedAt": {
            "type": "string",
            "description": "Last updated timestamp",
            "example": "2025-07-24T11:55:43.598Z"
          },
          "createdAt": {
            "type": "string",
            "description": "Created timestamp",
            "example": "2025-07-24T11:55:43.598Z"
          },
          "traceId": {
            "type": "string",
            "description": "Trace ID of request",
            "example": "019e4ef5-a65e-4198-8cf9-8e93dca9bda4"
          }
        },
        "required": [
          "id",
          "name",
          "archived",
          "fromName",
          "fromEmail",
          "subjectLine",
          "previewText",
          "previewUrl"
        ],
        "title": "UpdateTemplatePublicV2ResponseDto"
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
      "InvalidLocationDTO": {
        "type": "object",
        "properties": {
          "statusCode": {
            "type": "number",
            "description": "HTTP status code for invalid location access",
            "example": 403
          },
          "message": {
            "type": "string",
            "description": "Error message describing the location access failure",
            "example": "The token does not have access to this location"
          }
        },
        "title": "InvalidLocationDTO"
      },
      "NotFoundDTO": {
        "type": "object",
        "properties": {
          "statusCode": {
            "type": "number",
            "description": "HTTP status code for not found",
            "example": 404
          },
          "message": {
            "type": "string",
            "description": "Error message describing the not found failure",
            "example": "Not Found"
          },
          "error": {
            "type": "string",
            "description": "Error type identifier",
            "example": "The requested resource was not found"
          }
        },
        "title": "NotFoundDTO"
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
  "name": "Newsletter Template",
  "editorContent": "<html><body>Hello World</body></html>",
  "editorType": "html",
  "previewText": "Email preview text",
  "subjectLine": "Welcome to our newsletter",
  "fromName": "John Doe",
  "fromEmail": "john@example.com",
  "archived": false,
  "parentFolderId": "67f15c2ae99226d5bcccb8f0",
  "userId": "507f1f77bcf86cd799439011"
};

const response = await ghl.emails.updateAnEmailTemplate('<LOCATIONID>', '<TEMPLATEID>', body);
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

body = {
    "name": "Newsletter Template",
    "editorContent": "<html><body>Hello World</body></html>",
    "editorType": "html",
    "previewText": "Email preview text",
    "subjectLine": "Welcome to our newsletter",
    "fromName": "John Doe",
    "fromEmail": "john@example.com",
    "archived": false,
    "parentFolderId": "67f15c2ae99226d5bcccb8f0",
    "userId": "507f1f77bcf86cd799439011"
}

response = await client.emails.update_an_email_template('<LOCATIONID>', '<TEMPLATEID>', body=body)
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
    'name' => 'Newsletter Template',
    'editorContent' => '<html><body>Hello World</body></html>',
    'editorType' => 'html',
    'previewText' => 'Email preview text',
    'subjectLine' => 'Welcome to our newsletter',
    'fromName' => 'John Doe',
    'fromEmail' => 'john@example.com',
    'archived' => false,
    'parentFolderId' => '67f15c2ae99226d5bcccb8f0',
    'userId' => '507f1f77bcf86cd799439011'
];

$response = $ghl->emails->updateAnEmailTemplate('<LOCATIONID>', '<TEMPLATEID>', $body);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X PATCH 'https://services.leadconnectorhq.com/emails/locations/<locationId>/templates/<templateId>' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "name": "Newsletter Template",
  "editorContent": "<html><body>Hello World</body></html>",
  "editorType": "html",
  "previewText": "Email preview text",
  "subjectLine": "Welcome to our newsletter",
  "fromName": "John Doe",
  "fromEmail": "john@example.com",
  "archived": false,
  "parentFolderId": "67f15c2ae99226d5bcccb8f0",
  "userId": "507f1f77bcf86cd799439011"
}'
```

**Node.js**

```javascript
const options = {
  method: 'PATCH',
  headers: {
    Authorization: 'Bearer <TOKEN>',
    Version: 'v3',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
      "name": "Newsletter Template",
      "editorContent": "<html><body>Hello World</body></html>",
      "editorType": "html",
      "previewText": "Email preview text",
      "subjectLine": "Welcome to our newsletter",
      "fromName": "John Doe",
      "fromEmail": "john@example.com",
      "archived": false,
      "parentFolderId": "67f15c2ae99226d5bcccb8f0",
      "userId": "507f1f77bcf86cd799439011"
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/emails/locations/<locationId>/templates/<templateId>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/emails/locations/{locationId}/templates/{templateId}"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "name": "Newsletter Template",
    "editorContent": "<html><body>Hello World</body></html>",
    "editorType": "html",
    "previewText": "Email preview text",
    "subjectLine": "Welcome to our newsletter",
    "fromName": "John Doe",
    "fromEmail": "john@example.com",
    "archived": false,
    "parentFolderId": "67f15c2ae99226d5bcccb8f0",
    "userId": "507f1f77bcf86cd799439011"
}

response = requests.patch(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/emails/locations/<locationId>/templates/<templateId>',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'PATCH',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "name": "Newsletter Template",
  "editorContent": "<html><body>Hello World</body></html>",
  "editorType": "html",
  "previewText": "Email preview text",
  "subjectLine": "Welcome to our newsletter",
  "fromName": "John Doe",
  "fromEmail": "john@example.com",
  "archived": false,
  "parentFolderId": "67f15c2ae99226d5bcccb8f0",
  "userId": "507f1f77bcf86cd799439011"
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .patch("https://services.leadconnectorhq.com/emails/locations/<locationId>/templates/<templateId>")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"name\":\"Newsletter Template\",\"editorContent\":\"<html><body>Hello World</body></html>\",\"editorType\":\"html\",\"previewText\":\"Email preview text\",\"subjectLine\":\"Welcome to our newsletter\",\"fromName\":\"John Doe\",\"fromEmail\":\"john@example.com\",\"archived\":false,\"parentFolderId\":\"67f15c2ae99226d5bcccb8f0\",\"userId\":\"507f1f77bcf86cd799439011\"}")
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
  url := "https://services.leadconnectorhq.com/emails/locations/<locationId>/templates/<templateId>"
  payload := strings.NewReader(`{
  "name": "Newsletter Template",
  "editorContent": "<html><body>Hello World</body></html>",
  "editorType": "html",
  "previewText": "Email preview text",
  "subjectLine": "Welcome to our newsletter",
  "fromName": "John Doe",
  "fromEmail": "john@example.com",
  "archived": false,
  "parentFolderId": "67f15c2ae99226d5bcccb8f0",
  "userId": "507f1f77bcf86cd799439011"
}`)
  req, _ := http.NewRequest("PATCH", url, payload)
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

url = URI("https://services.leadconnectorhq.com/emails/locations/<locationId>/templates/<templateId>")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Patch.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "name": "Newsletter Template",
  "editorContent": "<html><body>Hello World</body></html>",
  "editorType": "html",
  "previewText": "Email preview text",
  "subjectLine": "Welcome to our newsletter",
  "fromName": "John Doe",
  "fromEmail": "john@example.com",
  "archived": false,
  "parentFolderId": "67f15c2ae99226d5bcccb8f0",
  "userId": "507f1f77bcf86cd799439011"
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
  "name": "Newsletter Template",
  "editorContent": "<html><body>Hello World</body></html>",
  "editorType": "html",
  "previewText": "Email preview text",
  "subjectLine": "Welcome to our newsletter",
  "fromName": "John Doe",
  "fromEmail": "john@example.com",
  "archived": false,
  "parentFolderId": "67f15c2ae99226d5bcccb8f0",
  "userId": "507f1f77bcf86cd799439011"
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/emails/locations/<locationId>/templates/<templateId>' -Method 'PATCH' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
