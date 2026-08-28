# Update Design Kit

PATCH https://services.leadconnectorhq.com/brand-boards/locations/{locationId}/design-kits/{designKitId}

Update a design kit by ID

## Authentication

**Scopes:** brand-boards/design-kit.write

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
| `locationId` | string | Yes | ID of the location that owns the design kit. |
| `designKitId` | string | Yes | ID of the design kit to update. |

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
    "/brand-boards/locations/{locationId}/design-kits/{designKitId}": {
      "patch": {
        "summary": "Update Design Kit",
        "operationId": "updateDesignKit",
        "description": "Update a design kit by ID",
        "parameters": [
          {
            "name": "locationId",
            "required": true,
            "in": "path",
            "description": "ID of the location that owns the design kit.",
            "schema": {
              "example": "oHJiAh0wDG3BzmzACVD6",
              "type": "string"
            }
          },
          {
            "name": "designKitId",
            "required": true,
            "in": "path",
            "description": "ID of the design kit to update.",
            "schema": {
              "example": "507f1f77bcf86cd799439011",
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
                "$ref": "#/components/schemas/UpdateDesignKitPublicV3BodyDto"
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
                  "$ref": "#/components/schemas/UpdateDesignKitPublicV3ResponseDto"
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
              "brand-boards/design-kit.write"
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
      "UpdateDesignKitPublicV3BodyDto": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "description": "Display name for the design kit.",
            "example": "My Design Kit"
          },
          "logos": {
            "description": "Logos for the design kit. Sending this field replaces the existing logos. To keep an existing logo, include it with its `id`.",
            "example": [
              {
                "id": "6a1d1e5db5ef0dfa799ed3c9",
                "url": "https://storage.googleapis.com/bucket/logos/my-logo.png",
                "label": "Primary Logo"
              }
            ],
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "Identifier of an existing logo. Include it to update the same logo; omit it to add a new one.",
                  "example": "6a1d1e5db5ef0dfa799ed3c9"
                },
                "url": {
                  "type": "string",
                  "description": "Publicly accessible URL of the logo image.",
                  "example": "https://storage.googleapis.com/bucket/logos/my-logo.png"
                },
                "label": {
                  "type": "string",
                  "description": "Display name for the logo.",
                  "example": "Primary Logo"
                }
              },
              "required": [
                "url",
                "label"
              ],
              "title": "DesignKitLogoV3Dto"
            }
          },
          "colors": {
            "description": "Colors for the design kit. Sending this field replaces the existing colors. To keep an existing color, include it with its `id`.",
            "example": [
              {
                "id": "6a1d1e5db5ef0dfa799ed3ca",
                "value": "#FF5733",
                "label": "Brand Orange"
              }
            ],
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "Identifier of an existing color. Include it to update the same color; omit it to add a new one.",
                  "example": "6a1d1e5db5ef0dfa799ed3c9"
                },
                "value": {
                  "type": "string",
                  "description": "Hex color value. Accepts 3, 4, 6, or 8 hex digits with an optional leading `#`. The 4- and 8-digit forms include an alpha channel (e.g. `#F00F`, `#FF5733FF`). When updating an existing color, copy the `hexa` field from a previous response to keep the alpha channel — using `hex` will drop the alpha.",
                  "example": "#FF5733"
                },
                "label": {
                  "type": "string",
                  "description": "Display name for the color.",
                  "example": "Brand Orange"
                }
              },
              "required": [
                "value",
                "label"
              ],
              "title": "DesignKitColorV3Dto"
            }
          },
          "fonts": {
            "description": "Fonts for the design kit. Sending this field replaces the existing fonts. To keep an existing font, include it with its `id`.",
            "example": [
              {
                "id": "6a1d1e5db5ef0dfa799ed3cb",
                "font": "Montserrat",
                "fallback": "sans-serif",
                "label": "Heading Font"
              }
            ],
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "Identifier of an existing font. Include it to update the same font; omit it to add a new one.",
                  "example": "6a1d1e5db5ef0dfa799ed3c9"
                },
                "font": {
                  "type": "string",
                  "description": "Primary font family name.",
                  "example": "Montserrat"
                },
                "fallback": {
                  "type": "string",
                  "description": "Fallback font family used when the primary is unavailable.",
                  "example": "sans-serif"
                },
                "label": {
                  "type": "string",
                  "description": "Display name for the font.",
                  "example": "Heading Font"
                }
              },
              "required": [
                "font",
                "fallback",
                "label"
              ],
              "title": "DesignKitFontV3Dto"
            }
          }
        },
        "title": "UpdateDesignKitPublicV3BodyDto"
      },
      "UpdateDesignKitPublicV3ResponseDto": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "description": "Unique identifier of the design kit.",
            "example": "507f1f77bcf86cd799439011"
          },
          "name": {
            "type": "string",
            "description": "Display name of the design kit.",
            "example": "My Design Kit"
          },
          "isDefault": {
            "type": "boolean",
            "description": "Whether this is the default design kit for the location.",
            "example": false
          },
          "createdAt": {
            "type": "string",
            "description": "ISO 8601 timestamp of when the design kit was created.",
            "example": "2024-01-05T12:00:00.000Z"
          },
          "updatedAt": {
            "type": "string",
            "description": "ISO 8601 timestamp of when the design kit was last updated.",
            "example": "2024-01-05T12:00:00.000Z"
          },
          "locationId": {
            "type": "string",
            "description": "ID of the location that owns the design kit.",
            "example": "oHJiAh0wDG3BzmzACVD6"
          },
          "deleted": {
            "type": "boolean",
            "description": "Whether the design kit has been soft-deleted.",
            "example": false
          },
          "logos": {
            "description": "Logos belonging to the design kit.",
            "example": [
              {
                "id": "6a1d1e5db5ef0dfa799ed3c9",
                "url": "https://storage.googleapis.com/bucket/logos/my-logo.png",
                "label": "Primary Logo"
              }
            ],
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "Identifier of an existing logo. Include it to update the same logo; omit it to add a new one.",
                  "example": "6a1d1e5db5ef0dfa799ed3c9"
                },
                "url": {
                  "type": "string",
                  "description": "Publicly accessible URL of the logo image.",
                  "example": "https://storage.googleapis.com/bucket/logos/my-logo.png"
                },
                "label": {
                  "type": "string",
                  "description": "Display name for the logo.",
                  "example": "Primary Logo"
                }
              },
              "required": [
                "url",
                "label"
              ],
              "title": "DesignKitLogoV3Dto"
            }
          },
          "colors": {
            "description": "Colors belonging to the design kit.",
            "example": [
              {
                "id": "6a1d1e5db5ef0dfa799ed3ca",
                "hex": "#FF5733",
                "hexa": "#FF5733FF",
                "rgb": "rgb(255, 87, 51)",
                "rgba": "rgba(255, 87, 51, 1)",
                "label": "Brand Orange"
              }
            ],
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "Unique identifier of the color.",
                  "example": "6a1d1e5db5ef0dfa799ed3c9"
                },
                "hex": {
                  "type": "string",
                  "description": "6-digit hex representation of the color, without alpha.",
                  "example": "#FF5733"
                },
                "hexa": {
                  "type": "string",
                  "description": "8-digit hex representation of the color, including the alpha channel.",
                  "example": "#FF5733FF"
                },
                "rgb": {
                  "type": "string",
                  "description": "RGB representation of the color.",
                  "example": "rgb(255, 87, 51)"
                },
                "rgba": {
                  "type": "string",
                  "description": "RGBA representation of the color, including the alpha channel.",
                  "example": "rgba(255, 87, 51, 1)"
                },
                "label": {
                  "type": "string",
                  "description": "Display name for the color.",
                  "example": "Brand Orange"
                }
              },
              "required": [
                "hex",
                "hexa",
                "rgb",
                "rgba",
                "label"
              ],
              "title": "DesignKitColorV3OutputDto"
            }
          },
          "fonts": {
            "description": "Fonts belonging to the design kit.",
            "example": [
              {
                "id": "6a1d1e5db5ef0dfa799ed3cb",
                "font": "Montserrat",
                "fallback": "sans-serif",
                "label": "Heading Font"
              }
            ],
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "Identifier of an existing font. Include it to update the same font; omit it to add a new one.",
                  "example": "6a1d1e5db5ef0dfa799ed3c9"
                },
                "font": {
                  "type": "string",
                  "description": "Primary font family name.",
                  "example": "Montserrat"
                },
                "fallback": {
                  "type": "string",
                  "description": "Fallback font family used when the primary is unavailable.",
                  "example": "sans-serif"
                },
                "label": {
                  "type": "string",
                  "description": "Display name for the font.",
                  "example": "Heading Font"
                }
              },
              "required": [
                "font",
                "fallback",
                "label"
              ],
              "title": "DesignKitFontV3Dto"
            }
          },
          "traceId": {
            "type": "string",
            "description": "Trace identifier for the request, useful for debugging and support.",
            "example": "019e4ef5-a65e-4198-8cf9-8e93dca9bda4"
          }
        },
        "required": [
          "id",
          "name",
          "isDefault",
          "createdAt",
          "updatedAt",
          "locationId",
          "deleted"
        ],
        "title": "UpdateDesignKitPublicV3ResponseDto"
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

## Code Examples

**cURL**

```bash
curl -L -X PATCH 'https://services.leadconnectorhq.com/brand-boards/locations/<locationId>/design-kits/<designKitId>' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "name": "My Design Kit",
  "logos": [
    {
      "id": "6a1d1e5db5ef0dfa799ed3c9",
      "url": "https://storage.googleapis.com/bucket/logos/my-logo.png",
      "label": "Primary Logo"
    }
  ],
  "colors": [
    {
      "id": "6a1d1e5db5ef0dfa799ed3ca",
      "value": "#FF5733",
      "label": "Brand Orange"
    }
  ],
  "fonts": [
    {
      "id": "6a1d1e5db5ef0dfa799ed3cb",
      "font": "Montserrat",
      "fallback": "sans-serif",
      "label": "Heading Font"
    }
  ]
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
      "name": "My Design Kit",
      "logos": [
        {
          "id": "6a1d1e5db5ef0dfa799ed3c9",
          "url": "https://storage.googleapis.com/bucket/logos/my-logo.png",
          "label": "Primary Logo"
        }
      ],
      "colors": [
        {
          "id": "6a1d1e5db5ef0dfa799ed3ca",
          "value": "#FF5733",
          "label": "Brand Orange"
        }
      ],
      "fonts": [
        {
          "id": "6a1d1e5db5ef0dfa799ed3cb",
          "font": "Montserrat",
          "fallback": "sans-serif",
          "label": "Heading Font"
        }
      ]
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/brand-boards/locations/<locationId>/design-kits/<designKitId>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/brand-boards/locations/{locationId}/design-kits/{designKitId}"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "name": "My Design Kit",
    "logos": [
        {
            "id": "6a1d1e5db5ef0dfa799ed3c9",
            "url": "https://storage.googleapis.com/bucket/logos/my-logo.png",
            "label": "Primary Logo"
        }
    ],
    "colors": [
        {
            "id": "6a1d1e5db5ef0dfa799ed3ca",
            "value": "#FF5733",
            "label": "Brand Orange"
        }
    ],
    "fonts": [
        {
            "id": "6a1d1e5db5ef0dfa799ed3cb",
            "font": "Montserrat",
            "fallback": "sans-serif",
            "label": "Heading Font"
        }
    ]
}

response = requests.patch(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/brand-boards/locations/<locationId>/design-kits/<designKitId>',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'PATCH',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "name": "My Design Kit",
  "logos": [
    {
      "id": "6a1d1e5db5ef0dfa799ed3c9",
      "url": "https://storage.googleapis.com/bucket/logos/my-logo.png",
      "label": "Primary Logo"
    }
  ],
  "colors": [
    {
      "id": "6a1d1e5db5ef0dfa799ed3ca",
      "value": "#FF5733",
      "label": "Brand Orange"
    }
  ],
  "fonts": [
    {
      "id": "6a1d1e5db5ef0dfa799ed3cb",
      "font": "Montserrat",
      "fallback": "sans-serif",
      "label": "Heading Font"
    }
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
  .patch("https://services.leadconnectorhq.com/brand-boards/locations/<locationId>/design-kits/<designKitId>")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"name\":\"My Design Kit\",\"logos\":[{\"id\":\"6a1d1e5db5ef0dfa799ed3c9\",\"url\":\"https://storage.googleapis.com/bucket/logos/my-logo.png\",\"label\":\"Primary Logo\"}],\"colors\":[{\"id\":\"6a1d1e5db5ef0dfa799ed3ca\",\"value\":\"#FF5733\",\"label\":\"Brand Orange\"}],\"fonts\":[{\"id\":\"6a1d1e5db5ef0dfa799ed3cb\",\"font\":\"Montserrat\",\"fallback\":\"sans-serif\",\"label\":\"Heading Font\"}]}")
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
  url := "https://services.leadconnectorhq.com/brand-boards/locations/<locationId>/design-kits/<designKitId>"
  payload := strings.NewReader(`{
  "name": "My Design Kit",
  "logos": [
    {
      "id": "6a1d1e5db5ef0dfa799ed3c9",
      "url": "https://storage.googleapis.com/bucket/logos/my-logo.png",
      "label": "Primary Logo"
    }
  ],
  "colors": [
    {
      "id": "6a1d1e5db5ef0dfa799ed3ca",
      "value": "#FF5733",
      "label": "Brand Orange"
    }
  ],
  "fonts": [
    {
      "id": "6a1d1e5db5ef0dfa799ed3cb",
      "font": "Montserrat",
      "fallback": "sans-serif",
      "label": "Heading Font"
    }
  ]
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

url = URI("https://services.leadconnectorhq.com/brand-boards/locations/<locationId>/design-kits/<designKitId>")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Patch.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "name": "My Design Kit",
  "logos": [
    {
      "id": "6a1d1e5db5ef0dfa799ed3c9",
      "url": "https://storage.googleapis.com/bucket/logos/my-logo.png",
      "label": "Primary Logo"
    }
  ],
  "colors": [
    {
      "id": "6a1d1e5db5ef0dfa799ed3ca",
      "value": "#FF5733",
      "label": "Brand Orange"
    }
  ],
  "fonts": [
    {
      "id": "6a1d1e5db5ef0dfa799ed3cb",
      "font": "Montserrat",
      "fallback": "sans-serif",
      "label": "Heading Font"
    }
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
  "name": "My Design Kit",
  "logos": [
    {
      "id": "6a1d1e5db5ef0dfa799ed3c9",
      "url": "https://storage.googleapis.com/bucket/logos/my-logo.png",
      "label": "Primary Logo"
    }
  ],
  "colors": [
    {
      "id": "6a1d1e5db5ef0dfa799ed3ca",
      "value": "#FF5733",
      "label": "Brand Orange"
    }
  ],
  "fonts": [
    {
      "id": "6a1d1e5db5ef0dfa799ed3cb",
      "font": "Montserrat",
      "fallback": "sans-serif",
      "label": "Heading Font"
    }
  ]
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/brand-boards/locations/<locationId>/design-kits/<designKitId>' -Method 'PATCH' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
