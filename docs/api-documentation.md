# HTTP API

All paths below start with /api. JSON responses use the keys shown below. Authentication uses the token cookie. Mutations require an allowed Origin. Authenticated mutations additionally require X-CSRF-Token from the latest signin, signup or getuser response. Amounts in API responses are rupees.

| Method and path | Role | Request | Response example or shape |
|---|---|---|---|
| POST /auth/signup | Public | student_id, college_id, name, phone, email, password | 201 {"csrfToken":"…"} |
| POST /auth/signin | Public | email, password | {"csrfToken":"…"} |
| POST /auth/admin/signin | Public | email, password | {"csrfToken":"…"} |
| POST /auth/logout | Either | Empty | {"message":"Signed out."} |
| GET /user/getuser | Either | — | {"user":{"role":"student","name":"Sam",…},"csrfToken":"…"} |
| GET /student/profile | Student | — | {"student":{"student_id":"S001",…}} |
| POST /student/pin | Student | password and pin (six-digit string) | {"message":"Payment PIN saved."} |
| GET /user/analytics | Either | — | {"payments":[],"alerts":[]} aggregated by India calendar date and merchant. Alert groups require an administrator. |
| GET /user/notifications | Either | EventSource with credentials | Server-sent events with id and text, scoped to the student or administrator role |
| POST /device/register | Student | device_id, device_name | 201 {"device":{"device_id":"D001",…}} |
| GET /device/getdevices | Student | — | {"devices":[]} |
| GET /wallet/getwallet | Student | — | {"wallet":{"balance":5000,"status":"ACTIVE",…}} |
| GET /merchant/active | Either | — | {"merchants":[]} |
| GET /merchant/getmerchants | Admin | — | {"merchants":[]} |
| GET /merchant/:merchantId | Admin | — | {"merchant":{"name":"Bookshop",…}} |
| POST /merchant/addmerchant | Admin | name, merchant_type, optional status | 201 {"merchant":{…}} |
| PATCH /merchant/:merchantId | Admin | Subset of name, merchant_type, status | {"merchant":{…}} |
| POST /transaction/pay | Student | device_id, merchant_id, amount, reference_id, pin (six-digit string) | {"success":true,"transaction":{…},"alerts":[],"wallet":{…},"reason":"Payment successful."} |
| GET /transaction/history | Student | Page filters | {"transactions":[],"total":0,"spending":0} |
| GET /transaction/:transactionId | Owner or admin | — | {"transaction":{…}} |
| GET /admin/transactions | Admin | Page filters | {"transactions":[],"total":0,"spending":0} |
| GET /admin/dashboard | Admin | — | {"students":0,"merchants":0,"transactions":0,"successful":0,"failed":0,"volume":0,"unreviewed":0,"recent":[]} |
| GET /fraud-alert/getalerts | Admin | Page filters | {"alerts":[],"total":0} |
| GET /fraud-alert/:alertId | Admin | — | {"alert":{…},"transaction":{…},"student":{…},"merchant":{…}} |
| PATCH /fraud-alert/:alertId/review | Admin | review_outcome, either FRAUD_CONFIRMED or FALSE_POSITIVE | {"alert":{"review_status":"Reviewed",…}} |

Page defaults to 1, limit to 20 (maximum 100), and sort to desc. Ascending order uses asc. Transactions accept SUCCESS or FAILED in status and exact transaction, merchant or reference ID in search. Alerts accept Reviewed or Unreviewed in status.

Validation errors return 400. Missing or expired sessions and invalid signin credentials return 401. Role, CSRF and origin failures return 403. Missing resources and inaccessible transaction details return 404. Duplicate identifiers, mismatched reference reuse and second alert reviews return 409. A recorded failed payment returns 422 with the payment result. Oversized JSON returns 413, repeated authentication attempts return 429, and unexpected failures return 500. Errors generally carry a message field. Retry an uncertain payment using its original reference and identical payload.
