@api
Feature: Top-up API
  A top-up can be from 20 to 500 TL, both included.

  Scenario Outline: <amount> TL is accepted
    Given a signed-in subscriber with 0 TL
    When they top up <amount> TL
    Then the response status is 201
    And the balance is <amount> TL

    Examples: At the limits
      | amount |
      | 20     |
      | 500    |

  Scenario Outline: <amount> TL is refused
    Given a signed-in subscriber with 50 TL
    When they top up <amount> TL
    Then the response status is 422
    And the balance is 50 TL

    Examples: Just outside the limits, and negative
      | amount |
      | 19     |
      | 501    |
      | -20    |

  Scenario: A top-up without signing in is refused
    Given a subscriber with 50 TL
    When they top up 100 TL
    Then the response status is 401
