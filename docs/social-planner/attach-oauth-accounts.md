# Connect Account (Step 3 of 3)

POST https://services.leadconnectorhq.com/social-media-posting/oauth/{locationId}/{platform}/accounts/{accountId}

## OAuth Connection Flow - Step 3: Connect the Account

This is the final step in the OAuth flow. After retrieving available accounts (Step 2), use this endpoint to connect the selected account to your location.

### OAuth Flow Summary

1. **Start OAuth** → User authenticates with platform
2. **Get Accounts** → Retrieved available pages/channels
3. **Attach Account** (this endpoint) → Connect the selected account

### Request Body by Platform

The request body structure varies depending on the platform:

#### Facebook / Instagram
```json
{
  "type": "page",
  "originId": "244405XXXXX11687",
  "name": "My Facebook Page",
  "avatar": "https://..." // optional
}
```

#### Google Business Profile
```json
{
  "location": {
    "name": "locations/12345",
    "title": "My Business Location",
    "storeCode": "STORE123",
    "isVerified": "ChIJsZQpj1qbXjkRQNDUG4UUx6k"
  },
  "account": {
    "name": "accounts/12345",
    "accountName": "My Business Account",
    "type": "LOCATION_GROUP",
    "verificationState": "VERIFIED",
    "vettedState": "VETTED"
  }
}
```

#### LinkedIn
```json
{
  "type": "page",
  "originId": "urn:li:organization:12345",
  "name": "My LinkedIn Page",
  "avatar": "https://..." // optional
}
```

#### TikTok
```json
{
  "originId": "7234567890123456789",
  "name": "My TikTok Account",
  "avatar": "https://..." // optional
}
```

#### YouTube
```json
{
  "originId": "UCxxxxxxxxxxxxxxxx",
  "name": "My YouTube Channel",
  "avatar": "https://..." // optional
}
```

#### Pinterest
```json
{
  "originId": "123456789",
  "name": "My Pinterest Account",
  "avatar": "https://..." // optional
}
```

### After Connection

Once connected, the account will appear in your location's connected accounts and can be used for social media posting.

## Parameters

### Header Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `Version` | string | Yes | API Version |

### Path Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `locationId` | string | Yes | The Location ID where you want to connect this social account |
| `platform` | string | Yes | Social media platform (must match the platform used in Steps 1 and 2) |
| `accountId` | string | Yes | The OAuth Account ID received from Step 1 (same as used in Step 2) |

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
    "/social-media-posting/oauth/{locationId}/{platform}/accounts/{accountId}": {
      "post": {
        "summary": "Connect Account (Step 3 of 3)",
        "operationId": "connectAccountStep3Of3",
        "description": "## OAuth Connection Flow - Step 3: Connect the Account\n\nThis is the final step in the OAuth flow. After retrieving available accounts (Step 2), use this endpoint to connect the selected account to your location.\n\n### OAuth Flow Summary\n\n1. **Start OAuth** → User authenticates with platform\n2. **Get Accounts** → Retrieved available pages/channels\n3. **Attach Account** (this endpoint) → Connect the selected account\n\n### Request Body by Platform\n\nThe request body structure varies depending on the platform:\n\n#### Facebook / Instagram\n```json\n{\n  \"type\": \"page\",\n  \"originId\": \"244405XXXXX11687\",\n  \"name\": \"My Facebook Page\",\n  \"avatar\": \"https://...\" // optional\n}\n```\n\n#### Google Business Profile\n```json\n{\n  \"location\": {\n    \"name\": \"locations/12345\",\n    \"title\": \"My Business Location\",\n    \"storeCode\": \"STORE123\",\n    \"isVerified\": \"ChIJsZQpj1qbXjkRQNDUG4UUx6k\"\n  },\n  \"account\": {\n    \"name\": \"accounts/12345\",\n    \"accountName\": \"My Business Account\",\n    \"type\": \"LOCATION_GROUP\",\n    \"verificationState\": \"VERIFIED\",\n    \"vettedState\": \"VETTED\"\n  }\n}\n```\n\n#### LinkedIn\n```json\n{\n  \"type\": \"page\",\n  \"originId\": \"urn:li:organization:12345\",\n  \"name\": \"My LinkedIn Page\",\n  \"avatar\": \"https://...\" // optional\n}\n```\n\n#### TikTok\n```json\n{\n  \"originId\": \"7234567890123456789\",\n  \"name\": \"My TikTok Account\",\n  \"avatar\": \"https://...\" // optional\n}\n```\n\n#### YouTube\n```json\n{\n  \"originId\": \"UCxxxxxxxxxxxxxxxx\",\n  \"name\": \"My YouTube Channel\",\n  \"avatar\": \"https://...\" // optional\n}\n```\n\n#### Pinterest\n```json\n{\n  \"originId\": \"123456789\",\n  \"name\": \"My Pinterest Account\",\n  \"avatar\": \"https://...\" // optional\n}\n```\n\n### After Connection\n\nOnce connected, the account will appear in your location's connected accounts and can be used for social media posting.",
        "parameters": [
          {
            "name": "Authorization",
            "in": "header",
            "description": "Access Token",
            "required": true,
            "schema": {
              "type": "string",
              "example": "Bearer 9c48df2694a849b6089f9d0d3513efe"
            },
            "example": "Bearer 9c48df2694a849b6089f9d0d3513efe"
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
              ]
            },
            "example": "v3"
          },
          {
            "name": "locationId",
            "required": true,
            "in": "path",
            "description": "The Location ID where you want to connect this social account",
            "example": "w37swmmLbA02zgqKPpxITe2",
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "platform",
            "required": true,
            "in": "path",
            "description": "Social media platform (must match the platform used in Steps 1 and 2)",
            "example": "facebook",
            "schema": {
              "type": "string",
              "enum": [
                "google",
                "facebook",
                "instagram",
                "linkedin",
                "tiktok",
                "youtube",
                "pinterest",
                "threads",
                "bluesky"
              ]
            }
          },
          {
            "name": "accountId",
            "required": true,
            "in": "path",
            "description": "The OAuth Account ID received from Step 1 (same as used in Step 2)",
            "example": "w37swmmLbA02zgqKPpxITe",
            "schema": {
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "description": "Account details to connect. The structure varies by platform - see description above for examples.",
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/ConnectAccountStep3Of3Dto"
              },
              "examples": {
                "facebook": {
                  "summary": "Facebook Page",
                  "value": {
                    "type": "page",
                    "originId": "244405123411687",
                    "name": "My Facebook Page",
                    "avatar": "https://graph.facebook.com/244405123411687/picture"
                  }
                },
                "instagram": {
                  "summary": "Instagram Professional Account",
                  "value": {
                    "type": "page",
                    "originId": "17841405123456789",
                    "name": "My Instagram Business",
                    "avatar": "https://..."
                  }
                },
                "google": {
                  "summary": "Google Business Profile",
                  "value": {
                    "location": {
                      "name": "locations/12345678901234567890",
                      "title": "My Business Location",
                      "storeCode": "STORE001"
                    },
                    "account": {
                      "name": "accounts/123456789012345678",
                      "accountName": "My Business Account",
                      "type": "LOCATION_GROUP",
                      "verificationState": "VERIFIED",
                      "vettedState": "VETTED"
                    }
                  }
                },
                "linkedin": {
                  "summary": "LinkedIn Page",
                  "value": {
                    "type": "page",
                    "originId": "urn:li:organization:12345678",
                    "name": "My Company Page"
                  }
                },
                "tiktok": {
                  "summary": "TikTok Account",
                  "value": {
                    "originId": "7234567890123456789",
                    "name": "My TikTok",
                    "avatar": "https://..."
                  }
                }
              }
            }
          }
        },
        "responses": {
          "201": {
            "description": "Successful response - Account attached. Response structure varies by platform.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ConnectAccountStep3Of3Response"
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
        }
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
      "ConnectAccountStep3Of3Dto": {
        "oneOf": [
          {
            "title": "Facebook",
            "type": "object",
            "properties": {
              "type": {
                "type": "string",
                "description": "Type of Facebook account (must be page)",
                "example": "page",
                "enum": [
                  "page"
                ]
              },
              "originId": {
                "type": "string",
                "description": "Original Facebook platform identifier",
                "example": "244405****11687"
              },
              "name": {
                "type": "string",
                "description": "Name of the Facebook page or account",
                "example": "JOHN_DEO"
              },
              "avatar": {
                "type": "string",
                "description": "Avatar or profile picture URL",
                "example": "https://storage.googleapis.com/2ad21ebc23/test"
              }
            },
            "required": [
              "type",
              "originId",
              "name",
              "avatar"
            ]
          },
          {
            "title": "Instagram",
            "type": "object",
            "properties": {
              "originId": {
                "type": "string",
                "description": "Original platform-specific account identifier",
                "example": "244405****11687"
              },
              "name": {
                "type": "string",
                "description": "Display name of the account",
                "example": "JOHN_DEO"
              },
              "avatar": {
                "type": "string",
                "description": "Avatar or profile picture URL",
                "example": "https://storage.googleapis.com/2ad21ebc23/test"
              },
              "pageId": {
                "type": "string",
                "description": "Facebook page ID associated with the Instagram account",
                "example": "234234234242sd"
              }
            },
            "required": [
              "pageId"
            ]
          },
          {
            "title": "Google Business Account",
            "type": "object",
            "properties": {
              "location": {
                "type": "object",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "name": {
                        "type": "string",
                        "description": "Location name"
                      },
                      "storeCode": {
                        "type": "string",
                        "description": "Store code"
                      },
                      "title": {
                        "type": "string",
                        "description": "Location title"
                      },
                      "storefrontAddress": {
                        "type": "object",
                        "description": "Storefront address details"
                      },
                      "metadata": {
                        "type": "object",
                        "description": "Additional metadata"
                      },
                      "maxLocation": {
                        "type": "boolean",
                        "description": "Whether this is a max location"
                      },
                      "isVerified": {
                        "type": "boolean",
                        "description": "Whether the location is verified"
                      },
                      "isConnected": {
                        "type": "boolean",
                        "description": "Whether the location is connected"
                      }
                    },
                    "required": [
                      "name",
                      "title"
                    ],
                    "title": "AttachGMBLocationLocationDTO"
                  }
                ]
              },
              "account": {
                "type": "object",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "name": {
                        "type": "string",
                        "description": "Account name identifier"
                      },
                      "accountName": {
                        "type": "string",
                        "description": "Display name of the account"
                      },
                      "type": {
                        "type": "string",
                        "description": "Type of the account"
                      },
                      "verificationState": {
                        "type": "string",
                        "description": "State of account verification"
                      },
                      "vettedState": {
                        "type": "string",
                        "description": "Vetting state of the account"
                      }
                    },
                    "required": [
                      "name",
                      "accountName",
                      "type",
                      "verificationState",
                      "vettedState"
                    ],
                    "title": "AttachGMBLocationAccountDTO"
                  }
                ]
              }
            },
            "required": [
              "location",
              "account"
            ]
          },
          {
            "title": "Pinterest",
            "type": "object",
            "properties": {
              "originId": {
                "type": "string",
                "description": "Origin ID",
                "example": "244405****11687"
              },
              "name": {
                "type": "string",
                "description": "Name",
                "example": "Ayush"
              },
              "avatar": {
                "type": "string",
                "description": "Avatar URL"
              },
              "verified": {
                "type": "boolean",
                "description": "Verification status",
                "example": true
              },
              "username": {
                "type": "string",
                "description": "Username",
                "example": "@ayush"
              },
              "websiteUrl": {
                "type": "string",
                "description": "Website URL",
                "example": "https://www.website.com"
              },
              "companyId": {
                "type": "string",
                "description": "Company ID",
                "example": "companyId"
              },
              "type": {
                "type": "string",
                "description": "Account type must be one of the following values: profile",
                "enum": [
                  "profile"
                ]
              },
              "originAccountType": {
                "type": "string",
                "description": "Origin account type"
              }
            },
            "required": [
              "originId"
            ]
          },
          {
            "title": "Tiktok",
            "type": "object",
            "properties": {
              "type": {
                "type": "string",
                "description": "Type of TikTok account",
                "enum": [
                  "page",
                  "group",
                  "profile",
                  "location",
                  "business"
                ],
                "example": "profile"
              },
              "originId": {
                "type": "string",
                "description": "Original platform-specific account identifier",
                "example": "244405****11687"
              },
              "name": {
                "type": "string",
                "description": "Display name of the account",
                "example": "JOHN_DEO"
              },
              "avatar": {
                "type": "string",
                "description": "Avatar or profile picture URL",
                "example": "https://example.com/avatar.jpg"
              },
              "verified": {
                "type": "boolean",
                "description": "Indicates if the TikTok account is verified",
                "example": true
              },
              "username": {
                "type": "string",
                "description": "Username or handle of the TikTok account",
                "example": "JOHN_DEO"
              }
            },
            "required": [
              "type",
              "originId",
              "name",
              "avatar"
            ]
          },
          {
            "title": "YouTube",
            "type": "object",
            "properties": {
              "type": {
                "type": "string",
                "enum": [
                  "profile"
                ],
                "description": "Account type"
              },
              "originId": {
                "type": "string",
                "description": "Origin ID",
                "example": "244405****11687"
              },
              "name": {
                "type": "string",
                "description": "Name",
                "example": "Ayush"
              },
              "avatar": {
                "type": "string",
                "description": "Avatar URL"
              },
              "verified": {
                "type": "boolean",
                "description": "Verification status",
                "example": true
              },
              "username": {
                "type": "string",
                "description": "Username",
                "example": "@ayush"
              }
            },
            "required": [
              "type",
              "originId",
              "name",
              "avatar"
            ]
          },
          {
            "title": "Linkedin",
            "type": "object",
            "properties": {
              "type": {
                "type": "string",
                "description": "Type of LinkedIn account (must be one of: page, profile)",
                "example": "page",
                "enum": [
                  "page",
                  "group",
                  "profile",
                  "location",
                  "business"
                ]
              },
              "originId": {
                "type": "string",
                "description": "Original LinkedIn platform identifier",
                "example": "244405****11687"
              },
              "name": {
                "type": "string",
                "description": "Name of the LinkedIn page or profile",
                "example": "JOHN_DEO"
              },
              "avatar": {
                "type": "string",
                "description": "Avatar or profile picture URL",
                "example": "https://storage.googleapis.com/2ad21ebc23/test"
              },
              "urn": {
                "type": "string",
                "description": "LinkedIn URN (Uniform Resource Name) identifier",
                "example": "urn:li:organization:80847980"
              }
            },
            "required": [
              "type",
              "originId",
              "name",
              "avatar",
              "urn"
            ]
          },
          {
            "title": "Threads",
            "type": "object",
            "properties": {
              "type": {
                "type": "string",
                "example": "profile",
                "enum": [
                  "profile"
                ],
                "description": "Account type"
              },
              "originId": {
                "type": "string",
                "example": "244405****11687",
                "description": "Origin ID"
              },
              "name": {
                "type": "string",
                "example": "JOHN_DEO",
                "description": "Account name"
              },
              "avatar": {
                "type": "string",
                "example": "https://storage.googleapis.com/2ad21ebc23/test",
                "description": "Avatar URL"
              }
            },
            "required": [
              "type",
              "originId",
              "name",
              "avatar"
            ]
          }
        ]
      },
      "ConnectAccountStep3Of3Response": {
        "oneOf": [
          {
            "title": "Facebook",
            "type": "object",
            "properties": {
              "success": {
                "type": "boolean",
                "description": "Success or Failure",
                "example": true
              },
              "statusCode": {
                "type": "number",
                "description": "Status Code",
                "example": 201
              },
              "message": {
                "type": "string",
                "description": "Message",
                "example": "Added Facebook Account"
              },
              "results": {
                "description": "Requested Results",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "_id": {
                        "type": "string",
                        "description": "MongoDB document ID of the social media account",
                        "example": "65f2d989a4f2f1e5322c3856"
                      },
                      "oAuthId": {
                        "type": "string",
                        "description": "OAuth provider account identifier",
                        "example": "u37swmmLbA02zgqKPpxITe2"
                      },
                      "oldId": {
                        "type": "string",
                        "description": "Legacy account identifier for backward compatibility",
                        "example": "u37swmmLbA02zgqKPpxITe2"
                      },
                      "locationId": {
                        "type": "string",
                        "description": "Location ID associated with this account",
                        "example": "u37swmmLbA02zgqKPpxITe2"
                      },
                      "originId": {
                        "type": "string",
                        "description": "Original platform-specific account identifier",
                        "example": "u37swmmLbA02zgqKPpxITe2"
                      },
                      "platform": {
                        "type": "object",
                        "description": "Social media platform name",
                        "example": "facebook"
                      },
                      "type": {
                        "type": "object",
                        "description": "type value must be page",
                        "example": "page"
                      },
                      "name": {
                        "type": "string",
                        "description": "Display name of the account",
                        "example": "Account Name"
                      },
                      "avatar": {
                        "type": "string",
                        "description": "Avatar or profile picture URL",
                        "example": "u37swmmLbA02zgqKPpxITe2"
                      },
                      "meta": {
                        "type": "object",
                        "description": "Additional metadata for the account",
                        "example": {
                          "pageId": "u37swmmLbA02zgqKPpxITe2",
                          "page": {
                            "id": "u37swmmLbA02zgqKPpxITe2",
                            "name": "Account Name",
                            "avatar": "u37swmmLbA02zgqKPpxITe2"
                          },
                          "storeCode": "122",
                          "isVerified": "true",
                          "verified": true,
                          "protected": true,
                          "locationId": "u37swmmLbA02zgqKPpxITe2",
                          "accountId": "u37swmmLbA02zgqKPpxITe2",
                          "openId": "u37swmmLbA02zgqKPpxITe2",
                          "urn": "u37swmmLbA02zgqKPpxITe2",
                          "username": "testUser",
                          "storefrontAddress": {
                            "regionCode": "30021",
                            "languageCode": "E001",
                            "postalCode": "1221",
                            "administrativeArea": "Down Town",
                            "locality": "Louis Street",
                            "addressLines": [
                              "207",
                              "county"
                            ]
                          }
                        }
                      },
                      "active": {
                        "type": "boolean",
                        "description": "Indicates if the account is currently active",
                        "example": true
                      },
                      "deleted": {
                        "type": "boolean",
                        "description": "Indicates if the account has been deleted",
                        "example": true
                      },
                      "createdAt": {
                        "format": "date-time",
                        "type": "string",
                        "description": "created date",
                        "example": "2024-03-14T11:03:37.015Z"
                      },
                      "updatedAt": {
                        "format": "date-time",
                        "type": "string",
                        "description": "updated date",
                        "example": "2024-03-14T11:03:37.015Z"
                      }
                    },
                    "title": "SocialMediaFacebookAccountSchema"
                  }
                ]
              }
            },
            "required": [
              "success",
              "statusCode",
              "message"
            ]
          },
          {
            "title": "Instagram",
            "type": "object",
            "properties": {
              "success": {
                "type": "boolean",
                "description": "Success or Failure",
                "example": true
              },
              "statusCode": {
                "type": "number",
                "description": "Status Code",
                "example": 201
              },
              "message": {
                "type": "string",
                "description": "Message",
                "example": "Added Instagram Account"
              },
              "results": {
                "description": "Requested Results",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "_id": {
                        "type": "string",
                        "example": "65f2d989a4f2f1e5322c3856",
                        "description": "MongoDB document ID of the social media account"
                      },
                      "oAuthId": {
                        "type": "string",
                        "example": "u37swmmLbA02zgqKPpxITe2",
                        "description": "OAuth provider account identifier"
                      },
                      "oldId": {
                        "type": "string",
                        "example": "u37swmmLbA02zgqKPpxITe2",
                        "description": "Legacy account identifier for backward compatibility"
                      },
                      "locationId": {
                        "type": "string",
                        "example": "u37swmmLbA02zgqKPpxITe2",
                        "description": "Location ID associated with this account"
                      },
                      "originId": {
                        "type": "string",
                        "example": "u37swmmLbA02zgqKPpxITe2",
                        "description": "Original platform-specific account identifier"
                      },
                      "platform": {
                        "type": "object",
                        "example": "instagram",
                        "description": "Social media platform name"
                      },
                      "type": {
                        "type": "object",
                        "example": "profile",
                        "description": "Type of account (e.g., location, page, profile)"
                      },
                      "name": {
                        "type": "string",
                        "example": "Profile Name",
                        "description": "Display name of the account"
                      },
                      "avatar": {
                        "type": "string",
                        "example": "u37swmmLbA02zgqKPpxITe2",
                        "description": "Avatar or profile picture URL"
                      },
                      "meta": {
                        "type": "object",
                        "example": {
                          "pageId": "u37swmmLbA02zgqKPpxITe2",
                          "page": {
                            "id": "u37swmmLbA02zgqKPpxITe2",
                            "name": "Account Name",
                            "avatar": "u37swmmLbA02zgqKPpxITe2"
                          },
                          "storeCode": "122",
                          "isVerified": "true",
                          "verified": true,
                          "protected": true,
                          "locationId": "u37swmmLbA02zgqKPpxITe2",
                          "accountId": "u37swmmLbA02zgqKPpxITe2",
                          "openId": "u37swmmLbA02zgqKPpxITe2",
                          "urn": "u37swmmLbA02zgqKPpxITe2",
                          "username": "testUser",
                          "storefrontAddress": {
                            "regionCode": "30021",
                            "languageCode": "E001",
                            "postalCode": "1221",
                            "administrativeArea": "Down Town",
                            "locality": "Louis Street",
                            "addressLines": [
                              "207",
                              "county"
                            ]
                          }
                        },
                        "description": "Additional metadata for the account"
                      },
                      "active": {
                        "type": "boolean",
                        "example": true,
                        "description": "Indicates if the account is currently active"
                      },
                      "deleted": {
                        "type": "boolean",
                        "example": true,
                        "description": "Indicates if the account has been deleted"
                      },
                      "createdAt": {
                        "format": "date-time",
                        "type": "string",
                        "description": "created date",
                        "example": "2024-03-14T11:03:37.015Z"
                      },
                      "updatedAt": {
                        "format": "date-time",
                        "type": "string",
                        "description": "updated date",
                        "example": "2024-03-14T11:03:37.015Z"
                      }
                    },
                    "title": "SocialMediaInstagramAccountSchema"
                  }
                ]
              }
            },
            "required": [
              "success",
              "statusCode",
              "message"
            ]
          },
          {
            "title": "Google Business Account",
            "type": "object",
            "properties": {
              "success": {
                "type": "boolean",
                "description": "Success or Failure",
                "example": true
              },
              "statusCode": {
                "type": "number",
                "description": "Status Code",
                "example": 201
              },
              "message": {
                "type": "string",
                "description": "Message",
                "example": "Added Google Business Account"
              },
              "results": {
                "description": "Requested Results",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "_id": {
                        "type": "string",
                        "example": "65f2d989a4f2f1e5322c3856",
                        "description": "MongoDB document ID of the social media account"
                      },
                      "oAuthId": {
                        "type": "string",
                        "example": "u37swmmLbA02zgqKPpxITe2",
                        "description": "OAuth provider account identifier"
                      },
                      "oldId": {
                        "type": "string",
                        "example": "u37swmmLbA02zgqKPpxITe2",
                        "description": "Legacy account identifier for backward compatibility"
                      },
                      "locationId": {
                        "type": "string",
                        "example": "u37swmmLbA02zgqKPpxITe2",
                        "description": "Location ID associated with this account"
                      },
                      "originId": {
                        "type": "string",
                        "example": "u37swmmLbA02zgqKPpxITe2",
                        "description": "Original platform-specific account identifier"
                      },
                      "platform": {
                        "type": "object",
                        "example": "google",
                        "description": "Social media platform name"
                      },
                      "type": {
                        "type": "object",
                        "example": "location",
                        "description": "Type of account (e.g., location, page, profile)"
                      },
                      "name": {
                        "type": "string",
                        "example": "Account Name",
                        "description": "Display name of the account"
                      },
                      "avatar": {
                        "type": "string",
                        "example": "u37swmmLbA02zgqKPpxITe2",
                        "description": "Avatar or profile picture URL"
                      },
                      "meta": {
                        "type": "object",
                        "example": {
                          "pageId": "u37swmmLbA02zgqKPpxITe2",
                          "page": {
                            "id": "u37swmmLbA02zgqKPpxITe2",
                            "name": "Account Name",
                            "avatar": "u37swmmLbA02zgqKPpxITe2"
                          },
                          "storeCode": "122",
                          "isVerified": "true",
                          "verified": true,
                          "protected": true,
                          "locationId": "u37swmmLbA02zgqKPpxITe2",
                          "accountId": "u37swmmLbA02zgqKPpxITe2",
                          "openId": "u37swmmLbA02zgqKPpxITe2",
                          "urn": "u37swmmLbA02zgqKPpxITe2",
                          "username": "testUser",
                          "storefrontAddress": {
                            "regionCode": "30021",
                            "languageCode": "E001",
                            "postalCode": "1221",
                            "administrativeArea": "Down Town",
                            "locality": "Louis Street",
                            "addressLines": [
                              "207",
                              "county"
                            ]
                          }
                        },
                        "description": "Additional metadata for the account"
                      },
                      "active": {
                        "type": "boolean",
                        "example": true,
                        "description": "Indicates if the account is currently active"
                      },
                      "deleted": {
                        "type": "boolean",
                        "example": true,
                        "description": "Indicates if the account has been deleted"
                      },
                      "createdAt": {
                        "format": "date-time",
                        "type": "string",
                        "description": "created date",
                        "example": "2024-03-14T11:03:37.015Z"
                      },
                      "updatedAt": {
                        "format": "date-time",
                        "type": "string",
                        "description": "updated date",
                        "example": "2024-03-14T11:03:37.015Z"
                      }
                    },
                    "title": "SocialGoogleMediaAccountSchema"
                  }
                ],
                "example": {
                  "_id": "65f2d989a4f2f1e5322c3856",
                  "oAuthId": "u37swmmLbA02zgqKPpxITe2",
                  "locationId": "u37swmmLbA02zgqKPpxITe2",
                  "platform": "google",
                  "type": "location",
                  "name": "Account Name",
                  "active": true
                }
              }
            },
            "required": [
              "success",
              "statusCode",
              "message"
            ]
          },
          {
            "title": "Linkedin",
            "type": "object",
            "properties": {
              "success": {
                "type": "boolean",
                "description": "Success or Failure",
                "example": true
              },
              "statusCode": {
                "type": "number",
                "description": "Status Code",
                "example": 200
              },
              "message": {
                "type": "string",
                "description": "Message",
                "example": "Added LinkedIn Account"
              },
              "results": {
                "description": "Requested Results",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "_id": {
                        "type": "string",
                        "example": "65f2d989a4f2f1e5322c3856",
                        "description": "MongoDB document ID of the social media account"
                      },
                      "oAuthId": {
                        "type": "string",
                        "example": "u37swmmLbA02zgqKPpxITe2",
                        "description": "OAuth provider account identifier"
                      },
                      "oldId": {
                        "type": "string",
                        "example": "u37swmmLbA02zgqKPpxITe2",
                        "description": "Legacy account identifier for backward compatibility"
                      },
                      "locationId": {
                        "type": "string",
                        "example": "u37swmmLbA02zgqKPpxITe2",
                        "description": "Location ID associated with this account"
                      },
                      "originId": {
                        "type": "string",
                        "example": "u37swmmLbA02zgqKPpxITe2",
                        "description": "Original platform-specific account identifier"
                      },
                      "platform": {
                        "type": "object",
                        "example": "linkedin",
                        "description": "Social media platform name"
                      },
                      "type": {
                        "type": "object",
                        "description": "type must be one of the following values: page, profile",
                        "example": "profile"
                      },
                      "name": {
                        "type": "string",
                        "example": "Profile Name",
                        "description": "Display name of the account"
                      },
                      "avatar": {
                        "type": "string",
                        "example": "u37swmmLbA02zgqKPpxITe2",
                        "description": "Avatar or profile picture URL"
                      },
                      "meta": {
                        "type": "object",
                        "example": {
                          "pageId": "u37swmmLbA02zgqKPpxITe2",
                          "page": {
                            "id": "u37swmmLbA02zgqKPpxITe2",
                            "name": "Account Name",
                            "avatar": "u37swmmLbA02zgqKPpxITe2"
                          },
                          "storeCode": "122",
                          "isVerified": "true",
                          "verified": true,
                          "protected": true,
                          "locationId": "u37swmmLbA02zgqKPpxITe2",
                          "accountId": "u37swmmLbA02zgqKPpxITe2",
                          "openId": "u37swmmLbA02zgqKPpxITe2",
                          "urn": "u37swmmLbA02zgqKPpxITe2",
                          "username": "testUser",
                          "storefrontAddress": {
                            "regionCode": "30021",
                            "languageCode": "E001",
                            "postalCode": "1221",
                            "administrativeArea": "Down Town",
                            "locality": "Louis Street",
                            "addressLines": [
                              "207",
                              "county"
                            ]
                          }
                        },
                        "description": "Additional metadata for the account"
                      },
                      "active": {
                        "type": "boolean",
                        "example": true,
                        "description": "Indicates if the account is currently active"
                      },
                      "deleted": {
                        "type": "boolean",
                        "example": true,
                        "description": "Indicates if the account has been deleted"
                      },
                      "createdAt": {
                        "format": "date-time",
                        "type": "string",
                        "description": "created date",
                        "example": "2024-03-14T11:03:37.015Z"
                      },
                      "updatedAt": {
                        "format": "date-time",
                        "type": "string",
                        "description": "updated date",
                        "example": "2024-03-14T11:03:37.015Z"
                      }
                    },
                    "title": "SocialMediaLinkedInAccountSchema"
                  }
                ]
              }
            },
            "required": [
              "success",
              "statusCode",
              "message"
            ]
          },
          {
            "title": "Tiktok",
            "type": "object",
            "properties": {
              "success": {
                "type": "boolean",
                "description": "Success or Failure",
                "example": true
              },
              "statusCode": {
                "type": "number",
                "description": "Status Code",
                "example": 201
              },
              "message": {
                "type": "string",
                "description": "Message",
                "example": "Added Tiktok Account"
              },
              "results": {
                "description": "Requested Results",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "_id": {
                        "type": "string",
                        "description": "MongoDB document ID of the social media account",
                        "example": "65f2d989a4f2f1e5322c3856"
                      },
                      "oAuthId": {
                        "type": "string",
                        "description": "OAuth provider account identifier",
                        "example": "u37swmmLbA02zgqKPpxITe2"
                      },
                      "oldId": {
                        "type": "string",
                        "description": "Legacy account identifier for backward compatibility",
                        "example": "u37swmmLbA02zgqKPpxITe2"
                      },
                      "locationId": {
                        "type": "string",
                        "description": "Location ID associated with this account",
                        "example": "u37swmmLbA02zgqKPpxITe2"
                      },
                      "originId": {
                        "type": "string",
                        "description": "Original platform-specific account identifier",
                        "example": "u37swmmLbA02zgqKPpxITe2"
                      },
                      "platform": {
                        "type": "object",
                        "description": "Social media platform name",
                        "example": "tiktok"
                      },
                      "type": {
                        "type": "object",
                        "description": "type must be one of the following values: profile, business",
                        "example": "profile"
                      },
                      "name": {
                        "type": "string",
                        "description": "Display name of the account",
                        "example": "Account Name"
                      },
                      "avatar": {
                        "type": "string",
                        "description": "Avatar or profile picture URL",
                        "example": "u37swmmLbA02zgqKPpxITe2"
                      },
                      "meta": {
                        "type": "object",
                        "description": "Additional metadata for the account",
                        "example": {
                          "pageId": "u37swmmLbA02zgqKPpxITe2",
                          "page": {
                            "id": "u37swmmLbA02zgqKPpxITe2",
                            "name": "Account Name",
                            "avatar": "u37swmmLbA02zgqKPpxITe2"
                          },
                          "storeCode": "122",
                          "isVerified": "true",
                          "verified": true,
                          "protected": true,
                          "locationId": "u37swmmLbA02zgqKPpxITe2",
                          "accountId": "u37swmmLbA02zgqKPpxITe2",
                          "openId": "u37swmmLbA02zgqKPpxITe2",
                          "urn": "u37swmmLbA02zgqKPpxITe2",
                          "username": "testUser",
                          "storefrontAddress": {
                            "regionCode": "30021",
                            "languageCode": "E001",
                            "postalCode": "1221",
                            "administrativeArea": "Down Town",
                            "locality": "Louis Street",
                            "addressLines": [
                              "207",
                              "county"
                            ]
                          }
                        }
                      },
                      "active": {
                        "type": "boolean",
                        "description": "Indicates if the account is currently active",
                        "example": true
                      },
                      "deleted": {
                        "type": "boolean",
                        "description": "Indicates if the account has been deleted",
                        "example": true
                      },
                      "createdAt": {
                        "format": "date-time",
                        "type": "string",
                        "description": "created date",
                        "example": "2024-03-14T11:03:37.015Z"
                      },
                      "updatedAt": {
                        "format": "date-time",
                        "type": "string",
                        "description": "updated date",
                        "example": "2024-03-14T11:03:37.015Z"
                      }
                    },
                    "title": "SocialMediaTiktokAccountSchema"
                  }
                ]
              }
            },
            "required": [
              "success",
              "statusCode",
              "message"
            ]
          },
          {
            "title": "YouTube",
            "type": "object",
            "properties": {
              "success": {
                "type": "boolean",
                "description": "Success or Failure",
                "example": true
              },
              "statusCode": {
                "type": "number",
                "description": "Status Code",
                "example": 201
              },
              "message": {
                "type": "string",
                "description": "Message",
                "example": "Added YouTube Account"
              },
              "results": {
                "description": "Requested Results",
                "allOf": [
                  {
                    "allOf": [
                      {
                        "type": "object",
                        "properties": {
                          "name": {
                            "type": "string",
                            "description": "Account Name",
                            "example": "John Doe"
                          },
                          "originId": {
                            "type": "string",
                            "description": "Origin ID",
                            "example": "244405****11687"
                          },
                          "avatar": {
                            "type": "string",
                            "description": "Account Avatar URL",
                            "example": "https://storage.googleapis.com/bucket/avatar.jpg"
                          }
                        },
                        "required": [
                          "name",
                          "platform",
                          "originId"
                        ],
                        "title": "BaseOAuthAccountSchema"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "platform": {
                            "type": "string",
                            "enum": [
                              "youtube"
                            ],
                            "example": "youtube"
                          }
                        }
                      }
                    ],
                    "title": "YouTubeOAuthAccountSchema"
                  }
                ]
              }
            },
            "required": [
              "platform",
              "success",
              "statusCode",
              "message"
            ]
          },
          {
            "title": "Pinterest",
            "type": "object",
            "properties": {
              "success": {
                "type": "boolean",
                "description": "Success or Failure",
                "example": true
              },
              "statusCode": {
                "type": "number",
                "description": "Status Code",
                "example": 201
              },
              "message": {
                "type": "string",
                "description": "Message",
                "example": "Added Pinterest Account"
              },
              "results": {
                "description": "Requested Results",
                "allOf": [
                  {
                    "allOf": [
                      {
                        "type": "object",
                        "properties": {
                          "name": {
                            "type": "string",
                            "description": "Account Name",
                            "example": "John Doe"
                          },
                          "originId": {
                            "type": "string",
                            "description": "Origin ID",
                            "example": "244405****11687"
                          },
                          "avatar": {
                            "type": "string",
                            "description": "Account Avatar URL",
                            "example": "https://storage.googleapis.com/bucket/avatar.jpg"
                          }
                        },
                        "required": [
                          "name",
                          "platform",
                          "originId"
                        ],
                        "title": "BaseOAuthAccountSchema"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "platform": {
                            "type": "string",
                            "enum": [
                              "pinterest"
                            ],
                            "example": "pinterest"
                          }
                        }
                      }
                    ],
                    "title": "PinterestOAuthAccountSchema"
                  }
                ]
              }
            },
            "required": [
              "platform",
              "success",
              "statusCode",
              "message"
            ]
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

## HighLevel SDK Examples

**Node.js** (`@gohighlevel/api-client`)

```javascript
import HighLevel from '@gohighlevel/api-client';

const ghl = new HighLevel({
  privateIntegrationToken: '<PRIVATE_INTEGRATION_TOKEN>'
});

const body = {
  "type": "page",
  "originId": "244405123411687",
  "name": "My Facebook Page",
  "avatar": "https://graph.facebook.com/244405123411687/picture"
};

const response = await ghl.socialMediaPosting.connectAccountStep3Of3('<LOCATIONID>', '<PLATFORM>', '<ACCOUNTID>', body);
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

body = {
    "type": "page",
    "originId": "244405123411687",
    "name": "My Facebook Page",
    "avatar": "https://graph.facebook.com/244405123411687/picture"
}

response = await client.socialMediaPosting.connect_account_step_3_of_3('<LOCATIONID>', '<PLATFORM>', '<ACCOUNTID>', body=body)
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
    'type' => 'page',
    'originId' => '244405123411687',
    'name' => 'My Facebook Page',
    'avatar' => 'https://graph.facebook.com/244405123411687/picture'
];

$response = $ghl->socialMediaPosting->connectAccountStep3Of3('<LOCATIONID>', '<PLATFORM>', '<ACCOUNTID>', $body);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X POST 'https://services.leadconnectorhq.com/social-media-posting/oauth/<locationId>/<platform>/accounts/<accountId>' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "type": "page",
  "originId": "244405123411687",
  "name": "My Facebook Page",
  "avatar": "https://graph.facebook.com/244405123411687/picture"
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
      "type": "page",
      "originId": "244405123411687",
      "name": "My Facebook Page",
      "avatar": "https://graph.facebook.com/244405123411687/picture"
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/social-media-posting/oauth/<locationId>/<platform>/accounts/<accountId>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/social-media-posting/oauth/{locationId}/{platform}/accounts/{accountId}"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "type": "page",
    "originId": "244405123411687",
    "name": "My Facebook Page",
    "avatar": "https://graph.facebook.com/244405123411687/picture"
}

response = requests.post(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/social-media-posting/oauth/<locationId>/<platform>/accounts/<accountId>',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'POST',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "type": "page",
  "originId": "244405123411687",
  "name": "My Facebook Page",
  "avatar": "https://graph.facebook.com/244405123411687/picture"
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .post("https://services.leadconnectorhq.com/social-media-posting/oauth/<locationId>/<platform>/accounts/<accountId>")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"type\":\"page\",\"originId\":\"244405123411687\",\"name\":\"My Facebook Page\",\"avatar\":\"https://graph.facebook.com/244405123411687/picture\"}")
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
  url := "https://services.leadconnectorhq.com/social-media-posting/oauth/<locationId>/<platform>/accounts/<accountId>"
  payload := strings.NewReader(`{
  "type": "page",
  "originId": "244405123411687",
  "name": "My Facebook Page",
  "avatar": "https://graph.facebook.com/244405123411687/picture"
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

url = URI("https://services.leadconnectorhq.com/social-media-posting/oauth/<locationId>/<platform>/accounts/<accountId>")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Post.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "type": "page",
  "originId": "244405123411687",
  "name": "My Facebook Page",
  "avatar": "https://graph.facebook.com/244405123411687/picture"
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
  "type": "page",
  "originId": "244405123411687",
  "name": "My Facebook Page",
  "avatar": "https://graph.facebook.com/244405123411687/picture"
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/social-media-posting/oauth/<locationId>/<platform>/accounts/<accountId>' -Method 'POST' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
