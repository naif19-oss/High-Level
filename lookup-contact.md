# Lookup Contact By Email Or Phone - HighLevel API (v3)

> **Source:** [HighLevel API Documentation](https://marketplace.gohighlevel.com/docs/ghl/contacts/lookup-contact/)  
> **API Version:** `v3`  
> **Method:** `GET`  
> **Endpoint:** `https://services.leadconnectorhq.com/contacts/lookup`

---

## 1. Overview

Look up contacts matching an exact `email` or `phone`, scoped to a specific location, returning up to `limit` contacts (max 20) per page.

### Key Behaviors:
- **Mutual Exclusivity:** Exactly **one** of `email` or `phone` must be provided in the query.
- **Additional Match Support:** Matches against both primary and secondary/additional emails and phone numbers associated with a contact.
- **Pagination:** Uses cursor-based pagination with `nextCursor`.
- **Empty Result:** Returns an empty `contacts` array (`[]`) if no contacts match the criteria.
- **Channel:** OAuth channel only.

---

## 2. Request Details

### Endpoint
```http
GET https://services.leadconnectorhq.com/contacts/lookup
```

### Headers

| Header | Type | Required | Description / Value |
| :--- | :--- | :--- | :--- |
| `Authorization` | `string` | **Yes** | Bearer token: `Bearer <ACCESS_TOKEN>` |
| `Version` | `string` | **Yes** | API Version: `v3` (or `2021-07-28`) |
| `Accept` | `string` | No | `application/json` |

---

### Query Parameters

| Parameter | Type | Required | Default / Constraints | Description |
| :--- | :--- | :--- | :--- | :--- |
| `locationId` | `string` | **Yes** | Non-empty string | The ID of the HighLevel sub-account / location. |
| `email` | `string` | Optional* | Case-insensitive | Exact email to search for. *(Mutually exclusive with `phone`)* |
| `phone` | `string` | Optional* | E.164 format (e.g. `+18832327657`) | Exact phone number to search for. *(Mutually exclusive with `email`)* |
| `limit` | `integer` | No | Default: `20`, Max: `20` | Max number of contact records to return per page. |
| `nextCursor` | `string` | No | Opaque string | Pagination cursor returned by a previous page's response. |

*\*Note: Exactly one of `email` or `phone` must be provided.*

---

## 3. Code Examples

### cURL

#### Lookup by Email:
```bash
curl -X GET "https://services.leadconnectorhq.com/contacts/lookup?locationId=ve9EPM428h8vShlRW1KT&email=john.doe%40example.com&limit=20" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Version: v3" \
  -H "Accept: application/json"
```

#### Lookup by Phone:
```bash
curl -X GET "https://services.leadconnectorhq.com/contacts/lookup?locationId=ve9EPM428h8vShlRW1KT&phone=%2B18832327657&limit=20" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Version: v3" \
  -H "Accept: application/json"
```

---

### Python (`requests`)

```python
import requests

url = "https://services.leadconnectorhq.com/contacts/lookup"

headers = {
    "Authorization": "Bearer YOUR_ACCESS_TOKEN",
    "Version": "v3",
    "Accept": "application/json"
}

params = {
    "locationId": "ve9EPM428h8vShlRW1KT",
    "email": "john.doe@example.com",
    "limit": 20
}

response = requests.get(url, headers=headers, params=params)

if response.status_code == 200:
    data = response.json()
    contacts = data.get("contacts", [])
    next_cursor = data.get("nextCursor")
    print(f"Found {len(contacts)} contact(s)")
    for contact in contacts:
        print(f"ID: {contact.get('id')}, Name: {contact.get('name')}, Email: {contact.get('email')}")
else:
    print(f"Error {response.status_code}: {response.text}")
```

---

### JavaScript / Node.js (`fetch`)

```javascript
const locationId = "ve9EPM428h8vShlRW1KT";
const email = "john.doe@example.com";
const accessToken = "YOUR_ACCESS_TOKEN";

const queryParams = new URLSearchParams({
  locationId: locationId,
  email: email,
  limit: "20"
});

fetch(`https://services.leadconnectorhq.com/contacts/lookup?${queryParams.toString()}`, {
  method: "GET",
  headers: {
    "Authorization": `Bearer ${accessToken}`,
    "Version": "v3",
    "Accept": "application/json"
  }
})
  .then(res => {
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    return res.json();
  })
  .then(data => {
    console.log("Contacts:", data.contacts);
    console.log("Next Cursor:", data.nextCursor);
  })
  .catch(err => console.error("Request failed:", err));
```

---

## 4. Response Schema

### Response Status: `200 OK` (application/json)

```json
{
  "contacts": [
    {
      "id": "seD4PfOuKoVMLkEZqohJ",
      "name": "rubika deo",
      "locationId": "ve9EPM428h8vShlRW1KT",
      "firstName": "rubika",
      "lastName": "Deo",
      "email": "rubika@example.com",
      "emailLowerCase": "rubika@example.com",
      "timezone": "Asia/Calcutta",
      "companyName": "DGS VolMAX",
      "phone": "+18832327657",
      "dnd": true,
      "type": "lead",
      "source": "public api",
      "assignedTo": "ve9EPM428h8vShlRW1KT",
      "address1": "3535 1st St N",
      "city": "Birmingham",
      "state": "AL",
      "country": "US",
      "postalCode": "35061",
      "website": "https://www.example.com",
      "tags": [
        "nisi sint commodo amet",
        "consequat"
      ],
      "dateOfBirth": "1990-09-25",
      "dateAdded": "2021-07-02T05:18:26.704Z",
      "dateUpdated": "2021-07-02T05:18:26.704Z",
      "attachments": [],
      "ssn": "123-45-6789",
      "keyword": "test",
      "firstNameLowerCase": "rubika",
      "fullNameLowerCase": "rubika deo",
      "lastNameLowerCase": "deo",
      "lastActivity": "2021-07-16T11:39:30.564Z",
      "customFields": [
        {
          "id": "6dvNaf7VhkQ9snc5vnjJ",
          "value": "My Text"
        }
      ],
      "businessId": "641c094001436dbc2081e642",
      "attributionSource": {
        "url": "Trigger Link",
        "campaign": "Summer Sale"
      },
      "lastAttributionSource": {
        "url": "Organic Search",
        "campaign": "Brand Awareness"
      },
      "visitorId": "ve9EPM428h8vShlRW1KT",
      "dndSettings": {
        "call": {
          "status": "active",
          "message": "Do not call"
        },
        "email": {
          "status": "inactive"
        }
      }
    }
  ],
  "nextCursor": "eyJkYXRlQWRkZWQiOjE3MDAwMDAwMDAwMDAsImlkIjoiYy1sYXN0In0="
}
```

---

## 5. Field Descriptions

| Field | Type | Description |
| :--- | :--- | :--- |
| `contacts` | `array` | List of contact objects matching the criteria. |
| `contacts[].id` | `string` | Unique identifier for the contact record. |
| `contacts[].locationId` | `string` | Location / Sub-account ID to which this contact belongs. |
| `contacts[].name` | `string` | Full name of the contact. |
| `contacts[].firstName` | `string` | Contact's first name. |
| `contacts[].lastName` | `string` | Contact's last name. |
| `contacts[].email` | `string` | Primary email address. |
| `contacts[].phone` | `string` | Primary phone number in E.164 format. |
| `contacts[].dnd` | `boolean` | Indicates whether Do Not Disturb is globally active for this contact. |
| `contacts[].dndSettings` | `object` | Channel-specific DND settings (e.g. Call, SMS, Email). |
| `contacts[].tags` | `string[]` | Array of tags applied to the contact. |
| `contacts[].customFields` | `object[]` | List of custom fields with their IDs and values. |
| `contacts[].attributionSource` | `object` | First touch attribution details. |
| `contacts[].lastAttributionSource` | `object` | Last touch attribution details. |
| `nextCursor` | `string` | Cursor token for retrieving the next page of results. Present when more pages are available. |

---

## 6. Required OAuth Scopes
To invoke this endpoint with an OAuth access token, ensure your application has requested the relevant contacts permission scopes:
- `contacts.readonly` or `contacts.write`


