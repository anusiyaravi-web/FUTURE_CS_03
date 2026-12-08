
# API SECURITY TESTING METHODOLOGY

## Project
API Security Risk Analysis

## Tool Used
Postman

## API
https://jsonplaceholder.typicode.com

## Endpoints Tested
1. GET /users
2. GET /posts
3. GET /comments
4. GET /users/1

## Security Testing Areas
1. Authentication
2. Authorization
3. Sensitive Data Exposure
4. Rate Limiting
5. Input Validation

## Testing Procedure
- Send API requests using Postman.
- Observe HTTP status codes.
- Inspect JSON response data.
- Review available authentication and authorization behaviour.
- Record findings and recommendations.
- Mark untested controls as Not Testable.

## Limitations
JSONPlaceholder is a demo API.
Testing is limited to the listed endpoints and observations.
Production-level security was not established.

## Conclusion
The tested GET endpoints returned successful responses.
Further testing is necessary to assess production-level API security.
