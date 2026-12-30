@smoke @device
Feature: Device

  @read-only
  Scenario: Device listing is accessible
    Given I am signed in to Device module
    When I open the device module
    Then the device listing should be available

  @read-only
  Scenario: Device filters are available
    Given I am signed in to Device module
    When I open the device module
    Then device filter controls should be available
