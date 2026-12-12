Feature: Shopping application

  Scenario: Log in with valid credentials
    Given the user is on the login page
    When the user logs in with valid credentials
    Then the product page should be displayed

  Scenario: Add a product to the cart
    Given the user is logged in
    When the user adds "iphone 13 pro" to the cart
    Then the cart should contain "iphone 13 pro"

  Scenario: Place an order successfully
    Given the user is logged in
    When the user adds "iphone 13 pro" to the cart
    And the user completes checkout with valid details
    Then the order confirmation should be displayed 

     Scenario: Place an order successfully
    Given the user is logged in
    When the user adds "iphone 13 pro" to the cart
    And the user completes checkout with valid details
    Then the order confirmation should be displayed 
    

    Scenario: Place an order successfully Imran
    Given the user is logged in
    When the user adds "iphone 13 pro" to the cart
    And the user completes checkout with valid details
    Then the order confirmation should be displayed 

    Scenario: Place an order successfully Imran
    Given the user is logged in
    When the user adds "iphone 13 pro" to the cart
    And the user completes checkout with valid details
    Then the order confirmation should be displayed 