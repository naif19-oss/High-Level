# Update an item in a queue

PUT https://services.leadconnectorhq.com/social-media-posting/category/queues/{queueId}/items/{itemId}

Updates the content or variations of a specific item within a category queue.

## Authentication

**Scopes:** socialplanner/category.write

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
| `queueId` | string | Yes |  |
| `itemId` | string | Yes |  |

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
    "/social-media-posting/category/queues/{queueId}/items/{itemId}": {
      "put": {
        "summary": "Update an item in a queue",
        "operationId": "updateAnItemInAQueue",
        "description": "Updates the content or variations of a specific item within a category queue.",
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
            },
            "example": "v3"
          },
          {
            "name": "queueId",
            "required": true,
            "in": "path",
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "itemId",
            "required": true,
            "in": "path",
            "schema": {
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/UpdateQueueItemDTO"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "The queue item has been successfully updated.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WrappedUpdateQueueItemResponseDTO"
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
              "socialplanner/category.write"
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
      "UpdateQueueItemDTO": {
        "type": "object",
        "properties": {
          "locationId": {
            "type": "string",
            "description": "Location ID",
            "example": "609e126a1c4ae1001291e1b5"
          },
          "sessionId": {
            "type": "string",
            "description": "Edit session ID",
            "example": "60af88475f1b2c001f5d5f4b"
          },
          "modifiedPostPayload": {
            "description": "Modifications to the original post",
            "allOf": [
              {
                "type": "object",
                "properties": {
                  "accountIds": {
                    "description": "Account Ids (OAuth only)",
                    "example": [
                      "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
                    ],
                    "type": "array",
                    "items": {
                      "type": "string"
                    }
                  },
                  "summary": {
                    "type": "string",
                    "description": "Post Content",
                    "example": "Hello World"
                  },
                  "media": {
                    "description": "Post Media",
                    "type": "array",
                    "items": {
                      "type": "object",
                      "properties": {
                        "url": {
                          "type": "string",
                          "description": "Public URL of the media file. Must be a valid, accessible HTTPS URL.",
                          "example": "https://storage.googleapis.com/your-bucket/media/image.jpg"
                        },
                        "caption": {
                          "type": "string",
                          "description": "Alt text or caption for the media. Used for accessibility and SEO.",
                          "example": "Team meeting discussing Q4 marketing strategy"
                        },
                        "originalUrl": {
                          "type": "string",
                          "description": "Original media URL before any processing (watermarking/optimization). Set automatically by the system.",
                          "example": "https://storage.googleapis.com/test/test/media/original.jpeg"
                        },
                        "watermarkedUrl": {
                          "type": "string",
                          "description": "URL of the media after watermarking. Set automatically when watermark is applied.",
                          "example": "https://storage.googleapis.com/test/test/media/watermarked.jpeg"
                        },
                        "type": {
                          "type": "string",
                          "description": "MIME type of the media file. See Platform Limitations Guide for platform-specific format support.",
                          "example": "image/jpeg",
                          "enum": [
                            "image/jpeg",
                            "image/jpg",
                            "image/png",
                            "image/gif",
                            "video/mp4",
                            "video/mov",
                            "video/webm"
                          ]
                        },
                        "thumbnail": {
                          "type": "string",
                          "description": "Cover image URL for a video media item.\n\n**Scope**\n- Applies to the **first video** in `media[]`. Values supplied on subsequent video items are ignored.\n- Has no effect on image-only media items.\n\n**Response behavior**\n- After the post is published, the resolved cover image is surfaced on the post-level `thumbnail` field of the response and is no longer echoed back inside `media[]`. This represents the post's primary cover image and the cover used for the first video.\n\n**Limitations**\n- Per-item thumbnails for multi-video posts are not supported. Each destination network exposes a single cover image per post for the leading video; this matches the behavior of the underlying social platform APIs.\n\n**Format**\n- Provide a publicly accessible JPEG or PNG URL. Animated formats and video URLs are not accepted.\n- Recommended: an image matching the orientation of your video and ≤ 2 MB.",
                          "example": "https://storage.googleapis.com/test/test/media/test.jpeg"
                        },
                        "id": {
                          "type": "string",
                          "description": "Unique identifier for the media item. Used for tracking and referencing.",
                          "example": "media_abc123xyz"
                        },
                        "optimizedUrl": {
                          "type": "string",
                          "description": "URL of the optimized/compressed media. Set automatically when media optimization is enabled.\n\n**Enable Optimization:** Set `mediaOptimization: true` in the post request.",
                          "example": "https://storage.googleapis.com/your-bucket/media/optimized-image.jpg"
                        },
                        "optimizedType": {
                          "type": "string",
                          "description": "MIME type of the optimized media. May differ from original if format conversion occurred.",
                          "example": "image/jpeg"
                        },
                        "isModified": {
                          "type": "boolean",
                          "description": "Flag indicating if the media was modified (watermarked, optimized, or processed).",
                          "example": true
                        },
                        "altText": {
                          "type": "string",
                          "maxLength": 4086,
                          "description": "Alt text for accessibility. Supported on Instagram, Threads, Pinterest, Bluesky, and LinkedIn image posts (ignored for video and other platforms). Auto-truncated per platform: Pinterest 500, Instagram/Threads 1000, Bluesky 2000, LinkedIn 4086 chars.",
                          "example": "A sunset over the ocean with silhouetted palm trees"
                        }
                      },
                      "required": [
                        "url",
                        "type"
                      ],
                      "title": "PostMediaSchema"
                    },
                    "example": [
                      {
                        "url": "https://example.com/image.jpg",
                        "type": "image/jpeg",
                        "caption": "Sample caption",
                        "altText": "A sunset over the ocean with silhouetted palm trees"
                      }
                    ]
                  },
                  "status": {
                    "type": "object",
                    "description": "Post status indicating the current state of the post.\n\n**Available Status Values:**\n- `draft` - Post saved as draft, not yet ready for publishing\n- `scheduled` - Post scheduled for future publishing (requires `scheduleDate`)\n- `in_review` - Post pending approval (requires `scheduleDate` and `postApprovalDetails`)\n- `published` - Post has been published\n- `in_progress` - Post is currently being processed\n- `pending` - Post is awaiting platform processing for Instagram media container creation\n- `failed` - Post publishing failed\n- `notification_sent` - Story notification sent (for manual story posting)\n- `deleted` - Post has been deleted\n\n**Validations:**\n- `scheduled` or `in_review` status requires `scheduleDate` to be set\n- Draft posts skip most validations (accountIds, media requirements)",
                    "example": "scheduled"
                  },
                  "scheduleDate": {
                    "type": "string",
                    "description": "Schedule Date",
                    "example": "2024-01-15T10:00:00Z"
                  },
                  "selectedBestTime": {
                    "type": "string",
                    "description": "Selected Best Time slot for scheduling",
                    "example": "2024-01-15T10:00:00Z"
                  },
                  "createdBy": {
                    "type": "string",
                    "description": "Created By",
                    "example": "Lx1EI6YIgQYMQi0ytFXv"
                  },
                  "followUpComment": {
                    "type": "string",
                    "description": "Follow-up comment to be posted immediately after the main post is published.\n\n**Supported Platforms:** Facebook, Instagram, LinkedIn, YouTube, TikTok\n\n**NOT Supported:** Google My Business (GMB), Pinterest\n\n**Use Case:** Great for adding hashtags, additional context, or engagement prompts without cluttering the main post.\n\n- Follow-up comment is automatically trimmed to platform limits\n- TikTok: the comment is published once the video becomes publicly viewable on TikTok (typically 1-3 minutes after the post goes out), not immediately. Max 1,200 characters.\n- TikTok: only public videos are supported. Set `privacyLevel` to `PUBLIC_TO_EVERYONE`; friends-only and private videos are not supported.\n\n**Reference:** [Platform Limitations Guide](https://help.leadconnectorhq.com/support/solutions/articles/48001240003-social-planner-image-video-content-and-api-limitations)",
                    "example": "What do you think? Let us know in the comments!"
                  },
                  "ogTagsDetails": {
                    "description": "Og Tags Meta Data",
                    "allOf": [
                      {
                        "type": "object",
                        "properties": {
                          "metaImage": {
                            "type": "string",
                            "description": "Preview image URL for the shared link.\n\n**Best Practices:**\n- Use high-quality images (1200x630px recommended)\n- Ensure the image is publicly accessible\n\n**Auto-fetch:** Use the Get Metatags API to fetch OG data from a URL.",
                            "example": "https://yoursite.com/images/og-image.jpg"
                          },
                          "metaLink": {
                            "type": "string",
                            "description": "URL of the webpage being shared. This is the destination when users click the link preview.",
                            "example": "https://yoursite.com/blog/amazing-article"
                          },
                          "ogTitle": {
                            "type": "string",
                            "description": "Custom title for the link preview. Overrides the page's og:title meta tag.\n\n**Tip:** Keep titles concise (50-60 characters) for best display across platforms.",
                            "example": "How to Double Your Social Media Engagement"
                          },
                          "ogDescription": {
                            "type": "string",
                            "description": "Custom description for the link preview. Overrides the page's og:description meta tag.\n\n**Tip:** Keep descriptions under 155 characters for optimal display.",
                            "example": "Learn proven strategies to boost your social media engagement and grow your audience."
                          }
                        },
                        "title": "OgTagsSchema"
                      }
                    ],
                    "example": {
                      "metaImage": "https://example.com/image.jpg",
                      "metaLink": "https://www.yahoo.com/",
                      "ogTitle": "Page Title",
                      "ogDescription": "Page Description"
                    }
                  },
                  "type": {
                    "type": "object",
                    "description": "Post Type must be one of the following values: - post, story, reel",
                    "example": "post"
                  },
                  "postApprovalDetails": {
                    "description": "Post Approval Details",
                    "allOf": [
                      {
                        "type": "object",
                        "properties": {
                          "approver": {
                            "type": "string",
                            "description": "User ID of the designated approver.\n\n**Note:** The approver will receive a notification when a post is submitted for review.",
                            "example": "iVrVJ2uoXNF0wzcBzgl5"
                          },
                          "requesterNote": {
                            "type": "string",
                            "description": "Note from the post creator to the approver explaining the post or requesting specific feedback.",
                            "example": "Please review the messaging for our Q4 campaign launch. Let me know if the CTA needs adjustment."
                          },
                          "approverNote": {
                            "type": "string",
                            "description": "Note from the approver to the post creator with feedback or approval comments.",
                            "example": "Approved! Great content. Consider adding more hashtags for visibility."
                          },
                          "approvalStatus": {
                            "type": "string",
                            "description": "Current approval status of the post.\n\n**Available Values:**\n- `pending` - Awaiting approver review\n- `approved` - Approved and ready for publishing\n- `rejected` - Rejected by approver (needs revision)\n- `not_required` - No approval workflow needed",
                            "example": "pending",
                            "enum": [
                              "pending",
                              "approved",
                              "rejected",
                              "not_required"
                            ]
                          }
                        },
                        "title": "PostApprovalSchema"
                      }
                    ],
                    "example": {
                      "approver": "iVrVJ2uoXNF0wzcBzgl5",
                      "approvalStatus": "pending"
                    }
                  },
                  "scheduleTimeUpdated": {
                    "type": "boolean",
                    "description": "Flag indicating if the schedule datetime was manually updated. Used for tracking rescheduled posts.",
                    "example": true
                  },
                  "tags": {
                    "description": "Array of Tag IDs to associate with the post for organization and filtering.\n\n**Get Tag IDs from:** [Get Tags API](./social-planner/get-tags-location-id) — use the `_id` field from each tag.\n\n**Validation:** All IDs must be valid MongoDB ObjectIds.",
                    "example": [
                      "65f151c99bc2bf3aaf970d72",
                      "65f151c99bc2bf3aaf970d73"
                    ],
                    "type": "array",
                    "items": {
                      "type": "string"
                    }
                  },
                  "categoryId": {
                    "type": "string",
                    "description": "Category ID to organize the post. Categories help group related posts.\n\n**Get Category IDs from:** [Get Categories API](./social-planner/get-categories-location-id) — use the `_id` field.\n\n**Validation:** Must be a valid MongoDB ObjectId.",
                    "example": "65f151c99bc2bf3aaf970d72"
                  },
                  "applyWatermark": {
                    "type": "boolean",
                    "description": "Apply watermark to media in this post.\n\n**Note:** Watermarks are applied to images only. Videos are not watermarked.",
                    "example": true
                  },
                  "tiktokPostDetails": {
                    "description": "Tiktok Post Details",
                    "allOf": [
                      {
                        "type": "object",
                        "properties": {
                          "privacyLevel": {
                            "type": "string",
                            "description": "Privacy level controlling who can view the video.\n\n**Available Values:**\n- `PUBLIC_TO_EVERYONE` - Anyone can view (default)\n- `MUTUAL_FOLLOW_FRIENDS` - Only mutual followers can view\n- `SELF_ONLY` - Only you can view (private)\n\n**Note:** If set to `SELF_ONLY`, `videoDisclosure` must be `false`.",
                            "example": "PUBLIC_TO_EVERYONE",
                            "enum": [
                              "PUBLIC_TO_EVERYONE",
                              "MUTUAL_FOLLOW_FRIENDS",
                              "SELF_ONLY"
                            ]
                          },
                          "promoteOtherBrand": {
                            "type": "boolean",
                            "description": "Indicates if the video promotes a third-party brand or product.\n\n**Required:** Must be `true` if `videoDisclosure` is enabled and you're promoting another brand.",
                            "example": false
                          },
                          "enableComment": {
                            "type": "boolean",
                            "description": "Allow users to comment on the video. Default is determined by account settings.",
                            "example": true
                          },
                          "enableDuet": {
                            "type": "boolean",
                            "description": "Allow users to create Duet videos with your content.\n\n**Duet:** Side-by-side video featuring your content and the creator's reaction/addition.",
                            "example": true
                          },
                          "enableStitch": {
                            "type": "boolean",
                            "description": "Allow users to create Stitch videos with your content.\n\n**Stitch:** Clips up to 5 seconds of your video that creators can use in their own videos.",
                            "example": true
                          },
                          "videoDisclosure": {
                            "type": "boolean",
                            "description": "Enable branded content disclosure. Required when video is promotional content.\n\n**Validations:**\n- Cannot be `true` if `privacyLevel` is `SELF_ONLY`\n- If enabled, at least one of `promoteYourBrand` or `promoteOtherBrand` must be `true`",
                            "example": false
                          },
                          "promoteYourBrand": {
                            "type": "boolean",
                            "description": "Indicates if the video promotes your own brand or product.\n\n**Required:** Must be `true` if `videoDisclosure` is enabled and you're promoting your own brand.",
                            "example": false
                          }
                        },
                        "required": [
                          "privacyLevel"
                        ],
                        "title": "TiktokPostSchema"
                      }
                    ],
                    "example": {
                      "privacyLevel": "PUBLIC_TO_EVERYONE",
                      "enableComment": true,
                      "enableDuet": false
                    }
                  },
                  "gmbPostDetails": {
                    "description": "GMB Post Details",
                    "allOf": [
                      {
                        "type": "object",
                        "properties": {
                          "gmbEventType": {
                            "type": "string",
                            "description": "Google My Business post type.\n\n**Available Types:**\n- `STANDARD` - Regular update post (What's New)\n- `EVENT` - Event announcement with dates and title\n- `OFFER` - Promotional offer with coupon and redemption details\n\n**Required fields by type:**\n- STANDARD: None additional\n- EVENT: `title`, `startDate`, `endDate`\n- OFFER: `offerTitle`, `startDate`, `endDate`, `termsConditions`, `couponCode`, `redeemOnlineUrl`",
                            "example": "STANDARD",
                            "enum": [
                              "STANDARD",
                              "EVENT",
                              "OFFER"
                            ]
                          },
                          "title": {
                            "type": "string",
                            "description": "Event title. Required when `gmbEventType` is `EVENT`.\n\n**Max length:** 58 characters",
                            "example": "Summer Sale Event 2024"
                          },
                          "offerTitle": {
                            "type": "string",
                            "description": "Offer title. Required when `gmbEventType` is `OFFER`.",
                            "example": "50% Off All Products"
                          },
                          "startDate": {
                            "description": "Start date and time for EVENT or OFFER posts.\n\n**Required:** When `gmbEventType` is `EVENT` or `OFFER`.\n\n**Structure:**\n- `startDate`: { year, month, day }\n- `startTime`: { hours, minutes, seconds }",
                            "allOf": [
                              {
                                "type": "object",
                                "properties": {
                                  "startDate": {
                                    "description": "Start Date",
                                    "allOf": [
                                      {
                                        "type": "object",
                                        "properties": {
                                          "year": {
                                            "type": "number",
                                            "example": 2022,
                                            "description": "Year component of the date"
                                          },
                                          "month": {
                                            "type": "number",
                                            "example": 1,
                                            "description": "Month component of the date (1-12)"
                                          },
                                          "day": {
                                            "type": "number",
                                            "example": 1,
                                            "description": "Day component of the date (1-31)"
                                          }
                                        },
                                        "required": [
                                          "year",
                                          "month",
                                          "day"
                                        ],
                                        "title": "DateSchema"
                                      }
                                    ],
                                    "example": {
                                      "year": 2024,
                                      "month": 1,
                                      "day": 15
                                    }
                                  },
                                  "startTime": {
                                    "description": "Start Time",
                                    "allOf": [
                                      {
                                        "type": "object",
                                        "properties": {
                                          "hours": {
                                            "type": "number",
                                            "example": 23,
                                            "description": "Hour component of the time (0-23)"
                                          },
                                          "minutes": {
                                            "type": "number",
                                            "example": 56,
                                            "description": "Minute component of the time (0-59)"
                                          },
                                          "seconds": {
                                            "type": "number",
                                            "example": 34,
                                            "description": "Second component of the time (0-59)"
                                          }
                                        },
                                        "required": [
                                          "hours",
                                          "minutes",
                                          "seconds"
                                        ],
                                        "title": "TimeSchema"
                                      }
                                    ],
                                    "example": {
                                      "hours": 10,
                                      "minutes": 30,
                                      "seconds": 0
                                    }
                                  }
                                },
                                "title": "StartDateSchema"
                              }
                            ],
                            "example": {
                              "startDate": {
                                "year": 2024,
                                "month": 1,
                                "day": 15
                              },
                              "startTime": {
                                "hours": 10,
                                "minutes": 0,
                                "seconds": 0
                              }
                            }
                          },
                          "endDate": {
                            "description": "End date and time for EVENT or OFFER posts.\n\n**Required:** When `gmbEventType` is `EVENT` or `OFFER`.\n**Validation:** Must be after `startDate`.\n\n**Structure:**\n- `endDate`: { year, month, day }\n- `endTime`: { hours, minutes, seconds }",
                            "allOf": [
                              {
                                "type": "object",
                                "properties": {
                                  "endDate": {
                                    "description": "End Date",
                                    "allOf": [
                                      {
                                        "type": "object",
                                        "properties": {
                                          "year": {
                                            "type": "number",
                                            "example": 2022,
                                            "description": "Year component of the date"
                                          },
                                          "month": {
                                            "type": "number",
                                            "example": 1,
                                            "description": "Month component of the date (1-12)"
                                          },
                                          "day": {
                                            "type": "number",
                                            "example": 1,
                                            "description": "Day component of the date (1-31)"
                                          }
                                        },
                                        "required": [
                                          "year",
                                          "month",
                                          "day"
                                        ],
                                        "title": "DateSchema"
                                      }
                                    ],
                                    "example": {
                                      "year": 2024,
                                      "month": 1,
                                      "day": 20
                                    }
                                  },
                                  "endTime": {
                                    "description": "End Time",
                                    "allOf": [
                                      {
                                        "type": "object",
                                        "properties": {
                                          "hours": {
                                            "type": "number",
                                            "example": 23,
                                            "description": "Hour component of the time (0-23)"
                                          },
                                          "minutes": {
                                            "type": "number",
                                            "example": 56,
                                            "description": "Minute component of the time (0-59)"
                                          },
                                          "seconds": {
                                            "type": "number",
                                            "example": 34,
                                            "description": "Second component of the time (0-59)"
                                          }
                                        },
                                        "required": [
                                          "hours",
                                          "minutes",
                                          "seconds"
                                        ],
                                        "title": "TimeSchema"
                                      }
                                    ],
                                    "example": {
                                      "hours": 18,
                                      "minutes": 0,
                                      "seconds": 0
                                    }
                                  }
                                },
                                "title": "EndDateSchema"
                              }
                            ],
                            "example": {
                              "endDate": {
                                "year": 2024,
                                "month": 1,
                                "day": 20
                              },
                              "endTime": {
                                "hours": 18,
                                "minutes": 0,
                                "seconds": 0
                              }
                            }
                          },
                          "termsConditions": {
                            "type": "string",
                            "description": "URL to terms and conditions page. Required for OFFER posts.",
                            "example": "https://yoursite.com/terms-and-conditions"
                          },
                          "url": {
                            "type": "string",
                            "description": "Call-to-action URL. Required when `actionType` is set (except `none` and `call`).\n\n**Required for:** STANDARD and EVENT posts with actionType other than `none` or `call`.",
                            "example": "https://yoursite.com/book-now"
                          },
                          "couponCode": {
                            "type": "string",
                            "description": "Promotional coupon code. Required for OFFER posts.",
                            "example": "SAVE50"
                          },
                          "redeemOnlineUrl": {
                            "type": "string",
                            "description": "URL where customers can redeem the offer online. Required for OFFER posts.",
                            "example": "https://yoursite.com/redeem-offer"
                          },
                          "actionType": {
                            "type": "string",
                            "description": "Call-to-action button type for the post.\n\n**Available Actions:**\n- `none` - No action button\n- `order` - Order online\n- `book` - Book appointment\n- `shop` - Shop now\n- `learn_more` - Learn more\n- `call` - Call now (no URL required)\n- `sign_up` - Sign up\n\n**Note:** All actions except `none` and `call` require a `url`.",
                            "example": "book",
                            "enum": [
                              "none",
                              "order",
                              "book",
                              "shop",
                              "learn_more",
                              "call",
                              "sign_up"
                            ]
                          }
                        },
                        "required": [
                          "gmbEventType"
                        ],
                        "title": "GMBPostSchema"
                      }
                    ],
                    "example": {
                      "gmbEventType": "STANDARD",
                      "actionType": "BOOK",
                      "url": "https://example.com"
                    }
                  },
                  "userId": {
                    "type": "string",
                    "description": "User ID",
                    "example": "sdfdsfdsfEWEsdfsdsW32dd"
                  },
                  "linkedinPostDetails": {
                    "description": "Linkedin Post Details",
                    "allOf": [
                      {
                        "type": "object",
                        "properties": {
                          "pdfTitle": {
                            "type": "string",
                            "description": "Title for the PDF document carousel. Displayed as the document name on LinkedIn.\n\n**Max length:** 100 characters\n\n**Tip:** Use a descriptive title that explains the document content.",
                            "example": "Q4 Marketing Strategy Presentation"
                          },
                          "postAsPdf": {
                            "type": "boolean",
                            "description": "Post images as a PDF document carousel.\n\n**Limits:**\n- Max 300 pages/images\n- Max PDF size: 100 MB",
                            "example": true
                          },
                          "poll": {
                            "description": "Publish a LinkedIn poll post.\n\n**Required fields when `poll` is supplied:**\n- `question` (max 140 characters)\n- `options`: 2 to 4 entries, each `text` ≤ 30 characters; option texts must be unique\n- `settings.duration`: one of `ONE_DAY`, `THREE_DAYS`, `SEVEN_DAYS`, `FOURTEEN_DAYS`\n\n**LinkedIn restrictions:**\n- Polls cannot be edited after publishing.\n- A poll post cannot include `media` or a meta-link preview.",
                            "allOf": [
                              {
                                "type": "object",
                                "properties": {
                                  "question": {
                                    "type": "string",
                                    "description": "Question for the poll. Max length: 140 characters.",
                                    "example": "What is your favorite color?",
                                    "maxLength": 140
                                  },
                                  "options": {
                                    "description": "Poll options. Minimum 2, maximum 4. Each option text max 30 characters. Option texts must be unique.",
                                    "minItems": 2,
                                    "maxItems": 4,
                                    "uniqueItems": true,
                                    "type": "array",
                                    "items": {
                                      "type": "object",
                                      "additionalProperties": false,
                                      "properties": {
                                        "text": {
                                          "type": "string",
                                          "description": "Text describing the option. Max length: 30 characters.",
                                          "example": "Red",
                                          "maxLength": 30
                                        }
                                      },
                                      "required": [
                                        "text"
                                      ],
                                      "title": "LinkedinPollOptionDto"
                                    }
                                  },
                                  "settings": {
                                    "description": "Poll settings (duration).",
                                    "allOf": [
                                      {
                                        "type": "object",
                                        "properties": {
                                          "duration": {
                                            "type": "string",
                                            "description": "Duration the poll stays open for votes.",
                                            "enum": [
                                              "ONE_DAY",
                                              "THREE_DAYS",
                                              "SEVEN_DAYS",
                                              "FOURTEEN_DAYS"
                                            ],
                                            "example": "SEVEN_DAYS"
                                          }
                                        },
                                        "required": [
                                          "duration"
                                        ],
                                        "title": "LinkedinPollSettingsDto"
                                      }
                                    ]
                                  }
                                },
                                "required": [
                                  "question",
                                  "options",
                                  "settings"
                                ],
                                "title": "LinkedinPollDto"
                              }
                            ]
                          }
                        },
                        "required": [
                          "pdfTitle",
                          "postAsPdf"
                        ],
                        "title": "LinkedinPostSchema"
                      }
                    ]
                  },
                  "pinterestPostDetails": {
                    "description": "Pinterest Post Details",
                    "allOf": [
                      {
                        "type": "object",
                        "properties": {
                          "title": {
                            "type": "string",
                            "description": "Pin title displayed on Pinterest.\n\n**Max length:** 100 characters\n\n**Best Practices:**\n- Include relevant keywords\n- Be descriptive and engaging",
                            "example": "10 Easy Home Decor Ideas for 2024"
                          },
                          "link": {
                            "type": "string",
                            "description": "Destination URL for the pin. Users clicking the pin will be directed to this URL.\n\n**Max length:** 2048 characters\n\n**Best Practices:**\n- Use direct links to relevant content\n- Track with UTM parameters for analytics",
                            "example": "https://yoursite.com/blog/home-decor-ideas"
                          },
                          "boardIds": {
                            "type": "object",
                            "deprecated": true,
                            "description": "**DEPRECATED — use `pinterestBoards` instead.** Will be removed on July 31, 2026.\n\nLegacy mapping of Pinterest account OAuth IDs to a single board ID:\n`{ accountOAuthId: \"boardId\" }`\n\nFor multi-board posting, use `pinterestBoards`.",
                            "additionalProperties": {
                              "type": "string"
                            },
                            "example": {
                              "6887d6de1d8175813d50dab8": "987654321098765432"
                            }
                          },
                          "pinterestBoards": {
                            "description": "Per-account Pinterest board selection. Each entry binds one connected Pinterest account to a list of boards on that account. Each board produces an independent child post tracked separately for success/failure. Capped at 25 boards per account.\n\nWhen supplied, this field takes precedence over the deprecated `boardIds` field.",
                            "example": [
                              {
                                "accountId": "6887d6de1d8175813d50dab8",
                                "boards": [
                                  "987654321098765432",
                                  "234567890123456789"
                                ]
                              },
                              {
                                "accountId": "682c7d1710a2fe3d805a3513",
                                "boards": [
                                  "111222333444555666"
                                ]
                              }
                            ],
                            "type": "array",
                            "items": {
                              "type": "object",
                              "description": "Per-account Pinterest board selection. Each entry binds one connected Pinterest account to a list of board IDs the pin should publish to. Each selected board produces an independent child post tracked separately for success/failure.",
                              "properties": {
                                "accountId": {
                                  "type": "string",
                                  "description": "Connected Pinterest account ID. Must match one of the accounts referenced in the post's `userIds`.",
                                  "example": "6887d6de1d8175813d50dab8"
                                },
                                "boards": {
                                  "type": "array",
                                  "description": "Pinterest board IDs to publish to on this account. Each board produces an independent child post. Capped at 25 boards per account.",
                                  "items": {
                                    "type": "string"
                                  },
                                  "minItems": 1,
                                  "maxItems": 25,
                                  "example": [
                                    "987654321098765432",
                                    "234567890123456789"
                                  ]
                                }
                              },
                              "required": [
                                "accountId",
                                "boards"
                              ],
                              "title": "PinterestBoardSelection"
                            }
                          },
                          "shortenedLinks": {
                            "description": "Shortened links for the post (auto-generated).",
                            "type": "array",
                            "items": {
                              "type": "string"
                            }
                          }
                        },
                        "title": "PinterestPostSchema"
                      }
                    ]
                  },
                  "facebookPostDetails": {
                    "description": "Facebook Post Details",
                    "allOf": [
                      {
                        "type": "object",
                        "properties": {
                          "type": {
                            "type": "string",
                            "description": "Facebook post format type.\n\n**Available Types:**\n- `post` - Standard feed post (images, videos, text)\n- `story` - 24-hour temporary story\n- `reel` - Short-form vertical video\n\n**Restrictions:**\n- Reels: Require exactly 1 video, not supported on Groups\n- Stories: Captions not supported",
                            "example": "post",
                            "enum": [
                              "post",
                              "story",
                              "reel"
                            ]
                          },
                          "textFormatPresetId": {
                            "type": "string",
                            "description": "Facebook background preset ID for text-only feed posts. **Facebook `post` only** — not `story` or `reel`. Ignored when media is attached; `metaLink` is omitted on publish.\n\n**Validations** — request returns `400` if violated:\n- Must be a valid preset ID from the [Facebook text background preset reference](https://help.leadconnectorhq.com/support/solutions/articles/155000008005-facebook-text-background-posts-preset-reference). Empty strings, whitespace-only values, and `null` are rejected.\n- When set, `summary` must be 130 characters or fewer.",
                            "example": "303063890126415"
                          }
                        },
                        "required": [
                          "type"
                        ],
                        "title": "FacebookPostSchema"
                      }
                    ]
                  },
                  "instagramPostDetails": {
                    "description": "Instagram Post Details",
                    "allOf": [
                      {
                        "type": "object",
                        "properties": {
                          "type": {
                            "type": "string",
                            "description": "Instagram post format type.\n\n**Available Types:**\n- `post` - Standard feed post (images, videos, carousels)\n- `story` - 24-hour temporary story\n- `reel` - Short-form vertical video (up to 90 seconds)\n\n**Restrictions:**\n- Media is REQUIRED for all Instagram posts\n- Reels: Require exactly 1 video\n- Stories: Captions not supported, JPEG only for images",
                            "example": "post",
                            "enum": [
                              "post",
                              "story",
                              "reel"
                            ]
                          },
                          "collaborators": {
                            "type": "object",
                            "description": "Object mapping account IDs to arrays of associated usernames for collaboration. Only allowed for type \"post\" and \"reels\"",
                            "example": {
                              "accountId1": [
                                "username1",
                                "username2"
                              ],
                              "accountId2": [
                                "username3",
                                "username4"
                              ]
                            }
                          },
                          "showOnFeed": {
                            "type": "boolean",
                            "description": "Show Reel on profile grid/feed.\n\n**✅ Applies to:** Reels only\n\n- `true` - Reel appears on your profile grid\n- `false` - Reel only appears in Reels tab",
                            "example": true
                          },
                          "publishViaPushNotification": {
                            "type": "boolean",
                            "description": "Send Instagram Story via Push  Notification instead of direct posting. Only applicable for Story type.",
                            "example": true
                          },
                          "publisherNote": {
                            "type": "string",
                            "description": "Note to the publisher for manual posting guidance. Only used when publishViaPushNotification is true.",
                            "example": "When publishing, add swipe up link to the landing page so that we can direct them to the sales page"
                          }
                        },
                        "required": [
                          "type"
                        ],
                        "title": "InstagramPostSchema"
                      }
                    ]
                  },
                  "youtubePostDetails": {
                    "description": "Youtube Post Details",
                    "allOf": [
                      {
                        "type": "object",
                        "properties": {
                          "title": {
                            "type": "string",
                            "description": "Video title displayed on YouTube.\n\n**Max length:** 100 characters\n\n**Best Practices:**\n- Include relevant keywords\n- Be descriptive but concise\n- Avoid clickbait",
                            "example": "How to Build a Successful Marketing Strategy in 2024"
                          },
                          "privacyLevel": {
                            "type": "string",
                            "description": "Video visibility/privacy setting.\n\n**Available Values:**\n- `public` - Anyone can search and view\n- `unlisted` - Only people with the link can view\n- `private` - Only you can view",
                            "example": "public",
                            "enum": [
                              "private",
                              "public",
                              "unlisted"
                            ]
                          },
                          "type": {
                            "type": "string",
                            "description": "YouTube video format type.\n\n**Available Types:**\n- `video` - Standard YouTube video (landscape, any duration)\n- `short` - YouTube Shorts (vertical, up to 60 seconds)\n\n**Required field.**",
                            "example": "video",
                            "enum": [
                              "video",
                              "short"
                            ]
                          }
                        },
                        "required": [
                          "type"
                        ],
                        "title": "YoutubePostSchema"
                      }
                    ]
                  },
                  "locationId": {
                    "type": "string",
                    "description": "Location Id",
                    "example": "ve9EPM428h8vShlRW1KT"
                  }
                },
                "title": "QueueModifiedPostDTO"
              }
            ]
          },
          "newOrder": {
            "description": "New order value or position keyword (cyclic-aware). Accepts:\n- A number: explicit order value calculated by FE as midpoint between adjacent items\n- \"top\": place at cyclic top (first to be scheduled next)\n- \"bottom\": place at cyclic bottom (last to be scheduled)\n\nFor positions between items, FE calculates: Math.floor((prevItem.order + nextItem.order) / 2)",
            "example": "top",
            "oneOf": [
              {
                "type": "number"
              },
              {
                "type": "string"
              }
            ]
          },
          "variations": {
            "description": "Variations",
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "content": {
                  "type": "string",
                  "description": "The text content of the variation.",
                  "example": "Check out our latest blog post! #marketing #socialmedia"
                },
                "mentions": {
                  "description": "Platform-specific mentions within the content (e.g., @username references).",
                  "example": [
                    {
                      "platform": "instagram",
                      "username": "example_user",
                      "offset": 10,
                      "length": 12
                    }
                  ],
                  "type": "array",
                  "items": {
                    "type": "object"
                  }
                },
                "ogTags": {
                  "description": "Open Graph tags for link previews.",
                  "allOf": [
                    {
                      "type": "object",
                      "properties": {
                        "metaLink": {
                          "type": "object",
                          "description": "The canonical URL of the content for link preview.",
                          "example": "https://example.com/blog/post-title"
                        },
                        "metaImage": {
                          "type": "object",
                          "description": "URL of the image to display in link preview.",
                          "example": "https://example.com/images/preview.png"
                        },
                        "ogTitle": {
                          "type": "object",
                          "description": "Title to display in link preview.",
                          "example": "Check out our latest blog post!"
                        }
                      },
                      "title": "OgTagsInputDTO"
                    }
                  ]
                }
              },
              "title": "VariationInputDTO"
            }
          },
          "primaryImage": {
            "type": "string",
            "description": "Primary media URL (image)",
            "example": "http://example.com/media.png"
          }
        },
        "required": [
          "locationId"
        ],
        "title": "UpdateQueueItemDTO"
      },
      "WrappedUpdateQueueItemResponseDTO": {
        "type": "object",
        "properties": {
          "success": {
            "type": "boolean",
            "example": true
          },
          "statusCode": {
            "type": "number",
            "example": 200
          },
          "results": {
            "type": "object",
            "properties": {
              "message": {
                "type": "string",
                "example": "Queue item updated successfully",
                "description": "A message indicating the result of the operation."
              },
              "queueItem": {
                "description": "The updated queue item.",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "_id": {
                        "type": "string",
                        "description": "The unique identifier of the queue item.",
                        "example": "60af88475f1b2c001f5d5f4b"
                      },
                      "order": {
                        "type": "number",
                        "description": "The order of the item in the queue.",
                        "example": 1000
                      },
                      "variations": {
                        "description": "A list of content variations for the post.",
                        "type": "array",
                        "items": {
                          "type": "object",
                          "properties": {
                            "_id": {
                              "type": "string",
                              "description": "The ID of the variation.",
                              "example": "60af88475f1b2c001f5d5f4c"
                            },
                            "content": {
                              "type": "string",
                              "description": "The text content of the variation.",
                              "example": "Check out our latest blog post! #marketing #socialmedia"
                            },
                            "mentions": {
                              "description": "Platform-specific mentions within the content (e.g., @username references).",
                              "example": [
                                {
                                  "platform": "instagram",
                                  "username": "example_user",
                                  "offset": 10,
                                  "length": 12
                                }
                              ],
                              "type": "array",
                              "items": {
                                "type": "object"
                              }
                            },
                            "ogTags": {
                              "description": "Open Graph tags for link previews.",
                              "allOf": [
                                {
                                  "type": "object",
                                  "properties": {
                                    "metaLink": {
                                      "type": "object",
                                      "example": "https://example.com",
                                      "description": "The canonical URL of the content."
                                    },
                                    "metaImage": {
                                      "type": "object",
                                      "example": "https://example.com/image.png",
                                      "description": "URL of the content's primary image."
                                    },
                                    "ogTitle": {
                                      "type": "object",
                                      "example": "Example Title",
                                      "description": "The title of the content."
                                    }
                                  },
                                  "title": "OgTagsDTO"
                                }
                              ]
                            }
                          },
                          "title": "VariationDTO"
                        }
                      },
                      "primaryImage": {
                        "type": "string",
                        "description": "The primary image URL for the post.",
                        "example": "https://example.com/images/post-image.png"
                      },
                      "lastScheduledTime": {
                        "format": "date-time",
                        "type": "string",
                        "example": null,
                        "description": "Timestamp of the last scheduled post. Always null for a new queue.",
                        "nullable": true
                      },
                      "queueId": {
                        "type": "string",
                        "description": "The ID of the queue this post belongs to",
                        "example": "60af88475f1b2c001f5d5f4a"
                      },
                      "postId": {
                        "type": "string",
                        "description": "The ID of the original post, if any.",
                        "example": "60af88475f1b2c001f5d5f4d"
                      },
                      "modifiedPostPayload": {
                        "description": "The formatted post data modified from original post.",
                        "allOf": [
                          {
                            "type": "object",
                            "properties": {
                              "_id": {
                                "type": "string",
                                "example": "61bb16833b3f2791f9715be2",
                                "description": "MongoDB document ID of the post"
                              },
                              "source": {
                                "type": "string",
                                "description": "source must be one of the following values: composer, recurring, csv",
                                "enum": [
                                  "composer",
                                  "csv",
                                  "recurring",
                                  "review",
                                  "rss",
                                  "template-library",
                                  "category-queue",
                                  "native"
                                ],
                                "example": "composer"
                              },
                              "locationId": {
                                "type": "string",
                                "description": "Location Id",
                                "example": "ve9EPM428h8vShlRW1KT"
                              },
                              "displayDate": {
                                "format": "date-time",
                                "type": "string",
                                "example": "2023-08-02T00:00:00.000Z",
                                "description": "Display date for the post"
                              },
                              "createdAt": {
                                "format": "date-time",
                                "type": "string",
                                "example": "2023-08-02T00:00:00.000Z",
                                "description": "Date when the post was created"
                              },
                              "updatedAt": {
                                "format": "date-time",
                                "type": "string",
                                "example": "2023-08-02T00:00:00.000Z",
                                "description": "Date when the post was last updated"
                              },
                              "accountId": {
                                "type": "string",
                                "description": "Account Id",
                                "example": "w37swmmLbA02zgqKPpxITe"
                              },
                              "error": {
                                "type": "string",
                                "description": "Error",
                                "example": "Failed due to auth token"
                              },
                              "postId": {
                                "type": "string",
                                "example": "323534534435",
                                "description": "Platform-specific post identifier"
                              },
                              "publishedAt": {
                                "type": "string",
                                "example": "2021-06-22T05:32:49.463Z",
                                "description": "Date when the post was published"
                              },
                              "thumbnail": {
                                "type": "string",
                                "description": "Post-level cover image (thumbnail) URL.\n\nFor posts that contain a video, this is the resolved cover image used for the first video in `media[]`. It is set automatically from the `thumbnail` provided on the first video media item at create/edit time, or auto-generated from the video when one is not supplied. Per-item thumbnails inside `media[]` are not retained on the response — the primary cover image lives on this field.",
                                "example": "https://storage.googleapis.com/test/test/media/test.jpeg"
                              },
                              "accountIds": {
                                "description": "Account Ids",
                                "example": [
                                  "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
                                ],
                                "type": "array",
                                "items": {
                                  "type": "string"
                                }
                              },
                              "summary": {
                                "type": "string",
                                "example": "Sample Summary",
                                "description": "Content text of the post"
                              },
                              "media": {
                                "description": "Post Media Data \n The limitations of media as per the platforms is provided through the reference link in API description",
                                "type": "array",
                                "items": {
                                  "type": "object",
                                  "properties": {
                                    "url": {
                                      "type": "string",
                                      "description": "Public URL of the media file. Must be a valid, accessible HTTPS URL.",
                                      "example": "https://storage.googleapis.com/your-bucket/media/image.jpg"
                                    },
                                    "caption": {
                                      "type": "string",
                                      "description": "Alt text or caption for the media. Used for accessibility and SEO.",
                                      "example": "Team meeting discussing Q4 marketing strategy"
                                    },
                                    "originalUrl": {
                                      "type": "string",
                                      "description": "Original media URL before any processing (watermarking/optimization). Set automatically by the system.",
                                      "example": "https://storage.googleapis.com/test/test/media/original.jpeg"
                                    },
                                    "watermarkedUrl": {
                                      "type": "string",
                                      "description": "URL of the media after watermarking. Set automatically when watermark is applied.",
                                      "example": "https://storage.googleapis.com/test/test/media/watermarked.jpeg"
                                    },
                                    "type": {
                                      "type": "string",
                                      "description": "MIME type of the media file. See Platform Limitations Guide for platform-specific format support.",
                                      "example": "image/jpeg",
                                      "enum": [
                                        "image/jpeg",
                                        "image/jpg",
                                        "image/png",
                                        "image/gif",
                                        "video/mp4",
                                        "video/mov",
                                        "video/webm"
                                      ]
                                    },
                                    "thumbnail": {
                                      "type": "string",
                                      "description": "Cover image URL for a video media item.\n\n**Scope**\n- Applies to the **first video** in `media[]`. Values supplied on subsequent video items are ignored.\n- Has no effect on image-only media items.\n\n**Response behavior**\n- After the post is published, the resolved cover image is surfaced on the post-level `thumbnail` field of the response and is no longer echoed back inside `media[]`. This represents the post's primary cover image and the cover used for the first video.\n\n**Limitations**\n- Per-item thumbnails for multi-video posts are not supported. Each destination network exposes a single cover image per post for the leading video; this matches the behavior of the underlying social platform APIs.\n\n**Format**\n- Provide a publicly accessible JPEG or PNG URL. Animated formats and video URLs are not accepted.\n- Recommended: an image matching the orientation of your video and ≤ 2 MB.",
                                      "example": "https://storage.googleapis.com/test/test/media/test.jpeg"
                                    },
                                    "id": {
                                      "type": "string",
                                      "description": "Unique identifier for the media item. Used for tracking and referencing.",
                                      "example": "media_abc123xyz"
                                    },
                                    "optimizedUrl": {
                                      "type": "string",
                                      "description": "URL of the optimized/compressed media. Set automatically when media optimization is enabled.\n\n**Enable Optimization:** Set `mediaOptimization: true` in the post request.",
                                      "example": "https://storage.googleapis.com/your-bucket/media/optimized-image.jpg"
                                    },
                                    "optimizedType": {
                                      "type": "string",
                                      "description": "MIME type of the optimized media. May differ from original if format conversion occurred.",
                                      "example": "image/jpeg"
                                    },
                                    "isModified": {
                                      "type": "boolean",
                                      "description": "Flag indicating if the media was modified (watermarked, optimized, or processed).",
                                      "example": true
                                    },
                                    "altText": {
                                      "type": "string",
                                      "maxLength": 4086,
                                      "description": "Alt text for accessibility. Supported on Instagram, Threads, Pinterest, Bluesky, and LinkedIn image posts (ignored for video and other platforms). Auto-truncated per platform: Pinterest 500, Instagram/Threads 1000, Bluesky 2000, LinkedIn 4086 chars.",
                                      "example": "A sunset over the ocean with silhouetted palm trees"
                                    }
                                  },
                                  "required": [
                                    "url",
                                    "type"
                                  ],
                                  "title": "PostMediaSchema"
                                },
                                "example": [
                                  {
                                    "url": "https://example.com/image.jpg",
                                    "type": "image/jpeg",
                                    "caption": "Sample caption",
                                    "altText": "A sunset over the ocean with silhouetted palm trees"
                                  }
                                ]
                              },
                              "status": {
                                "type": "object",
                                "description": "Status must be one of the following values: in_progress, draft, failed, published, scheduled, in_review, notification_sent, deleted",
                                "example": "published"
                              },
                              "createdBy": {
                                "type": "string",
                                "example": "Lx1EI6YIgQYMQi0ytFXv",
                                "description": "User ID who created the post"
                              },
                              "type": {
                                "type": "object",
                                "description": "Post Type must be one of the following values: - post, story, reel",
                                "example": "post"
                              },
                              "tags": {
                                "description": "Tag Ids",
                                "example": [
                                  "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
                                ],
                                "type": "array",
                                "items": {
                                  "type": "string"
                                }
                              },
                              "ogTagsDetails": {
                                "description": "Og Tags Meta Data",
                                "allOf": [
                                  {
                                    "type": "object",
                                    "properties": {
                                      "metaImage": {
                                        "type": "string",
                                        "description": "Preview image URL for the shared link.\n\n**Best Practices:**\n- Use high-quality images (1200x630px recommended)\n- Ensure the image is publicly accessible\n\n**Auto-fetch:** Use the Get Metatags API to fetch OG data from a URL.",
                                        "example": "https://yoursite.com/images/og-image.jpg"
                                      },
                                      "metaLink": {
                                        "type": "string",
                                        "description": "URL of the webpage being shared. This is the destination when users click the link preview.",
                                        "example": "https://yoursite.com/blog/amazing-article"
                                      },
                                      "ogTitle": {
                                        "type": "string",
                                        "description": "Custom title for the link preview. Overrides the page's og:title meta tag.\n\n**Tip:** Keep titles concise (50-60 characters) for best display across platforms.",
                                        "example": "How to Double Your Social Media Engagement"
                                      },
                                      "ogDescription": {
                                        "type": "string",
                                        "description": "Custom description for the link preview. Overrides the page's og:description meta tag.\n\n**Tip:** Keep descriptions under 155 characters for optimal display.",
                                        "example": "Learn proven strategies to boost your social media engagement and grow your audience."
                                      }
                                    },
                                    "title": "OgTagsSchema"
                                  }
                                ],
                                "example": {
                                  "metaImage": "https://example.com/image.jpg",
                                  "metaLink": "https://www.yahoo.com/",
                                  "ogTitle": "Page Title",
                                  "ogDescription": "Page Description"
                                }
                              },
                              "postApprovalDetails": {
                                "description": "Post Approval Details",
                                "allOf": [
                                  {
                                    "type": "object",
                                    "properties": {
                                      "approver": {
                                        "type": "string",
                                        "description": "User ID of the designated approver.\n\n**Note:** The approver will receive a notification when a post is submitted for review.",
                                        "example": "iVrVJ2uoXNF0wzcBzgl5"
                                      },
                                      "requesterNote": {
                                        "type": "string",
                                        "description": "Note from the post creator to the approver explaining the post or requesting specific feedback.",
                                        "example": "Please review the messaging for our Q4 campaign launch. Let me know if the CTA needs adjustment."
                                      },
                                      "approverNote": {
                                        "type": "string",
                                        "description": "Note from the approver to the post creator with feedback or approval comments.",
                                        "example": "Approved! Great content. Consider adding more hashtags for visibility."
                                      },
                                      "approvalStatus": {
                                        "type": "string",
                                        "description": "Current approval status of the post.\n\n**Available Values:**\n- `pending` - Awaiting approver review\n- `approved` - Approved and ready for publishing\n- `rejected` - Rejected by approver (needs revision)\n- `not_required` - No approval workflow needed",
                                        "example": "pending",
                                        "enum": [
                                          "pending",
                                          "approved",
                                          "rejected",
                                          "not_required"
                                        ]
                                      },
                                      "approverUser": {
                                        "description": "Approver User Details",
                                        "allOf": [
                                          {
                                            "type": "object",
                                            "properties": {
                                              "id": {
                                                "type": "string",
                                                "description": "User Id",
                                                "example": "6284c43d519161e96cc09c13"
                                              },
                                              "title": {
                                                "type": "string",
                                                "description": "Title",
                                                "example": "Mr"
                                              },
                                              "firstName": {
                                                "type": "string",
                                                "description": "First name",
                                                "example": "Harry"
                                              },
                                              "lastName": {
                                                "type": "string",
                                                "description": "Last name",
                                                "example": "Spencer"
                                              },
                                              "profilePhoto": {
                                                "type": "string",
                                                "description": "Profile photo",
                                                "example": "https://storage.googleapis.com/user/kCrjKGHZQ2/profile/1dca8c-61c9-404d-a459-751fbcb.jpeg"
                                              },
                                              "phone": {
                                                "type": "string",
                                                "description": "Phone number",
                                                "example": "901111119"
                                              },
                                              "email": {
                                                "type": "string",
                                                "description": "Email Id",
                                                "example": "abc@xyc.com"
                                              }
                                            },
                                            "required": [
                                              "id",
                                              "title",
                                              "firstName",
                                              "lastName",
                                              "profilePhoto",
                                              "phone",
                                              "email"
                                            ],
                                            "title": "PostUserSchema"
                                          }
                                        ],
                                        "example": {
                                          "id": "6284c43d519161e96cc09c13",
                                          "title": "Mr",
                                          "firstName": "Harry",
                                          "lastName": "Spencer",
                                          "email": "abc@xyc.com"
                                        }
                                      }
                                    },
                                    "title": "FormatedApprovalDetails"
                                  }
                                ],
                                "example": {
                                  "approver": "iVrVJ2uoXNF0wzcBzgl5",
                                  "approvalStatus": "approved"
                                }
                              },
                              "tiktokPostDetails": {
                                "description": "Tiktok Post Details",
                                "allOf": [
                                  {
                                    "type": "object",
                                    "properties": {
                                      "privacyLevel": {
                                        "type": "string",
                                        "description": "Privacy level controlling who can view the video.\n\n**Available Values:**\n- `PUBLIC_TO_EVERYONE` - Anyone can view (default)\n- `MUTUAL_FOLLOW_FRIENDS` - Only mutual followers can view\n- `SELF_ONLY` - Only you can view (private)\n\n**Note:** If set to `SELF_ONLY`, `videoDisclosure` must be `false`.",
                                        "example": "PUBLIC_TO_EVERYONE",
                                        "enum": [
                                          "PUBLIC_TO_EVERYONE",
                                          "MUTUAL_FOLLOW_FRIENDS",
                                          "SELF_ONLY"
                                        ]
                                      },
                                      "promoteOtherBrand": {
                                        "type": "boolean",
                                        "description": "Indicates if the video promotes a third-party brand or product.\n\n**Required:** Must be `true` if `videoDisclosure` is enabled and you're promoting another brand.",
                                        "example": false
                                      },
                                      "enableComment": {
                                        "type": "boolean",
                                        "description": "Allow users to comment on the video. Default is determined by account settings.",
                                        "example": true
                                      },
                                      "enableDuet": {
                                        "type": "boolean",
                                        "description": "Allow users to create Duet videos with your content.\n\n**Duet:** Side-by-side video featuring your content and the creator's reaction/addition.",
                                        "example": true
                                      },
                                      "enableStitch": {
                                        "type": "boolean",
                                        "description": "Allow users to create Stitch videos with your content.\n\n**Stitch:** Clips up to 5 seconds of your video that creators can use in their own videos.",
                                        "example": true
                                      },
                                      "videoDisclosure": {
                                        "type": "boolean",
                                        "description": "Enable branded content disclosure. Required when video is promotional content.\n\n**Validations:**\n- Cannot be `true` if `privacyLevel` is `SELF_ONLY`\n- If enabled, at least one of `promoteYourBrand` or `promoteOtherBrand` must be `true`",
                                        "example": false
                                      },
                                      "promoteYourBrand": {
                                        "type": "boolean",
                                        "description": "Indicates if the video promotes your own brand or product.\n\n**Required:** Must be `true` if `videoDisclosure` is enabled and you're promoting your own brand.",
                                        "example": false
                                      }
                                    },
                                    "required": [
                                      "privacyLevel"
                                    ],
                                    "title": "TiktokPostSchema"
                                  }
                                ],
                                "example": {
                                  "privacyLevel": "PUBLIC_TO_EVERYONE",
                                  "enableComment": true
                                }
                              },
                              "gmbPostDetails": {
                                "description": "GMB Post Details",
                                "allOf": [
                                  {
                                    "type": "object",
                                    "properties": {
                                      "gmbEventType": {
                                        "type": "string",
                                        "description": "Google My Business post type.\n\n**Available Types:**\n- `STANDARD` - Regular update post (What's New)\n- `EVENT` - Event announcement with dates and title\n- `OFFER` - Promotional offer with coupon and redemption details\n\n**Required fields by type:**\n- STANDARD: None additional\n- EVENT: `title`, `startDate`, `endDate`\n- OFFER: `offerTitle`, `startDate`, `endDate`, `termsConditions`, `couponCode`, `redeemOnlineUrl`",
                                        "example": "STANDARD",
                                        "enum": [
                                          "STANDARD",
                                          "EVENT",
                                          "OFFER"
                                        ]
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Event title. Required when `gmbEventType` is `EVENT`.\n\n**Max length:** 58 characters",
                                        "example": "Summer Sale Event 2024"
                                      },
                                      "offerTitle": {
                                        "type": "string",
                                        "description": "Offer title. Required when `gmbEventType` is `OFFER`.",
                                        "example": "50% Off All Products"
                                      },
                                      "startDate": {
                                        "description": "Start date and time for EVENT or OFFER posts.\n\n**Required:** When `gmbEventType` is `EVENT` or `OFFER`.\n\n**Structure:**\n- `startDate`: { year, month, day }\n- `startTime`: { hours, minutes, seconds }",
                                        "allOf": [
                                          {
                                            "type": "object",
                                            "properties": {
                                              "startDate": {
                                                "description": "Start Date",
                                                "allOf": [
                                                  {
                                                    "type": "object",
                                                    "properties": {
                                                      "year": {
                                                        "type": "number",
                                                        "example": 2022,
                                                        "description": "Year component of the date"
                                                      },
                                                      "month": {
                                                        "type": "number",
                                                        "example": 1,
                                                        "description": "Month component of the date (1-12)"
                                                      },
                                                      "day": {
                                                        "type": "number",
                                                        "example": 1,
                                                        "description": "Day component of the date (1-31)"
                                                      }
                                                    },
                                                    "required": [
                                                      "year",
                                                      "month",
                                                      "day"
                                                    ],
                                                    "title": "DateSchema"
                                                  }
                                                ],
                                                "example": {
                                                  "year": 2024,
                                                  "month": 1,
                                                  "day": 15
                                                }
                                              },
                                              "startTime": {
                                                "description": "Start Time",
                                                "allOf": [
                                                  {
                                                    "type": "object",
                                                    "properties": {
                                                      "hours": {
                                                        "type": "number",
                                                        "example": 23,
                                                        "description": "Hour component of the time (0-23)"
                                                      },
                                                      "minutes": {
                                                        "type": "number",
                                                        "example": 56,
                                                        "description": "Minute component of the time (0-59)"
                                                      },
                                                      "seconds": {
                                                        "type": "number",
                                                        "example": 34,
                                                        "description": "Second component of the time (0-59)"
                                                      }
                                                    },
                                                    "required": [
                                                      "hours",
                                                      "minutes",
                                                      "seconds"
                                                    ],
                                                    "title": "TimeSchema"
                                                  }
                                                ],
                                                "example": {
                                                  "hours": 10,
                                                  "minutes": 30,
                                                  "seconds": 0
                                                }
                                              }
                                            },
                                            "title": "StartDateSchema"
                                          }
                                        ],
                                        "example": {
                                          "startDate": {
                                            "year": 2024,
                                            "month": 1,
                                            "day": 15
                                          },
                                          "startTime": {
                                            "hours": 10,
                                            "minutes": 0,
                                            "seconds": 0
                                          }
                                        }
                                      },
                                      "endDate": {
                                        "description": "End date and time for EVENT or OFFER posts.\n\n**Required:** When `gmbEventType` is `EVENT` or `OFFER`.\n**Validation:** Must be after `startDate`.\n\n**Structure:**\n- `endDate`: { year, month, day }\n- `endTime`: { hours, minutes, seconds }",
                                        "allOf": [
                                          {
                                            "type": "object",
                                            "properties": {
                                              "endDate": {
                                                "description": "End Date",
                                                "allOf": [
                                                  {
                                                    "type": "object",
                                                    "properties": {
                                                      "year": {
                                                        "type": "number",
                                                        "example": 2022,
                                                        "description": "Year component of the date"
                                                      },
                                                      "month": {
                                                        "type": "number",
                                                        "example": 1,
                                                        "description": "Month component of the date (1-12)"
                                                      },
                                                      "day": {
                                                        "type": "number",
                                                        "example": 1,
                                                        "description": "Day component of the date (1-31)"
                                                      }
                                                    },
                                                    "required": [
                                                      "year",
                                                      "month",
                                                      "day"
                                                    ],
                                                    "title": "DateSchema"
                                                  }
                                                ],
                                                "example": {
                                                  "year": 2024,
                                                  "month": 1,
                                                  "day": 20
                                                }
                                              },
                                              "endTime": {
                                                "description": "End Time",
                                                "allOf": [
                                                  {
                                                    "type": "object",
                                                    "properties": {
                                                      "hours": {
                                                        "type": "number",
                                                        "example": 23,
                                                        "description": "Hour component of the time (0-23)"
                                                      },
                                                      "minutes": {
                                                        "type": "number",
                                                        "example": 56,
                                                        "description": "Minute component of the time (0-59)"
                                                      },
                                                      "seconds": {
                                                        "type": "number",
                                                        "example": 34,
                                                        "description": "Second component of the time (0-59)"
                                                      }
                                                    },
                                                    "required": [
                                                      "hours",
                                                      "minutes",
                                                      "seconds"
                                                    ],
                                                    "title": "TimeSchema"
                                                  }
                                                ],
                                                "example": {
                                                  "hours": 18,
                                                  "minutes": 0,
                                                  "seconds": 0
                                                }
                                              }
                                            },
                                            "title": "EndDateSchema"
                                          }
                                        ],
                                        "example": {
                                          "endDate": {
                                            "year": 2024,
                                            "month": 1,
                                            "day": 20
                                          },
                                          "endTime": {
                                            "hours": 18,
                                            "minutes": 0,
                                            "seconds": 0
                                          }
                                        }
                                      },
                                      "termsConditions": {
                                        "type": "string",
                                        "description": "URL to terms and conditions page. Required for OFFER posts.",
                                        "example": "https://yoursite.com/terms-and-conditions"
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "Call-to-action URL. Required when `actionType` is set (except `none` and `call`).\n\n**Required for:** STANDARD and EVENT posts with actionType other than `none` or `call`.",
                                        "example": "https://yoursite.com/book-now"
                                      },
                                      "couponCode": {
                                        "type": "string",
                                        "description": "Promotional coupon code. Required for OFFER posts.",
                                        "example": "SAVE50"
                                      },
                                      "redeemOnlineUrl": {
                                        "type": "string",
                                        "description": "URL where customers can redeem the offer online. Required for OFFER posts.",
                                        "example": "https://yoursite.com/redeem-offer"
                                      },
                                      "actionType": {
                                        "type": "string",
                                        "description": "Call-to-action button type for the post.\n\n**Available Actions:**\n- `none` - No action button\n- `order` - Order online\n- `book` - Book appointment\n- `shop` - Shop now\n- `learn_more` - Learn more\n- `call` - Call now (no URL required)\n- `sign_up` - Sign up\n\n**Note:** All actions except `none` and `call` require a `url`.",
                                        "example": "book",
                                        "enum": [
                                          "none",
                                          "order",
                                          "book",
                                          "shop",
                                          "learn_more",
                                          "call",
                                          "sign_up"
                                        ]
                                      }
                                    },
                                    "required": [
                                      "gmbEventType"
                                    ],
                                    "title": "GMBPostSchema"
                                  }
                                ],
                                "example": {
                                  "gmbEventType": "STANDARD",
                                  "actionType": "BOOK"
                                }
                              },
                              "user": {
                                "description": "User",
                                "allOf": [
                                  {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "string",
                                        "description": "User Id",
                                        "example": "6284c43d519161e96cc09c13"
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Title",
                                        "example": "Mr"
                                      },
                                      "firstName": {
                                        "type": "string",
                                        "description": "First name",
                                        "example": "Harry"
                                      },
                                      "lastName": {
                                        "type": "string",
                                        "description": "Last name",
                                        "example": "Spencer"
                                      },
                                      "profilePhoto": {
                                        "type": "string",
                                        "description": "Profile photo",
                                        "example": "https://storage.googleapis.com/user/kCrjKGHZQ2/profile/1dca8c-61c9-404d-a459-751fbcb.jpeg"
                                      },
                                      "phone": {
                                        "type": "string",
                                        "description": "Phone number",
                                        "example": "901111119"
                                      },
                                      "email": {
                                        "type": "string",
                                        "description": "Email Id",
                                        "example": "abc@xyc.com"
                                      }
                                    },
                                    "required": [
                                      "id",
                                      "title",
                                      "firstName",
                                      "lastName",
                                      "profilePhoto",
                                      "phone",
                                      "email"
                                    ],
                                    "title": "PostUserSchema"
                                  }
                                ],
                                "example": {
                                  "id": "6284c43d519161e96cc09c13",
                                  "firstName": "Harry",
                                  "lastName": "Spencer",
                                  "email": "abc@xyc.com"
                                }
                              },
                              "linkedinPostDetails": {
                                "description": "Linkedin Post Details",
                                "allOf": [
                                  {
                                    "type": "object",
                                    "properties": {
                                      "pdfTitle": {
                                        "type": "string",
                                        "description": "Title for the PDF document carousel. Displayed as the document name on LinkedIn.\n\n**Max length:** 100 characters\n\n**Tip:** Use a descriptive title that explains the document content.",
                                        "example": "Q4 Marketing Strategy Presentation"
                                      },
                                      "postAsPdf": {
                                        "type": "boolean",
                                        "description": "Post images as a PDF document carousel.\n\n**Limits:**\n- Max 300 pages/images\n- Max PDF size: 100 MB",
                                        "example": true
                                      },
                                      "poll": {
                                        "description": "Publish a LinkedIn poll post.\n\n**Required fields when `poll` is supplied:**\n- `question` (max 140 characters)\n- `options`: 2 to 4 entries, each `text` ≤ 30 characters; option texts must be unique\n- `settings.duration`: one of `ONE_DAY`, `THREE_DAYS`, `SEVEN_DAYS`, `FOURTEEN_DAYS`\n\n**LinkedIn restrictions:**\n- Polls cannot be edited after publishing.\n- A poll post cannot include `media` or a meta-link preview.",
                                        "allOf": [
                                          {
                                            "type": "object",
                                            "properties": {
                                              "question": {
                                                "type": "string",
                                                "description": "Question for the poll. Max length: 140 characters.",
                                                "example": "What is your favorite color?",
                                                "maxLength": 140
                                              },
                                              "options": {
                                                "description": "Poll options. Minimum 2, maximum 4. Each option text max 30 characters. Option texts must be unique.",
                                                "minItems": 2,
                                                "maxItems": 4,
                                                "uniqueItems": true,
                                                "type": "array",
                                                "items": {
                                                  "type": "object",
                                                  "additionalProperties": false,
                                                  "properties": {
                                                    "text": {
                                                      "type": "string",
                                                      "description": "Text describing the option. Max length: 30 characters.",
                                                      "example": "Red",
                                                      "maxLength": 30
                                                    }
                                                  },
                                                  "required": [
                                                    "text"
                                                  ],
                                                  "title": "LinkedinPollOptionDto"
                                                }
                                              },
                                              "settings": {
                                                "description": "Poll settings (duration).",
                                                "allOf": [
                                                  {
                                                    "type": "object",
                                                    "properties": {
                                                      "duration": {
                                                        "type": "string",
                                                        "description": "Duration the poll stays open for votes.",
                                                        "enum": [
                                                          "ONE_DAY",
                                                          "THREE_DAYS",
                                                          "SEVEN_DAYS",
                                                          "FOURTEEN_DAYS"
                                                        ],
                                                        "example": "SEVEN_DAYS"
                                                      }
                                                    },
                                                    "required": [
                                                      "duration"
                                                    ],
                                                    "title": "LinkedinPollSettingsDto"
                                                  }
                                                ]
                                              }
                                            },
                                            "required": [
                                              "question",
                                              "options",
                                              "settings"
                                            ],
                                            "title": "LinkedinPollDto"
                                          }
                                        ]
                                      }
                                    },
                                    "required": [
                                      "pdfTitle",
                                      "postAsPdf"
                                    ],
                                    "title": "LinkedinPostSchema"
                                  }
                                ]
                              },
                              "pinterestPostDetails": {
                                "description": "Pinterest Post Details",
                                "allOf": [
                                  {
                                    "type": "object",
                                    "properties": {
                                      "title": {
                                        "type": "string",
                                        "description": "Pin title displayed on Pinterest.\n\n**Max length:** 100 characters\n\n**Best Practices:**\n- Include relevant keywords\n- Be descriptive and engaging",
                                        "example": "10 Easy Home Decor Ideas for 2024"
                                      },
                                      "link": {
                                        "type": "string",
                                        "description": "Destination URL for the pin. Users clicking the pin will be directed to this URL.\n\n**Max length:** 2048 characters\n\n**Best Practices:**\n- Use direct links to relevant content\n- Track with UTM parameters for analytics",
                                        "example": "https://yoursite.com/blog/home-decor-ideas"
                                      },
                                      "boardIds": {
                                        "type": "object",
                                        "deprecated": true,
                                        "description": "**DEPRECATED — use `pinterestBoards` instead.** Will be removed on July 31, 2026.\n\nLegacy mapping of Pinterest account OAuth IDs to a single board ID:\n`{ accountOAuthId: \"boardId\" }`\n\nFor multi-board posting, use `pinterestBoards`.",
                                        "additionalProperties": {
                                          "type": "string"
                                        },
                                        "example": {
                                          "6887d6de1d8175813d50dab8": "987654321098765432"
                                        }
                                      },
                                      "pinterestBoards": {
                                        "description": "Per-account Pinterest board selection. Each entry binds one connected Pinterest account to a list of boards on that account. Each board produces an independent child post tracked separately for success/failure. Capped at 25 boards per account.\n\nWhen supplied, this field takes precedence over the deprecated `boardIds` field.",
                                        "example": [
                                          {
                                            "accountId": "6887d6de1d8175813d50dab8",
                                            "boards": [
                                              "987654321098765432",
                                              "234567890123456789"
                                            ]
                                          },
                                          {
                                            "accountId": "682c7d1710a2fe3d805a3513",
                                            "boards": [
                                              "111222333444555666"
                                            ]
                                          }
                                        ],
                                        "type": "array",
                                        "items": {
                                          "type": "object",
                                          "description": "Per-account Pinterest board selection. Each entry binds one connected Pinterest account to a list of board IDs the pin should publish to. Each selected board produces an independent child post tracked separately for success/failure.",
                                          "properties": {
                                            "accountId": {
                                              "type": "string",
                                              "description": "Connected Pinterest account ID. Must match one of the accounts referenced in the post's `userIds`.",
                                              "example": "6887d6de1d8175813d50dab8"
                                            },
                                            "boards": {
                                              "type": "array",
                                              "description": "Pinterest board IDs to publish to on this account. Each board produces an independent child post. Capped at 25 boards per account.",
                                              "items": {
                                                "type": "string"
                                              },
                                              "minItems": 1,
                                              "maxItems": 25,
                                              "example": [
                                                "987654321098765432",
                                                "234567890123456789"
                                              ]
                                            }
                                          },
                                          "required": [
                                            "accountId",
                                            "boards"
                                          ],
                                          "title": "PinterestBoardSelection"
                                        }
                                      },
                                      "shortenedLinks": {
                                        "description": "Shortened links for the post (auto-generated).",
                                        "type": "array",
                                        "items": {
                                          "type": "string"
                                        }
                                      }
                                    },
                                    "title": "PinterestPostSchema"
                                  }
                                ]
                              },
                              "facebookPostDetails": {
                                "description": "Facebook Post Details",
                                "allOf": [
                                  {
                                    "type": "object",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "description": "Facebook post format type.\n\n**Available Types:**\n- `post` - Standard feed post (images, videos, text)\n- `story` - 24-hour temporary story\n- `reel` - Short-form vertical video\n\n**Restrictions:**\n- Reels: Require exactly 1 video, not supported on Groups\n- Stories: Captions not supported",
                                        "example": "post",
                                        "enum": [
                                          "post",
                                          "story",
                                          "reel"
                                        ]
                                      },
                                      "textFormatPresetId": {
                                        "type": "string",
                                        "description": "Facebook background preset ID for text-only feed posts. **Facebook `post` only** — not `story` or `reel`. Ignored when media is attached; `metaLink` is omitted on publish.\n\n**Validations** — request returns `400` if violated:\n- Must be a valid preset ID from the [Facebook text background preset reference](https://help.leadconnectorhq.com/support/solutions/articles/155000008005-facebook-text-background-posts-preset-reference). Empty strings, whitespace-only values, and `null` are rejected.\n- When set, `summary` must be 130 characters or fewer.",
                                        "example": "303063890126415"
                                      }
                                    },
                                    "required": [
                                      "type"
                                    ],
                                    "title": "FacebookPostSchema"
                                  }
                                ]
                              },
                              "instagramPostDetails": {
                                "description": "Instagram Post Details",
                                "allOf": [
                                  {
                                    "type": "object",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "description": "Instagram post format type.\n\n**Available Types:**\n- `post` - Standard feed post (images, videos, carousels)\n- `story` - 24-hour temporary story\n- `reel` - Short-form vertical video (up to 90 seconds)\n\n**Restrictions:**\n- Media is REQUIRED for all Instagram posts\n- Reels: Require exactly 1 video\n- Stories: Captions not supported, JPEG only for images",
                                        "example": "post",
                                        "enum": [
                                          "post",
                                          "story",
                                          "reel"
                                        ]
                                      },
                                      "collaborators": {
                                        "type": "object",
                                        "description": "Object mapping account IDs to arrays of associated usernames for collaboration. Only allowed for type \"post\" and \"reels\"",
                                        "example": {
                                          "accountId1": [
                                            "username1",
                                            "username2"
                                          ],
                                          "accountId2": [
                                            "username3",
                                            "username4"
                                          ]
                                        }
                                      },
                                      "showOnFeed": {
                                        "type": "boolean",
                                        "description": "Show Reel on profile grid/feed.\n\n**✅ Applies to:** Reels only\n\n- `true` - Reel appears on your profile grid\n- `false` - Reel only appears in Reels tab",
                                        "example": true
                                      },
                                      "publishViaPushNotification": {
                                        "type": "boolean",
                                        "description": "Send Instagram Story via Push  Notification instead of direct posting. Only applicable for Story type.",
                                        "example": true
                                      },
                                      "publisherNote": {
                                        "type": "string",
                                        "description": "Note to the publisher for manual posting guidance. Only used when publishViaPushNotification is true.",
                                        "example": "When publishing, add swipe up link to the landing page so that we can direct them to the sales page"
                                      }
                                    },
                                    "required": [
                                      "type"
                                    ],
                                    "title": "InstagramPostSchema"
                                  }
                                ]
                              },
                              "youtubePostDetails": {
                                "description": "Youtube Post Details",
                                "allOf": [
                                  {
                                    "type": "object",
                                    "properties": {
                                      "title": {
                                        "type": "string",
                                        "description": "Video title displayed on YouTube.\n\n**Max length:** 100 characters\n\n**Best Practices:**\n- Include relevant keywords\n- Be descriptive but concise\n- Avoid clickbait",
                                        "example": "How to Build a Successful Marketing Strategy in 2024"
                                      },
                                      "privacyLevel": {
                                        "type": "string",
                                        "description": "Video visibility/privacy setting.\n\n**Available Values:**\n- `public` - Anyone can search and view\n- `unlisted` - Only people with the link can view\n- `private` - Only you can view",
                                        "example": "public",
                                        "enum": [
                                          "private",
                                          "public",
                                          "unlisted"
                                        ]
                                      },
                                      "type": {
                                        "type": "string",
                                        "description": "YouTube video format type.\n\n**Available Types:**\n- `video` - Standard YouTube video (landscape, any duration)\n- `short` - YouTube Shorts (vertical, up to 60 seconds)\n\n**Required field.**",
                                        "example": "video",
                                        "enum": [
                                          "video",
                                          "short"
                                        ]
                                      }
                                    },
                                    "required": [
                                      "type"
                                    ],
                                    "title": "YoutubePostSchema"
                                  }
                                ]
                              },
                              "mediaOptimization": {
                                "type": "boolean",
                                "description": "Pass this parameter to optimize the image media",
                                "example": true
                              }
                            },
                            "required": [
                              "locationId",
                              "error",
                              "type"
                            ],
                            "title": "GetModifiedPayloadFormattedSchema"
                          }
                        ]
                      },
                      "parentPostId": {
                        "type": "string",
                        "description": "The ID of the parent post before splitting to individual social posts.",
                        "example": "60af88475f1b2c001f5d5f4e"
                      },
                      "errors": {
                        "example": [
                          "INVALID_USER_ID",
                          "PIXABAY_MEDIA"
                        ],
                        "description": "List of errors associated with the queue item. Possible values: INVALID_USER_ID, PIXABAY_MEDIA.",
                        "type": "array",
                        "items": {
                          "type": "string"
                        }
                      },
                      "currentVariation": {
                        "type": "number",
                        "description": "The index of the current variation being used for this post",
                        "example": 0
                      },
                      "createdAt": {
                        "type": "string",
                        "example": "2024-12-09T13:41:21.385Z",
                        "description": "Creation timestamp"
                      },
                      "updatedAt": {
                        "type": "string",
                        "example": "2024-12-09T13:41:21.385Z",
                        "description": "Last update timestamp"
                      },
                      "deleted": {
                        "type": "boolean",
                        "example": false,
                        "description": "Indicates if the item is deleted"
                      },
                      "locationId": {
                        "type": "string",
                        "example": "fvg1TXIiVxGcdOaL0riG",
                        "description": "Location ID"
                      }
                    },
                    "title": "CreatedQueueItemWithVariationsDTO"
                  }
                ]
              },
              "updatedSlots": {
                "description": "Updated slot information for items affected by reorder operation",
                "type": "array",
                "items": {
                  "type": "object",
                  "properties": {
                    "itemId": {
                      "type": "string",
                      "example": "60af88475f1b2c001f5d5f4b",
                      "description": "The ID of the queue item"
                    },
                    "scheduledDateTime": {
                      "format": "date-time",
                      "type": "string",
                      "example": "2023-10-15T10:00:00.000Z",
                      "description": "The updated scheduled date/time for this item",
                      "nullable": true
                    },
                    "isSkipped": {
                      "type": "boolean",
                      "example": false,
                      "description": "Indicates if this time slot is skipped"
                    }
                  },
                  "title": "UpdatedSlotInfoDTO"
                }
              },
              "totalPostsChanged": {
                "type": "number",
                "example": 5,
                "description": "Number of unique posts that had their slots changed"
              }
            },
            "title": "UpdateQueueItemResponseDTO"
          },
          "traceId": {
            "type": "string"
          }
        },
        "required": [
          "success",
          "statusCode",
          "results"
        ],
        "title": "WrappedUpdateQueueItemResponseDTO"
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
  "locationId": "609e126a1c4ae1001291e1b5",
  "sessionId": "60af88475f1b2c001f5d5f4b",
  "modifiedPostPayload": {
    "accountIds": [
      "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
    ],
    "summary": "Hello World",
    "media": [
      {
        "url": "https://example.com/image.jpg",
        "type": "image/jpeg",
        "caption": "Sample caption",
        "altText": "A sunset over the ocean with silhouetted palm trees"
      }
    ],
    "status": "scheduled",
    "scheduleDate": "2024-01-15T10:00:00Z",
    "selectedBestTime": "2024-01-15T10:00:00Z",
    "createdBy": "Lx1EI6YIgQYMQi0ytFXv",
    "followUpComment": "What do you think? Let us know in the comments!",
    "ogTagsDetails": {
      "metaImage": "https://example.com/image.jpg",
      "metaLink": "https://www.yahoo.com/",
      "ogTitle": "Page Title",
      "ogDescription": "Page Description"
    },
    "type": "post",
    "postApprovalDetails": {
      "approver": "iVrVJ2uoXNF0wzcBzgl5",
      "approvalStatus": "pending"
    },
    "scheduleTimeUpdated": true,
    "tags": [
      "65f151c99bc2bf3aaf970d72",
      "65f151c99bc2bf3aaf970d73"
    ],
    "categoryId": "65f151c99bc2bf3aaf970d72",
    "applyWatermark": true,
    "tiktokPostDetails": {
      "privacyLevel": "PUBLIC_TO_EVERYONE",
      "enableComment": true,
      "enableDuet": false
    },
    "gmbPostDetails": {
      "gmbEventType": "STANDARD",
      "actionType": "BOOK",
      "url": "https://example.com"
    },
    "userId": "sdfdsfdsfEWEsdfsdsW32dd",
    "linkedinPostDetails": {
      "pdfTitle": "Q4 Marketing Strategy Presentation",
      "postAsPdf": true,
      "poll": {
        "question": "What is your favorite color?",
        "options": [
          {
            "text": "Red"
          }
        ],
        "settings": {
          "duration": "SEVEN_DAYS"
        }
      }
    },
    "pinterestPostDetails": {
      "title": "10 Easy Home Decor Ideas for 2024",
      "link": "https://yoursite.com/blog/home-decor-ideas",
      "boardIds": {
        "6887d6de1d8175813d50dab8": "987654321098765432"
      },
      "pinterestBoards": [
        {
          "accountId": "6887d6de1d8175813d50dab8",
          "boards": [
            "987654321098765432",
            "234567890123456789"
          ]
        },
        {
          "accountId": "682c7d1710a2fe3d805a3513",
          "boards": [
            "111222333444555666"
          ]
        }
      ],
      "shortenedLinks": []
    },
    "facebookPostDetails": {
      "type": "post",
      "textFormatPresetId": "303063890126415"
    },
    "instagramPostDetails": {
      "type": "post",
      "collaborators": {
        "accountId1": [
          "username1",
          "username2"
        ],
        "accountId2": [
          "username3",
          "username4"
        ]
      },
      "showOnFeed": true,
      "publishViaPushNotification": true,
      "publisherNote": "When publishing, add swipe up link to the landing page so that we can direct them to the sales page"
    },
    "youtubePostDetails": {
      "title": "How to Build a Successful Marketing Strategy in 2024",
      "privacyLevel": "public",
      "type": "video"
    },
    "locationId": "ve9EPM428h8vShlRW1KT"
  },
  "newOrder": "top",
  "variations": [
    {
      "content": "Check out our latest blog post! #marketing #socialmedia",
      "mentions": [
        {
          "platform": "instagram",
          "username": "example_user",
          "offset": 10,
          "length": 12
        }
      ],
      "ogTags": {
        "metaLink": "https://example.com/blog/post-title",
        "metaImage": "https://example.com/images/preview.png",
        "ogTitle": "Check out our latest blog post!"
      }
    }
  ],
  "primaryImage": "http://example.com/media.png"
};

const response = await ghl.socialMediaPosting.updateAnItemInAQueue('<QUEUEID>', '<ITEMID>', body);
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

body = {
    "locationId": "609e126a1c4ae1001291e1b5",
    "sessionId": "60af88475f1b2c001f5d5f4b",
    "modifiedPostPayload": {
        "accountIds": [
            "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
        ],
        "summary": "Hello World",
        "media": [
            {
                "url": "https://example.com/image.jpg",
                "type": "image/jpeg",
                "caption": "Sample caption",
                "altText": "A sunset over the ocean with silhouetted palm trees"
            }
        ],
        "status": "scheduled",
        "scheduleDate": "2024-01-15T10:00:00Z",
        "selectedBestTime": "2024-01-15T10:00:00Z",
        "createdBy": "Lx1EI6YIgQYMQi0ytFXv",
        "followUpComment": "What do you think? Let us know in the comments!",
        "ogTagsDetails": {
            "metaImage": "https://example.com/image.jpg",
            "metaLink": "https://www.yahoo.com/",
            "ogTitle": "Page Title",
            "ogDescription": "Page Description"
        },
        "type": "post",
        "postApprovalDetails": {
            "approver": "iVrVJ2uoXNF0wzcBzgl5",
            "approvalStatus": "pending"
        },
        "scheduleTimeUpdated": true,
        "tags": [
            "65f151c99bc2bf3aaf970d72",
            "65f151c99bc2bf3aaf970d73"
        ],
        "categoryId": "65f151c99bc2bf3aaf970d72",
        "applyWatermark": true,
        "tiktokPostDetails": {
            "privacyLevel": "PUBLIC_TO_EVERYONE",
            "enableComment": true,
            "enableDuet": false
        },
        "gmbPostDetails": {
            "gmbEventType": "STANDARD",
            "actionType": "BOOK",
            "url": "https://example.com"
        },
        "userId": "sdfdsfdsfEWEsdfsdsW32dd",
        "linkedinPostDetails": {
            "pdfTitle": "Q4 Marketing Strategy Presentation",
            "postAsPdf": true,
            "poll": {
                "question": "What is your favorite color?",
                "options": [
                    {
                        "text": "Red"
                    }
                ],
                "settings": {
                    "duration": "SEVEN_DAYS"
                }
            }
        },
        "pinterestPostDetails": {
            "title": "10 Easy Home Decor Ideas for 2024",
            "link": "https://yoursite.com/blog/home-decor-ideas",
            "boardIds": {
                "6887d6de1d8175813d50dab8": "987654321098765432"
            },
            "pinterestBoards": [
                {
                    "accountId": "6887d6de1d8175813d50dab8",
                    "boards": [
                        "987654321098765432",
                        "234567890123456789"
                    ]
                },
                {
                    "accountId": "682c7d1710a2fe3d805a3513",
                    "boards": [
                        "111222333444555666"
                    ]
                }
            ],
            "shortenedLinks": []
        },
        "facebookPostDetails": {
            "type": "post",
            "textFormatPresetId": "303063890126415"
        },
        "instagramPostDetails": {
            "type": "post",
            "collaborators": {
                "accountId1": [
                    "username1",
                    "username2"
                ],
                "accountId2": [
                    "username3",
                    "username4"
                ]
            },
            "showOnFeed": true,
            "publishViaPushNotification": true,
            "publisherNote": "When publishing, add swipe up link to the landing page so that we can direct them to the sales page"
        },
        "youtubePostDetails": {
            "title": "How to Build a Successful Marketing Strategy in 2024",
            "privacyLevel": "public",
            "type": "video"
        },
        "locationId": "ve9EPM428h8vShlRW1KT"
    },
    "newOrder": "top",
    "variations": [
        {
            "content": "Check out our latest blog post! #marketing #socialmedia",
            "mentions": [
                {
                    "platform": "instagram",
                    "username": "example_user",
                    "offset": 10,
                    "length": 12
                }
            ],
            "ogTags": {
                "metaLink": "https://example.com/blog/post-title",
                "metaImage": "https://example.com/images/preview.png",
                "ogTitle": "Check out our latest blog post!"
            }
        }
    ],
    "primaryImage": "http://example.com/media.png"
}

response = await client.socialMediaPosting.update_an_item_in_a_queue('<QUEUEID>', '<ITEMID>', body=body)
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
    'locationId' => '609e126a1c4ae1001291e1b5',
    'sessionId' => '60af88475f1b2c001f5d5f4b',
    'modifiedPostPayload' => [
        'accountIds' => [
            'aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496'
        ],
        'summary' => 'Hello World',
        'media' => [
            [
                'url' => 'https://example.com/image.jpg',
                'type' => 'image/jpeg',
                'caption' => 'Sample caption',
                'altText' => 'A sunset over the ocean with silhouetted palm trees'
            ]
        ],
        'status' => 'scheduled',
        'scheduleDate' => '2024-01-15T10:00:00Z',
        'selectedBestTime' => '2024-01-15T10:00:00Z',
        'createdBy' => 'Lx1EI6YIgQYMQi0ytFXv',
        'followUpComment' => 'What do you think? Let us know in the comments!',
        'ogTagsDetails' => [
            'metaImage' => 'https://example.com/image.jpg',
            'metaLink' => 'https://www.yahoo.com/',
            'ogTitle' => 'Page Title',
            'ogDescription' => 'Page Description'
        ],
        'type' => 'post',
        'postApprovalDetails' => [
            'approver' => 'iVrVJ2uoXNF0wzcBzgl5',
            'approvalStatus' => 'pending'
        ],
        'scheduleTimeUpdated' => true,
        'tags' => [
            '65f151c99bc2bf3aaf970d72',
            '65f151c99bc2bf3aaf970d73'
        ],
        'categoryId' => '65f151c99bc2bf3aaf970d72',
        'applyWatermark' => true,
        'tiktokPostDetails' => [
            'privacyLevel' => 'PUBLIC_TO_EVERYONE',
            'enableComment' => true,
            'enableDuet' => false
        ],
        'gmbPostDetails' => [
            'gmbEventType' => 'STANDARD',
            'actionType' => 'BOOK',
            'url' => 'https://example.com'
        ],
        'userId' => 'sdfdsfdsfEWEsdfsdsW32dd',
        'linkedinPostDetails' => [
            'pdfTitle' => 'Q4 Marketing Strategy Presentation',
            'postAsPdf' => true,
            'poll' => [
                'question' => 'What is your favorite color?',
                'options' => [
                    [
                        'text' => 'Red'
                    ]
                ],
                'settings' => [
                    'duration' => 'SEVEN_DAYS'
                ]
            ]
        ],
        'pinterestPostDetails' => [
            'title' => '10 Easy Home Decor Ideas for 2024',
            'link' => 'https://yoursite.com/blog/home-decor-ideas',
            'boardIds' => [
                '6887d6de1d8175813d50dab8' => '987654321098765432'
            ],
            'pinterestBoards' => [
                [
                    'accountId' => '6887d6de1d8175813d50dab8',
                    'boards' => [
                        '987654321098765432',
                        '234567890123456789'
                    ]
                ],
                [
                    'accountId' => '682c7d1710a2fe3d805a3513',
                    'boards' => [
                        '111222333444555666'
                    ]
                ]
            ],
            'shortenedLinks' => []
        ],
        'facebookPostDetails' => [
            'type' => 'post',
            'textFormatPresetId' => '303063890126415'
        ],
        'instagramPostDetails' => [
            'type' => 'post',
            'collaborators' => [
                'accountId1' => [
                    'username1',
                    'username2'
                ],
                'accountId2' => [
                    'username3',
                    'username4'
                ]
            ],
            'showOnFeed' => true,
            'publishViaPushNotification' => true,
            'publisherNote' => 'When publishing, add swipe up link to the landing page so that we can direct them to the sales page'
        ],
        'youtubePostDetails' => [
            'title' => 'How to Build a Successful Marketing Strategy in 2024',
            'privacyLevel' => 'public',
            'type' => 'video'
        ],
        'locationId' => 've9EPM428h8vShlRW1KT'
    ],
    'newOrder' => 'top',
    'variations' => [
        [
            'content' => 'Check out our latest blog post! #marketing #socialmedia',
            'mentions' => [
                [
                    'platform' => 'instagram',
                    'username' => 'example_user',
                    'offset' => 10,
                    'length' => 12
                ]
            ],
            'ogTags' => [
                'metaLink' => 'https://example.com/blog/post-title',
                'metaImage' => 'https://example.com/images/preview.png',
                'ogTitle' => 'Check out our latest blog post!'
            ]
        ]
    ],
    'primaryImage' => 'http://example.com/media.png'
];

$response = $ghl->socialMediaPosting->updateAnItemInAQueue('<QUEUEID>', '<ITEMID>', $body);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X PUT 'https://services.leadconnectorhq.com/social-media-posting/category/queues/<queueId>/items/<itemId>' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "locationId": "609e126a1c4ae1001291e1b5",
  "sessionId": "60af88475f1b2c001f5d5f4b",
  "modifiedPostPayload": {
    "accountIds": [
      "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
    ],
    "summary": "Hello World",
    "media": [
      {
        "url": "https://example.com/image.jpg",
        "type": "image/jpeg",
        "caption": "Sample caption",
        "altText": "A sunset over the ocean with silhouetted palm trees"
      }
    ],
    "status": "scheduled",
    "scheduleDate": "2024-01-15T10:00:00Z",
    "selectedBestTime": "2024-01-15T10:00:00Z",
    "createdBy": "Lx1EI6YIgQYMQi0ytFXv",
    "followUpComment": "What do you think? Let us know in the comments!",
    "ogTagsDetails": {
      "metaImage": "https://example.com/image.jpg",
      "metaLink": "https://www.yahoo.com/",
      "ogTitle": "Page Title",
      "ogDescription": "Page Description"
    },
    "type": "post",
    "postApprovalDetails": {
      "approver": "iVrVJ2uoXNF0wzcBzgl5",
      "approvalStatus": "pending"
    },
    "scheduleTimeUpdated": true,
    "tags": [
      "65f151c99bc2bf3aaf970d72",
      "65f151c99bc2bf3aaf970d73"
    ],
    "categoryId": "65f151c99bc2bf3aaf970d72",
    "applyWatermark": true,
    "tiktokPostDetails": {
      "privacyLevel": "PUBLIC_TO_EVERYONE",
      "enableComment": true,
      "enableDuet": false
    },
    "gmbPostDetails": {
      "gmbEventType": "STANDARD",
      "actionType": "BOOK",
      "url": "https://example.com"
    },
    "userId": "sdfdsfdsfEWEsdfsdsW32dd",
    "linkedinPostDetails": {
      "pdfTitle": "Q4 Marketing Strategy Presentation",
      "postAsPdf": true,
      "poll": {
        "question": "What is your favorite color?",
        "options": [
          {
            "text": "Red"
          }
        ],
        "settings": {
          "duration": "SEVEN_DAYS"
        }
      }
    },
    "pinterestPostDetails": {
      "title": "10 Easy Home Decor Ideas for 2024",
      "link": "https://yoursite.com/blog/home-decor-ideas",
      "boardIds": {
        "6887d6de1d8175813d50dab8": "987654321098765432"
      },
      "pinterestBoards": [
        {
          "accountId": "6887d6de1d8175813d50dab8",
          "boards": [
            "987654321098765432",
            "234567890123456789"
          ]
        },
        {
          "accountId": "682c7d1710a2fe3d805a3513",
          "boards": [
            "111222333444555666"
          ]
        }
      ],
      "shortenedLinks": []
    },
    "facebookPostDetails": {
      "type": "post",
      "textFormatPresetId": "303063890126415"
    },
    "instagramPostDetails": {
      "type": "post",
      "collaborators": {
        "accountId1": [
          "username1",
          "username2"
        ],
        "accountId2": [
          "username3",
          "username4"
        ]
      },
      "showOnFeed": true,
      "publishViaPushNotification": true,
      "publisherNote": "When publishing, add swipe up link to the landing page so that we can direct them to the sales page"
    },
    "youtubePostDetails": {
      "title": "How to Build a Successful Marketing Strategy in 2024",
      "privacyLevel": "public",
      "type": "video"
    },
    "locationId": "ve9EPM428h8vShlRW1KT"
  },
  "newOrder": "top",
  "variations": [
    {
      "content": "Check out our latest blog post! #marketing #socialmedia",
      "mentions": [
        {
          "platform": "instagram",
          "username": "example_user",
          "offset": 10,
          "length": 12
        }
      ],
      "ogTags": {
        "metaLink": "https://example.com/blog/post-title",
        "metaImage": "https://example.com/images/preview.png",
        "ogTitle": "Check out our latest blog post!"
      }
    }
  ],
  "primaryImage": "http://example.com/media.png"
}'
```

**Node.js**

```javascript
const options = {
  method: 'PUT',
  headers: {
    Authorization: 'Bearer <TOKEN>',
    Version: 'v3',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
      "locationId": "609e126a1c4ae1001291e1b5",
      "sessionId": "60af88475f1b2c001f5d5f4b",
      "modifiedPostPayload": {
        "accountIds": [
          "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
        ],
        "summary": "Hello World",
        "media": [
          {
            "url": "https://example.com/image.jpg",
            "type": "image/jpeg",
            "caption": "Sample caption",
            "altText": "A sunset over the ocean with silhouetted palm trees"
          }
        ],
        "status": "scheduled",
        "scheduleDate": "2024-01-15T10:00:00Z",
        "selectedBestTime": "2024-01-15T10:00:00Z",
        "createdBy": "Lx1EI6YIgQYMQi0ytFXv",
        "followUpComment": "What do you think? Let us know in the comments!",
        "ogTagsDetails": {
          "metaImage": "https://example.com/image.jpg",
          "metaLink": "https://www.yahoo.com/",
          "ogTitle": "Page Title",
          "ogDescription": "Page Description"
        },
        "type": "post",
        "postApprovalDetails": {
          "approver": "iVrVJ2uoXNF0wzcBzgl5",
          "approvalStatus": "pending"
        },
        "scheduleTimeUpdated": true,
        "tags": [
          "65f151c99bc2bf3aaf970d72",
          "65f151c99bc2bf3aaf970d73"
        ],
        "categoryId": "65f151c99bc2bf3aaf970d72",
        "applyWatermark": true,
        "tiktokPostDetails": {
          "privacyLevel": "PUBLIC_TO_EVERYONE",
          "enableComment": true,
          "enableDuet": false
        },
        "gmbPostDetails": {
          "gmbEventType": "STANDARD",
          "actionType": "BOOK",
          "url": "https://example.com"
        },
        "userId": "sdfdsfdsfEWEsdfsdsW32dd",
        "linkedinPostDetails": {
          "pdfTitle": "Q4 Marketing Strategy Presentation",
          "postAsPdf": true,
          "poll": {
            "question": "What is your favorite color?",
            "options": [
              {
                "text": "Red"
              }
            ],
            "settings": {
              "duration": "SEVEN_DAYS"
            }
          }
        },
        "pinterestPostDetails": {
          "title": "10 Easy Home Decor Ideas for 2024",
          "link": "https://yoursite.com/blog/home-decor-ideas",
          "boardIds": {
            "6887d6de1d8175813d50dab8": "987654321098765432"
          },
          "pinterestBoards": [
            {
              "accountId": "6887d6de1d8175813d50dab8",
              "boards": [
                "987654321098765432",
                "234567890123456789"
              ]
            },
            {
              "accountId": "682c7d1710a2fe3d805a3513",
              "boards": [
                "111222333444555666"
              ]
            }
          ],
          "shortenedLinks": []
        },
        "facebookPostDetails": {
          "type": "post",
          "textFormatPresetId": "303063890126415"
        },
        "instagramPostDetails": {
          "type": "post",
          "collaborators": {
            "accountId1": [
              "username1",
              "username2"
            ],
            "accountId2": [
              "username3",
              "username4"
            ]
          },
          "showOnFeed": true,
          "publishViaPushNotification": true,
          "publisherNote": "When publishing, add swipe up link to the landing page so that we can direct them to the sales page"
        },
        "youtubePostDetails": {
          "title": "How to Build a Successful Marketing Strategy in 2024",
          "privacyLevel": "public",
          "type": "video"
        },
        "locationId": "ve9EPM428h8vShlRW1KT"
      },
      "newOrder": "top",
      "variations": [
        {
          "content": "Check out our latest blog post! #marketing #socialmedia",
          "mentions": [
            {
              "platform": "instagram",
              "username": "example_user",
              "offset": 10,
              "length": 12
            }
          ],
          "ogTags": {
            "metaLink": "https://example.com/blog/post-title",
            "metaImage": "https://example.com/images/preview.png",
            "ogTitle": "Check out our latest blog post!"
          }
        }
      ],
      "primaryImage": "http://example.com/media.png"
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/social-media-posting/category/queues/<queueId>/items/<itemId>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/social-media-posting/category/queues/{queueId}/items/{itemId}"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

payload = {
    "locationId": "609e126a1c4ae1001291e1b5",
    "sessionId": "60af88475f1b2c001f5d5f4b",
    "modifiedPostPayload": {
        "accountIds": [
            "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
        ],
        "summary": "Hello World",
        "media": [
            {
                "url": "https://example.com/image.jpg",
                "type": "image/jpeg",
                "caption": "Sample caption",
                "altText": "A sunset over the ocean with silhouetted palm trees"
            }
        ],
        "status": "scheduled",
        "scheduleDate": "2024-01-15T10:00:00Z",
        "selectedBestTime": "2024-01-15T10:00:00Z",
        "createdBy": "Lx1EI6YIgQYMQi0ytFXv",
        "followUpComment": "What do you think? Let us know in the comments!",
        "ogTagsDetails": {
            "metaImage": "https://example.com/image.jpg",
            "metaLink": "https://www.yahoo.com/",
            "ogTitle": "Page Title",
            "ogDescription": "Page Description"
        },
        "type": "post",
        "postApprovalDetails": {
            "approver": "iVrVJ2uoXNF0wzcBzgl5",
            "approvalStatus": "pending"
        },
        "scheduleTimeUpdated": true,
        "tags": [
            "65f151c99bc2bf3aaf970d72",
            "65f151c99bc2bf3aaf970d73"
        ],
        "categoryId": "65f151c99bc2bf3aaf970d72",
        "applyWatermark": true,
        "tiktokPostDetails": {
            "privacyLevel": "PUBLIC_TO_EVERYONE",
            "enableComment": true,
            "enableDuet": false
        },
        "gmbPostDetails": {
            "gmbEventType": "STANDARD",
            "actionType": "BOOK",
            "url": "https://example.com"
        },
        "userId": "sdfdsfdsfEWEsdfsdsW32dd",
        "linkedinPostDetails": {
            "pdfTitle": "Q4 Marketing Strategy Presentation",
            "postAsPdf": true,
            "poll": {
                "question": "What is your favorite color?",
                "options": [
                    {
                        "text": "Red"
                    }
                ],
                "settings": {
                    "duration": "SEVEN_DAYS"
                }
            }
        },
        "pinterestPostDetails": {
            "title": "10 Easy Home Decor Ideas for 2024",
            "link": "https://yoursite.com/blog/home-decor-ideas",
            "boardIds": {
                "6887d6de1d8175813d50dab8": "987654321098765432"
            },
            "pinterestBoards": [
                {
                    "accountId": "6887d6de1d8175813d50dab8",
                    "boards": [
                        "987654321098765432",
                        "234567890123456789"
                    ]
                },
                {
                    "accountId": "682c7d1710a2fe3d805a3513",
                    "boards": [
                        "111222333444555666"
                    ]
                }
            ],
            "shortenedLinks": []
        },
        "facebookPostDetails": {
            "type": "post",
            "textFormatPresetId": "303063890126415"
        },
        "instagramPostDetails": {
            "type": "post",
            "collaborators": {
                "accountId1": [
                    "username1",
                    "username2"
                ],
                "accountId2": [
                    "username3",
                    "username4"
                ]
            },
            "showOnFeed": true,
            "publishViaPushNotification": true,
            "publisherNote": "When publishing, add swipe up link to the landing page so that we can direct them to the sales page"
        },
        "youtubePostDetails": {
            "title": "How to Build a Successful Marketing Strategy in 2024",
            "privacyLevel": "public",
            "type": "video"
        },
        "locationId": "ve9EPM428h8vShlRW1KT"
    },
    "newOrder": "top",
    "variations": [
        {
            "content": "Check out our latest blog post! #marketing #socialmedia",
            "mentions": [
                {
                    "platform": "instagram",
                    "username": "example_user",
                    "offset": 10,
                    "length": 12
                }
            ],
            "ogTags": {
                "metaLink": "https://example.com/blog/post-title",
                "metaImage": "https://example.com/images/preview.png",
                "ogTitle": "Check out our latest blog post!"
            }
        }
    ],
    "primaryImage": "http://example.com/media.png"
}

response = requests.put(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/social-media-posting/category/queues/<queueId>/items/<itemId>',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'PUT',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "locationId": "609e126a1c4ae1001291e1b5",
  "sessionId": "60af88475f1b2c001f5d5f4b",
  "modifiedPostPayload": {
    "accountIds": [
      "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
    ],
    "summary": "Hello World",
    "media": [
      {
        "url": "https://example.com/image.jpg",
        "type": "image/jpeg",
        "caption": "Sample caption",
        "altText": "A sunset over the ocean with silhouetted palm trees"
      }
    ],
    "status": "scheduled",
    "scheduleDate": "2024-01-15T10:00:00Z",
    "selectedBestTime": "2024-01-15T10:00:00Z",
    "createdBy": "Lx1EI6YIgQYMQi0ytFXv",
    "followUpComment": "What do you think? Let us know in the comments!",
    "ogTagsDetails": {
      "metaImage": "https://example.com/image.jpg",
      "metaLink": "https://www.yahoo.com/",
      "ogTitle": "Page Title",
      "ogDescription": "Page Description"
    },
    "type": "post",
    "postApprovalDetails": {
      "approver": "iVrVJ2uoXNF0wzcBzgl5",
      "approvalStatus": "pending"
    },
    "scheduleTimeUpdated": true,
    "tags": [
      "65f151c99bc2bf3aaf970d72",
      "65f151c99bc2bf3aaf970d73"
    ],
    "categoryId": "65f151c99bc2bf3aaf970d72",
    "applyWatermark": true,
    "tiktokPostDetails": {
      "privacyLevel": "PUBLIC_TO_EVERYONE",
      "enableComment": true,
      "enableDuet": false
    },
    "gmbPostDetails": {
      "gmbEventType": "STANDARD",
      "actionType": "BOOK",
      "url": "https://example.com"
    },
    "userId": "sdfdsfdsfEWEsdfsdsW32dd",
    "linkedinPostDetails": {
      "pdfTitle": "Q4 Marketing Strategy Presentation",
      "postAsPdf": true,
      "poll": {
        "question": "What is your favorite color?",
        "options": [
          {
            "text": "Red"
          }
        ],
        "settings": {
          "duration": "SEVEN_DAYS"
        }
      }
    },
    "pinterestPostDetails": {
      "title": "10 Easy Home Decor Ideas for 2024",
      "link": "https://yoursite.com/blog/home-decor-ideas",
      "boardIds": {
        "6887d6de1d8175813d50dab8": "987654321098765432"
      },
      "pinterestBoards": [
        {
          "accountId": "6887d6de1d8175813d50dab8",
          "boards": [
            "987654321098765432",
            "234567890123456789"
          ]
        },
        {
          "accountId": "682c7d1710a2fe3d805a3513",
          "boards": [
            "111222333444555666"
          ]
        }
      ],
      "shortenedLinks": []
    },
    "facebookPostDetails": {
      "type": "post",
      "textFormatPresetId": "303063890126415"
    },
    "instagramPostDetails": {
      "type": "post",
      "collaborators": {
        "accountId1": [
          "username1",
          "username2"
        ],
        "accountId2": [
          "username3",
          "username4"
        ]
      },
      "showOnFeed": true,
      "publishViaPushNotification": true,
      "publisherNote": "When publishing, add swipe up link to the landing page so that we can direct them to the sales page"
    },
    "youtubePostDetails": {
      "title": "How to Build a Successful Marketing Strategy in 2024",
      "privacyLevel": "public",
      "type": "video"
    },
    "locationId": "ve9EPM428h8vShlRW1KT"
  },
  "newOrder": "top",
  "variations": [
    {
      "content": "Check out our latest blog post! #marketing #socialmedia",
      "mentions": [
        {
          "platform": "instagram",
          "username": "example_user",
          "offset": 10,
          "length": 12
        }
      ],
      "ogTags": {
        "metaLink": "https://example.com/blog/post-title",
        "metaImage": "https://example.com/images/preview.png",
        "ogTitle": "Check out our latest blog post!"
      }
    }
  ],
  "primaryImage": "http://example.com/media.png"
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .put("https://services.leadconnectorhq.com/social-media-posting/category/queues/<queueId>/items/<itemId>")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"locationId\":\"609e126a1c4ae1001291e1b5\",\"sessionId\":\"60af88475f1b2c001f5d5f4b\",\"modifiedPostPayload\":{\"accountIds\":[\"aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496\"],\"summary\":\"Hello World\",\"media\":[{\"url\":\"https://example.com/image.jpg\",\"type\":\"image/jpeg\",\"caption\":\"Sample caption\",\"altText\":\"A sunset over the ocean with silhouetted palm trees\"}],\"status\":\"scheduled\",\"scheduleDate\":\"2024-01-15T10:00:00Z\",\"selectedBestTime\":\"2024-01-15T10:00:00Z\",\"createdBy\":\"Lx1EI6YIgQYMQi0ytFXv\",\"followUpComment\":\"What do you think? Let us know in the comments!\",\"ogTagsDetails\":{\"metaImage\":\"https://example.com/image.jpg\",\"metaLink\":\"https://www.yahoo.com/\",\"ogTitle\":\"Page Title\",\"ogDescription\":\"Page Description\"},\"type\":\"post\",\"postApprovalDetails\":{\"approver\":\"iVrVJ2uoXNF0wzcBzgl5\",\"approvalStatus\":\"pending\"},\"scheduleTimeUpdated\":true,\"tags\":[\"65f151c99bc2bf3aaf970d72\",\"65f151c99bc2bf3aaf970d73\"],\"categoryId\":\"65f151c99bc2bf3aaf970d72\",\"applyWatermark\":true,\"tiktokPostDetails\":{\"privacyLevel\":\"PUBLIC_TO_EVERYONE\",\"enableComment\":true,\"enableDuet\":false},\"gmbPostDetails\":{\"gmbEventType\":\"STANDARD\",\"actionType\":\"BOOK\",\"url\":\"https://example.com\"},\"userId\":\"sdfdsfdsfEWEsdfsdsW32dd\",\"linkedinPostDetails\":{\"pdfTitle\":\"Q4 Marketing Strategy Presentation\",\"postAsPdf\":true,\"poll\":{\"question\":\"What is your favorite color?\",\"options\":[{\"text\":\"Red\"}],\"settings\":{\"duration\":\"SEVEN_DAYS\"}}},\"pinterestPostDetails\":{\"title\":\"10 Easy Home Decor Ideas for 2024\",\"link\":\"https://yoursite.com/blog/home-decor-ideas\",\"boardIds\":{\"6887d6de1d8175813d50dab8\":\"987654321098765432\"},\"pinterestBoards\":[{\"accountId\":\"6887d6de1d8175813d50dab8\",\"boards\":[\"987654321098765432\",\"234567890123456789\"]},{\"accountId\":\"682c7d1710a2fe3d805a3513\",\"boards\":[\"111222333444555666\"]}],\"shortenedLinks\":[]},\"facebookPostDetails\":{\"type\":\"post\",\"textFormatPresetId\":\"303063890126415\"},\"instagramPostDetails\":{\"type\":\"post\",\"collaborators\":{\"accountId1\":[\"username1\",\"username2\"],\"accountId2\":[\"username3\",\"username4\"]},\"showOnFeed\":true,\"publishViaPushNotification\":true,\"publisherNote\":\"When publishing, add swipe up link to the landing page so that we can direct them to the sales page\"},\"youtubePostDetails\":{\"title\":\"How to Build a Successful Marketing Strategy in 2024\",\"privacyLevel\":\"public\",\"type\":\"video\"},\"locationId\":\"ve9EPM428h8vShlRW1KT\"},\"newOrder\":\"top\",\"variations\":[{\"content\":\"Check out our latest blog post! #marketing #socialmedia\",\"mentions\":[{\"platform\":\"instagram\",\"username\":\"example_user\",\"offset\":10,\"length\":12}],\"ogTags\":{\"metaLink\":\"https://example.com/blog/post-title\",\"metaImage\":\"https://example.com/images/preview.png\",\"ogTitle\":\"Check out our latest blog post!\"}}],\"primaryImage\":\"http://example.com/media.png\"}")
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
  url := "https://services.leadconnectorhq.com/social-media-posting/category/queues/<queueId>/items/<itemId>"
  payload := strings.NewReader(`{
  "locationId": "609e126a1c4ae1001291e1b5",
  "sessionId": "60af88475f1b2c001f5d5f4b",
  "modifiedPostPayload": {
    "accountIds": [
      "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
    ],
    "summary": "Hello World",
    "media": [
      {
        "url": "https://example.com/image.jpg",
        "type": "image/jpeg",
        "caption": "Sample caption",
        "altText": "A sunset over the ocean with silhouetted palm trees"
      }
    ],
    "status": "scheduled",
    "scheduleDate": "2024-01-15T10:00:00Z",
    "selectedBestTime": "2024-01-15T10:00:00Z",
    "createdBy": "Lx1EI6YIgQYMQi0ytFXv",
    "followUpComment": "What do you think? Let us know in the comments!",
    "ogTagsDetails": {
      "metaImage": "https://example.com/image.jpg",
      "metaLink": "https://www.yahoo.com/",
      "ogTitle": "Page Title",
      "ogDescription": "Page Description"
    },
    "type": "post",
    "postApprovalDetails": {
      "approver": "iVrVJ2uoXNF0wzcBzgl5",
      "approvalStatus": "pending"
    },
    "scheduleTimeUpdated": true,
    "tags": [
      "65f151c99bc2bf3aaf970d72",
      "65f151c99bc2bf3aaf970d73"
    ],
    "categoryId": "65f151c99bc2bf3aaf970d72",
    "applyWatermark": true,
    "tiktokPostDetails": {
      "privacyLevel": "PUBLIC_TO_EVERYONE",
      "enableComment": true,
      "enableDuet": false
    },
    "gmbPostDetails": {
      "gmbEventType": "STANDARD",
      "actionType": "BOOK",
      "url": "https://example.com"
    },
    "userId": "sdfdsfdsfEWEsdfsdsW32dd",
    "linkedinPostDetails": {
      "pdfTitle": "Q4 Marketing Strategy Presentation",
      "postAsPdf": true,
      "poll": {
        "question": "What is your favorite color?",
        "options": [
          {
            "text": "Red"
          }
        ],
        "settings": {
          "duration": "SEVEN_DAYS"
        }
      }
    },
    "pinterestPostDetails": {
      "title": "10 Easy Home Decor Ideas for 2024",
      "link": "https://yoursite.com/blog/home-decor-ideas",
      "boardIds": {
        "6887d6de1d8175813d50dab8": "987654321098765432"
      },
      "pinterestBoards": [
        {
          "accountId": "6887d6de1d8175813d50dab8",
          "boards": [
            "987654321098765432",
            "234567890123456789"
          ]
        },
        {
          "accountId": "682c7d1710a2fe3d805a3513",
          "boards": [
            "111222333444555666"
          ]
        }
      ],
      "shortenedLinks": []
    },
    "facebookPostDetails": {
      "type": "post",
      "textFormatPresetId": "303063890126415"
    },
    "instagramPostDetails": {
      "type": "post",
      "collaborators": {
        "accountId1": [
          "username1",
          "username2"
        ],
        "accountId2": [
          "username3",
          "username4"
        ]
      },
      "showOnFeed": true,
      "publishViaPushNotification": true,
      "publisherNote": "When publishing, add swipe up link to the landing page so that we can direct them to the sales page"
    },
    "youtubePostDetails": {
      "title": "How to Build a Successful Marketing Strategy in 2024",
      "privacyLevel": "public",
      "type": "video"
    },
    "locationId": "ve9EPM428h8vShlRW1KT"
  },
  "newOrder": "top",
  "variations": [
    {
      "content": "Check out our latest blog post! #marketing #socialmedia",
      "mentions": [
        {
          "platform": "instagram",
          "username": "example_user",
          "offset": 10,
          "length": 12
        }
      ],
      "ogTags": {
        "metaLink": "https://example.com/blog/post-title",
        "metaImage": "https://example.com/images/preview.png",
        "ogTitle": "Check out our latest blog post!"
      }
    }
  ],
  "primaryImage": "http://example.com/media.png"
}`)
  req, _ := http.NewRequest("PUT", url, payload)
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

url = URI("https://services.leadconnectorhq.com/social-media-posting/category/queues/<queueId>/items/<itemId>")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Put.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "locationId": "609e126a1c4ae1001291e1b5",
  "sessionId": "60af88475f1b2c001f5d5f4b",
  "modifiedPostPayload": {
    "accountIds": [
      "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
    ],
    "summary": "Hello World",
    "media": [
      {
        "url": "https://example.com/image.jpg",
        "type": "image/jpeg",
        "caption": "Sample caption",
        "altText": "A sunset over the ocean with silhouetted palm trees"
      }
    ],
    "status": "scheduled",
    "scheduleDate": "2024-01-15T10:00:00Z",
    "selectedBestTime": "2024-01-15T10:00:00Z",
    "createdBy": "Lx1EI6YIgQYMQi0ytFXv",
    "followUpComment": "What do you think? Let us know in the comments!",
    "ogTagsDetails": {
      "metaImage": "https://example.com/image.jpg",
      "metaLink": "https://www.yahoo.com/",
      "ogTitle": "Page Title",
      "ogDescription": "Page Description"
    },
    "type": "post",
    "postApprovalDetails": {
      "approver": "iVrVJ2uoXNF0wzcBzgl5",
      "approvalStatus": "pending"
    },
    "scheduleTimeUpdated": true,
    "tags": [
      "65f151c99bc2bf3aaf970d72",
      "65f151c99bc2bf3aaf970d73"
    ],
    "categoryId": "65f151c99bc2bf3aaf970d72",
    "applyWatermark": true,
    "tiktokPostDetails": {
      "privacyLevel": "PUBLIC_TO_EVERYONE",
      "enableComment": true,
      "enableDuet": false
    },
    "gmbPostDetails": {
      "gmbEventType": "STANDARD",
      "actionType": "BOOK",
      "url": "https://example.com"
    },
    "userId": "sdfdsfdsfEWEsdfsdsW32dd",
    "linkedinPostDetails": {
      "pdfTitle": "Q4 Marketing Strategy Presentation",
      "postAsPdf": true,
      "poll": {
        "question": "What is your favorite color?",
        "options": [
          {
            "text": "Red"
          }
        ],
        "settings": {
          "duration": "SEVEN_DAYS"
        }
      }
    },
    "pinterestPostDetails": {
      "title": "10 Easy Home Decor Ideas for 2024",
      "link": "https://yoursite.com/blog/home-decor-ideas",
      "boardIds": {
        "6887d6de1d8175813d50dab8": "987654321098765432"
      },
      "pinterestBoards": [
        {
          "accountId": "6887d6de1d8175813d50dab8",
          "boards": [
            "987654321098765432",
            "234567890123456789"
          ]
        },
        {
          "accountId": "682c7d1710a2fe3d805a3513",
          "boards": [
            "111222333444555666"
          ]
        }
      ],
      "shortenedLinks": []
    },
    "facebookPostDetails": {
      "type": "post",
      "textFormatPresetId": "303063890126415"
    },
    "instagramPostDetails": {
      "type": "post",
      "collaborators": {
        "accountId1": [
          "username1",
          "username2"
        ],
        "accountId2": [
          "username3",
          "username4"
        ]
      },
      "showOnFeed": true,
      "publishViaPushNotification": true,
      "publisherNote": "When publishing, add swipe up link to the landing page so that we can direct them to the sales page"
    },
    "youtubePostDetails": {
      "title": "How to Build a Successful Marketing Strategy in 2024",
      "privacyLevel": "public",
      "type": "video"
    },
    "locationId": "ve9EPM428h8vShlRW1KT"
  },
  "newOrder": "top",
  "variations": [
    {
      "content": "Check out our latest blog post! #marketing #socialmedia",
      "mentions": [
        {
          "platform": "instagram",
          "username": "example_user",
          "offset": 10,
          "length": 12
        }
      ],
      "ogTags": {
        "metaLink": "https://example.com/blog/post-title",
        "metaImage": "https://example.com/images/preview.png",
        "ogTitle": "Check out our latest blog post!"
      }
    }
  ],
  "primaryImage": "http://example.com/media.png"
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
  "locationId": "609e126a1c4ae1001291e1b5",
  "sessionId": "60af88475f1b2c001f5d5f4b",
  "modifiedPostPayload": {
    "accountIds": [
      "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
    ],
    "summary": "Hello World",
    "media": [
      {
        "url": "https://example.com/image.jpg",
        "type": "image/jpeg",
        "caption": "Sample caption",
        "altText": "A sunset over the ocean with silhouetted palm trees"
      }
    ],
    "status": "scheduled",
    "scheduleDate": "2024-01-15T10:00:00Z",
    "selectedBestTime": "2024-01-15T10:00:00Z",
    "createdBy": "Lx1EI6YIgQYMQi0ytFXv",
    "followUpComment": "What do you think? Let us know in the comments!",
    "ogTagsDetails": {
      "metaImage": "https://example.com/image.jpg",
      "metaLink": "https://www.yahoo.com/",
      "ogTitle": "Page Title",
      "ogDescription": "Page Description"
    },
    "type": "post",
    "postApprovalDetails": {
      "approver": "iVrVJ2uoXNF0wzcBzgl5",
      "approvalStatus": "pending"
    },
    "scheduleTimeUpdated": true,
    "tags": [
      "65f151c99bc2bf3aaf970d72",
      "65f151c99bc2bf3aaf970d73"
    ],
    "categoryId": "65f151c99bc2bf3aaf970d72",
    "applyWatermark": true,
    "tiktokPostDetails": {
      "privacyLevel": "PUBLIC_TO_EVERYONE",
      "enableComment": true,
      "enableDuet": false
    },
    "gmbPostDetails": {
      "gmbEventType": "STANDARD",
      "actionType": "BOOK",
      "url": "https://example.com"
    },
    "userId": "sdfdsfdsfEWEsdfsdsW32dd",
    "linkedinPostDetails": {
      "pdfTitle": "Q4 Marketing Strategy Presentation",
      "postAsPdf": true,
      "poll": {
        "question": "What is your favorite color?",
        "options": [
          {
            "text": "Red"
          }
        ],
        "settings": {
          "duration": "SEVEN_DAYS"
        }
      }
    },
    "pinterestPostDetails": {
      "title": "10 Easy Home Decor Ideas for 2024",
      "link": "https://yoursite.com/blog/home-decor-ideas",
      "boardIds": {
        "6887d6de1d8175813d50dab8": "987654321098765432"
      },
      "pinterestBoards": [
        {
          "accountId": "6887d6de1d8175813d50dab8",
          "boards": [
            "987654321098765432",
            "234567890123456789"
          ]
        },
        {
          "accountId": "682c7d1710a2fe3d805a3513",
          "boards": [
            "111222333444555666"
          ]
        }
      ],
      "shortenedLinks": []
    },
    "facebookPostDetails": {
      "type": "post",
      "textFormatPresetId": "303063890126415"
    },
    "instagramPostDetails": {
      "type": "post",
      "collaborators": {
        "accountId1": [
          "username1",
          "username2"
        ],
        "accountId2": [
          "username3",
          "username4"
        ]
      },
      "showOnFeed": true,
      "publishViaPushNotification": true,
      "publisherNote": "When publishing, add swipe up link to the landing page so that we can direct them to the sales page"
    },
    "youtubePostDetails": {
      "title": "How to Build a Successful Marketing Strategy in 2024",
      "privacyLevel": "public",
      "type": "video"
    },
    "locationId": "ve9EPM428h8vShlRW1KT"
  },
  "newOrder": "top",
  "variations": [
    {
      "content": "Check out our latest blog post! #marketing #socialmedia",
      "mentions": [
        {
          "platform": "instagram",
          "username": "example_user",
          "offset": 10,
          "length": 12
        }
      ],
      "ogTags": {
        "metaLink": "https://example.com/blog/post-title",
        "metaImage": "https://example.com/images/preview.png",
        "ogTitle": "Check out our latest blog post!"
      }
    }
  ],
  "primaryImage": "http://example.com/media.png"
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/social-media-posting/category/queues/<queueId>/items/<itemId>' -Method 'PUT' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
