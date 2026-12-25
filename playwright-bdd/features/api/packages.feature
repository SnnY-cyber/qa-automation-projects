@api
Feature: Package API

  Scenario: Buying a package takes its price from the balance
    Given a signed-in subscriber with 300 TL
    When they buy the "standard" package
    Then the response status is 201
    And the balance is 50 TL

  Scenario: A package costs more than the balance
    Given a signed-in subscriber with 249 TL
    When they buy the "standard" package
    Then the response status is 402
    And the balance is 249 TL

  # A phone on a weak connection can send the same request twice.
  Scenario: The same purchase sent twice is charged once
    Given a signed-in subscriber with 300 TL
    When they send the same purchase of "mini" twice
    Then the response status is 200
    And the balance is 200 TL

  Scenario: An unknown package
    Given a signed-in subscriber with 300 TL
    When they buy the "gold" package
    Then the response status is 404
    And the balance is 300 TL
