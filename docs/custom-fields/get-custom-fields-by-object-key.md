# Get Custom Fields By Object Key

GET https://services.leadconnectorhq.com/custom-fields/object-key/{objectKey}

<div>
 <p> Get Custom Fields By Object Key </p> 
 </div> 
 :::info
 Only supports Custom Objects and Company (Business) today. Will be extended to other Standard Objects in the future.
 :::

## Authentication

**Scopes:** locations/customFields.readonly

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
| `objectKey` | string | Yes | key of the Object. Must include "custom_objects." prefix for custom objects. Available on the Custom Objects details Page under settings |

### Query Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `locationId` | string | Yes |  |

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
    "/custom-fields/object-key/{objectKey}": {
      "get": {
        "summary": "Get Custom Fields By Object Key",
        "operationId": "getCustomFieldsByObjectKey",
        "description": "<div>\n <p> Get Custom Fields By Object Key </p> \n </div> \n :::info\n Only supports Custom Objects and Company (Business) today. Will be extended to other Standard Objects in the future.\n :::",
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
            "name": "objectKey",
            "required": true,
            "in": "path",
            "description": "key of the Object. Must include \"custom_objects.\" prefix for custom objects. Available on the Custom Objects details Page under settings",
            "example": "custom_objects.pet",
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "locationId",
            "required": true,
            "in": "query",
            "example": "Location Id",
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CustomFieldsResponseDTO"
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
              "locations/customFields.readonly"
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
      "CustomFieldsResponseDTO": {
        "type": "object",
        "properties": {
          "fields": {
            "description": "Custom Fields for the object.",
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "locationId": {
                  "type": "string",
                  "description": "Location Id",
                  "example": "ve9EPM428h8vShlRW1KT"
                },
                "name": {
                  "type": "string",
                  "description": "Field name",
                  "example": "Name"
                },
                "description": {
                  "type": "string",
                  "description": "Description of the field"
                },
                "placeholder": {
                  "type": "string",
                  "description": "Placeholder text for the field"
                },
                "showInForms": {
                  "type": "boolean",
                  "description": "Whether the field should be shown in forms"
                },
                "options": {
                  "description": "Options for the field (Optional, valid only for SINGLE_OPTIONS, MULTIPLE_OPTIONS, RADIO, CHECKBOX, TEXTBOX_LIST type)",
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "key": {
                        "type": "string",
                        "description": "Key of the option (Included in Create and Response, excluded in Update)"
                      },
                      "label": {
                        "type": "string",
                        "description": "Value of the option"
                      },
                      "url": {
                        "type": "string",
                        "description": "URL associated with the option (Optional, valid only for RADIO type)"
                      }
                    },
                    "required": [
                      "key",
                      "label"
                    ],
                    "title": "OptionDTO"
                  }
                },
                "acceptedFormats": {
                  "type": "string",
                  "enum": [
                    ".pdf",
                    ".docx",
                    ".doc",
                    ".jpg",
                    ".jpeg",
                    ".png",
                    ".gif",
                    ".csv",
                    ".xlsx",
                    ".xls",
                    "all"
                  ],
                  "description": "Allowed file formats for uploads. Options include: .pdf, .docx, .doc, .jpg, .jpeg, .png, .gif, .csv, .xlsx, .xls, all"
                },
                "id": {
                  "type": "string",
                  "description": "Unique identifier of the object"
                },
                "objectKey": {
                  "type": "string",
                  "description": "The key for your custom / standard object. This key uniquely identifies the custom object. Example: \"custom_object.pet\" for a custom object related to pets.",
                  "example": "custom_object.pet"
                },
                "dataType": {
                  "type": "string",
                  "enum": [
                    "TEXT",
                    "LARGE_TEXT",
                    "NUMERICAL",
                    "PHONE",
                    "MONETORY",
                    "CHECKBOX",
                    "SINGLE_OPTIONS",
                    "MULTIPLE_OPTIONS",
                    "DATE",
                    "TEXTBOX_LIST",
                    "FILE_UPLOAD",
                    "RADIO"
                  ],
                  "description": "Type of field that you are trying to create"
                },
                "parentId": {
                  "type": "string",
                  "description": "ID of the parent folder",
                  "example": "3v34PM428h8vShlRW1KT"
                },
                "fieldKey": {
                  "type": "string",
                  "description": "Field key. For Custom Object it's formatted as \"custom_object.{objectKey}.{fieldKey}\". \"custom_object\" is a fixed prefix, \"{objectKey}\" is your custom object's identifier, and \"{fieldName}\" is the unique field name within that object. Example: \"custom_object.pet.name\" for a \"name\" field in a \"pet\" custom object.",
                  "example": "custom_object.pet.name"
                },
                "allowCustomOption": {
                  "type": "boolean",
                  "description": "Determines if users can add a custom option value different from the predefined options in records for RADIO type fields. A custom value added in one record does not automatically become an option and will not appear as an option for other records.",
                  "example": true
                },
                "maxFileLimit": {
                  "type": "number",
                  "description": "Maximum file limit for uploads",
                  "example": 2
                },
                "dateAdded": {
                  "type": "string",
                  "description": "Date and time when the object was added",
                  "format": "date-time"
                },
                "dateUpdated": {
                  "type": "string",
                  "description": "Date and time when the object was last updated",
                  "format": "date-time"
                }
              },
              "required": [
                "locationId",
                "showInForms",
                "id",
                "objectKey",
                "dataType",
                "parentId",
                "fieldKey",
                "dateAdded",
                "dateUpdated"
              ],
              "title": "ICustomField"
            }
          },
          "folders": {
            "description": "Custom Fields folder for the object.",
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "locationId": {
                  "type": "string",
                  "description": "Location Id",
                  "example": "ve9EPM428h8vShlRW1KT"
                },
                "name": {
                  "type": "string",
                  "description": "Field name",
                  "example": "Name"
                },
                "description": {
                  "type": "string",
                  "description": "Description of the field"
                },
                "placeholder": {
                  "type": "string",
                  "description": "Placeholder text for the field"
                },
                "showInForms": {
                  "type": "boolean",
                  "description": "Whether the field should be shown in forms"
                },
                "options": {
                  "description": "Options for the field (Optional, valid only for SINGLE_OPTIONS, MULTIPLE_OPTIONS, RADIO, CHECKBOX, TEXTBOX_LIST type)",
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "key": {
                        "type": "string",
                        "description": "Key of the option (Included in Create and Response, excluded in Update)"
                      },
                      "label": {
                        "type": "string",
                        "description": "Value of the option"
                      },
                      "url": {
                        "type": "string",
                        "description": "URL associated with the option (Optional, valid only for RADIO type)"
                      }
                    },
                    "required": [
                      "key",
                      "label"
                    ],
                    "title": "OptionDTO"
                  }
                },
                "acceptedFormats": {
                  "type": "string",
                  "enum": [
                    ".pdf",
                    ".docx",
                    ".doc",
                    ".jpg",
                    ".jpeg",
                    ".png",
                    ".gif",
                    ".csv",
                    ".xlsx",
                    ".xls",
                    "all"
                  ],
                  "description": "Allowed file formats for uploads. Options include: .pdf, .docx, .doc, .jpg, .jpeg, .png, .gif, .csv, .xlsx, .xls, all"
                },
                "id": {
                  "type": "string",
                  "description": "Unique identifier of the object"
                },
                "objectKey": {
                  "type": "string",
                  "description": "The key for your custom / standard object. This key uniquely identifies the custom object. Example: \"custom_object.pet\" for a custom object related to pets.",
                  "example": "custom_object.pet"
                },
                "dataType": {
                  "type": "string",
                  "enum": [
                    "TEXT",
                    "LARGE_TEXT",
                    "NUMERICAL",
                    "PHONE",
                    "MONETORY",
                    "CHECKBOX",
                    "SINGLE_OPTIONS",
                    "MULTIPLE_OPTIONS",
                    "DATE",
                    "TEXTBOX_LIST",
                    "FILE_UPLOAD",
                    "RADIO"
                  ],
                  "description": "Type of field that you are trying to create"
                },
                "parentId": {
                  "type": "string",
                  "description": "ID of the parent folder",
                  "example": "3v34PM428h8vShlRW1KT"
                },
                "fieldKey": {
                  "type": "string",
                  "description": "Field key. For Custom Object it's formatted as \"custom_object.{objectKey}.{fieldKey}\". \"custom_object\" is a fixed prefix, \"{objectKey}\" is your custom object's identifier, and \"{fieldName}\" is the unique field name within that object. Example: \"custom_object.pet.name\" for a \"name\" field in a \"pet\" custom object.",
                  "example": "custom_object.pet.name"
                },
                "allowCustomOption": {
                  "type": "boolean",
                  "description": "Determines if users can add a custom option value different from the predefined options in records for RADIO type fields. A custom value added in one record does not automatically become an option and will not appear as an option for other records.",
                  "example": true
                },
                "maxFileLimit": {
                  "type": "number",
                  "description": "Maximum file limit for uploads",
                  "example": 2
                },
                "dateAdded": {
                  "type": "string",
                  "description": "Date and time when the object was added",
                  "format": "date-time"
                },
                "dateUpdated": {
                  "type": "string",
                  "description": "Date and time when the object was last updated",
                  "format": "date-time"
                }
              },
              "required": [
                "locationId",
                "showInForms",
                "id",
                "objectKey",
                "dataType",
                "parentId",
                "fieldKey",
                "dateAdded",
                "dateUpdated"
              ],
              "title": "ICustomField"
            }
          }
        },
        "title": "CustomFieldsResponseDTO"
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

const response = await ghl.customFields.getCustomFieldsByObjectKey('<OBJECTKEY>', { locationId: '<LOCATIONID>' });
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

response = await client.customFields.get_custom_fields_by_object_key('<OBJECTKEY>', locationId='<LOCATIONID>')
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

$response = $ghl->customFields->getCustomFieldsByObjectKey('<OBJECTKEY>', ['locationId' => '<LOCATIONID>']);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X GET 'https://services.leadconnectorhq.com/custom-fields/object-key/<objectKey>?locationId=<LOCATIONID>' \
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
  const response = await fetch('https://services.leadconnectorhq.com/custom-fields/object-key/<objectKey>?locationId=<LOCATIONID>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/custom-fields/object-key/{objectKey}"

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
  CURLOPT_URL => 'https://services.leadconnectorhq.com/custom-fields/object-key/<objectKey>?locationId=<LOCATIONID>',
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
  .get("https://services.leadconnectorhq.com/custom-fields/object-key/<objectKey>?locationId=<LOCATIONID>")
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
  url := "https://services.leadconnectorhq.com/custom-fields/object-key/<objectKey>?locationId=<LOCATIONID>"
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

url = URI("https://services.leadconnectorhq.com/custom-fields/object-key/<objectKey>?locationId=<LOCATIONID>")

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

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/custom-fields/object-key/<objectKey>?locationId=<LOCATIONID>' -Method 'GET' -Headers $headers
$response | ConvertTo-Json
```
