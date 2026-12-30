@smoke @dashboard
Feature: Dashboard

  Background:
    Given I am signed in to BioTime

  @read-only
  Scenario: Dashboard loads successfully
    When I open the dashboard
    Then the dashboard title should be visible

  @read-only
  Scenario: Dashboard widgets and monitoring areas are available
    Then the dashboard should show attendance summary widgets
    And the dashboard should show charts or monitoring sections

  @read-only
  Scenario: Dashboard refresh updates the page
    When I refresh the dashboard
    Then the dashboard should remain available
