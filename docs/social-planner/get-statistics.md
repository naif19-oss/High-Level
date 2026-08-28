# Get Social Media Statistics

POST https://services.leadconnectorhq.com/social-media-posting/statistics

Retrieve analytics data for multiple social media accounts. Supports custom date ranges for both the current period and a comparison period. If no date ranges are provided, defaults to the last 7 days (excluding today) with comparison to the previous 7 days.

## Authentication

**Scopes:** socialplanner/statistics.readonly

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
| `locationId` | string | Yes | Location ID |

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
    "/social-media-posting/statistics": {
      "post": {
        "summary": "Get Social Media Statistics",
        "operationId": "getSocialMediaStatistics",
        "description": "Retrieve analytics data for multiple social media accounts. Supports custom date ranges for both the current period and a comparison period. If no date ranges are provided, defaults to the last 7 days (excluding today) with comparison to the previous 7 days.",
        "parameters": [
          {
            "name": "Version",
            "in": "header",
            "description": "API Version",
            "required": true,
            "example": "v3",
            "schema": {
              "type": "string",
              "enum": [
                "v3"
              ]
            }
          },
          {
            "name": "locationId",
            "required": true,
            "in": "query",
            "description": "Location ID",
            "example": "w37swmmLbA02zgqKPpxITe2",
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
                "$ref": "#/components/schemas/GetSocialMediaStatisticsDto"
              },
              "examples": {
                "default-behavior": {
                  "summary": "Default behavior (backward compatible, no date ranges)",
                  "description": "Returns last 7 days (excluding today) with comparison to the previous 7 days.",
                  "value": {
                    "profileIds": [
                      "67a5a9aa776c837de4aa5b12"
                    ],
                    "platforms": [
                      "facebook",
                      "instagram"
                    ]
                  }
                },
                "custom-range-with-comparison": {
                  "summary": "Custom date range with comparison",
                  "value": {
                    "profileIds": [
                      "67a5a9aa776c837de4aa5b12"
                    ],
                    "platforms": [
                      "facebook",
                      "instagram"
                    ],
                    "currentRange": {
                      "startDate": "2025-03-01T00:00:00.000Z",
                      "endDate": "2025-03-31T23:59:59.999Z"
                    },
                    "prevRange": {
                      "startDate": "2025-02-01T00:00:00.000Z",
                      "endDate": "2025-02-28T23:59:59.999Z"
                    }
                  }
                },
                "custom-range-without-comparison": {
                  "summary": "Custom date range without comparison",
                  "value": {
                    "profileIds": [
                      "67a5a9aa776c837de4aa5b12"
                    ],
                    "platforms": [
                      "facebook",
                      "instagram"
                    ],
                    "currentRange": {
                      "startDate": "2025-03-01T00:00:00.000Z",
                      "endDate": "2025-03-31T23:59:59.999Z"
                    }
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successfully retrieved analytics data",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GetSocialMediaStatisticsResponse"
                }
              }
            }
          },
          "400": {
            "description": "Bad Request - Occurs when: more than 100 accounts are requested, invalid date formats are provided, startDate is after endDate, prevRange is provided without currentRange, or invalid platform values are specified.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/BadRequestDTO"
                }
              }
            }
          },
          "401": {
            "description": "Unauthorized - Invalid or missing authentication credentials",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UnauthorizedDTO"
                }
              }
            }
          },
          "422": {
            "description": "Unprocessable Entity - Invalid request body format",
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
              "socialplanner/statistics.readonly"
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
      "GetSocialMediaStatisticsDto": {
        "type": "object",
        "properties": {
          "profileIds": {
            "type": "array",
            "description": "Array of connected social media account IDs to fetch analytics for. This can be found as 'profileId' in /accounts api.",
            "items": {
              "type": "string"
            },
            "example": [
              "67a5a9aa776c837de4aa5b12"
            ],
            "minItems": 1,
            "maxItems": 100
          },
          "platforms": {
            "type": "array",
            "description": "Array of social media platforms to filter analytics by. If not provided, all platforms will be included. NOTE: Linkedin (PAGE only) and Tiktok (BUSINESS only) are supported.",
            "items": {
              "type": "string",
              "enum": [
                "facebook",
                "instagram",
                "linkedin",
                "google",
                "pinterest",
                "youtube",
                "tiktok"
              ]
            },
            "example": [
              "facebook",
              "instagram"
            ]
          },
          "currentRange": {
            "type": "object",
            "description": "Custom date range for the current analytics period. If omitted, defaults to the last 7 days (excluding today) with automatic comparison to the previous 7 days.",
            "properties": {
              "startDate": {
                "type": "string",
                "format": "date-time",
                "description": "Start date in ISO 8601 format.",
                "example": "2025-03-01T00:00:00.000Z"
              },
              "endDate": {
                "type": "string",
                "format": "date-time",
                "description": "End date in ISO 8601 format. Must be after startDate.",
                "example": "2025-03-31T23:59:59.999Z"
              }
            },
            "required": [
              "startDate",
              "endDate"
            ]
          },
          "prevRange": {
            "type": "object",
            "description": "Comparison date range. Can only be provided when currentRange is also present. If omitted while currentRange is present, no comparison data is returned.",
            "properties": {
              "startDate": {
                "type": "string",
                "format": "date-time",
                "description": "Start date in ISO 8601 format.",
                "example": "2025-02-01T00:00:00.000Z"
              },
              "endDate": {
                "type": "string",
                "format": "date-time",
                "description": "End date in ISO 8601 format. Must be after startDate.",
                "example": "2025-02-28T23:59:59.999Z"
              }
            },
            "required": [
              "startDate",
              "endDate"
            ]
          }
        },
        "required": [
          "profileIds"
        ]
      },
      "GetSocialMediaStatisticsResponse": {
        "type": "object",
        "properties": {
          "results": {
            "type": "object",
            "description": "Analytics data grouped by metrics and platforms",
            "example": {
              "dayRange": [
                "Mon",
                "Tue",
                "Wed",
                "Thu",
                "Fri",
                "Sat",
                "Sun"
              ],
              "totals": {
                "posts": 0,
                "likes": 0,
                "followers": 0,
                "impressions": 0,
                "comments": 0
              }
            },
            "properties": {
              "dayRange": {
                "type": "array",
                "description": "Array of day names for the analytics period",
                "items": {
                  "type": "string"
                },
                "example": [
                  "Mon",
                  "Tue",
                  "Wed",
                  "Thu",
                  "Fri",
                  "Sat",
                  "Sun"
                ]
              },
              "totals": {
                "type": "object",
                "description": "Aggregated metrics totals",
                "example": {
                  "posts": 0,
                  "likes": 0,
                  "followers": 0,
                  "impressions": 0,
                  "comments": 0
                },
                "properties": {
                  "posts": {
                    "type": "number",
                    "description": "Total number of posts published",
                    "example": 0
                  },
                  "likes": {
                    "type": "number",
                    "description": "Total number of likes received",
                    "example": 0
                  },
                  "followers": {
                    "type": "number",
                    "description": "Total number of followers across all platforms",
                    "example": 0
                  },
                  "impressions": {
                    "type": "number",
                    "description": "Total number of impressions across all posts",
                    "example": 0
                  },
                  "comments": {
                    "type": "number",
                    "description": "Total number of comments received",
                    "example": 0
                  }
                }
              },
              "postPerformance": {
                "type": "object",
                "description": "Post performance metrics over time",
                "example": {
                  "posts": {
                    "google": [
                      0,
                      0,
                      0,
                      0,
                      0,
                      0,
                      0
                    ]
                  },
                  "impressions": [
                    0,
                    0,
                    0,
                    0,
                    0,
                    0,
                    0
                  ],
                  "likes": [
                    0,
                    0,
                    0,
                    0,
                    0,
                    0,
                    0
                  ],
                  "comments": [
                    0,
                    0,
                    0,
                    0,
                    0,
                    0,
                    0
                  ]
                },
                "properties": {
                  "posts": {
                    "type": "object",
                    "description": "Number of posts published per day, organized by platform",
                    "example": {
                      "google": [
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0
                      ],
                      "instagram": [
                        2,
                        1,
                        3,
                        0,
                        1,
                        2,
                        4
                      ],
                      "facebook": [
                        1,
                        0,
                        2,
                        1,
                        0,
                        1,
                        1
                      ],
                      "linkedin": [
                        0,
                        0,
                        1,
                        0,
                        0,
                        0,
                        1
                      ],
                      "youtube": [
                        0,
                        0,
                        0,
                        1,
                        0,
                        0,
                        0
                      ]
                    }
                  },
                  "impressions": {
                    "type": "array",
                    "description": "Daily impressions over the analytics period",
                    "example": [
                      0,
                      0,
                      0,
                      0,
                      0,
                      0,
                      0
                    ],
                    "items": {
                      "type": "number"
                    }
                  },
                  "likes": {
                    "type": "array",
                    "description": "Daily likes over the analytics period",
                    "example": [
                      0,
                      0,
                      0,
                      0,
                      0,
                      0,
                      0
                    ],
                    "items": {
                      "type": "number"
                    }
                  },
                  "comments": {
                    "type": "array",
                    "description": "Daily comments over the analytics period",
                    "example": [
                      0,
                      0,
                      0,
                      0,
                      0,
                      0,
                      0
                    ],
                    "items": {
                      "type": "number"
                    }
                  }
                }
              },
              "breakdowns": {
                "type": "object",
                "description": "Detailed breakdowns by metric and platform",
                "example": {
                  "posts": {
                    "total": 0,
                    "totalChange": 0,
                    "platforms": {
                      "google": {
                        "value": 0,
                        "change": 0
                      }
                    }
                  }
                },
                "properties": {
                  "posts": {
                    "type": "object",
                    "description": "Post count breakdown by platform",
                    "example": {
                      "total": 356,
                      "totalChange": -39.35,
                      "platforms": {
                        "instagram": {
                          "value": 46,
                          "change": -71.95
                        }
                      }
                    },
                    "properties": {
                      "total": {
                        "type": "number",
                        "description": "Total number of posts across all platforms",
                        "example": 356
                      },
                      "totalChange": {
                        "type": "number",
                        "description": "Percentage change in total posts compared to previous period",
                        "example": -39.35
                      },
                      "platforms": {
                        "type": "object",
                        "description": "Platform-specific post counts with change percentages",
                        "example": {
                          "instagram": {
                            "value": 46,
                            "change": -71.95
                          }
                        },
                        "additionalProperties": {
                          "type": "object",
                          "properties": {
                            "value": {
                              "type": "number",
                              "description": "Number of posts for this platform",
                              "example": 46
                            },
                            "change": {
                              "type": "number",
                              "description": "Percentage change compared to previous period",
                              "example": -71.95
                            }
                          }
                        }
                      }
                    }
                  },
                  "impressions": {
                    "type": "object",
                    "description": "Impressions breakdown by platform",
                    "example": {
                      "total": 944,
                      "totalChange": -49.68,
                      "platforms": {
                        "instagram": {
                          "value": 239,
                          "change": 83.85
                        }
                      }
                    },
                    "properties": {
                      "total": {
                        "type": "number",
                        "description": "Total impressions across all platforms",
                        "example": 944
                      },
                      "totalChange": {
                        "type": "number",
                        "description": "Percentage change in total impressions compared to previous period",
                        "example": -49.68
                      },
                      "platforms": {
                        "type": "object",
                        "description": "Platform-specific impression counts with change percentages",
                        "example": {
                          "instagram": {
                            "value": 239,
                            "change": 83.85
                          }
                        },
                        "additionalProperties": {
                          "type": "object",
                          "properties": {
                            "value": {
                              "type": "number",
                              "description": "Number of impressions for this platform",
                              "example": 239
                            },
                            "change": {
                              "type": "number",
                              "description": "Percentage change compared to previous period",
                              "example": 83.85
                            }
                          }
                        }
                      }
                    }
                  },
                  "reach": {
                    "type": "object",
                    "description": "Reach breakdown by platform",
                    "example": {
                      "total": 354,
                      "totalChange": 98.88,
                      "platforms": {
                        "instagram": {
                          "value": 233,
                          "change": 128.43
                        }
                      }
                    },
                    "properties": {
                      "total": {
                        "type": "number",
                        "description": "Total reach across all platforms",
                        "example": 354
                      },
                      "totalChange": {
                        "type": "number",
                        "description": "Percentage change in total reach compared to previous period",
                        "example": 98.88
                      },
                      "platforms": {
                        "type": "object",
                        "description": "Platform-specific reach counts with change percentages",
                        "example": {
                          "instagram": {
                            "value": 233,
                            "change": 128.43
                          }
                        },
                        "additionalProperties": {
                          "type": "object",
                          "properties": {
                            "value": {
                              "type": "number",
                              "description": "Reach count for this platform",
                              "example": 233
                            },
                            "change": {
                              "type": "number",
                              "description": "Percentage change compared to previous period",
                              "example": 128.43
                            }
                          }
                        }
                      }
                    }
                  },
                  "engagement": {
                    "type": "object",
                    "description": "Engagement metrics breakdown by platform",
                    "example": {
                      "instagram": {
                        "likes": 0,
                        "comments": 11,
                        "shares": 0,
                        "change": -66.67
                      }
                    },
                    "additionalProperties": {
                      "type": "object",
                      "properties": {
                        "likes": {
                          "type": "number",
                          "description": "Number of likes received on this platform",
                          "example": 0
                        },
                        "comments": {
                          "type": "number",
                          "description": "Number of comments received on this platform",
                          "example": 11
                        },
                        "shares": {
                          "type": "number",
                          "description": "Number of shares on this platform",
                          "example": 0
                        },
                        "change": {
                          "type": "number",
                          "description": "Percentage change in engagement compared to previous period",
                          "example": -66.67
                        }
                      }
                    }
                  }
                }
              },
              "platformTotals": {
                "type": "object",
                "description": "Platform-wise totals with time series data",
                "example": {
                  "impressions": {
                    "instagram": {
                      "total": 239,
                      "series": [
                        22,
                        6,
                        4,
                        69,
                        138,
                        0,
                        0
                      ]
                    }
                  }
                },
                "properties": {
                  "impressions": {
                    "type": "object",
                    "description": "Daily impression counts by platform",
                    "example": {
                      "instagram": {
                        "total": 239,
                        "series": [
                          22,
                          6,
                          4,
                          69,
                          138,
                          0,
                          0
                        ]
                      }
                    },
                    "additionalProperties": {
                      "type": "object",
                      "properties": {
                        "total": {
                          "type": "number",
                          "description": "Total impressions for this platform",
                          "example": 239
                        },
                        "series": {
                          "type": "array",
                          "description": "Daily impression counts over the analytics period",
                          "example": [
                            22,
                            6,
                            4,
                            69,
                            138,
                            0,
                            0
                          ],
                          "items": {
                            "type": "number"
                          }
                        }
                      }
                    }
                  },
                  "followers": {
                    "type": "object",
                    "description": "Daily follower counts by platform",
                    "example": {
                      "instagram": {
                        "total": 0,
                        "series": [
                          0,
                          0,
                          0,
                          0,
                          0,
                          0,
                          0
                        ]
                      }
                    },
                    "additionalProperties": {
                      "type": "object",
                      "properties": {
                        "total": {
                          "type": "number",
                          "description": "Total followers for this platform",
                          "example": 0
                        },
                        "series": {
                          "type": "array",
                          "description": "Daily follower counts over the analytics period",
                          "example": [
                            0,
                            0,
                            0,
                            0,
                            0,
                            0,
                            0
                          ],
                          "items": {
                            "type": "number"
                          }
                        }
                      }
                    }
                  },
                  "likes": {
                    "type": "object",
                    "description": "Daily like counts by platform",
                    "example": {
                      "linkedin": {
                        "total": 1,
                        "series": [
                          0,
                          0,
                          0,
                          1,
                          0,
                          0,
                          0
                        ]
                      }
                    },
                    "additionalProperties": {
                      "type": "object",
                      "properties": {
                        "total": {
                          "type": "number",
                          "description": "Total likes for this platform",
                          "example": 1
                        },
                        "series": {
                          "type": "array",
                          "description": "Daily like counts over the analytics period",
                          "example": [
                            0,
                            0,
                            0,
                            1,
                            0,
                            0,
                            0
                          ],
                          "items": {
                            "type": "number"
                          }
                        }
                      }
                    }
                  }
                }
              },
              "demographics": {
                "type": "object",
                "description": "Demographic data breakdown",
                "example": {
                  "gender": {
                    "totals": {
                      "male": {
                        "total": 0,
                        "percentage": 0
                      },
                      "female": {
                        "total": 0,
                        "percentage": 0
                      },
                      "unknown": {
                        "total": 0,
                        "percentage": 0
                      }
                    }
                  }
                },
                "properties": {
                  "gender": {
                    "type": "object",
                    "description": "Gender distribution of audience",
                    "example": {
                      "totals": {
                        "male": {
                          "total": 0,
                          "percentage": 0
                        },
                        "female": {
                          "total": 0,
                          "percentage": 0
                        },
                        "unknown": {
                          "total": 0,
                          "percentage": 0
                        }
                      }
                    },
                    "properties": {
                      "totals": {
                        "type": "object",
                        "description": "Total counts and percentages by gender",
                        "example": {
                          "male": {
                            "total": 0,
                            "percentage": 0
                          }
                        },
                        "properties": {
                          "male": {
                            "type": "object",
                            "description": "Male audience statistics",
                            "example": {
                              "total": 0,
                              "percentage": 0
                            },
                            "properties": {
                              "total": {
                                "type": "number",
                                "description": "Total number of male audience members",
                                "example": 0
                              },
                              "percentage": {
                                "type": "number",
                                "description": "Percentage of male audience",
                                "example": 0
                              }
                            }
                          },
                          "female": {
                            "type": "object",
                            "description": "Female audience statistics",
                            "example": {
                              "total": 0,
                              "percentage": 0
                            },
                            "properties": {
                              "total": {
                                "type": "number",
                                "description": "Total number of female audience members",
                                "example": 0
                              },
                              "percentage": {
                                "type": "number",
                                "description": "Percentage of female audience",
                                "example": 0
                              }
                            }
                          },
                          "unknown": {
                            "type": "object",
                            "description": "Unknown gender audience statistics",
                            "example": {
                              "total": 0,
                              "percentage": 0
                            },
                            "properties": {
                              "total": {
                                "type": "number",
                                "description": "Total number of audience members with unknown gender",
                                "example": 0
                              },
                              "percentage": {
                                "type": "number",
                                "description": "Percentage of audience with unknown gender",
                                "example": 0
                              }
                            }
                          }
                        }
                      }
                    }
                  },
                  "age": {
                    "type": "object",
                    "description": "Age distribution of audience",
                    "example": {
                      "totals": {
                        "13-17": 0,
                        "18-24": 0,
                        "25-34": 0,
                        "35-44": 0,
                        "45-54": 0,
                        "55-64": 0,
                        "65+": 0
                      }
                    },
                    "properties": {
                      "totals": {
                        "type": "object",
                        "description": "Total counts by age group",
                        "example": {
                          "13-17": 0,
                          "18-24": 0,
                          "25-34": 0
                        },
                        "properties": {
                          "13-17": {
                            "type": "number",
                            "description": "Number of audience members aged 13-17",
                            "example": 0
                          },
                          "18-24": {
                            "type": "number",
                            "description": "Number of audience members aged 18-24",
                            "example": 0
                          },
                          "25-34": {
                            "type": "number",
                            "description": "Number of audience members aged 25-34",
                            "example": 0
                          },
                          "35-44": {
                            "type": "number",
                            "description": "Number of audience members aged 35-44",
                            "example": 0
                          },
                          "45-54": {
                            "type": "number",
                            "description": "Number of audience members aged 45-54",
                            "example": 0
                          },
                          "55-64": {
                            "type": "number",
                            "description": "Number of audience members aged 55-64",
                            "example": 0
                          },
                          "65+": {
                            "type": "number",
                            "description": "Number of audience members aged 65 and above",
                            "example": 0
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "message": {
            "type": "string",
            "description": "Success message indicating the analytics were built successfully",
            "example": "Analytics Built Successfully"
          },
          "traceId": {
            "type": "string",
            "description": "Unique identifier for tracking this request",
            "example": "42fc8dd8-d55b-475f-944f-9efb90d77564"
          }
        },
        "example": {
          "results": {
            "dayRange": [
              "Mon",
              "Tue",
              "Wed",
              "Thu",
              "Fri",
              "Sat",
              "Sun"
            ],
            "totals": {
              "posts": 0,
              "likes": 0,
              "followers": 0,
              "impressions": 0,
              "comments": 0
            },
            "postPerformance": {
              "posts": {
                "google": [
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0
                ]
              },
              "impressions": [
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "likes": [
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "comments": [
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ]
            },
            "breakdowns": {
              "posts": {
                "total": 0,
                "totalChange": 0,
                "platforms": {
                  "google": {
                    "value": 0,
                    "change": 0
                  }
                }
              },
              "impressions": {
                "total": 0,
                "totalChange": 0,
                "platforms": {
                  "google": {
                    "value": 0,
                    "change": 0
                  }
                }
              },
              "reach": {
                "total": 0,
                "totalChange": 0,
                "platforms": {
                  "google": {
                    "value": 0,
                    "change": 0
                  }
                }
              },
              "engagement": {
                "google": {
                  "likes": 0,
                  "comments": 0,
                  "shares": 0,
                  "change": 0
                }
              }
            },
            "platformTotals": {
              "impressions": {
                "google": {
                  "total": 0,
                  "series": [
                    0,
                    0,
                    0,
                    0,
                    0,
                    0,
                    0
                  ]
                }
              },
              "followers": {
                "google": {
                  "total": 0,
                  "series": [
                    0,
                    0,
                    0,
                    0,
                    0,
                    0,
                    0
                  ]
                }
              },
              "likes": {
                "google": {
                  "total": 0,
                  "series": [
                    0,
                    0,
                    0,
                    0,
                    0,
                    0,
                    0
                  ]
                }
              }
            },
            "demographics": {
              "gender": {
                "totals": {
                  "male": {
                    "total": 0,
                    "percentage": 0
                  },
                  "female": {
                    "total": 0,
                    "percentage": 0
                  },
                  "unknown": {
                    "total": 0,
                    "percentage": 0
                  }
                }
              },
              "age": {
                "totals": {
                  "13-17": 0,
                  "18-24": 0,
                  "25-34": 0,
                  "35-44": 0,
                  "45-54": 0,
                  "55-64": 0,
                  "65+": 0
                }
              }
            }
          },
          "message": "Analytics Built Successfully",
          "traceId": "42fc8dd8-d55b-475f-944f-9efb90d77564"
        }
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
  "profileIds": [
    "67a5a9aa776c837de4aa5b12"
  ],
  "platforms": [
    "facebook",
    "instagram"
  ]
};

const response = await ghl.socialMediaPosting.getSocialMediaStatistics({ locationId: '<LOCATIONID>' }, body);
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

body = {
    "profileIds": [
        "67a5a9aa776c837de4aa5b12"
    ],
    "platforms": [
        "facebook",
        "instagram"
    ]
}

response = await client.socialMediaPosting.get_social_media_statistics(locationId='<LOCATIONID>', body=body)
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
    'profileIds' => [
        '67a5a9aa776c837de4aa5b12'
    ],
    'platforms' => [
        'facebook',
        'instagram'
    ]
];

$response = $ghl->socialMediaPosting->getSocialMediaStatistics(['locationId' => '<LOCATIONID>'], $body);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X POST 'https://services.leadconnectorhq.com/social-media-posting/statistics?locationId=<LOCATIONID>' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "profileIds": [
    "67a5a9aa776c837de4aa5b12"
  ],
  "platforms": [
    "facebook",
    "instagram"
  ]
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
      "profileIds": [
        "67a5a9aa776c837de4aa5b12"
      ],
      "platforms": [
        "facebook",
        "instagram"
      ]
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/social-media-posting/statistics?locationId=<LOCATIONID>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/social-media-posting/statistics"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

params = {
    "locationId": "<LOCATIONID>"
}

payload = {
    "profileIds": [
        "67a5a9aa776c837de4aa5b12"
    ],
    "platforms": [
        "facebook",
        "instagram"
    ]
}

response = requests.post(url, params=params, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/social-media-posting/statistics?locationId=<LOCATIONID>',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'POST',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "profileIds": [
    "67a5a9aa776c837de4aa5b12"
  ],
  "platforms": [
    "facebook",
    "instagram"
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
  .post("https://services.leadconnectorhq.com/social-media-posting/statistics?locationId=<LOCATIONID>")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"profileIds\":[\"67a5a9aa776c837de4aa5b12\"],\"platforms\":[\"facebook\",\"instagram\"]}")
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
  url := "https://services.leadconnectorhq.com/social-media-posting/statistics?locationId=<LOCATIONID>"
  payload := strings.NewReader(`{
  "profileIds": [
    "67a5a9aa776c837de4aa5b12"
  ],
  "platforms": [
    "facebook",
    "instagram"
  ]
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

url = URI("https://services.leadconnectorhq.com/social-media-posting/statistics?locationId=<LOCATIONID>")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Post.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "profileIds": [
    "67a5a9aa776c837de4aa5b12"
  ],
  "platforms": [
    "facebook",
    "instagram"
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
  "profileIds": [
    "67a5a9aa776c837de4aa5b12"
  ],
  "platforms": [
    "facebook",
    "instagram"
  ]
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/social-media-posting/statistics?locationId=<LOCATIONID>' -Method 'POST' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
