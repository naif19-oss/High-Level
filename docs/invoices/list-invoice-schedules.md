# List schedules

GET https://services.leadconnectorhq.com/invoices/schedule

API to get list of schedules

## Authentication

**Scopes:** invoices/schedule.readonly, invoices/schedule.readonly

**Auth Methods:** OAuth Access Token, Private Integration Token

**Token Types:** Sub-Account Token, Agency Token

## Parameters

### Header Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `Version` | string | Yes | API Version |

### Query Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `altId` | string | Yes | location Id / company Id based on altType |
| `altType` | string | Yes | Alt Type |
| `status` | string | No | status to be filtered |
| `startAt` | string | No | startAt in YYYY-MM-DD format |
| `endAt` | string | No | endAt in YYYY-MM-DD format |
| `search` | string | No | To search for an invoice by id / name / email / phoneNo |
| `paymentMode` | string | No | payment mode |
| `limit` | string | Yes | Limit the number of items to return |
| `offset` | string | Yes | Number of items to skip |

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
    "/invoices/schedule": {
      "get": {
        "summary": "List schedules",
        "operationId": "listSchedules",
        "description": "API to get list of schedules",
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
            "name": "altId",
            "required": true,
            "in": "query",
            "description": "location Id / company Id based on altType",
            "schema": {
              "example": "6578278e879ad2646715ba9c",
              "type": "string"
            }
          },
          {
            "name": "altType",
            "required": true,
            "in": "query",
            "description": "Alt Type",
            "schema": {
              "example": "location",
              "enum": [
                "location"
              ],
              "type": "string"
            }
          },
          {
            "name": "status",
            "required": false,
            "in": "query",
            "description": "status to be filtered",
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "startAt",
            "required": false,
            "in": "query",
            "description": "startAt in YYYY-MM-DD format",
            "schema": {
              "example": "2023-01-01",
              "type": "string"
            }
          },
          {
            "name": "endAt",
            "required": false,
            "in": "query",
            "description": "endAt in YYYY-MM-DD format",
            "schema": {
              "example": "2023-01-01",
              "type": "string"
            }
          },
          {
            "name": "search",
            "required": false,
            "in": "query",
            "description": "To search for an invoice by id / name / email / phoneNo",
            "schema": {
              "example": "Alex",
              "type": "string"
            }
          },
          {
            "name": "paymentMode",
            "required": false,
            "in": "query",
            "description": "payment mode",
            "schema": {
              "example": "live",
              "enum": [
                "default",
                "live",
                "test"
              ],
              "type": "string"
            }
          },
          {
            "name": "limit",
            "required": true,
            "in": "query",
            "description": "Limit the number of items to return",
            "schema": {
              "example": 10,
              "type": "string"
            }
          },
          {
            "name": "offset",
            "required": true,
            "in": "query",
            "description": "Number of items to skip",
            "schema": {
              "example": 10,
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
                  "$ref": "#/components/schemas/ListSchedulesResponseDto"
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
            "Location-Access": [
              "invoices/schedule.readonly"
            ]
          },
          {
            "Agency-Access": [
              "invoices/schedule.readonly"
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
      "ListSchedulesResponseDto": {
        "type": "object",
        "properties": {
          "schedules": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "_id": {
                  "type": "string",
                  "description": "Schedule Id",
                  "example": "6578278e879ad2646715ba9c"
                },
                "status": {
                  "type": "object",
                  "description": "Schedule Status",
                  "example": "draft"
                },
                "liveMode": {
                  "type": "boolean",
                  "description": "Live Mode",
                  "example": false
                },
                "altId": {
                  "type": "string",
                  "description": "Location Id or Agency Id",
                  "example": "6578278e879ad2646715ba9c"
                },
                "altType": {
                  "type": "string",
                  "enum": [
                    "location"
                  ]
                },
                "name": {
                  "type": "string",
                  "description": "Name of the invoice",
                  "example": "New Invoice"
                },
                "schedule": {
                  "type": "object",
                  "properties": {
                    "executeAt": {
                      "type": "string"
                    },
                    "rrule": {
                      "type": "object",
                      "properties": {
                        "intervalType": {
                          "type": "string",
                          "enum": [
                            "yearly",
                            "monthly",
                            "weekly",
                            "daily",
                            "hourly",
                            "minutely",
                            "secondly"
                          ],
                          "example": "monthly"
                        },
                        "interval": {
                          "type": "number",
                          "example": 2
                        },
                        "startDate": {
                          "type": "string",
                          "description": "Start date in YYYY-MM-DD format",
                          "example": "2023-01-01"
                        },
                        "startTime": {
                          "type": "string",
                          "description": "Start time in HH:mm:ss format",
                          "example": "20:45:00"
                        },
                        "endDate": {
                          "type": "string",
                          "description": "End date in YYYY-MM-DD format",
                          "example": "2029-11-01"
                        },
                        "endTime": {
                          "type": "string",
                          "description": "End time in HH:mm:ss format",
                          "example": "18:45:00"
                        },
                        "dayOfMonth": {
                          "type": "number",
                          "description": "-1, 1, 2, 3, ..., 27, 28",
                          "example": 15
                        },
                        "dayOfWeek": {
                          "type": "string",
                          "enum": [
                            "mo",
                            "tu",
                            "we",
                            "th",
                            "fr",
                            "sa",
                            "su"
                          ],
                          "example": "mo"
                        },
                        "numOfWeek": {
                          "type": "number",
                          "description": "-1, 1, 2, 3, 4",
                          "example": -1
                        },
                        "monthOfYear": {
                          "type": "string",
                          "enum": [
                            "jan",
                            "feb",
                            "mar",
                            "apr",
                            "may",
                            "jun",
                            "jul",
                            "aug",
                            "sep",
                            "oct",
                            "nov",
                            "dec"
                          ],
                          "example": "jan"
                        },
                        "count": {
                          "type": "number",
                          "description": "Max number of task executions",
                          "example": 10
                        },
                        "daysBefore": {
                          "type": "number",
                          "description": "Execute task number of days before",
                          "example": 5
                        },
                        "useStartAsPrimaryUserAccepted": {
                          "type": "boolean",
                          "description": "Start as primary user accepted date",
                          "example": true
                        },
                        "endType": {
                          "type": "string",
                          "description": "End type like after, by, count",
                          "example": "by"
                        }
                      },
                      "required": [
                        "intervalType",
                        "interval",
                        "startDate"
                      ],
                      "title": "CustomRRuleOptionsDto"
                    }
                  },
                  "title": "ScheduleOptionsDto"
                },
                "invoices": {
                  "description": "List of invoices",
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "_id": {
                        "type": "string",
                        "description": "Invoice Id",
                        "example": "6578278e879ad2646715ba9c"
                      },
                      "status": {
                        "type": "string",
                        "description": "Invoice Status",
                        "example": "draft",
                        "enum": [
                          "draft",
                          "sent",
                          "payment_processing",
                          "paid",
                          "void",
                          "partially_paid"
                        ]
                      },
                      "liveMode": {
                        "type": "boolean",
                        "description": "Live Mode",
                        "example": false
                      },
                      "amountPaid": {
                        "type": "number",
                        "description": "Amount Paid",
                        "example": 0
                      },
                      "altId": {
                        "type": "string",
                        "description": "Location Id or Agency Id",
                        "example": "6578278e879ad2646715ba9c"
                      },
                      "altType": {
                        "type": "string",
                        "enum": [
                          "location"
                        ]
                      },
                      "name": {
                        "type": "string",
                        "description": "Name of the invoice",
                        "example": "New Invoice"
                      },
                      "businessDetails": {
                        "type": "object",
                        "description": "Business Details",
                        "example": {
                          "name": "Alex",
                          "address": {
                            "addressLine1": "9931 Beechwood",
                            "city": "St. Houston",
                            "state": "TX",
                            "countryCode": "USA",
                            "postalCode": "559-6993"
                          },
                          "phoneNo": "+1-214-559-6993",
                          "website": "www.example.com"
                        }
                      },
                      "invoiceNumber": {
                        "type": "number",
                        "description": "Invoice Number",
                        "example": "19"
                      },
                      "currency": {
                        "type": "string",
                        "description": "Currency",
                        "example": "USD"
                      },
                      "contactDetails": {
                        "type": "object",
                        "description": "Contact Details",
                        "example": {
                          "id": "c6tZZU0rJBf30ZXx9Gli",
                          "phoneNo": "+1-214-559-6993",
                          "email": "alex@example.com",
                          "customFields": [],
                          "name": "Alex",
                          "address": {
                            "countryCode": "US"
                          }
                        }
                      },
                      "issueDate": {
                        "type": "string",
                        "description": "Issue date in YYYY-MM-DD format",
                        "example": "2023-01-01"
                      },
                      "dueDate": {
                        "type": "string",
                        "description": "Due date in YYYY-MM-DD format",
                        "example": "2023-01-01"
                      },
                      "discount": {
                        "type": "object",
                        "description": "Discount",
                        "example": {
                          "type": "percentage",
                          "value": 0
                        }
                      },
                      "invoiceItems": {
                        "description": "Invoice Items",
                        "example": [
                          {
                            "taxes": [],
                            "_id": "c6tZZU0rJBf30ZXx9Gli",
                            "productId": "c6tZZU0rJBf30ZXx9Gli",
                            "priceId": "c6tZZU0rJBf30ZXx9Gli",
                            "currency": "USD",
                            "name": "Macbook Pro",
                            "qty": 1,
                            "amount": 999
                          }
                        ],
                        "type": "array",
                        "items": {
                          "type": "string"
                        }
                      },
                      "total": {
                        "type": "number",
                        "description": "Total Amount",
                        "example": 999
                      },
                      "title": {
                        "type": "string",
                        "description": "Title",
                        "example": "INVOICE"
                      },
                      "amountDue": {
                        "type": "number",
                        "description": "Total Amount Due",
                        "example": 999
                      },
                      "createdAt": {
                        "type": "string",
                        "description": "created at",
                        "example": "2023-12-12T09:27:42.355Z"
                      },
                      "updatedAt": {
                        "type": "string",
                        "description": "updated at",
                        "example": "2023-12-12T09:27:42.355Z"
                      },
                      "automaticTaxesEnabled": {
                        "type": "boolean",
                        "description": "Automatic taxes enabled for the Invoice",
                        "example": true
                      },
                      "automaticTaxesCalculated": {
                        "type": "boolean",
                        "description": "Is Automatic taxes calculated for the Invoice items",
                        "example": true
                      },
                      "paymentSchedule": {
                        "type": "object",
                        "description": "split invoice into payment schedule summing up to full invoice amount"
                      }
                    },
                    "required": [
                      "_id",
                      "status",
                      "liveMode",
                      "amountPaid",
                      "altId",
                      "altType",
                      "name",
                      "businessDetails",
                      "invoiceNumber",
                      "currency",
                      "contactDetails",
                      "issueDate",
                      "dueDate",
                      "invoiceItems",
                      "total",
                      "title",
                      "amountDue",
                      "createdAt",
                      "updatedAt"
                    ],
                    "title": "DefaultInvoiceResponseDto"
                  }
                },
                "businessDetails": {
                  "description": "Business Details",
                  "example": {
                    "name": "Alex",
                    "address": {
                      "addressLine1": "9931 Beechwood",
                      "city": "St. Houston",
                      "state": "TX",
                      "countryCode": "USA",
                      "postalCode": "559-6993"
                    },
                    "phoneNo": "+1-214-559-6993",
                    "website": "www.example.com"
                  },
                  "allOf": [
                    {
                      "type": "object",
                      "properties": {
                        "logoUrl": {
                          "type": "string",
                          "description": "Business Logo URL",
                          "example": "https://example.com/logo.png"
                        },
                        "name": {
                          "type": "string",
                          "description": "Business Name",
                          "example": "ABC Corp."
                        },
                        "phoneNo": {
                          "type": "string",
                          "description": "Business Phone Number",
                          "example": "+1-214-559-6993"
                        },
                        "address": {
                          "description": "Business Address",
                          "example": "9931 Beechwood, TX",
                          "allOf": [
                            {
                              "type": "object",
                              "properties": {
                                "addressLine1": {
                                  "type": "string",
                                  "description": "Address Line 1",
                                  "example": "9931 Beechwood"
                                },
                                "addressLine2": {
                                  "type": "string",
                                  "description": "Address Line 2",
                                  "example": "Beechwood"
                                },
                                "city": {
                                  "type": "string",
                                  "description": "City",
                                  "example": "St. Houston"
                                },
                                "state": {
                                  "type": "string",
                                  "description": "State",
                                  "example": "TX"
                                },
                                "countryCode": {
                                  "type": "string",
                                  "description": "Country Code",
                                  "example": "US"
                                },
                                "postalCode": {
                                  "type": "string",
                                  "description": "Postal Code",
                                  "example": "559-6993"
                                }
                              },
                              "title": "AddressDto"
                            }
                          ]
                        },
                        "website": {
                          "type": "string",
                          "description": "Business Website Link",
                          "example": "wwww.example.com"
                        },
                        "customValues": {
                          "description": "Custom Values",
                          "type": "array",
                          "items": {
                            "type": "string"
                          }
                        }
                      },
                      "title": "BusinessDetailsDto"
                    }
                  ]
                },
                "currency": {
                  "type": "string",
                  "description": "Currency",
                  "example": "USD"
                },
                "contactDetails": {
                  "description": "Contact Details",
                  "example": {
                    "id": "c6tZZU0rJBf30ZXx9Gli",
                    "phoneNo": "+1-214-559-6993",
                    "email": "alex@example.com",
                    "customFields": [],
                    "name": "Alex",
                    "address": {
                      "countryCode": "US"
                    }
                  },
                  "allOf": [
                    {
                      "type": "object",
                      "properties": {
                        "id": {
                          "type": "string",
                          "description": "Contact ID",
                          "example": "6578278e879ad2646715ba9c"
                        },
                        "name": {
                          "type": "string",
                          "description": "Contact Name",
                          "example": "Alex"
                        },
                        "phoneNo": {
                          "type": "string",
                          "description": "Contact Phone Number",
                          "example": "+1234567890"
                        },
                        "email": {
                          "type": "string",
                          "description": "Contact Email",
                          "example": "alex@example.com"
                        },
                        "additionalEmails": {
                          "description": "Secondary email addresses for the contact to be saved",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "email": {
                                "type": "string",
                                "example": "alex@example.com"
                              }
                            },
                            "required": [
                              "email"
                            ],
                            "title": "AdditionalEmailsDto"
                          }
                        },
                        "companyName": {
                          "type": "string",
                          "description": "Contact Company Name",
                          "example": "ABC Corp."
                        },
                        "address": {
                          "type": "object",
                          "properties": {
                            "addressLine1": {
                              "type": "string",
                              "description": "Address Line 1",
                              "example": "9931 Beechwood"
                            },
                            "addressLine2": {
                              "type": "string",
                              "description": "Address Line 2",
                              "example": "Beechwood"
                            },
                            "city": {
                              "type": "string",
                              "description": "City",
                              "example": "St. Houston"
                            },
                            "state": {
                              "type": "string",
                              "description": "State",
                              "example": "TX"
                            },
                            "countryCode": {
                              "type": "string",
                              "description": "Country Code",
                              "example": "US"
                            },
                            "postalCode": {
                              "type": "string",
                              "description": "Postal Code",
                              "example": "559-6993"
                            }
                          },
                          "title": "AddressDto"
                        },
                        "customFields": {
                          "description": "Custom Values",
                          "type": "array",
                          "items": {
                            "type": "string"
                          }
                        }
                      },
                      "required": [
                        "id",
                        "name",
                        "phoneNo",
                        "email"
                      ],
                      "title": "ContactDetailsDto"
                    }
                  ]
                },
                "discount": {
                  "description": "Discount",
                  "example": {
                    "type": "percentage",
                    "value": 0
                  },
                  "allOf": [
                    {
                      "type": "object",
                      "properties": {
                        "value": {
                          "type": "number",
                          "description": "Discount Value",
                          "example": 10,
                          "default": 0
                        },
                        "type": {
                          "type": "string",
                          "description": "Discount type",
                          "enum": [
                            "percentage",
                            "fixed"
                          ],
                          "example": "percentage",
                          "default": "percentage"
                        },
                        "validOnProductIds": {
                          "description": "Product Ids on which discount is applicable",
                          "example": "[ '6579751d56f60276e5bd4154' ]",
                          "type": "array",
                          "items": {
                            "type": "string"
                          }
                        }
                      },
                      "required": [
                        "type"
                      ],
                      "title": "DiscountDto"
                    }
                  ]
                },
                "items": {
                  "description": "Invoice Items",
                  "example": [
                    {
                      "taxes": [],
                      "_id": "c6tZZU0rJBf30ZXx9Gli",
                      "productId": "c6tZZU0rJBf30ZXx9Gli",
                      "priceId": "c6tZZU0rJBf30ZXx9Gli",
                      "currency": "USD",
                      "name": "Macbook Pro",
                      "qty": 1,
                      "amount": 999
                    }
                  ],
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "total": {
                  "type": "number",
                  "description": "Total Amount",
                  "example": 999
                },
                "title": {
                  "type": "string",
                  "description": "Title",
                  "example": "INVOICE"
                },
                "termsNotes": {
                  "type": "string",
                  "description": "Terms notes",
                  "example": "Confidential"
                },
                "compiledTermsNotes": {
                  "type": "string",
                  "description": "Compiled terms notes",
                  "example": "Confidential"
                },
                "createdAt": {
                  "type": "string",
                  "description": "created at",
                  "example": "2023-12-12T09:27:42.355Z"
                },
                "updatedAt": {
                  "type": "string",
                  "description": "updated at",
                  "example": "2023-12-12T09:27:42.355Z"
                }
              },
              "required": [
                "_id",
                "status",
                "liveMode",
                "altId",
                "altType",
                "name",
                "invoices",
                "businessDetails",
                "currency",
                "contactDetails",
                "items",
                "total",
                "title",
                "termsNotes",
                "compiledTermsNotes",
                "createdAt",
                "updatedAt"
              ],
              "title": "GetScheduleResponseDto"
            }
          },
          "total": {
            "type": "number",
            "description": "Total number of Schedules",
            "example": 100
          }
        },
        "required": [
          "schedules",
          "total"
        ],
        "title": "ListSchedulesResponseDto"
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

const response = await ghl.invoices.listSchedules({ altId: '<ALTID>', altType: '<ALTTYPE>', limit: '<LIMIT>', offset: '<OFFSET>' });
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

response = await client.invoices.list_schedules(altId='<ALTID>', altType='<ALTTYPE>', limit='<LIMIT>', offset='<OFFSET>')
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

$response = $ghl->invoices->listSchedules(['altId' => '<ALTID>', 'altType' => '<ALTTYPE>', 'limit' => '<LIMIT>', 'offset' => '<OFFSET>']);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X GET 'https://services.leadconnectorhq.com/invoices/schedule?altId=<ALTID>&altType=<ALTTYPE>&limit=<LIMIT>&offset=<OFFSET>' \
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
  const response = await fetch('https://services.leadconnectorhq.com/invoices/schedule?altId=<ALTID>&altType=<ALTTYPE>&limit=<LIMIT>&offset=<OFFSET>', options);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

**Python**

```python
import requests

url = "https://services.leadconnectorhq.com/invoices/schedule"

headers = {
    "Authorization": "Bearer <TOKEN>",
    "Version": "v3"
}

params = {
    "altId": "<ALTID>",
    "altType": "<ALTTYPE>",
    "limit": "<LIMIT>",
    "offset": "<OFFSET>"
}

response = requests.get(url, params=params, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/invoices/schedule?altId=<ALTID>&altType=<ALTTYPE>&limit=<LIMIT>&offset=<OFFSET>',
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
  .get("https://services.leadconnectorhq.com/invoices/schedule?altId=<ALTID>&altType=<ALTTYPE>&limit=<LIMIT>&offset=<OFFSET>")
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
  url := "https://services.leadconnectorhq.com/invoices/schedule?altId=<ALTID>&altType=<ALTTYPE>&limit=<LIMIT>&offset=<OFFSET>"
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

url = URI("https://services.leadconnectorhq.com/invoices/schedule?altId=<ALTID>&altType=<ALTTYPE>&limit=<LIMIT>&offset=<OFFSET>")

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

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/invoices/schedule?altId=<ALTID>&altType=<ALTTYPE>&limit=<LIMIT>&offset=<OFFSET>' -Method 'GET' -Headers $headers
$response | ConvertTo-Json
```
