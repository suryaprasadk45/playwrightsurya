@regression @employee
Feature: Employee

  @read-only
  Scenario: Employee listing is accessible
    Given I am signed in to Employee module
    When I open the employee module
    Then the employee listing should be available

  @read-only
  Scenario: Employee filters are available
    Given I am signed in to Employee module
    When I open the employee module
    Then employee filter controls should be available
