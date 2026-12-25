@ui @esim
Feature: Switching to eSIM
  The payment page opens outside the app and a deep link brings the user back.
  I once found an app that crashed at that point and never opened again.

  Background:
    Given a subscriber with 100 TL
    And they are signed in to the app

  Scenario: Coming back with a valid session
    Given they are on the eSIM payment page
    When they return to the app
    Then the app confirms "You are now on eSIM"

  Scenario: The session expires on the payment page
    Given they are on the eSIM payment page
    And their session has expired
    When they return to the app
    Then the app asks them to sign in again

  Scenario: The app still opens after an expired session
    Given they are on the eSIM payment page
    And their session has expired
    And they return to the app
    When they close and reopen the app
    And they sign in to the app
    Then the app shows a balance of "100 TL"

  Scenario: A damaged session on the phone doesn't block the app
    Given the session saved on the phone is damaged
    When they close and reopen the app
    Then the app shows the sign-in form
