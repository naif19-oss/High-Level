# Publish campaign

POST https://services.leadconnectorhq.com/ad-publishing/facebook/campaigns/{campaignId}/publish

Queue a Facebook campaign for publishing and push it live to Facebook. Publishing runs asynchronously, so the campaign comes back in the state it was queued in — `publishingStatus` is still `DRAFT` on the campaign and on every ad set and ad, and no Facebook ids are attached yet. Poll GET /facebook/campaigns/{campaignId}/publishing-progress for the outcome.

## Authentication

**Scopes:** adPublishing.write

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
| `campaignId` | string | Yes | Campaign identifier |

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
    "/ad-publishing/facebook/campaigns/{campaignId}/publish": {
      "post": {
        "summary": "Publish campaign",
        "operationId": "publishCampaign",
        "description": "Queue a Facebook campaign for publishing and push it live to Facebook. Publishing runs asynchronously, so the campaign comes back in the state it was queued in — `publishingStatus` is still `DRAFT` on the campaign and on every ad set and ad, and no Facebook ids are attached yet. Poll GET /facebook/campaigns/{campaignId}/publishing-progress for the outcome.",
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
            "name": "campaignId",
            "required": true,
            "in": "path",
            "description": "Campaign identifier",
            "schema": {
              "example": "507f1f77bcf86cd799439011",
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/PublishAdDTO"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "The campaign with its ad sets and ads, as queued for publishing",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/FacebookCampaignWithEntitiesDTO"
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
              "adPublishing.write"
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
      "PublishAdDTO": {
        "type": "object",
        "properties": {
          "locationId": {
            "type": "string",
            "description": "Location identifier",
            "example": "loc_abc123"
          }
        },
        "required": [
          "locationId"
        ],
        "title": "PublishAdDTO"
      },
      "FacebookCampaignWithEntitiesDTO": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "description": "Campaign identifier",
            "example": "6a323f3e4454921db1498ccf"
          },
          "name": {
            "type": "string",
            "description": "Campaign name",
            "example": "Spring promotion"
          },
          "locationId": {
            "type": "string",
            "description": "Location identifier",
            "example": "fRMewNQIxSyZ5R4nQyit"
          },
          "fbAdAccountId": {
            "type": "string",
            "description": "Ad account the campaign belongs to",
            "example": "act_357046700569338"
          },
          "fbCampaignId": {
            "type": "string",
            "description": "Facebook campaign id, set once published",
            "example": "120250378905720122"
          },
          "objective": {
            "type": "string",
            "description": "Campaign objective",
            "example": "OUTCOME_LEADS"
          },
          "specialAdCategories": {
            "description": "Special ad categories declared for the campaign",
            "example": [
              "NONE"
            ],
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "publishingStatus": {
            "type": "string",
            "description": "Publishing status of the campaign itself. Independent of its children — pausing one ad set leaves the campaign `PUBLISHED`.",
            "enum": [
              "DRAFT",
              "SCHEDULED",
              "PUBLISHING",
              "PUBLISHED",
              "PAUSED",
              "IN_REVIEW",
              "WITH_ISSUES",
              "REJECTED",
              "ARCHIVED",
              "FAILED"
            ],
            "example": "DRAFT"
          },
          "fbError": {
            "type": "string",
            "description": "Despite the name this is not always an error. Reads return `null` when there is nothing to report and the upsert returns `\"\"`, but pausing an ad set or an ad overwrites it with an informational notice — `One or more adsets are paused` or `One or more ads are paused` — which the matching resume clears back to `null`. Treat it as a status line, not a failure signal.",
            "example": null,
            "nullable": true
          },
          "source": {
            "type": "string",
            "description": "Where the campaign was created from",
            "example": "AD_MANAGER"
          },
          "meta": {
            "description": "Ancillary campaign metadata",
            "allOf": [
              {
                "type": "object",
                "properties": {
                  "evaluate": {
                    "type": "string",
                    "description": "Opportunity-score result, stored as a JSON **string** rather than an object — parse before use. On Facebook it additionally carries `sacCompliance`, which is absent on Google and LinkedIn.",
                    "example": "{\"opportunityScore\":25,\"band\":\"Low\",\"categories\":[],\"fixItems\":[],\"sacCompliance\":{\"applicable\":false}}"
                  }
                },
                "title": "FacebookCampaignMetaDTO"
              }
            ]
          },
          "unpublishedChanges": {
            "type": "boolean",
            "description": "Whether the campaign has edits not yet published",
            "example": false
          },
          "createdAt": {
            "type": "string",
            "description": "Created at",
            "example": "2026-06-17T06:31:26.599Z"
          },
          "updatedAt": {
            "type": "string",
            "description": "Updated at",
            "example": "2026-08-19T11:45:39.340Z"
          },
          "adsets": {
            "description": "Ad sets with their ads",
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "Ad set identifier",
                  "example": "6a323f3f4454921db1498cd8"
                },
                "name": {
                  "type": "string",
                  "description": "Ad set name",
                  "example": "Ad set 1"
                },
                "campaignId": {
                  "type": "string",
                  "description": "Parent campaign id",
                  "example": "6a323f3e4454921db1498ccf"
                },
                "fbAdSetId": {
                  "type": "string",
                  "description": "Facebook ad set id, set once published",
                  "example": "120250378906150122"
                },
                "publishingStatus": {
                  "type": "string",
                  "description": "Publishing status. On a published entity this is not the state you asked for but the `effective_status` Meta reports, mapped back — a pause or resume re-reads it live, so an ad awaiting review comes back `IN_REVIEW` rather than `PAUSED` or `PUBLISHED`. Any effective status this service does not recognise also maps to `IN_REVIEW`.",
                  "enum": [
                    "DRAFT",
                    "SCHEDULED",
                    "PUBLISHING",
                    "PUBLISHED",
                    "PAUSED",
                    "IN_REVIEW",
                    "WITH_ISSUES",
                    "REJECTED",
                    "ARCHIVED",
                    "FAILED"
                  ],
                  "example": "PUBLISHED"
                },
                "fbError": {
                  "type": "string",
                  "description": "Publish error from Facebook. `null` on reads when there is none.",
                  "example": null,
                  "nullable": true
                },
                "pageId": {
                  "type": "string",
                  "description": "Page the ads run under",
                  "example": "196684453527082"
                },
                "instagramActorId": {
                  "type": "string",
                  "description": "Instagram account the ads run under. `null` when not linked.",
                  "example": null,
                  "nullable": true
                },
                "messagingPlatforms": {
                  "description": "Messaging destinations for click-to-message ads. Empty for other conversion locations.",
                  "example": [],
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "conversionLocation": {
                  "type": "string",
                  "description": "Where the conversion happens",
                  "example": "on_ad"
                },
                "budget": {
                  "description": "Budget configuration",
                  "allOf": [
                    {
                      "type": "object",
                      "properties": {
                        "budgetType": {
                          "type": "string",
                          "description": "Budget cadence",
                          "example": "DAILY"
                        },
                        "amount": {
                          "type": "number",
                          "description": "Budget amount as entered",
                          "example": 1
                        },
                        "actualAmount": {
                          "type": "number",
                          "description": "Amount actually applied. Differs from `amount` on connect-your-BM pricing.",
                          "example": 1
                        }
                      },
                      "required": [
                        "budgetType",
                        "amount"
                      ],
                      "title": "FacebookAdsetBudgetDTO"
                    }
                  ]
                },
                "audience": {
                  "description": "Targeting",
                  "allOf": [
                    {
                      "type": "object",
                      "properties": {
                        "genders": {
                          "description": "Genders as Facebook numeric codes, not names — `0` all, `1` male, `2` female. Empty array also means all.",
                          "example": [
                            0
                          ],
                          "type": "array",
                          "items": {
                            "type": "number"
                          }
                        },
                        "geoLocations": {
                          "description": "Geographic targeting",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "key": {
                                "type": "string",
                                "description": "Facebook location key",
                                "example": "IN"
                              },
                              "name": {
                                "type": "string",
                                "description": "Location display name",
                                "example": "India"
                              },
                              "type": {
                                "type": "string",
                                "description": "Location granularity",
                                "example": "country"
                              },
                              "selectionType": {
                                "type": "string",
                                "description": "Whether the location is targeted or excluded",
                                "enum": [
                                  "include",
                                  "exclude"
                                ],
                                "example": "include"
                              },
                              "radius": {
                                "type": "number",
                                "description": "Targeting radius. `-1` means no radius, used for country-level targeting.",
                                "example": 17
                              },
                              "radiusUnit": {
                                "type": "string",
                                "description": "Unit for the radius",
                                "enum": [
                                  "km",
                                  "mi"
                                ],
                                "example": "km"
                              },
                              "geometry": {
                                "description": "Geocoded coordinates, stored for address-based targeting and echoed back on reads",
                                "allOf": [
                                  {
                                    "type": "object",
                                    "properties": {
                                      "location": {
                                        "type": "object",
                                        "description": "Geocoded centre point of the location",
                                        "example": {
                                          "lat": 20.593684,
                                          "lng": 78.96288
                                        }
                                      },
                                      "locationType": {
                                        "type": "string",
                                        "description": "Precision of the geocoding result",
                                        "example": "APPROXIMATE"
                                      }
                                    },
                                    "required": [
                                      "location",
                                      "locationType"
                                    ],
                                    "title": "FacebookGeoLocationGeometryDTO"
                                  }
                                ]
                              }
                            },
                            "required": [
                              "key",
                              "name",
                              "type",
                              "selectionType"
                            ],
                            "title": "FacebookGeoLocationDTO"
                          }
                        },
                        "ageMin": {
                          "type": "number",
                          "description": "Minimum age targeted",
                          "example": 18
                        },
                        "ageMax": {
                          "type": "number",
                          "description": "Maximum age targeted",
                          "example": 65
                        },
                        "interests": {
                          "description": "Interest and behaviour targeting",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "string",
                                "description": "Facebook targeting id",
                                "example": "6016286626383"
                              },
                              "name": {
                                "type": "string",
                                "description": "Display name",
                                "example": "Facebook access (mobile): tablets"
                              },
                              "type": {
                                "type": "string",
                                "description": "Which targeting taxonomy the entry came from",
                                "example": "behaviors"
                              }
                            },
                            "required": [
                              "id",
                              "name"
                            ],
                            "title": "FacebookAudienceInterestDTO"
                          }
                        },
                        "placements": {
                          "type": "object",
                          "description": "Placement positions per platform. Only meaningful when `placementType` is `manual`.",
                          "additionalProperties": true,
                          "example": {
                            "facebook": [
                              "feed",
                              "story"
                            ],
                            "instagram": [
                              "reels"
                            ],
                            "messenger": [
                              "messenger_home"
                            ]
                          }
                        },
                        "placementType": {
                          "type": "string",
                          "description": "Placement strategy",
                          "enum": [
                            "auto",
                            "manual"
                          ],
                          "example": "manual"
                        }
                      },
                      "required": [
                        "genders",
                        "geoLocations"
                      ],
                      "title": "FacebookAdsetAudienceDTO"
                    }
                  ]
                },
                "unpublishedChanges": {
                  "type": "boolean",
                  "description": "Whether the ad set has edits not yet published",
                  "example": false
                },
                "createdAt": {
                  "type": "string",
                  "description": "Created at",
                  "example": "2026-06-17T06:31:27.129Z"
                },
                "updatedAt": {
                  "type": "string",
                  "description": "Updated at",
                  "example": "2026-08-19T11:42:35.835Z"
                },
                "ads": {
                  "description": "Ads in this ad set",
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "id": {
                        "type": "string",
                        "description": "Ad identifier",
                        "example": "6a323f3f4454921db1498ce1"
                      },
                      "name": {
                        "type": "string",
                        "description": "Ad name",
                        "example": "Ad 1"
                      },
                      "campaignId": {
                        "type": "string",
                        "description": "Parent campaign id",
                        "example": "6a323f3e4454921db1498ccf"
                      },
                      "adsetId": {
                        "type": "string",
                        "description": "Parent ad set id",
                        "example": "6a323f3f4454921db1498cd8"
                      },
                      "fbAdId": {
                        "type": "string",
                        "description": "Facebook ad id, set once published",
                        "example": "120250378908850122"
                      },
                      "publishingStatus": {
                        "type": "string",
                        "description": "Publishing status. On a published entity this is not the state you asked for but the `effective_status` Meta reports, mapped back — a pause or resume re-reads it live, so an ad awaiting review comes back `IN_REVIEW` rather than `PAUSED` or `PUBLISHED`. Any effective status this service does not recognise also maps to `IN_REVIEW`.",
                        "enum": [
                          "DRAFT",
                          "SCHEDULED",
                          "PUBLISHING",
                          "PUBLISHED",
                          "PAUSED",
                          "IN_REVIEW",
                          "WITH_ISSUES",
                          "REJECTED",
                          "ARCHIVED",
                          "FAILED"
                        ],
                        "example": "PUBLISHED"
                      },
                      "fbError": {
                        "type": "string",
                        "description": "Publish error from Facebook. `null` on reads when there is none.",
                        "example": null,
                        "nullable": true
                      },
                      "mediaType": {
                        "type": "string",
                        "description": "Creative format",
                        "example": "SINGLE"
                      },
                      "cta": {
                        "type": "string",
                        "description": "Call-to-action button",
                        "example": "GET_OFFER"
                      },
                      "multiAdvertiserAds": {
                        "type": "boolean",
                        "description": "Whether multi-advertiser ads are enabled",
                        "example": true
                      },
                      "primaryTexts": {
                        "description": "Primary text variants. Used by SINGLE image and video ads.",
                        "type": "array",
                        "items": {
                          "type": "object",
                          "properties": {
                            "text": {
                              "type": "string",
                              "description": "Variant text. May be an empty string for an unused slot.",
                              "example": "Book a free demo"
                            },
                            "_id": {
                              "type": "string",
                              "description": "Mongo subdocument id. Note `_id`, not `id` — the transform applies to the top-level document only.",
                              "example": "6a3245204454921db1499735"
                            }
                          },
                          "required": [
                            "text"
                          ],
                          "title": "FacebookAdTextVariantDTO"
                        }
                      },
                      "headlines": {
                        "description": "Headline variants",
                        "type": "array",
                        "items": {
                          "type": "object",
                          "properties": {
                            "text": {
                              "type": "string",
                              "description": "Variant text. May be an empty string for an unused slot.",
                              "example": "Book a free demo"
                            },
                            "_id": {
                              "type": "string",
                              "description": "Mongo subdocument id. Note `_id`, not `id` — the transform applies to the top-level document only.",
                              "example": "6a3245204454921db1499735"
                            }
                          },
                          "required": [
                            "text"
                          ],
                          "title": "FacebookAdTextVariantDTO"
                        }
                      },
                      "descriptions": {
                        "description": "Description variants",
                        "type": "array",
                        "items": {
                          "type": "object",
                          "properties": {
                            "text": {
                              "type": "string",
                              "description": "Variant text. May be an empty string for an unused slot.",
                              "example": "Book a free demo"
                            },
                            "_id": {
                              "type": "string",
                              "description": "Mongo subdocument id. Note `_id`, not `id` — the transform applies to the top-level document only.",
                              "example": "6a3245204454921db1499735"
                            }
                          },
                          "required": [
                            "text"
                          ],
                          "title": "FacebookAdTextVariantDTO"
                        }
                      },
                      "primaryText": {
                        "type": "string",
                        "description": "Single primary text. Carried alongside `primaryTexts`, mirroring its first entry.",
                        "example": "Get an instant estimate"
                      },
                      "headline": {
                        "type": "string",
                        "description": "Single headline. Used by carousel ads; mirrors the first `headlines` entry otherwise.",
                        "example": "Free home valuation"
                      },
                      "description": {
                        "type": "string",
                        "description": "Single description",
                        "example": "Fast and hassle-free"
                      },
                      "media": {
                        "description": "Creative media",
                        "type": "array",
                        "items": {
                          "type": "object",
                          "properties": {
                            "type": {
                              "type": "string",
                              "description": "Media kind",
                              "example": "image"
                            },
                            "src": {
                              "type": "string",
                              "description": "Source URL of the uploaded file",
                              "example": "https://staging.files.leadconnectorhq.com/file/abc/def.jpeg"
                            },
                            "name": {
                              "type": "string",
                              "description": "Original file name",
                              "example": "creative.jpeg"
                            },
                            "_id": {
                              "type": "string",
                              "description": "Mongo subdocument id",
                              "example": "6a859661867e604d24f4d73d"
                            }
                          },
                          "required": [
                            "type",
                            "src",
                            "name"
                          ],
                          "title": "FacebookAdMediaDTO"
                        }
                      },
                      "destinationFormId": {
                        "type": "string",
                        "description": "Instant form the ad routes to, when the conversion location is on-ad",
                        "example": "36267736432839880"
                      },
                      "destinationLink": {
                        "type": "string",
                        "description": "Click destination. `null` when the ad routes to an instant form instead.",
                        "example": null,
                        "nullable": true
                      },
                      "unpublishedChanges": {
                        "type": "boolean",
                        "description": "Whether the ad has edits not yet published",
                        "example": false
                      },
                      "createdAt": {
                        "type": "string",
                        "description": "Created at",
                        "example": "2026-06-17T06:31:27.661Z"
                      },
                      "updatedAt": {
                        "type": "string",
                        "description": "Updated at",
                        "example": "2026-08-19T11:45:39.340Z"
                      }
                    },
                    "required": [
                      "id",
                      "name",
                      "campaignId",
                      "adsetId",
                      "publishingStatus",
                      "mediaType",
                      "multiAdvertiserAds",
                      "primaryTexts",
                      "headlines",
                      "descriptions",
                      "media",
                      "createdAt",
                      "updatedAt"
                    ],
                    "title": "FacebookAdDTO"
                  }
                }
              },
              "required": [
                "id",
                "name",
                "campaignId",
                "publishingStatus",
                "pageId",
                "messagingPlatforms",
                "budget",
                "audience",
                "createdAt",
                "updatedAt",
                "ads"
              ],
              "title": "FacebookAdsetWithAdsDTO"
            }
          }
        },
        "required": [
          "id",
          "name",
          "locationId",
          "fbAdAccountId",
          "objective",
          "specialAdCategories",
          "publishingStatus",
          "source",
          "createdAt",
          "updatedAt",
          "adsets"
        ],
        "title": "FacebookCampaignWithEntitiesDTO"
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
curl -L -X POST 'https://services.leadconnectorhq.com/ad-publishing/facebook/campaigns/<campaignId>/publish' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "locationId": "loc_abc123"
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
      "locationId": "loc_abc123"
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/ad-publishing/facebook/campaigns/<campaignId>/publish', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/ad-publishing/facebook/campaigns/{campaignId}/publish"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "locationId": "loc_abc123"
}

response = requests.post(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/ad-publishing/facebook/campaigns/<campaignId>/publish',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'POST',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "locationId": "loc_abc123"
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .post("https://services.leadconnectorhq.com/ad-publishing/facebook/campaigns/<campaignId>/publish")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"locationId\":\"loc_abc123\"}")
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
  url := "https://services.leadconnectorhq.com/ad-publishing/facebook/campaigns/<campaignId>/publish"
  payload := strings.NewReader(`{
  "locationId": "loc_abc123"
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

url = URI("https://services.leadconnectorhq.com/ad-publishing/facebook/campaigns/<campaignId>/publish")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Post.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "locationId": "loc_abc123"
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
  "locationId": "loc_abc123"
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/ad-publishing/facebook/campaigns/<campaignId>/publish' -Method 'POST' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
