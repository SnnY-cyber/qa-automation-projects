@api
Feature: Sign in API

  Scenario: The right PIN opens a session
    Given a subscriber with 100 TL
    When they sign in with the right PIN
    Then the response status is 200
    And their session can read the balance

  Scenario: A wrong PIN is refused
    Given a subscriber with 100 TL
    When they sign in with a wrong PIN
    Then the response status is 401

  Scenario: Three wrong PINs lock the account
    Given a subscriber with 100 TL
    When they sign in with a wrong PIN 3 times
    And they sign in with the right PIN
    Then the response status is 423

  Scenario: An expired session is refused
    Given a signed-in subscriber with 100 TL
    And their session has expired
    When they ask for their balance
    Then the response status is 401
