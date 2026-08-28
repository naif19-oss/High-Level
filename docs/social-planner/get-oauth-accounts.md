# Get Available Accounts (Step 2 of 3)

GET https://services.leadconnectorhq.com/social-media-posting/oauth/{locationId}/{platform}/accounts/{accountId}

## OAuth Connection Flow - Step 2: Get Available Accounts

After completing OAuth authentication (Step 1), use this endpoint to retrieve the list of available pages, channels, or locations that can be connected.

### OAuth Flow Position

1. **Start OAuth** → User authenticates, returns `accountId`
2. **Get Accounts** (this endpoint) → Lists available pages/channels to connect
3. **Attach Account** → Connect the selected account

### What This Returns

The response varies by platform:

| Platform | Returns |
|----------|--------|
| **facebook** | List of Facebook Pages the user manages |
| **instagram** | List of Instagram Professional Accounts (linked to Facebook Pages) |
| **google** | Google Business Profile locations |
| **linkedin** | LinkedIn Pages and Profile |
| **tiktok** | TikTok Creator account info |
| **tiktok-business** | TikTok Business Center accounts |
| **youtube** | YouTube Channels |
| **pinterest** | Pinterest Business accounts and boards |
| **threads** | Threads profiles |

### Next Step

From the response, select the account/page you want to connect and use its details in Step 3:
```
POST /social-media-posting/oauth/{locationId}/{platform}/accounts/{accountId}
```

## Parameters

### Header Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `Version` | string | Yes | API Version |

### Path Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `locationId` | string | Yes | Account Location Id |
| `platform` | string | Yes | Social media platform |
| `accountId` | string | Yes | The OAuth Account ID received from Step 1 (Start OAuth) via the window message event |

### Query Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `search` | string | No | Search term to filter accounts/pages by name. Useful when the user has many pages to choose from. |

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
      "get": {
        "summary": "Get Available Accounts (Step 2 of 3)",
        "operationId": "getAvailableAccountsStep2Of3",
        "description": "## OAuth Connection Flow - Step 2: Get Available Accounts\n\nAfter completing OAuth authentication (Step 1), use this endpoint to retrieve the list of available pages, channels, or locations that can be connected.\n\n### OAuth Flow Position\n\n1. **Start OAuth** → User authenticates, returns `accountId`\n2. **Get Accounts** (this endpoint) → Lists available pages/channels to connect\n3. **Attach Account** → Connect the selected account\n\n### What This Returns\n\nThe response varies by platform:\n\n| Platform | Returns |\n|----------|--------|\n| **facebook** | List of Facebook Pages the user manages |\n| **instagram** | List of Instagram Professional Accounts (linked to Facebook Pages) |\n| **google** | Google Business Profile locations |\n| **linkedin** | LinkedIn Pages and Profile |\n| **tiktok** | TikTok Creator account info |\n| **tiktok-business** | TikTok Business Center accounts |\n| **youtube** | YouTube Channels |\n| **pinterest** | Pinterest Business accounts and boards |\n| **threads** | Threads profiles |\n\n### Next Step\n\nFrom the response, select the account/page you want to connect and use its details in Step 3:\n```\nPOST /social-media-posting/oauth/{locationId}/{platform}/accounts/{accountId}\n```",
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
            "description": "Account Location Id",
            "example": "w37swmmLbA02zgqKPpxITe2",
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "platform",
            "required": true,
            "in": "path",
            "description": "Social media platform",
            "example": "facebook",
            "schema": {
              "type": "string",
              "enum": [
                "google",
                "facebook",
                "instagram",
                "linkedin",
                "tiktok",
                "tiktok-business",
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
            "description": "The OAuth Account ID received from Step 1 (Start OAuth) via the window message event",
            "example": "w37swmmLbA02zgqKPpxITe",
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "search",
            "required": false,
            "in": "query",
            "description": "Search term to filter accounts/pages by name. Useful when the user has many pages to choose from.",
            "example": "My Business Page",
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Returns available accounts/pages/channels that can be connected. Response structure varies by platform - see examples below.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GetAvailableAccountsStep2Of3Response"
                },
                "examples": {
                  "facebook": {
                    "summary": "Facebook Pages Response",
                    "description": "Returns Facebook Pages the user can manage. Use the page's `id` as `originId` when attaching.",
                    "value": {
                      "success": true,
                      "statusCode": 200,
                      "message": "Fetched Facebook Account",
                      "results": {
                        "pages": [
                          {
                            "id": "244405123411687",
                            "name": "My Business Page",
                            "avatar": "https://graph.facebook.com/244405123411687/picture",
                            "isOwned": true,
                            "isConnected": false
                          },
                          {
                            "id": "567890123456789",
                            "name": "Another Page",
                            "avatar": "https://graph.facebook.com/567890123456789/picture",
                            "isOwned": false,
                            "isConnected": true
                          }
                        ]
                      }
                    }
                  },
                  "instagram": {
                    "summary": "Instagram Professional Accounts Response",
                    "description": "Returns Instagram Professional Accounts (Business/Creator) linked to Facebook Pages.",
                    "value": {
                      "success": true,
                      "statusCode": 200,
                      "message": "Fetched Instagram Account",
                      "results": {
                        "accounts": [
                          {
                            "id": "17841405123456789",
                            "name": "my_instagram_business",
                            "avatar": "https://...",
                            "isConnected": false,
                            "pageId": "244405123411687",
                            "isBusinessAccount": true
                          }
                        ]
                      }
                    }
                  },
                  "google": {
                    "summary": "Google Business Profile Locations Response",
                    "description": "Returns Google Business Profile locations. Use both `location` and `account` objects when attaching.",
                    "value": {
                      "success": true,
                      "statusCode": 200,
                      "message": "Fetched Google Business Account",
                      "results": {
                        "locations": {
                          "location": {
                            "name": "locations/12345678901234567890",
                            "storeCode": "STORE001",
                            "title": "My Business Location",
                            "metadata": {
                              "hasGoogleUpdated": true,
                              "canDelete": true
                            },
                            "storefrontAddress": {
                              "locality": "New York",
                              "regionCode": "US"
                            },
                            "isVerified": true,
                            "isConnected": false
                          },
                          "account": {
                            "name": "accounts/123456789012345678",
                            "accountName": "My Business Account",
                            "type": "PERSONAL",
                            "verificationState": "VERIFIED",
                            "vettedState": "VETTED"
                          }
                        }
                      }
                    }
                  },
                  "linkedin": {
                    "summary": "LinkedIn Pages & Profile Response",
                    "description": "Returns LinkedIn company pages and personal profile the user can post from.",
                    "value": {
                      "success": true,
                      "statusCode": 200,
                      "message": "Fetched LinkedIn Account",
                      "results": {
                        "pages": [
                          {
                            "id": "urn:li:organization:12345678",
                            "name": "My Company",
                            "avatar": "https://...",
                            "isConnected": false
                          }
                        ],
                        "profile": {
                          "id": "urn:li:person:AbCdEfGhIj",
                          "name": "John Doe",
                          "avatar": "https://..."
                        }
                      }
                    }
                  },
                  "tiktok": {
                    "summary": "TikTok Creator Account Response",
                    "description": "Returns TikTok creator account information.",
                    "value": {
                      "success": true,
                      "statusCode": 200,
                      "message": "Fetched TikTok Account",
                      "results": {
                        "openId": "7234567890123456789",
                        "displayName": "My TikTok",
                        "avatarUrl": "https://...",
                        "isConnected": false
                      }
                    }
                  },
                  "youtube": {
                    "summary": "YouTube Channels Response",
                    "description": "Returns YouTube channels the user owns.",
                    "value": {
                      "success": true,
                      "statusCode": 200,
                      "message": "Fetched YouTube Account",
                      "results": {
                        "channels": [
                          {
                            "id": "UCabcdefghijklmnop",
                            "name": "My YouTube Channel",
                            "avatar": "https://...",
                            "isConnected": false
                          }
                        ]
                      }
                    }
                  },
                  "pinterest": {
                    "summary": "Pinterest Account Response",
                    "description": "Returns Pinterest business account information.",
                    "value": {
                      "success": true,
                      "statusCode": 200,
                      "message": "Fetched Pinterest Account",
                      "results": {
                        "id": "123456789012345678",
                        "username": "mybusiness",
                        "businessName": "My Pinterest Business",
                        "avatar": "https://...",
                        "isConnected": false
                      }
                    }
                  }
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
      "GetAvailableAccountsStep2Of3Response": {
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
                "example": 200
              },
              "message": {
                "type": "string",
                "description": "Message",
                "example": "Fetched Facebook Account"
              },
              "results": {
                "description": "Requested Results",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "pages": {
                        "description": "Facebook Pages Details",
                        "type": "array",
                        "items": {
                          "type": "object",
                          "properties": {
                            "id": {
                              "type": "string",
                              "description": "Facebook page identifier",
                              "example": "u37swmmLbA02zgqKPpxITe2"
                            },
                            "name": {
                              "type": "string",
                              "description": "Name of the Facebook page",
                              "example": "FB Page"
                            },
                            "avatar": {
                              "type": "string",
                              "description": "Avatar or profile picture URL of the page",
                              "example": "u37swmmLbA02zgqKPpxITe2"
                            },
                            "isOwned": {
                              "type": "boolean",
                              "description": "Indicates if the user owns this page",
                              "example": true
                            },
                            "isConnected": {
                              "type": "boolean",
                              "description": "Indicates if the page is currently connected",
                              "example": true
                            }
                          },
                          "title": "FacebookPageSchema"
                        }
                      }
                    },
                    "title": "GetFacebookAccountsSchema"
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
                "example": 200
              },
              "message": {
                "type": "string",
                "description": "Message",
                "example": "Fetched Instagram Account"
              },
              "results": {
                "description": "Requested Results",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "accounts": {
                        "description": "Instagram Account Details",
                        "type": "array",
                        "items": {
                          "type": "object",
                          "properties": {
                            "id": {
                              "type": "string",
                              "example": "idu37swmmLbA02zgqKPpxITe2",
                              "description": "Instagram account identifier"
                            },
                            "name": {
                              "type": "string",
                              "example": "Insta account",
                              "description": "Display name of the Instagram account"
                            },
                            "avatar": {
                              "type": "string",
                              "example": "avau37swmmLbA02zgqKPpxITe2",
                              "description": "Avatar or profile picture URL"
                            },
                            "pageId": {
                              "type": "string",
                              "example": "pidu37swmmLbA02zgqKPpxITe2",
                              "description": "Facebook page ID associated with the Instagram account"
                            },
                            "isConnected": {
                              "type": "boolean",
                              "example": true,
                              "description": "Indicates if the account is currently connected"
                            }
                          },
                          "title": "InstagramAccountSchema"
                        },
                        "example": [
                          {
                            "id": "idu37swmmLbA02zgqKPpxITe2",
                            "name": "Insta account",
                            "avatar": "avau37swmmLbA02zgqKPpxITe2",
                            "pageId": "pidu37swmmLbA02zgqKPpxITe2",
                            "isConnected": true
                          }
                        ]
                      }
                    },
                    "title": "GetInstagramAccountsSchema"
                  }
                ],
                "example": {
                  "accounts": [
                    {
                      "id": "idu37swmmLbA02zgqKPpxITe2",
                      "name": "Insta account",
                      "avatar": "avau37swmmLbA02zgqKPpxITe2",
                      "pageId": "pidu37swmmLbA02zgqKPpxITe2",
                      "isConnected": true
                    }
                  ]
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
                "example": 200
              },
              "message": {
                "type": "string",
                "description": "Message",
                "example": "Fetched Google Business Account"
              },
              "results": {
                "description": "Requested Results",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "locations": {
                        "description": "Locations",
                        "allOf": [
                          {
                            "type": "object",
                            "properties": {
                              "location": {
                                "description": "Google Location Details",
                                "allOf": [
                                  {
                                    "type": "object",
                                    "properties": {
                                      "name": {
                                        "type": "string",
                                        "example": "accounts/114659701071209971352",
                                        "description": "Google Business account identifier"
                                      },
                                      "storeCode": {
                                        "type": "string",
                                        "example": "w37swmmLbA02zgqKPpxITe",
                                        "description": "Store code or location identifier"
                                      },
                                      "title": {
                                        "type": "string",
                                        "example": "Location Title",
                                        "description": "Business location title or name"
                                      },
                                      "metadata": {
                                        "type": "object",
                                        "description": "Meta data not related to User",
                                        "example": {}
                                      },
                                      "storefrontAddress": {
                                        "type": "object",
                                        "description": "Store front address",
                                        "example": {}
                                      },
                                      "relationshipData": {
                                        "type": "object",
                                        "description": "All locations and chain related to this one",
                                        "example": {}
                                      },
                                      "maxLocation": {
                                        "type": "boolean",
                                        "example": true,
                                        "description": "Indicates if location limit has been reached"
                                      },
                                      "isVerified": {
                                        "type": "boolean",
                                        "example": true,
                                        "description": "Indicates if the location is verified by Google"
                                      },
                                      "isConnected": {
                                        "type": "boolean",
                                        "example": true,
                                        "description": "Indicates if the location is currently connected"
                                      }
                                    },
                                    "title": "GoogleLocationSchema"
                                  }
                                ],
                                "example": {
                                  "name": "accounts/114659701071209971352",
                                  "storeCode": "w37swmmLbA02zgqKPpxITe",
                                  "title": "Location Title",
                                  "maxLocation": true,
                                  "isVerified": true,
                                  "isConnected": true
                                }
                              },
                              "account": {
                                "description": "Google Account Details",
                                "allOf": [
                                  {
                                    "type": "object",
                                    "properties": {
                                      "name": {
                                        "type": "string",
                                        "example": "accounts/114659701071209971352",
                                        "description": "Google Business account identifier"
                                      },
                                      "accountName": {
                                        "type": "string",
                                        "example": "Account Name Test",
                                        "description": "Display name of the Google Business account"
                                      },
                                      "type": {
                                        "type": "string",
                                        "example": "PERSONAL",
                                        "description": "Type of Google Business account"
                                      },
                                      "verificationState": {
                                        "type": "string",
                                        "example": "UNVERIFIED",
                                        "description": "Verification state of the account"
                                      },
                                      "vettedState": {
                                        "type": "string",
                                        "example": "NOT_VETTED",
                                        "description": "Vetted state of the account by Google"
                                      }
                                    },
                                    "title": "GoogleAccountsSchema"
                                  }
                                ],
                                "example": {
                                  "name": "accounts/114659701071209971352",
                                  "accountName": "Account Name Test",
                                  "type": "PERSONAL",
                                  "verificationState": "UNVERIFIED",
                                  "vettedState": "NOT_VETTED"
                                }
                              }
                            },
                            "title": "GetGoogleLocationSchema"
                          }
                        ],
                        "example": {
                          "location": {
                            "name": "accounts/114659701071209971352",
                            "title": "Location Title"
                          },
                          "account": {
                            "name": "accounts/114659701071209971352",
                            "accountName": "Account Name Test"
                          }
                        }
                      }
                    },
                    "title": "GetGoogleLocationAccountSchema"
                  }
                ],
                "example": {
                  "locations": {
                    "location": {
                      "name": "accounts/114659701071209971352",
                      "title": "Location Title"
                    },
                    "account": {
                      "name": "accounts/114659701071209971352",
                      "accountName": "Account Name Test"
                    }
                  }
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
                "example": "Fetched LinkedIn Account"
              },
              "results": {
                "description": "Requested Results",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "pages": {
                        "description": "LinkedIn Pages",
                        "type": "array",
                        "items": {
                          "type": "object",
                          "properties": {
                            "id": {
                              "type": "string",
                              "description": "Page ID",
                              "example": "w37swmmLbA02zgqKPpxITe"
                            },
                            "name": {
                              "type": "string",
                              "description": "LinkedIn Page Name",
                              "example": "Sample Name"
                            },
                            "avatar": {
                              "type": "string",
                              "description": "Profile Avatar url",
                              "example": "w37swmmLbA02zgqKPpxITe"
                            },
                            "urn": {
                              "type": "string",
                              "description": "URN",
                              "example": "urn:li:organization:80847980"
                            },
                            "isConnected": {
                              "type": "boolean",
                              "description": "is connected to app",
                              "example": true
                            }
                          },
                          "title": "LinkedInPageSchema"
                        },
                        "example": [
                          {
                            "id": "w37swmmLbA02zgqKPpxITe",
                            "name": "Sample Name",
                            "avatar": "w37swmmLbA02zgqKPpxITe",
                            "urn": "urn:li:organization:80847980",
                            "isConnected": true
                          }
                        ]
                      },
                      "profile": {
                        "description": "LinkedIn Profile Details",
                        "type": "array",
                        "items": {
                          "type": "object",
                          "properties": {
                            "id": {
                              "type": "string",
                              "description": "Id",
                              "example": "w37swmmLbA02zgqKPpxITe"
                            },
                            "name": {
                              "type": "string",
                              "description": "Name of profile",
                              "example": "Profile Name"
                            },
                            "avatar": {
                              "type": "string",
                              "description": "Profile avatar",
                              "example": "w37swmmLbA02zgqKPpxITe"
                            },
                            "urn": {
                              "type": "string",
                              "description": "URN",
                              "example": "urn:li:person:ABC123XYZ"
                            },
                            "isConnected": {
                              "type": "boolean",
                              "description": "is connected to app",
                              "example": true
                            }
                          },
                          "title": "LinkedInProfileSchema"
                        },
                        "example": [
                          {
                            "id": "w37swmmLbA02zgqKPpxITe",
                            "name": "Profile Name",
                            "avatar": "w37swmmLbA02zgqKPpxITe",
                            "urn": "urn:li:person:ABC123XYZ",
                            "isConnected": true
                          }
                        ]
                      }
                    },
                    "title": "GetLinkedInAccountSchema"
                  }
                ],
                "example": {
                  "pages": [
                    {
                      "id": "w37swmmLbA02zgqKPpxITe",
                      "name": "Sample Name",
                      "avatar": "w37swmmLbA02zgqKPpxITe",
                      "urn": "urn:li:organization:80847980",
                      "isConnected": true
                    }
                  ],
                  "profile": [
                    {
                      "id": "w37swmmLbA02zgqKPpxITe",
                      "name": "Profile Name",
                      "avatar": "w37swmmLbA02zgqKPpxITe",
                      "urn": "urn:li:person:ABC123XYZ",
                      "isConnected": true
                    }
                  ]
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
                "example": 200
              },
              "message": {
                "type": "string",
                "description": "Message",
                "example": "Fetched Tiktok Account"
              },
              "results": {
                "description": "Requested Results",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "profile": {
                        "description": "Tiktok Business Account",
                        "example": [
                          {
                            "id": "w37swmmLbA02zgqKPpxITe",
                            "name": "Account Name",
                            "username": "User_name",
                            "avatar": "w37swmmLbA02zgqKPpxITe",
                            "verified": true,
                            "isConnected": true,
                            "type": "BUSINESS"
                          }
                        ],
                        "type": "array",
                        "items": {
                          "type": "object",
                          "properties": {
                            "id": {
                              "type": "string",
                              "description": "Id",
                              "example": "w37swmmLbA02zgqKPpxITe"
                            },
                            "name": {
                              "type": "string",
                              "description": "Name of account",
                              "example": "Account Name"
                            },
                            "username": {
                              "type": "string",
                              "description": "Username of account",
                              "example": "User_name"
                            },
                            "avatar": {
                              "type": "string",
                              "description": "Avatar of profile account",
                              "example": "w37swmmLbA02zgqKPpxITe"
                            },
                            "verified": {
                              "type": "boolean",
                              "description": "Is verified",
                              "example": true
                            },
                            "isConnected": {
                              "type": "boolean",
                              "description": "Is connected",
                              "example": true
                            },
                            "type": {
                              "type": "object",
                              "description": "Tiktok Account Type must be one of the following values: business, profile",
                              "example": "BUSINESS"
                            }
                          },
                          "title": "TiktokProfileSchema"
                        }
                      }
                    },
                    "title": "GetTiktokAccountSchema"
                  }
                ],
                "example": {
                  "profile": [
                    {
                      "id": "w37swmmLbA02zgqKPpxITe",
                      "name": "Account Name",
                      "username": "User_name",
                      "avatar": "w37swmmLbA02zgqKPpxITe",
                      "verified": true,
                      "isConnected": true,
                      "type": "BUSINESS"
                    }
                  ]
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
            "title": "Tiktok Business",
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
                "example": "Fetched Tiktok Business Account"
              },
              "results": {
                "description": "Requested Results",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "profile": {
                        "description": "Tiktok Profile",
                        "type": "array",
                        "items": {
                          "type": "object",
                          "properties": {
                            "id": {
                              "type": "string",
                              "description": "Id",
                              "example": "w37swmmLbA02zgqKPpxITe"
                            },
                            "name": {
                              "type": "string",
                              "description": "Name of account",
                              "example": "Account Name"
                            },
                            "username": {
                              "type": "string",
                              "description": "Username of account",
                              "example": "User_name"
                            },
                            "avatar": {
                              "type": "string",
                              "description": "Avatar of profile account",
                              "example": "w37swmmLbA02zgqKPpxITe"
                            },
                            "verified": {
                              "type": "boolean",
                              "description": "Is verified",
                              "example": true
                            },
                            "isConnected": {
                              "type": "boolean",
                              "description": "Is connected",
                              "example": true
                            },
                            "type": {
                              "type": "object",
                              "description": "Tiktok Account Type must be one of the following values: business, profile",
                              "example": "BUSINESS"
                            }
                          },
                          "title": "TiktokProfileSchema"
                        },
                        "example": [
                          {
                            "id": "w37swmmLbA02zgqKPpxITe",
                            "name": "Account Name",
                            "username": "User_name",
                            "avatar": "w37swmmLbA02zgqKPpxITe",
                            "verified": true,
                            "isConnected": true,
                            "type": "BUSINESS"
                          }
                        ]
                      }
                    },
                    "title": "GetTiktokBusinessAccountSchema"
                  }
                ],
                "example": {
                  "profile": [
                    {
                      "id": "w37swmmLbA02zgqKPpxITe",
                      "name": "Account Name",
                      "username": "User_name",
                      "avatar": "w37swmmLbA02zgqKPpxITe",
                      "verified": true,
                      "isConnected": true,
                      "type": "BUSINESS"
                    }
                  ]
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
                "example": 200
              },
              "message": {
                "type": "string",
                "description": "Message",
                "example": "Fetched YouTube Account"
              },
              "results": {
                "description": "Requested Results",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "profile": {
                        "description": "Youtube Profile",
                        "type": "array",
                        "items": {
                          "type": "object",
                          "properties": {
                            "id": {
                              "type": "string",
                              "description": "Id",
                              "example": "w37swmmLbA02zgqKPpxITe"
                            },
                            "name": {
                              "type": "string",
                              "description": "Name of account",
                              "example": "Account Name"
                            },
                            "username": {
                              "type": "string",
                              "description": "Username of account",
                              "example": "@username"
                            },
                            "avatar": {
                              "type": "string",
                              "description": "Avatar of profile account",
                              "example": "https://yt3.ggpht.com/example-avatar"
                            },
                            "verified": {
                              "type": "boolean",
                              "description": "Is verified",
                              "example": true
                            },
                            "isConnected": {
                              "type": "boolean",
                              "description": "Is connected",
                              "example": true
                            },
                            "type": {
                              "type": "string",
                              "description": "Youtube Account Type",
                              "example": "PROFILE"
                            }
                          },
                          "title": "YoutubeProfileSchema"
                        },
                        "example": [
                          {
                            "id": "w37swmmLbA02zgqKPpxITe",
                            "name": "Account Name",
                            "username": "@username",
                            "avatar": "https://yt3.ggpht.com/example-avatar",
                            "verified": true,
                            "isConnected": true,
                            "type": "PROFILE"
                          }
                        ]
                      }
                    },
                    "title": "GetYoutubeAccountSchema"
                  }
                ],
                "example": {
                  "profile": [
                    {
                      "id": "w37swmmLbA02zgqKPpxITe",
                      "name": "Account Name",
                      "username": "@username",
                      "avatar": "https://yt3.ggpht.com/example-avatar",
                      "verified": true,
                      "isConnected": true,
                      "type": "PROFILE"
                    }
                  ]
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
                "example": 200
              },
              "message": {
                "type": "string",
                "description": "Message",
                "example": "Fetched Pinterest Account"
              },
              "results": {
                "description": "Requested Results",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "profile": {
                        "description": "Pinterest Profile",
                        "type": "array",
                        "items": {
                          "type": "object",
                          "properties": {
                            "id": {
                              "type": "string",
                              "description": "Id",
                              "example": "w37swmmLbA02zgqKPpxITe"
                            },
                            "name": {
                              "type": "string",
                              "description": "Name of account",
                              "example": "Account Name"
                            },
                            "username": {
                              "type": "string",
                              "description": "Username of account",
                              "example": "@username"
                            },
                            "avatar": {
                              "type": "string",
                              "description": "Avatar of profile account",
                              "example": "https://i.pinimg.com/example-avatar.jpg"
                            },
                            "isConnected": {
                              "type": "boolean",
                              "description": "Is connected",
                              "example": true
                            },
                            "type": {
                              "type": "string",
                              "description": "Pinterest Account Type",
                              "example": "PINNER"
                            },
                            "websiteUrl": {
                              "type": "string",
                              "description": "Pinterest Account website Url",
                              "example": "https://www.pinterest.com/"
                            }
                          },
                          "title": "PinterestProfileSchema"
                        },
                        "example": [
                          {
                            "id": "w37swmmLbA02zgqKPpxITe",
                            "name": "Account Name",
                            "username": "@username",
                            "avatar": "https://i.pinimg.com/example-avatar.jpg",
                            "isConnected": true,
                            "type": "PINNER",
                            "websiteUrl": "https://www.pinterest.com/"
                          }
                        ]
                      }
                    },
                    "title": "GetPinterestAccountSchema"
                  }
                ],
                "example": {
                  "profile": [
                    {
                      "id": "w37swmmLbA02zgqKPpxITe",
                      "name": "Account Name",
                      "username": "@username",
                      "avatar": "https://i.pinimg.com/example-avatar.jpg",
                      "isConnected": true,
                      "type": "PINNER",
                      "websiteUrl": "https://www.pinterest.com/"
                    }
                  ]
                }
              }
            },
            "required": [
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

const response = await ghl.socialMediaPosting.getAvailableAccountsStep2Of3('<LOCATIONID>', '<PLATFORM>', '<ACCOUNTID>');
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

response = await client.socialMediaPosting.get_available_accounts_step_2_of_3('<LOCATIONID>', '<PLATFORM>', '<ACCOUNTID>')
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

$response = $ghl->socialMediaPosting->getAvailableAccountsStep2Of3('<LOCATIONID>', '<PLATFORM>', '<ACCOUNTID>');
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X GET 'https://services.leadconnectorhq.com/social-media-posting/oauth/<locationId>/<platform>/accounts/<accountId>' \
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

response = requests.get(url, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/social-media-posting/oauth/<locationId>/<platform>/accounts/<accountId>',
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
  .get("https://services.leadconnectorhq.com/social-media-posting/oauth/<locationId>/<platform>/accounts/<accountId>")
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
  url := "https://services.leadconnectorhq.com/social-media-posting/oauth/<locationId>/<platform>/accounts/<accountId>"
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

url = URI("https://services.leadconnectorhq.com/social-media-posting/oauth/<locationId>/<platform>/accounts/<accountId>")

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

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/social-media-posting/oauth/<locationId>/<platform>/accounts/<accountId>' -Method 'GET' -Headers $headers
$response | ConvertTo-Json
```
