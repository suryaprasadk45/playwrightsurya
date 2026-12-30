@regression @reports
Feature: Reports

  @read-only
  Scenario: Reports module is accessible
    Given I am signed in to Reports module
    When I open the reports module
    Then attendance report options should be available

  @read-only
  Scenario: Report categories are visible
    Given I am signed in to Reports module
    When I open the reports module
    Then report categories should be available
