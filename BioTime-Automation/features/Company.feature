@regression @company
Feature: Company

  @read-only
  Scenario: Company department listing is accessible
    Given I am signed in to Company module
    When I open the company module
    Then company and department information should be available

  @read-only
  Scenario: Company department controls are available
    Given I am signed in to Company module
    When I open the company module
    Then department listing controls should be available
