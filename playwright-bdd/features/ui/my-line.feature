@ui
Feature: My line

  Scenario: Signing in shows the balance
    Given a subscriber with 120 TL
    When they sign in to the app
    Then the app shows a balance of "120 TL"

  Scenario: A wrong PIN shows why
    Given a subscriber with 120 TL
    When they sign in to the app with PIN "0000"
    Then the app says "Phone number or PIN is wrong"

  Scenario: Topping up changes the balance on the screen
    Given a subscriber with 30 TL
    And they are signed in to the app
    When they top up 70 TL in the app
    Then the app shows a balance of "100 TL"

  Scenario: Buying a package without enough balance
    Given a subscriber with 99 TL
    And they are signed in to the app
    When they buy "Mini 5 GB" in the app
    Then the app says "Your balance is not enough"
    And the app shows a balance of "99 TL"
