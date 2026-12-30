# BioTime Cloud 2.0 Automation Plan

## Delivery sequence

1. Confirm the authorized environment and create the shared framework.
2. Explore and document the login and dashboard only.
3. Implement and execute Dashboard scenarios.
4. Obtain write-operation approval before automating Company or Employee writes.
5. Explore and implement Device read-only scenarios.
6. Explore Reports filters and exports, then implement read-only scenarios.
7. Run module suites independently, publish HTML reports, and investigate failures.
8. Run smoke and regression suites as the framework matures.

## Exploratory findings

### Dashboard
- Dashboard title and attendance widgets are visible.
- Observed widgets: Total Employee, On Time, Absent, Late Arrival.
- Chart sections include Present Check In Staff and Absent Staff No Check In.
- Real Time Monitoring is present.
- Automated reruns currently remain on the password/check_pwd step; this failure is reported, not bypassed.

### Company
- Top-level menu exposes Company Information, Company Structure, and Organization Chart.
- Company Structure exposes Department, Position, Area, and Holiday Location.
- Department listing exposes filters, Add, Delete selected record, Import, Personnel Transfer, History, Columns, Export, and a paged table.
- Write controls remain disabled until explicit approval.

## Module approach

### Dashboard
- Dashboard route loading
- Employee count and attendance widgets
- Chart and real-time monitoring areas
- Refresh behavior

### Company
- Company and department navigation
- Listings, search, filters, pagination
- Add/edit validation
- Duplicate validation
- Cleanup and write approval per operation

### Employee
- Listing and details
- Search, filters, pagination
- Add/edit/mandatory/duplicate validation
- Delete only test employee created by the run
- Write operations require explicit approval

### Device
- Listing, status, details, search/filter/pagination
- Read-only only
- No existing-device modifications or deletion

### Reports
- Available report discovery
- Employee/department/date filters
- Invalid date boundaries
- Generation, empty behavior, export
- Read-only unless report export creates an approved local download

## Locator strategy

- Prefer visible text and ARIA roles.
- Use application IDs and stable names only after Playwright MCP inspection.
- Avoid CSS tied to layout or generated test data.
- Capture the page DOM/snapshot when behavior differs from assumptions.

## Failure policy

- Cucumber failures retain their original assertion and report full details.
- Full-page screenshots are attached to every failed scenario.
- Tests are not weakened or assertions changed to force a pass.
- Application write attempts stop until explicit approval is received.
