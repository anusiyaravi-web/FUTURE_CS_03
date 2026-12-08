# API Security Risk Analysis

**Internship Task:** Task 3 – API Security Risk Analysis  
**Task ID:** FUTURE_CS_03

## Project Overview

This project focuses on analyzing API security through API request testing, response validation, security risk assessment, and documentation.

The testing was performed using Postman with the JSONPlaceholder public REST API to examine API responses and identify potential security concerns.

## Objectives

- Understand REST API functionality.
- Perform API request testing using Postman.
- Analyze HTTP response status codes.
- Review important API security areas.
- Identify potential security risks.
- Prepare a security risk analysis report.

## Tools and Technologies

- **Postman** – API request testing
- **JSONPlaceholder** – Public REST API
- **JSON** – API request and response format
- **Microsoft Excel** – Risk analysis
- **Microsoft Word** – Report preparation
- **Markdown** – Documentation

## API Testing Details

Base URL: https://jsonplaceholder.typicode.com

The following GET requests were tested:

| API Endpoint | Method | Expected Result | Status |
|---|---|---|---|
| /users | GET | 200 OK | PASS |
| /posts | GET | 200 OK | PASS |
| /comments | GET | 200 OK | PASS |
| /users/1 | GET | 200 OK | PASS |

All four tested requests returned successful HTTP 200 responses.

## Security Areas Analyzed

The following five security areas were considered:

1. Authentication
2. Authorization
3. Rate Limiting
4. Input Validation
5. Data Exposure

**Testing Limitations:**

Authentication, Authorization, Rate Limiting, and Input Validation were marked as Not Testable within the scope of the available public API and performed tests.

No data exposure issue was observed in the tested responses. This observation does not establish that the API is completely secure.

## Project Structure

```text
API-Security-Risk-Analysis/
│
├── API_Collection/
│   └── API_Requests.json
│
├── Documentation/
│   └── Testing_Methodology.md
│
├── Reports/
│   └── API_Security_Risk_Analysis_Report.pdf
│
├── Risk_Analysis/
│   └── API_Risk_Analysis.xlsx
│
├── Screenshots/
│   ├── 01_users.png
│   ├── 02_posts.png
│   ├── 03_comments.png
│   └── 04_single_user.png
│
└── README.md
```

## Deliverables

- API request collection in JSON format.
- API testing methodology documentation.
- API Security Risk Analysis report.
- API risk analysis spreadsheet.
- Postman testing screenshots.

## Conclusion

This project provided practical experience in REST API testing, HTTP response analysis, API security assessment, and technical documentation.

It helped develop an understanding of API security concepts and the importance of identifying and evaluating potential security risks.

---

**Project:** API Security Risk Analysis  
**Task ID:** FUTURE_CS_03  
**Internship:** Future Interns  
