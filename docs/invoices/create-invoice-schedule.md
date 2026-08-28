# Create Invoice Schedule

POST https://services.leadconnectorhq.com/invoices/schedule

API to create an invoice Schedule

## Authentication

**Scopes:** invoices/schedule.write, invoices/schedule.write

**Auth Methods:** OAuth Access Token, Private Integration Token

**Token Types:** Sub-Account Token, Agency Token

## Parameters

### Header Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `Version` | string | Yes | API Version |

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
      "post": {
        "summary": "Create Invoice Schedule",
        "operationId": "createInvoiceSchedule",
        "description": "API to create an invoice Schedule",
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
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/CreateInvoiceScheduleDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CreateInvoiceScheduleResponseDto"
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
              "invoices/schedule.write"
            ]
          },
          {
            "Agency-Access": [
              "invoices/schedule.write"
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
      "CreateInvoiceScheduleDto": {
        "type": "object",
        "properties": {
          "altId": {
            "type": "string",
            "description": "location Id / company Id based on altType",
            "example": "6578278e879ad2646715ba9c"
          },
          "altType": {
            "type": "string",
            "description": "Alt Type",
            "enum": [
              "location"
            ],
            "example": "location"
          },
          "name": {
            "type": "string"
          },
          "contactDetails": {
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
          "liveMode": {
            "type": "boolean"
          },
          "businessDetails": {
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
          },
          "currency": {
            "type": "string"
          },
          "items": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "name": {
                  "type": "string",
                  "description": "Invoice Item Name",
                  "example": "ABC Product"
                },
                "description": {
                  "type": "string",
                  "description": "Invoice descriptions",
                  "example": "ABC Corp."
                },
                "productId": {
                  "type": "string",
                  "description": "Product Id",
                  "example": "6578278e879ad2646715ba9c"
                },
                "priceId": {
                  "type": "string",
                  "description": "Price Id",
                  "example": "6578278e879ad2646715ba9c"
                },
                "currency": {
                  "type": "string",
                  "description": "Currency",
                  "example": "USD"
                },
                "amount": {
                  "type": "number",
                  "description": "Product amount",
                  "example": 999
                },
                "qty": {
                  "type": "number",
                  "description": "Product Quantity",
                  "example": 1
                },
                "taxes": {
                  "description": "Tax",
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "_id": {
                        "type": "string"
                      },
                      "name": {
                        "type": "string"
                      },
                      "rate": {
                        "type": "number"
                      },
                      "calculation": {
                        "type": "string",
                        "enum": [
                          "exclusive"
                        ]
                      },
                      "description": {
                        "type": "string"
                      },
                      "taxId": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "_id",
                      "name",
                      "rate"
                    ],
                    "title": "ItemTaxDto"
                  }
                },
                "automaticTaxCategoryId": {
                  "type": "string",
                  "description": "Tax category id for calculating automatic tax",
                  "example": "6578278e879ad2646715ba9c"
                },
                "isSetupFeeItem": {
                  "type": "boolean",
                  "description": "Setupfee item, only created when 1st invoice of recurring schedule is generated"
                },
                "type": {
                  "type": "string",
                  "description": "Price type of the item",
                  "example": "one_time",
                  "enum": [
                    "one_time",
                    "recurring"
                  ]
                },
                "taxInclusive": {
                  "type": "boolean",
                  "description": "true if item amount is tax inclusive",
                  "example": true,
                  "default": false
                }
              },
              "required": [
                "name",
                "currency",
                "amount",
                "qty"
              ],
              "title": "InvoiceItemDto"
            }
          },
          "automaticTaxesEnabled": {
            "type": "boolean",
            "description": "Automatic taxes enabled for the Invoice",
            "example": true
          },
          "discount": {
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
          },
          "termsNotes": {
            "type": "string"
          },
          "title": {
            "type": "string"
          },
          "tipsConfiguration": {
            "description": "Configuration for tips on invoices",
            "allOf": [
              {
                "type": "object",
                "properties": {
                  "tipsPercentage": {
                    "description": "Percentage of tips allowed",
                    "example": [
                      5,
                      10,
                      15
                    ],
                    "type": "array",
                    "items": {
                      "type": "string"
                    }
                  },
                  "tipsEnabled": {
                    "type": "boolean",
                    "description": "Tips enabled status",
                    "example": true
                  }
                },
                "required": [
                  "tipsPercentage",
                  "tipsEnabled"
                ],
                "title": "TipsConfigurationDto"
              }
            ]
          },
          "lateFeesConfiguration": {
            "description": "Late fees configuration for the invoices",
            "allOf": [
              {
                "type": "object",
                "properties": {
                  "enable": {
                    "type": "boolean",
                    "description": "Enable late fees",
                    "example": true
                  },
                  "value": {
                    "type": "number",
                    "description": "Late Fees Value",
                    "example": 10
                  },
                  "type": {
                    "type": "string",
                    "description": "Late Fees Type",
                    "example": "fixed",
                    "enum": [
                      "fixed",
                      "percentage"
                    ]
                  },
                  "frequency": {
                    "description": "Late Fees Frequency",
                    "allOf": [
                      {
                        "type": "object",
                        "properties": {
                          "intervalCount": {
                            "type": "number",
                            "description": "Late fees interval count",
                            "example": 10
                          },
                          "interval": {
                            "type": "string",
                            "description": "Late fees interval",
                            "example": "day",
                            "enum": [
                              "minute",
                              "hour",
                              "day",
                              "week",
                              "month",
                              "one_time"
                            ]
                          }
                        },
                        "required": [
                          "intervalCount",
                          "interval"
                        ],
                        "title": "LateFeesFrequencyDto"
                      }
                    ]
                  },
                  "grace": {
                    "description": "Late Fees Grace",
                    "allOf": [
                      {
                        "type": "object",
                        "properties": {
                          "intervalCount": {
                            "type": "number",
                            "description": "Late fees grace interval count",
                            "example": 10
                          },
                          "interval": {
                            "type": "string",
                            "description": "Late fees grace interval",
                            "example": "day",
                            "enum": [
                              "day"
                            ]
                          }
                        },
                        "required": [
                          "intervalCount",
                          "interval"
                        ],
                        "title": "LateFeesGraceDto"
                      }
                    ]
                  },
                  "maxLateFees": {
                    "description": "Max late fees payable",
                    "allOf": [
                      {
                        "type": "object",
                        "properties": {
                          "type": {
                            "type": "string",
                            "example": "fixed",
                            "enum": [
                              "fixed"
                            ]
                          },
                          "value": {
                            "type": "number",
                            "example": "10",
                            "description": "Max late fees to pay"
                          }
                        },
                        "required": [
                          "type",
                          "value"
                        ],
                        "title": "LateFeesMaxFeesDto"
                      }
                    ]
                  }
                },
                "required": [
                  "enable",
                  "value",
                  "type",
                  "frequency"
                ],
                "title": "LateFeesConfigurationDto"
              }
            ]
          },
          "invoiceNumberPrefix": {
            "type": "string",
            "description": "prefix for invoice number",
            "example": "INV-"
          },
          "paymentMethods": {
            "description": "Payment Methods for Invoices",
            "allOf": [
              {
                "type": "object",
                "properties": {
                  "stripe": {
                    "description": "Payment Method",
                    "allOf": [
                      {
                        "type": "object",
                        "properties": {
                          "enableBankDebitOnly": {
                            "type": "boolean",
                            "description": "Enable Bank Debit Only",
                            "example": false
                          }
                        },
                        "required": [
                          "enableBankDebitOnly"
                        ],
                        "title": "StripePaymentMethodDto"
                      }
                    ]
                  }
                },
                "required": [
                  "stripe"
                ],
                "title": "PaymentMethodDto"
              }
            ]
          },
          "attachments": {
            "description": "attachments for the invoice",
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "Id of the file selected",
                  "example": "6241712be68f7a98102ba272"
                },
                "name": {
                  "type": "string",
                  "description": "Name of the file ",
                  "example": "Electronics.pdf"
                },
                "url": {
                  "type": "string",
                  "description": "URL of the file",
                  "example": "https://example.com/digital-delivery"
                },
                "type": {
                  "type": "string",
                  "description": "Type of the file"
                },
                "size": {
                  "type": "number",
                  "description": "Size of the file",
                  "example": 10000
                }
              },
              "required": [
                "id",
                "name",
                "url",
                "type",
                "size"
              ],
              "title": "AttachmentsDto"
            }
          },
          "miscellaneousCharges": {
            "description": "miscellaneous charges for the invoice",
            "allOf": [
              {
                "type": "object",
                "properties": {
                  "charges": {
                    "description": "charges for the processing fee",
                    "items": {
                      "type": "array"
                    },
                    "type": "array"
                  },
                  "collectedMiscellaneousCharges": {
                    "type": "number",
                    "description": "collected miscellaneous charges",
                    "example": 10
                  },
                  "paidCharges": {
                    "description": "paid miscellaneous charges",
                    "type": "array",
                    "items": {
                      "type": "object",
                      "properties": {
                        "name": {
                          "type": "string",
                          "description": "name of the processing fee",
                          "example": "Processing Fee"
                        },
                        "charge": {
                          "type": "number",
                          "description": "charge for the processing fee",
                          "example": 10
                        },
                        "amount": {
                          "type": "number",
                          "description": "amount of the processing fee",
                          "example": 10
                        },
                        "_id": {
                          "type": "string",
                          "description": "id of the processing fee",
                          "example": "673d01d7d547648a8dab6211"
                        }
                      },
                      "required": [
                        "name",
                        "charge",
                        "amount",
                        "_id"
                      ],
                      "title": "ProcessingFeePaidChargeDto"
                    }
                  }
                },
                "required": [
                  "charges"
                ],
                "title": "ProcessingFeeDto"
              }
            ]
          }
        },
        "required": [
          "altId",
          "altType",
          "name",
          "contactDetails",
          "schedule",
          "liveMode",
          "businessDetails",
          "currency",
          "items",
          "discount"
        ],
        "title": "CreateInvoiceScheduleDto"
      },
      "CreateInvoiceScheduleResponseDto": {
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
        "title": "CreateInvoiceScheduleResponseDto"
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
  "altId": "6578278e879ad2646715ba9c",
  "altType": "location",
  "contactDetails": {
    "id": "6578278e879ad2646715ba9c",
    "name": "Alex",
    "phoneNo": "+1234567890",
    "email": "alex@example.com",
    "additionalEmails": [
      {
        "email": "alex@example.com"
      }
    ],
    "companyName": "ABC Corp.",
    "address": {
      "addressLine1": "9931 Beechwood",
      "addressLine2": "Beechwood",
      "city": "St. Houston",
      "state": "TX",
      "countryCode": "US",
      "postalCode": "559-6993"
    },
    "customFields": []
  },
  "schedule": {
    "rrule": {
      "intervalType": "monthly",
      "interval": 2,
      "startDate": "2023-01-01",
      "startTime": "20:45:00",
      "endDate": "2029-11-01",
      "endTime": "18:45:00",
      "dayOfMonth": 15,
      "dayOfWeek": "mo",
      "numOfWeek": -1,
      "monthOfYear": "jan",
      "count": 10,
      "daysBefore": 5,
      "useStartAsPrimaryUserAccepted": true,
      "endType": "by"
    }
  },
  "businessDetails": {
    "logoUrl": "https://example.com/logo.png",
    "name": "ABC Corp.",
    "phoneNo": "+1-214-559-6993",
    "address": "9931 Beechwood, TX",
    "website": "wwww.example.com",
    "customValues": []
  },
  "items": [
    {
      "name": "ABC Product",
      "description": "ABC Corp.",
      "productId": "6578278e879ad2646715ba9c",
      "priceId": "6578278e879ad2646715ba9c",
      "currency": "USD",
      "amount": 999,
      "qty": 1,
      "taxes": [],
      "automaticTaxCategoryId": "6578278e879ad2646715ba9c",
      "type": "one_time",
      "taxInclusive": true
    }
  ],
  "automaticTaxesEnabled": true,
  "discount": {
    "value": 10,
    "type": "percentage",
    "validOnProductIds": "[ '6579751d56f60276e5bd4154' ]"
  },
  "tipsConfiguration": {
    "tipsPercentage": [
      5,
      10,
      15
    ],
    "tipsEnabled": true
  },
  "lateFeesConfiguration": {
    "enable": true,
    "value": 10,
    "type": "fixed",
    "frequency": {
      "intervalCount": 10,
      "interval": "day"
    },
    "grace": {
      "intervalCount": 10,
      "interval": "day"
    },
    "maxLateFees": {
      "type": "fixed",
      "value": "10"
    }
  },
  "invoiceNumberPrefix": "INV-",
  "paymentMethods": {
    "stripe": {
      "enableBankDebitOnly": false
    }
  },
  "attachments": [
    {
      "id": "6241712be68f7a98102ba272",
      "name": "Electronics.pdf",
      "url": "https://example.com/digital-delivery",
      "size": 10000
    }
  ],
  "miscellaneousCharges": {
    "charges": [
      []
    ],
    "collectedMiscellaneousCharges": 10,
    "paidCharges": [
      {
        "name": "Processing Fee",
        "charge": 10,
        "amount": 10,
        "_id": "673d01d7d547648a8dab6211"
      }
    ]
  }
};

const response = await ghl.invoices.createInvoiceSchedule(body);
console.log(response);
```

**Python** (`gohighlevel-api-client`)

```python
from highlevel import HighLevel

client = HighLevel(
    private_integration_token='<PRIVATE_INTEGRATION_TOKEN>'
)

body = {
    "altId": "6578278e879ad2646715ba9c",
    "altType": "location",
    "contactDetails": {
        "id": "6578278e879ad2646715ba9c",
        "name": "Alex",
        "phoneNo": "+1234567890",
        "email": "alex@example.com",
        "additionalEmails": [
            {
                "email": "alex@example.com"
            }
        ],
        "companyName": "ABC Corp.",
        "address": {
            "addressLine1": "9931 Beechwood",
            "addressLine2": "Beechwood",
            "city": "St. Houston",
            "state": "TX",
            "countryCode": "US",
            "postalCode": "559-6993"
        },
        "customFields": []
    },
    "schedule": {
        "rrule": {
            "intervalType": "monthly",
            "interval": 2,
            "startDate": "2023-01-01",
            "startTime": "20:45:00",
            "endDate": "2029-11-01",
            "endTime": "18:45:00",
            "dayOfMonth": 15,
            "dayOfWeek": "mo",
            "numOfWeek": -1,
            "monthOfYear": "jan",
            "count": 10,
            "daysBefore": 5,
            "useStartAsPrimaryUserAccepted": true,
            "endType": "by"
        }
    },
    "businessDetails": {
        "logoUrl": "https://example.com/logo.png",
        "name": "ABC Corp.",
        "phoneNo": "+1-214-559-6993",
        "address": "9931 Beechwood, TX",
        "website": "wwww.example.com",
        "customValues": []
    },
    "items": [
        {
            "name": "ABC Product",
            "description": "ABC Corp.",
            "productId": "6578278e879ad2646715ba9c",
            "priceId": "6578278e879ad2646715ba9c",
            "currency": "USD",
            "amount": 999,
            "qty": 1,
            "taxes": [],
            "automaticTaxCategoryId": "6578278e879ad2646715ba9c",
            "type": "one_time",
            "taxInclusive": true
        }
    ],
    "automaticTaxesEnabled": true,
    "discount": {
        "value": 10,
        "type": "percentage",
        "validOnProductIds": "[ '6579751d56f60276e5bd4154' ]"
    },
    "tipsConfiguration": {
        "tipsPercentage": [
            5,
            10,
            15
        ],
        "tipsEnabled": true
    },
    "lateFeesConfiguration": {
        "enable": true,
        "value": 10,
        "type": "fixed",
        "frequency": {
            "intervalCount": 10,
            "interval": "day"
        },
        "grace": {
            "intervalCount": 10,
            "interval": "day"
        },
        "maxLateFees": {
            "type": "fixed",
            "value": "10"
        }
    },
    "invoiceNumberPrefix": "INV-",
    "paymentMethods": {
        "stripe": {
            "enableBankDebitOnly": false
        }
    },
    "attachments": [
        {
            "id": "6241712be68f7a98102ba272",
            "name": "Electronics.pdf",
            "url": "https://example.com/digital-delivery",
            "size": 10000
        }
    ],
    "miscellaneousCharges": {
        "charges": [
            []
        ],
        "collectedMiscellaneousCharges": 10,
        "paidCharges": [
            {
                "name": "Processing Fee",
                "charge": 10,
                "amount": 10,
                "_id": "673d01d7d547648a8dab6211"
            }
        ]
    }
}

response = await client.invoices.create_invoice_schedule(body=body)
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
    'altId' => '6578278e879ad2646715ba9c',
    'altType' => 'location',
    'contactDetails' => [
        'id' => '6578278e879ad2646715ba9c',
        'name' => 'Alex',
        'phoneNo' => '+1234567890',
        'email' => 'alex@example.com',
        'additionalEmails' => [
            [
                'email' => 'alex@example.com'
            ]
        ],
        'companyName' => 'ABC Corp.',
        'address' => [
            'addressLine1' => '9931 Beechwood',
            'addressLine2' => 'Beechwood',
            'city' => 'St. Houston',
            'state' => 'TX',
            'countryCode' => 'US',
            'postalCode' => '559-6993'
        ],
        'customFields' => []
    ],
    'schedule' => [
        'rrule' => [
            'intervalType' => 'monthly',
            'interval' => 2,
            'startDate' => '2023-01-01',
            'startTime' => '20:45:00',
            'endDate' => '2029-11-01',
            'endTime' => '18:45:00',
            'dayOfMonth' => 15,
            'dayOfWeek' => 'mo',
            'numOfWeek' => -1,
            'monthOfYear' => 'jan',
            'count' => 10,
            'daysBefore' => 5,
            'useStartAsPrimaryUserAccepted' => true,
            'endType' => 'by'
        ]
    ],
    'businessDetails' => [
        'logoUrl' => 'https://example.com/logo.png',
        'name' => 'ABC Corp.',
        'phoneNo' => '+1-214-559-6993',
        'address' => '9931 Beechwood, TX',
        'website' => 'wwww.example.com',
        'customValues' => []
    ],
    'items' => [
        [
            'name' => 'ABC Product',
            'description' => 'ABC Corp.',
            'productId' => '6578278e879ad2646715ba9c',
            'priceId' => '6578278e879ad2646715ba9c',
            'currency' => 'USD',
            'amount' => 999,
            'qty' => 1,
            'taxes' => [],
            'automaticTaxCategoryId' => '6578278e879ad2646715ba9c',
            'type' => 'one_time',
            'taxInclusive' => true
        ]
    ],
    'automaticTaxesEnabled' => true,
    'discount' => [
        'value' => 10,
        'type' => 'percentage',
        'validOnProductIds' => '[ \'6579751d56f60276e5bd4154\' ]'
    ],
    'tipsConfiguration' => [
        'tipsPercentage' => [
            5,
            10,
            15
        ],
        'tipsEnabled' => true
    ],
    'lateFeesConfiguration' => [
        'enable' => true,
        'value' => 10,
        'type' => 'fixed',
        'frequency' => [
            'intervalCount' => 10,
            'interval' => 'day'
        ],
        'grace' => [
            'intervalCount' => 10,
            'interval' => 'day'
        ],
        'maxLateFees' => [
            'type' => 'fixed',
            'value' => '10'
        ]
    ],
    'invoiceNumberPrefix' => 'INV-',
    'paymentMethods' => [
        'stripe' => [
            'enableBankDebitOnly' => false
        ]
    ],
    'attachments' => [
        [
            'id' => '6241712be68f7a98102ba272',
            'name' => 'Electronics.pdf',
            'url' => 'https://example.com/digital-delivery',
            'size' => 10000
        ]
    ],
    'miscellaneousCharges' => [
        'charges' => [
            []
        ],
        'collectedMiscellaneousCharges' => 10,
        'paidCharges' => [
            [
                'name' => 'Processing Fee',
                'charge' => 10,
                'amount' => 10,
                '_id' => '673d01d7d547648a8dab6211'
            ]
        ]
    ]
];

$response = $ghl->invoices->createInvoiceSchedule($body);
echo json_encode($response, JSON_PRETTY_PRINT);
```

## Code Examples

**cURL**

```bash
curl -L -X POST 'https://services.leadconnectorhq.com/invoices/schedule' \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Version: v3' \
  -H 'Content-Type: application/json' \
  --data-raw '{
  "altId": "6578278e879ad2646715ba9c",
  "altType": "location",
  "contactDetails": {
    "id": "6578278e879ad2646715ba9c",
    "name": "Alex",
    "phoneNo": "+1234567890",
    "email": "alex@example.com",
    "additionalEmails": [
      {
        "email": "alex@example.com"
      }
    ],
    "companyName": "ABC Corp.",
    "address": {
      "addressLine1": "9931 Beechwood",
      "addressLine2": "Beechwood",
      "city": "St. Houston",
      "state": "TX",
      "countryCode": "US",
      "postalCode": "559-6993"
    },
    "customFields": []
  },
  "schedule": {
    "rrule": {
      "intervalType": "monthly",
      "interval": 2,
      "startDate": "2023-01-01",
      "startTime": "20:45:00",
      "endDate": "2029-11-01",
      "endTime": "18:45:00",
      "dayOfMonth": 15,
      "dayOfWeek": "mo",
      "numOfWeek": -1,
      "monthOfYear": "jan",
      "count": 10,
      "daysBefore": 5,
      "useStartAsPrimaryUserAccepted": true,
      "endType": "by"
    }
  },
  "businessDetails": {
    "logoUrl": "https://example.com/logo.png",
    "name": "ABC Corp.",
    "phoneNo": "+1-214-559-6993",
    "address": "9931 Beechwood, TX",
    "website": "wwww.example.com",
    "customValues": []
  },
  "items": [
    {
      "name": "ABC Product",
      "description": "ABC Corp.",
      "productId": "6578278e879ad2646715ba9c",
      "priceId": "6578278e879ad2646715ba9c",
      "currency": "USD",
      "amount": 999,
      "qty": 1,
      "taxes": [],
      "automaticTaxCategoryId": "6578278e879ad2646715ba9c",
      "type": "one_time",
      "taxInclusive": true
    }
  ],
  "automaticTaxesEnabled": true,
  "discount": {
    "value": 10,
    "type": "percentage",
    "validOnProductIds": "[ '6579751d56f60276e5bd4154' ]"
  },
  "tipsConfiguration": {
    "tipsPercentage": [
      5,
      10,
      15
    ],
    "tipsEnabled": true
  },
  "lateFeesConfiguration": {
    "enable": true,
    "value": 10,
    "type": "fixed",
    "frequency": {
      "intervalCount": 10,
      "interval": "day"
    },
    "grace": {
      "intervalCount": 10,
      "interval": "day"
    },
    "maxLateFees": {
      "type": "fixed",
      "value": "10"
    }
  },
  "invoiceNumberPrefix": "INV-",
  "paymentMethods": {
    "stripe": {
      "enableBankDebitOnly": false
    }
  },
  "attachments": [
    {
      "id": "6241712be68f7a98102ba272",
      "name": "Electronics.pdf",
      "url": "https://example.com/digital-delivery",
      "size": 10000
    }
  ],
  "miscellaneousCharges": {
    "charges": [
      []
    ],
    "collectedMiscellaneousCharges": 10,
    "paidCharges": [
      {
        "name": "Processing Fee",
        "charge": 10,
        "amount": 10,
        "_id": "673d01d7d547648a8dab6211"
      }
    ]
  }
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
      "altId": "6578278e879ad2646715ba9c",
      "altType": "location",
      "contactDetails": {
        "id": "6578278e879ad2646715ba9c",
        "name": "Alex",
        "phoneNo": "+1234567890",
        "email": "alex@example.com",
        "additionalEmails": [
          {
            "email": "alex@example.com"
          }
        ],
        "companyName": "ABC Corp.",
        "address": {
          "addressLine1": "9931 Beechwood",
          "addressLine2": "Beechwood",
          "city": "St. Houston",
          "state": "TX",
          "countryCode": "US",
          "postalCode": "559-6993"
        },
        "customFields": []
      },
      "schedule": {
        "rrule": {
          "intervalType": "monthly",
          "interval": 2,
          "startDate": "2023-01-01",
          "startTime": "20:45:00",
          "endDate": "2029-11-01",
          "endTime": "18:45:00",
          "dayOfMonth": 15,
          "dayOfWeek": "mo",
          "numOfWeek": -1,
          "monthOfYear": "jan",
          "count": 10,
          "daysBefore": 5,
          "useStartAsPrimaryUserAccepted": true,
          "endType": "by"
        }
      },
      "businessDetails": {
        "logoUrl": "https://example.com/logo.png",
        "name": "ABC Corp.",
        "phoneNo": "+1-214-559-6993",
        "address": "9931 Beechwood, TX",
        "website": "wwww.example.com",
        "customValues": []
      },
      "items": [
        {
          "name": "ABC Product",
          "description": "ABC Corp.",
          "productId": "6578278e879ad2646715ba9c",
          "priceId": "6578278e879ad2646715ba9c",
          "currency": "USD",
          "amount": 999,
          "qty": 1,
          "taxes": [],
          "automaticTaxCategoryId": "6578278e879ad2646715ba9c",
          "type": "one_time",
          "taxInclusive": true
        }
      ],
      "automaticTaxesEnabled": true,
      "discount": {
        "value": 10,
        "type": "percentage",
        "validOnProductIds": "[ '6579751d56f60276e5bd4154' ]"
      },
      "tipsConfiguration": {
        "tipsPercentage": [
          5,
          10,
          15
        ],
        "tipsEnabled": true
      },
      "lateFeesConfiguration": {
        "enable": true,
        "value": 10,
        "type": "fixed",
        "frequency": {
          "intervalCount": 10,
          "interval": "day"
        },
        "grace": {
          "intervalCount": 10,
          "interval": "day"
        },
        "maxLateFees": {
          "type": "fixed",
          "value": "10"
        }
      },
      "invoiceNumberPrefix": "INV-",
      "paymentMethods": {
        "stripe": {
          "enableBankDebitOnly": false
        }
      },
      "attachments": [
        {
          "id": "6241712be68f7a98102ba272",
          "name": "Electronics.pdf",
          "url": "https://example.com/digital-delivery",
          "size": 10000
        }
      ],
      "miscellaneousCharges": {
        "charges": [
          []
        ],
        "collectedMiscellaneousCharges": 10,
        "paidCharges": [
          {
            "name": "Processing Fee",
            "charge": 10,
            "amount": 10,
            "_id": "673d01d7d547648a8dab6211"
          }
        ]
      }
  })
};

try {
  const response = await fetch('https://services.leadconnectorhq.com/invoices/schedule', options);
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

payload = {
    "altId": "6578278e879ad2646715ba9c",
    "altType": "location",
    "contactDetails": {
        "id": "6578278e879ad2646715ba9c",
        "name": "Alex",
        "phoneNo": "+1234567890",
        "email": "alex@example.com",
        "additionalEmails": [
            {
                "email": "alex@example.com"
            }
        ],
        "companyName": "ABC Corp.",
        "address": {
            "addressLine1": "9931 Beechwood",
            "addressLine2": "Beechwood",
            "city": "St. Houston",
            "state": "TX",
            "countryCode": "US",
            "postalCode": "559-6993"
        },
        "customFields": []
    },
    "schedule": {
        "rrule": {
            "intervalType": "monthly",
            "interval": 2,
            "startDate": "2023-01-01",
            "startTime": "20:45:00",
            "endDate": "2029-11-01",
            "endTime": "18:45:00",
            "dayOfMonth": 15,
            "dayOfWeek": "mo",
            "numOfWeek": -1,
            "monthOfYear": "jan",
            "count": 10,
            "daysBefore": 5,
            "useStartAsPrimaryUserAccepted": true,
            "endType": "by"
        }
    },
    "businessDetails": {
        "logoUrl": "https://example.com/logo.png",
        "name": "ABC Corp.",
        "phoneNo": "+1-214-559-6993",
        "address": "9931 Beechwood, TX",
        "website": "wwww.example.com",
        "customValues": []
    },
    "items": [
        {
            "name": "ABC Product",
            "description": "ABC Corp.",
            "productId": "6578278e879ad2646715ba9c",
            "priceId": "6578278e879ad2646715ba9c",
            "currency": "USD",
            "amount": 999,
            "qty": 1,
            "taxes": [],
            "automaticTaxCategoryId": "6578278e879ad2646715ba9c",
            "type": "one_time",
            "taxInclusive": true
        }
    ],
    "automaticTaxesEnabled": true,
    "discount": {
        "value": 10,
        "type": "percentage",
        "validOnProductIds": "[ '6579751d56f60276e5bd4154' ]"
    },
    "tipsConfiguration": {
        "tipsPercentage": [
            5,
            10,
            15
        ],
        "tipsEnabled": true
    },
    "lateFeesConfiguration": {
        "enable": true,
        "value": 10,
        "type": "fixed",
        "frequency": {
            "intervalCount": 10,
            "interval": "day"
        },
        "grace": {
            "intervalCount": 10,
            "interval": "day"
        },
        "maxLateFees": {
            "type": "fixed",
            "value": "10"
        }
    },
    "invoiceNumberPrefix": "INV-",
    "paymentMethods": {
        "stripe": {
            "enableBankDebitOnly": false
        }
    },
    "attachments": [
        {
            "id": "6241712be68f7a98102ba272",
            "name": "Electronics.pdf",
            "url": "https://example.com/digital-delivery",
            "size": 10000
        }
    ],
    "miscellaneousCharges": {
        "charges": [
            []
        ],
        "collectedMiscellaneousCharges": 10,
        "paidCharges": [
            {
                "name": "Processing Fee",
                "charge": 10,
                "amount": 10,
                "_id": "673d01d7d547648a8dab6211"
            }
        ]
    }
}

response = requests.post(url, json=payload, headers=headers)
print(response.json())
```

**PHP**

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => 'https://services.leadconnectorhq.com/invoices/schedule',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => 'POST',
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer <TOKEN>',
    'Version: v3',
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => '{
  "altId": "6578278e879ad2646715ba9c",
  "altType": "location",
  "contactDetails": {
    "id": "6578278e879ad2646715ba9c",
    "name": "Alex",
    "phoneNo": "+1234567890",
    "email": "alex@example.com",
    "additionalEmails": [
      {
        "email": "alex@example.com"
      }
    ],
    "companyName": "ABC Corp.",
    "address": {
      "addressLine1": "9931 Beechwood",
      "addressLine2": "Beechwood",
      "city": "St. Houston",
      "state": "TX",
      "countryCode": "US",
      "postalCode": "559-6993"
    },
    "customFields": []
  },
  "schedule": {
    "rrule": {
      "intervalType": "monthly",
      "interval": 2,
      "startDate": "2023-01-01",
      "startTime": "20:45:00",
      "endDate": "2029-11-01",
      "endTime": "18:45:00",
      "dayOfMonth": 15,
      "dayOfWeek": "mo",
      "numOfWeek": -1,
      "monthOfYear": "jan",
      "count": 10,
      "daysBefore": 5,
      "useStartAsPrimaryUserAccepted": true,
      "endType": "by"
    }
  },
  "businessDetails": {
    "logoUrl": "https://example.com/logo.png",
    "name": "ABC Corp.",
    "phoneNo": "+1-214-559-6993",
    "address": "9931 Beechwood, TX",
    "website": "wwww.example.com",
    "customValues": []
  },
  "items": [
    {
      "name": "ABC Product",
      "description": "ABC Corp.",
      "productId": "6578278e879ad2646715ba9c",
      "priceId": "6578278e879ad2646715ba9c",
      "currency": "USD",
      "amount": 999,
      "qty": 1,
      "taxes": [],
      "automaticTaxCategoryId": "6578278e879ad2646715ba9c",
      "type": "one_time",
      "taxInclusive": true
    }
  ],
  "automaticTaxesEnabled": true,
  "discount": {
    "value": 10,
    "type": "percentage",
    "validOnProductIds": "[ '6579751d56f60276e5bd4154' ]"
  },
  "tipsConfiguration": {
    "tipsPercentage": [
      5,
      10,
      15
    ],
    "tipsEnabled": true
  },
  "lateFeesConfiguration": {
    "enable": true,
    "value": 10,
    "type": "fixed",
    "frequency": {
      "intervalCount": 10,
      "interval": "day"
    },
    "grace": {
      "intervalCount": 10,
      "interval": "day"
    },
    "maxLateFees": {
      "type": "fixed",
      "value": "10"
    }
  },
  "invoiceNumberPrefix": "INV-",
  "paymentMethods": {
    "stripe": {
      "enableBankDebitOnly": false
    }
  },
  "attachments": [
    {
      "id": "6241712be68f7a98102ba272",
      "name": "Electronics.pdf",
      "url": "https://example.com/digital-delivery",
      "size": 10000
    }
  ],
  "miscellaneousCharges": {
    "charges": [
      []
    ],
    "collectedMiscellaneousCharges": 10,
    "paidCharges": [
      {
        "name": "Processing Fee",
        "charge": 10,
        "amount": 10,
        "_id": "673d01d7d547648a8dab6211"
      }
    ]
  }
}',
]);

$response = curl_exec($curl);
curl_close($curl);
echo $response;
```

**Java**

```java
HttpResponse<String> response = Unirest
  .post("https://services.leadconnectorhq.com/invoices/schedule")
  .header("Authorization", "Bearer <TOKEN>")
  .header("Version", "v3")
  .header("Content-Type", "application/json")
  .body("{\"altId\":\"6578278e879ad2646715ba9c\",\"altType\":\"location\",\"contactDetails\":{\"id\":\"6578278e879ad2646715ba9c\",\"name\":\"Alex\",\"phoneNo\":\"+1234567890\",\"email\":\"alex@example.com\",\"additionalEmails\":[{\"email\":\"alex@example.com\"}],\"companyName\":\"ABC Corp.\",\"address\":{\"addressLine1\":\"9931 Beechwood\",\"addressLine2\":\"Beechwood\",\"city\":\"St. Houston\",\"state\":\"TX\",\"countryCode\":\"US\",\"postalCode\":\"559-6993\"},\"customFields\":[]},\"schedule\":{\"rrule\":{\"intervalType\":\"monthly\",\"interval\":2,\"startDate\":\"2023-01-01\",\"startTime\":\"20:45:00\",\"endDate\":\"2029-11-01\",\"endTime\":\"18:45:00\",\"dayOfMonth\":15,\"dayOfWeek\":\"mo\",\"numOfWeek\":-1,\"monthOfYear\":\"jan\",\"count\":10,\"daysBefore\":5,\"useStartAsPrimaryUserAccepted\":true,\"endType\":\"by\"}},\"businessDetails\":{\"logoUrl\":\"https://example.com/logo.png\",\"name\":\"ABC Corp.\",\"phoneNo\":\"+1-214-559-6993\",\"address\":\"9931 Beechwood, TX\",\"website\":\"wwww.example.com\",\"customValues\":[]},\"items\":[{\"name\":\"ABC Product\",\"description\":\"ABC Corp.\",\"productId\":\"6578278e879ad2646715ba9c\",\"priceId\":\"6578278e879ad2646715ba9c\",\"currency\":\"USD\",\"amount\":999,\"qty\":1,\"taxes\":[],\"automaticTaxCategoryId\":\"6578278e879ad2646715ba9c\",\"type\":\"one_time\",\"taxInclusive\":true}],\"automaticTaxesEnabled\":true,\"discount\":{\"value\":10,\"type\":\"percentage\",\"validOnProductIds\":\"[ '6579751d56f60276e5bd4154' ]\"},\"tipsConfiguration\":{\"tipsPercentage\":[5,10,15],\"tipsEnabled\":true},\"lateFeesConfiguration\":{\"enable\":true,\"value\":10,\"type\":\"fixed\",\"frequency\":{\"intervalCount\":10,\"interval\":\"day\"},\"grace\":{\"intervalCount\":10,\"interval\":\"day\"},\"maxLateFees\":{\"type\":\"fixed\",\"value\":\"10\"}},\"invoiceNumberPrefix\":\"INV-\",\"paymentMethods\":{\"stripe\":{\"enableBankDebitOnly\":false}},\"attachments\":[{\"id\":\"6241712be68f7a98102ba272\",\"name\":\"Electronics.pdf\",\"url\":\"https://example.com/digital-delivery\",\"size\":10000}],\"miscellaneousCharges\":{\"charges\":[[]],\"collectedMiscellaneousCharges\":10,\"paidCharges\":[{\"name\":\"Processing Fee\",\"charge\":10,\"amount\":10,\"_id\":\"673d01d7d547648a8dab6211\"}]}}")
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
  url := "https://services.leadconnectorhq.com/invoices/schedule"
  payload := strings.NewReader(`{
  "altId": "6578278e879ad2646715ba9c",
  "altType": "location",
  "contactDetails": {
    "id": "6578278e879ad2646715ba9c",
    "name": "Alex",
    "phoneNo": "+1234567890",
    "email": "alex@example.com",
    "additionalEmails": [
      {
        "email": "alex@example.com"
      }
    ],
    "companyName": "ABC Corp.",
    "address": {
      "addressLine1": "9931 Beechwood",
      "addressLine2": "Beechwood",
      "city": "St. Houston",
      "state": "TX",
      "countryCode": "US",
      "postalCode": "559-6993"
    },
    "customFields": []
  },
  "schedule": {
    "rrule": {
      "intervalType": "monthly",
      "interval": 2,
      "startDate": "2023-01-01",
      "startTime": "20:45:00",
      "endDate": "2029-11-01",
      "endTime": "18:45:00",
      "dayOfMonth": 15,
      "dayOfWeek": "mo",
      "numOfWeek": -1,
      "monthOfYear": "jan",
      "count": 10,
      "daysBefore": 5,
      "useStartAsPrimaryUserAccepted": true,
      "endType": "by"
    }
  },
  "businessDetails": {
    "logoUrl": "https://example.com/logo.png",
    "name": "ABC Corp.",
    "phoneNo": "+1-214-559-6993",
    "address": "9931 Beechwood, TX",
    "website": "wwww.example.com",
    "customValues": []
  },
  "items": [
    {
      "name": "ABC Product",
      "description": "ABC Corp.",
      "productId": "6578278e879ad2646715ba9c",
      "priceId": "6578278e879ad2646715ba9c",
      "currency": "USD",
      "amount": 999,
      "qty": 1,
      "taxes": [],
      "automaticTaxCategoryId": "6578278e879ad2646715ba9c",
      "type": "one_time",
      "taxInclusive": true
    }
  ],
  "automaticTaxesEnabled": true,
  "discount": {
    "value": 10,
    "type": "percentage",
    "validOnProductIds": "[ '6579751d56f60276e5bd4154' ]"
  },
  "tipsConfiguration": {
    "tipsPercentage": [
      5,
      10,
      15
    ],
    "tipsEnabled": true
  },
  "lateFeesConfiguration": {
    "enable": true,
    "value": 10,
    "type": "fixed",
    "frequency": {
      "intervalCount": 10,
      "interval": "day"
    },
    "grace": {
      "intervalCount": 10,
      "interval": "day"
    },
    "maxLateFees": {
      "type": "fixed",
      "value": "10"
    }
  },
  "invoiceNumberPrefix": "INV-",
  "paymentMethods": {
    "stripe": {
      "enableBankDebitOnly": false
    }
  },
  "attachments": [
    {
      "id": "6241712be68f7a98102ba272",
      "name": "Electronics.pdf",
      "url": "https://example.com/digital-delivery",
      "size": 10000
    }
  ],
  "miscellaneousCharges": {
    "charges": [
      []
    ],
    "collectedMiscellaneousCharges": 10,
    "paidCharges": [
      {
        "name": "Processing Fee",
        "charge": 10,
        "amount": 10,
        "_id": "673d01d7d547648a8dab6211"
      }
    ]
  }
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

url = URI("https://services.leadconnectorhq.com/invoices/schedule")

http = Net::HTTP.new(url.host, url.port)
http.use_ssl = true

request = Net::HTTP::Post.new(url)
request["Authorization"] = "Bearer <TOKEN>"
request["Version"] = "v3"
request["Content-Type"] = "application/json"
request.body = '{
  "altId": "6578278e879ad2646715ba9c",
  "altType": "location",
  "contactDetails": {
    "id": "6578278e879ad2646715ba9c",
    "name": "Alex",
    "phoneNo": "+1234567890",
    "email": "alex@example.com",
    "additionalEmails": [
      {
        "email": "alex@example.com"
      }
    ],
    "companyName": "ABC Corp.",
    "address": {
      "addressLine1": "9931 Beechwood",
      "addressLine2": "Beechwood",
      "city": "St. Houston",
      "state": "TX",
      "countryCode": "US",
      "postalCode": "559-6993"
    },
    "customFields": []
  },
  "schedule": {
    "rrule": {
      "intervalType": "monthly",
      "interval": 2,
      "startDate": "2023-01-01",
      "startTime": "20:45:00",
      "endDate": "2029-11-01",
      "endTime": "18:45:00",
      "dayOfMonth": 15,
      "dayOfWeek": "mo",
      "numOfWeek": -1,
      "monthOfYear": "jan",
      "count": 10,
      "daysBefore": 5,
      "useStartAsPrimaryUserAccepted": true,
      "endType": "by"
    }
  },
  "businessDetails": {
    "logoUrl": "https://example.com/logo.png",
    "name": "ABC Corp.",
    "phoneNo": "+1-214-559-6993",
    "address": "9931 Beechwood, TX",
    "website": "wwww.example.com",
    "customValues": []
  },
  "items": [
    {
      "name": "ABC Product",
      "description": "ABC Corp.",
      "productId": "6578278e879ad2646715ba9c",
      "priceId": "6578278e879ad2646715ba9c",
      "currency": "USD",
      "amount": 999,
      "qty": 1,
      "taxes": [],
      "automaticTaxCategoryId": "6578278e879ad2646715ba9c",
      "type": "one_time",
      "taxInclusive": true
    }
  ],
  "automaticTaxesEnabled": true,
  "discount": {
    "value": 10,
    "type": "percentage",
    "validOnProductIds": "[ '6579751d56f60276e5bd4154' ]"
  },
  "tipsConfiguration": {
    "tipsPercentage": [
      5,
      10,
      15
    ],
    "tipsEnabled": true
  },
  "lateFeesConfiguration": {
    "enable": true,
    "value": 10,
    "type": "fixed",
    "frequency": {
      "intervalCount": 10,
      "interval": "day"
    },
    "grace": {
      "intervalCount": 10,
      "interval": "day"
    },
    "maxLateFees": {
      "type": "fixed",
      "value": "10"
    }
  },
  "invoiceNumberPrefix": "INV-",
  "paymentMethods": {
    "stripe": {
      "enableBankDebitOnly": false
    }
  },
  "attachments": [
    {
      "id": "6241712be68f7a98102ba272",
      "name": "Electronics.pdf",
      "url": "https://example.com/digital-delivery",
      "size": 10000
    }
  ],
  "miscellaneousCharges": {
    "charges": [
      []
    ],
    "collectedMiscellaneousCharges": 10,
    "paidCharges": [
      {
        "name": "Processing Fee",
        "charge": 10,
        "amount": 10,
        "_id": "673d01d7d547648a8dab6211"
      }
    ]
  }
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
  "altId": "6578278e879ad2646715ba9c",
  "altType": "location",
  "contactDetails": {
    "id": "6578278e879ad2646715ba9c",
    "name": "Alex",
    "phoneNo": "+1234567890",
    "email": "alex@example.com",
    "additionalEmails": [
      {
        "email": "alex@example.com"
      }
    ],
    "companyName": "ABC Corp.",
    "address": {
      "addressLine1": "9931 Beechwood",
      "addressLine2": "Beechwood",
      "city": "St. Houston",
      "state": "TX",
      "countryCode": "US",
      "postalCode": "559-6993"
    },
    "customFields": []
  },
  "schedule": {
    "rrule": {
      "intervalType": "monthly",
      "interval": 2,
      "startDate": "2023-01-01",
      "startTime": "20:45:00",
      "endDate": "2029-11-01",
      "endTime": "18:45:00",
      "dayOfMonth": 15,
      "dayOfWeek": "mo",
      "numOfWeek": -1,
      "monthOfYear": "jan",
      "count": 10,
      "daysBefore": 5,
      "useStartAsPrimaryUserAccepted": true,
      "endType": "by"
    }
  },
  "businessDetails": {
    "logoUrl": "https://example.com/logo.png",
    "name": "ABC Corp.",
    "phoneNo": "+1-214-559-6993",
    "address": "9931 Beechwood, TX",
    "website": "wwww.example.com",
    "customValues": []
  },
  "items": [
    {
      "name": "ABC Product",
      "description": "ABC Corp.",
      "productId": "6578278e879ad2646715ba9c",
      "priceId": "6578278e879ad2646715ba9c",
      "currency": "USD",
      "amount": 999,
      "qty": 1,
      "taxes": [],
      "automaticTaxCategoryId": "6578278e879ad2646715ba9c",
      "type": "one_time",
      "taxInclusive": true
    }
  ],
  "automaticTaxesEnabled": true,
  "discount": {
    "value": 10,
    "type": "percentage",
    "validOnProductIds": "[ '6579751d56f60276e5bd4154' ]"
  },
  "tipsConfiguration": {
    "tipsPercentage": [
      5,
      10,
      15
    ],
    "tipsEnabled": true
  },
  "lateFeesConfiguration": {
    "enable": true,
    "value": 10,
    "type": "fixed",
    "frequency": {
      "intervalCount": 10,
      "interval": "day"
    },
    "grace": {
      "intervalCount": 10,
      "interval": "day"
    },
    "maxLateFees": {
      "type": "fixed",
      "value": "10"
    }
  },
  "invoiceNumberPrefix": "INV-",
  "paymentMethods": {
    "stripe": {
      "enableBankDebitOnly": false
    }
  },
  "attachments": [
    {
      "id": "6241712be68f7a98102ba272",
      "name": "Electronics.pdf",
      "url": "https://example.com/digital-delivery",
      "size": 10000
    }
  ],
  "miscellaneousCharges": {
    "charges": [
      []
    ],
    "collectedMiscellaneousCharges": 10,
    "paidCharges": [
      {
        "name": "Processing Fee",
        "charge": 10,
        "amount": 10,
        "_id": "673d01d7d547648a8dab6211"
      }
    ]
  }
}'

$response = Invoke-RestMethod -Uri 'https://services.leadconnectorhq.com/invoices/schedule' -Method 'POST' -Headers $headers -Body $body -ContentType 'application/json'
$response | ConvertTo-Json
```
