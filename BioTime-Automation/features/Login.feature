Feature: BioTime Cloud login

  Background:
    Given I am on the BioTime login page

  @negative
  Scenario: Required login fields are validated
    When I leave the login fields empty and verify the company
    Then the required fields should remain invalid

  @negative
  Scenario: Invalid company is rejected
    When I enter an unknown employee ID and company name
      | username    | invalid-test-user |
      | companyName | invalid-company   |
    And I verify the company
    Then login should fail with an error or remain on the login page

  @positive
  Scenario: Authorized user can verify company and sign in
    When I enter authorized test credentials
    And I verify the company
    Then I should be signed in
