Feature: Login Functionality

  Scenario: User logs into the portal
    Given I open the login page
    When I login with valid credentials
    Then I should see the dashboard
