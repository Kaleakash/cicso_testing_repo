# Software Testing Fundamentals, pytest and FastAPI
## Beginner-Friendly Training Notes for Freshers

These notes are based on the two training presentations:
1. **Software Testing Fundamentals & Testing Strategies**
2. **Python Testing with pytest & FastAPI**

The examples use one common scenario: an **E-Commerce Website** where customers view products, apply discounts, add items to a cart and place orders.

The goal is to understand testing concepts first, then practise writing tests for Python functions and FastAPI endpoints.

---

# Part 1: Software Testing Fundamentals

## 1. What is Software Testing?

Software testing is the process of checking whether an application behaves as expected.

Imagine that a customer places an order worth ₹1,000 and applies a 10% discount. The expected final amount is ₹900.

If the application displays ₹950, something is wrong. Testing helps us find this problem before customers experience it.

**Simple comparison:** Before submitting an assignment, you check your answers. Software testing is a similar checking process, but it is done on an application.

### Expected result vs actual result

- **Expected result:** What should happen according to the requirement.
- **Actual result:** What really happens when the program runs.
- **Pass:** Actual result matches expected result.
- **Fail:** Actual result does not match expected result.

Example:

| Input | Expected result | Actual result | Status |
|---|---:|---:|---|
| ₹1,000 with 10% discount | ₹900 | ₹900 | PASS |
| ₹1,000 with 10% discount | ₹900 | ₹950 | FAIL |

Testing identifies a mismatch. **Debugging** is the process of investigating the code to find the reason for that mismatch.

## 2. Why Do We Need Testing?

Consider an online shopping application.

1. A customer adds a laptop to the cart.
2. The customer applies a coupon.
3. The application calculates the discount.
4. The customer pays the amount.

A small calculation mistake can result in an incorrect payment amount.

Testing helps teams:

- **Catch bugs early:** Find problems before the application reaches customers.
- **Protect existing features:** Ensure a new coupon does not break normal checkout.
- **Support changes:** Make improvements to code with more confidence.
- **Communicate expected behaviour:** Tests show developers what the application is expected to do.

Testing reduces risk. It does not guarantee that an application has no defects.

## 3. What is a Bug?

A bug is a defect or mistake in software that causes it to behave differently from what is expected.

Example:

```python
def discounted_price(price):
    return price - 10
```

This function always subtracts ₹10.

What happens if the product price is ₹5? The result becomes `-5`, which may not be allowed by the business requirement.

Before writing a test, first agree on the correct rule. For example:
- Should the final price never go below zero?
- Should an invalid discount be rejected?

A test checks an agreed requirement. It cannot decide the business requirement for us.

## 4. What is a Test Case?

A test case describes what we want to check and what result we expect.

A useful test case has four parts:

1. **Scenario:** What behaviour are we checking?
2. **Input:** What data do we provide?
3. **Expected result:** What should happen?
4. **Actual result:** What did the application return?

Example:

| Part | Example |
|---|---|
| Scenario | Customer applies SAVE10 coupon |
| Input | Cart total = ₹1,000 |
| Expected result | Final amount = ₹900 |
| Actual result | Amount returned by the application |

If actual result is ₹900, the test passes. If it is ₹950, the test fails.

A test name such as `test_discount_calculation` is more useful than a vague name such as `test_checkout`.

## 5. What is an Assertion?

An assertion is a statement that checks whether a condition is true.

Python example:

```python
def apply_discount(total):
    return total * 0.9


def test_discount():
    assert apply_discount(1000) == 900
```

Understand the code:

- `apply_discount(1000)` calls the function.
- The function returns `900`.
- `assert` checks whether the returned value equals `900`.
- If the condition is true, the assertion passes.
- If the condition is false, the test fails.

For example, if the function returns `950`, the assertion fails.

**Remember:** An assertion is the pass/fail check inside a test.

For real money calculations, use `Decimal` or integer minor units (such as paise) rather than relying on floating-point arithmetic. The example above is only for learning the testing concept.

---

# Part 2: Different Levels of Testing

## 6. What is the Testing Pyramid?

The testing pyramid explains three common levels of testing:

1. Unit testing
2. Integration testing
3. End-to-end (E2E) testing

```text
              /\
             /  \
            / E2E\       Few, broader tests
           /------\
          /        \
         /Integration\   Tests connected parts
        /--------------\
       /                \
      /    Unit Tests    \ Many, small, fast tests
     /____________________\
```

The pyramid is a guide, not a fixed percentage or mandatory number of tests.

## 7. Unit Testing

A unit test checks one small piece of code, usually a function or method, independently.

Example: checking the delivery fee calculation.

```python
def delivery_fee(total):
    return 0 if total >= 500 else 50


def test_free_delivery():
    assert delivery_fee(600) == 0


def test_paid_delivery():
    assert delivery_fee(200) == 50
```

Expected results:

- Cart total ₹600: delivery is free.
- Cart total ₹200: delivery fee is ₹50.

Why use unit tests?
- They are usually fast.
- They focus on one small rule.
- They do not need a database, browser or network service for this example.
- When a test fails, the problem is often easier to locate.

**Fresher takeaway:** If you want to test only a discount or delivery calculation, start with a unit test.

## 8. Integration Testing

Integration testing checks whether multiple components work together correctly.

Example: a FastAPI product endpoint reads product information from a test database.

```text
Test sends request
       |
       v
FastAPI endpoint
       |
       v
Database query
       |
       v
API response
       |
       v
Test checks response
```

A function may work correctly by itself, but the complete feature can still fail because:
- The database connection is incorrect.
- The query is wrong.
- Data is mapped incorrectly.
- The endpoint returns an unexpected response.

An integration test checks the connection between components.

Use a safe test database. Never run learning tests against production records.

## 9. End-to-End (E2E) Testing

An E2E test checks a complete user journey through the application.

Example: a customer completes an online purchase.

```text
Open shopping website
        |
        v
Select a product
        |
        v
Add product to cart
        |
        v
Apply discount coupon
        |
        v
Place order
        |
        v
Check order confirmation
```

E2E tests help verify that the complete application works from the user's point of view.

They are generally slower and may be more sensitive to environment problems than unit tests. Therefore, teams usually write fewer E2E tests than unit tests.

## 10. Which Test Should We Choose?

| Requirement | Suitable test | Why? |
|---|---|---|
| Check discount formula | Unit | One function's calculation |
| Check API saves an order in a database | Integration | API and database work together |
| Check a customer can complete checkout | E2E | Full customer journey |
| Check how our service handles a payment-provider response | Unit or integration with a simulated response | Avoid a real payment transaction in routine tests |

**Simple rule:** Choose the smallest test that gives useful confidence about the behaviour you want to verify.

---

# Part 3: Test-Driven Development (TDD)

## 11. What is TDD?

TDD stands for **Test-Driven Development**.

It is a development approach in which the developer writes a test before writing the implementation code.

TDD follows three steps:

<text> </text>

```text
RED  ->  GREEN  ->  REFACTOR
```

- **Red:** Write a test for the new behaviour. Run it and confirm that it fails for the expected reason.
- **Green:** Write the simplest implementation that makes the test pass.
- **Refactor:** Improve the code while keeping the tests passing.

Then repeat the cycle for the next small behaviour.

## 12. TDD Example: Free Delivery

Business requirement:

- Cart total ₹500 or more: free delivery.
- Cart total below ₹500: delivery fee ₹50.

### Step 1: RED – Write the test first

```python
def test_free_delivery():
    assert delivery_fee(600) == 0
```

At this point, `delivery_fee` does not exist. The test fails because the function is not defined.

That is expected at this stage.

### Step 2: GREEN – Write the simplest implementation

```python
def delivery_fee(total):
    return 0 if total >= 500 else 50
```

Run the test again. It should pass.

### Step 3: REFACTOR – Improve the code

```python
FREE_DELIVERY_LIMIT = 500
STANDARD_DELIVERY_FEE = 50


def delivery_fee(total):
    if total >= FREE_DELIVERY_LIMIT:
        return 0

    return STANDARD_DELIVERY_FEE
```

Run the tests again to ensure that the behaviour has not changed.

Add another test for the boundary:

```python
def test_delivery_fee_below_limit():
    assert delivery_fee(499) == 50
```

**Remember:** Red means expected failure, Green means pass, and Refactor means improve the code without changing the expected behaviour.

---

# Part 4: Behaviour-Driven Development (BDD)

## 13. What is BDD?

BDD stands for **Behaviour-Driven Development**.

BDD describes application behaviour using examples that business teams, testers and developers can understand.

It helps everyone agree on what the application should do before or while the feature is developed.

## 14. Given–When–Then

BDD commonly uses three keywords:

- **Given:** The starting condition.
- **When:** The action performed.
- **Then:** The expected result.

Example: customer applies a discount coupon.

```text
GIVEN a customer has a cart worth ₹1,000
WHEN the customer applies coupon SAVE10
THEN the final total should be ₹900
```

Explanation:

- Given: Cart total is ₹1,000.
- When: Customer applies SAVE10.
- Then: Application displays ₹900.

This scenario is understandable to a product owner, tester and developer.

## 15. What is pytest-bdd?

`pytest-bdd` is a plugin that connects Given–When–Then scenarios to Python test functions.

A feature file may look like this:

```gherkin
Feature: Cart discount

  Scenario: Apply SAVE10 coupon
    Given a cart total of 1000
    When the customer applies SAVE10
    Then the final total is 900
```

The feature file describes the behaviour in readable language. Python step functions provide the implementation that executes the steps.

For this training block, understand the structure first. Full plugin setup and execution can be taught as a separate practical lab.

---

# Part 5: Python Testing with pytest

## 16. What is pytest?

`pytest` is a Python testing framework. It helps developers write, discover and run automated tests.

**Simple comparison:** pytest is like an examiner who runs your test questions and reports which answers passed or failed.

Important terms:

| Term | Meaning |
|---|---|
| Test function | A Python function that contains checks |
| Assertion | A condition that should be true |
| Test runner | The tool that discovers and executes tests |
| Test result | Pass or fail information |

## 17. Install pytest

Open the VS Code terminal.

```bash
python -m pip install pytest
```

Check the installation:

```bash
python -m pytest --version
```

Using `python -m pip` and `python -m pytest` helps ensure that the commands use the selected Python interpreter.

## 18. Create a Simple Project

Create the following folder structure:

```text
pytest-demo/
│
├── pricing.py
└── tests/
    └── test_pricing.py
```

Create `pricing.py`:

```python
def discounted_price(price, discount):
    return price - discount
```

Create `tests/test_pricing.py`:

```python
from pricing import discounted_price


def test_discounted_price():
    assert discounted_price(1000, 100) == 900
```

Run the tests from the project root:

```bash
python -m pytest -v
```

Expected result (format may vary by pytest version):

```text
tests/test_pricing.py::test_discounted_price PASSED
```

The `-v` option means verbose. It displays individual test names and their status.

## 19. How Does pytest Discover Tests?

pytest follows naming conventions to find tests automatically.

Common conventions:

- Test file: `test_products.py` or `products_test.py`.
- Test function: name starts with `test_`.
- Test class: commonly starts with `Test` (and should not define an `__init__` constructor).

Recommended project structure:

```text
project/
│
├── app/
│   └── pricing.py
│
└── tests/
    └── test_pricing.py
```

Run all tests:

```bash
python -m pytest
```

Run one test file:

```bash
python -m pytest tests/test_pricing.py
```

Run tests whose names contain a word:

```bash
python -m pytest -k discount
```

## 20. Understand a Failed Assertion

Consider:

```python
def test_discounted_price():
    actual = discounted_price(1000, 100)
    assert actual == 800
```

But the function returns `900`.

pytest reports a failure similar to:

```text
AssertionError: assert 900 == 800
```

This tells us:
- Actual result: ₹900.
- Expected result in the test: ₹800.

Do not immediately change the application or the test. First check the business requirement. If the requirement says ₹100 off ₹1,000, then the expected value should be ₹900.

A failing test is useful feedback. It does not automatically mean the application code is wrong; the test expectation may also be incorrect.

---

# Part 6: Fixtures and Test Data

## 21. What is a Fixture?

A fixture is reusable setup code that prepares data or resources for tests.

Imagine that ten tests need the same sample product:

```python
product = {
    "sku": "LAP-101",
    "price": 1000,
    "stock": 5
}
```

Without fixtures, every test may repeat this data.

With a fixture, define it once and ask pytest to provide it to tests that need it.

**Simple comparison:** A fixture is like a common preparation desk. Every test can receive the sample material it needs without preparing it again.

## 22. Create a Simple Fixture

Create `tests/test_products.py`:

```python
import pytest


@pytest.fixture
def product():
    return {
        "sku": "LAP-101",
        "price": 1000,
        "stock": 5
    }


def test_product_price(product):
    assert product["price"] == 1000


def test_product_stock(product):
    assert product["stock"] == 5
```

Understand the code:

- `@pytest.fixture` marks a function as a fixture.
- `product()` prepares sample product data.
- The test requests the fixture by using `product` as a parameter.
- pytest calls the fixture and supplies its returned value.

You do not need to call `product()` manually inside the test.

## 23. Fixture Setup and Cleanup with yield

Some tests use temporary resources, such as temporary files, test database sessions or temporary data.

A fixture can prepare a resource before `yield` and clean it up after the test.

```python
import pytest


@pytest.fixture
def temporary_items():
    items = []          # Setup
    yield items         # Test uses this value
    items.clear()       # Cleanup


def test_add_item(temporary_items):
    temporary_items.append("Laptop")
    assert len(temporary_items) == 1
```

The sequence is:

1. Code before `yield` runs.
2. pytest executes the test.
3. Code after `yield` runs as cleanup.

## 24. Parameterized Testing

Sometimes the same rule needs to be tested with many inputs.

Instead of writing many separate test functions, use `@pytest.mark.parametrize`.

```python
import pytest


@pytest.mark.parametrize(
    "price, discount, expected",
    [
        (1000, 100, 900),
        (500, 0, 500),
        (200, 200, 0),
    ]
)
def test_discount(price, discount, expected):
    assert price - discount == expected
```

pytest runs the test once for each row of data.

| Price | Discount | Expected |
|---:|---:|---:|
| 1000 | 100 | 900 |
| 500 | 0 | 500 |
| 200 | 200 | 0 |

This makes it easy to check normal values, boundary values and other important cases.

## 25. Choose Useful Test Cases

Do not test only the successful scenario (the happy path).

For a discount function, consider:

| Type | Input | Expected behaviour |
|---|---|---|
| Normal | Price 1000, discount 100 | Final price 900 |
| Boundary | Price 500, discount 0 | Final price 500 |
| Boundary | Price 200, discount 200 | Final price 0, if this is the agreed rule |
| Invalid | Discount exceeds price | Reject it or apply the agreed business rule |
| Invalid | Negative discount | Reject it if negative discounts are not allowed |

The expected behaviour must come from the business requirement.

## 26. Keep Tests Independent

A test should not depend on another test running first.

Bad design:
- Test A inserts a product.
- Test B assumes Test A has already inserted that product.

Better design:
- Each test creates or receives its own sample data.
- Each test cleans up temporary resources.
- Tests can run in any order.

Avoid shared mutable data between tests unless it is deliberately managed.

---

# Part 7: Mocking

## 27. What is Mocking?

A mock is a fake replacement for a dependency used during a test.

Imagine that the shopping application calls an external payment gateway.

A real payment call may:
- Need the internet.
- Need external credentials.
- Take time.
- Create a real transaction or charge.

When testing only our order logic, we usually do not need to contact the real payment provider. We can replace it with a mock that returns a controlled response.

**Simple comparison:** A mock is like a practice payment terminal that says “approved” without transferring real money.

## 28. Simple Mocking Example

Python includes `unittest.mock`, so no additional package is required for this example.

```python
from unittest.mock import Mock


def place_order(payment_gateway):
    return payment_gateway.charge(500)


def test_place_order():
    gateway = Mock()
    gateway.charge.return_value = "approved"

    result = place_order(gateway)

    assert result == "approved"
    gateway.charge.assert_called_once_with(500)
```

Understand the code:

1. `Mock()` creates a fake dependency.
2. `return_value` defines what the fake method returns.
3. `place_order()` receives the mock gateway.
4. The test checks the result.
5. `assert_called_once_with(500)` verifies that the payment method was called once with ₹500.

The order function is tested without contacting a real payment provider.

## 29. unittest.mock vs pytest-mock

| Tool | Meaning |
|---|---|
| `unittest.mock` | Built into Python; provides `Mock` and `patch` |
| `pytest-mock` | Optional pytest plugin that provides a convenient `mocker` fixture |

For beginner exercises, start with `unittest.mock`. Use `pytest-mock` when a project already uses it or when its fixture makes the tests easier to read.

A mock should replace only the dependency that is outside the scope of the test. Do not mock everything; otherwise, the test may stop checking the behaviour you actually care about.

---

# Part 8: Testing FastAPI Applications

## 30. What is FastAPI TestClient?

FastAPI provides `TestClient` for testing API endpoints.

It allows tests to send HTTP-style requests to the FastAPI application and inspect the responses **without starting a separate development server**.

The test can check:
- HTTP status code.
- JSON response.
- Response fields and values.
- Error responses.

Install the required packages:

```bash
python -m pip install fastapi httpx pytest
```

## 31. Test a GET Endpoint

Create `tests/test_products_api.py`:

```python
from fastapi import FastAPI
from fastapi.testclient import TestClient

app = FastAPI()


@app.get("/products/1")
def get_product():
    return {"id": 1, "name": "Laptop"}


client = TestClient(app)


def test_get_product():
    response = client.get("/products/1")

    assert response.status_code == 200
    assert response.json()["name"] == "Laptop"
```

Understand the code:

- `FastAPI()` creates the application.
- `TestClient(app)` creates a test client for that application.
- `client.get()` sends a GET request.
- `response.status_code` gives the HTTP status.
- `response.json()` reads the JSON response body.

Expected response:

```json
{
  "id": 1,
  "name": "Laptop"
}
```

The test checks two things:
1. Status code is `200`.
2. Product name is `Laptop`.

## 32. Test a POST Endpoint

A POST endpoint commonly receives data from the client.

```python
from fastapi import FastAPI
from fastapi.testclient import TestClient

app = FastAPI()


@app.post("/products", status_code=201)
def create_product(product: dict):
    return product


client = TestClient(app)


def test_create_product():
    response = client.post(
        "/products",
        json={"name": "Mouse"}
    )

    assert response.status_code == 201
    assert response.json()["name"] == "Mouse"
```

Expected response:

```json
{
  "name": "Mouse"
}
```

The test sends JSON data to the endpoint and checks:
- Status code is `201 Created`.
- Returned product name is `Mouse`.

This is a small teaching example. A real application should use a Pydantic request model, validate input, call its service/repository layers and persist data using a safe test database.

## 33. Test an Invalid Request

A useful API test should also check invalid input.

Example with a Pydantic model:

```python
from fastapi import FastAPI
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

app = FastAPI()


class ProductIn(BaseModel):
    name: str = Field(min_length=2)
    price: float = Field(gt=0)


@app.post("/products", status_code=201)
def create_product(product: ProductIn):
    return product


client = TestClient(app)


def test_create_product_invalid_price():
    response = client.post(
        "/products",
        json={"name": "Mouse", "price": -10}
    )

    assert response.status_code == 422
```

The price must be greater than zero. The invalid request is rejected by validation.

## 34. What is Async Testing?

An asynchronous function is defined using `async def` and may need to be awaited.

Example:

```python
async def get_stock():
    return 5
```

To test an async function directly, you can use `pytest-asyncio`.

Install:

```bash
python -m pip install pytest-asyncio
```

Test:

```python
import pytest


async def get_stock():
    return 5


@pytest.mark.asyncio
async def test_get_stock():
    assert await get_stock() == 5
```

Use async tests when the test itself needs to await asynchronous functions.

For many FastAPI endpoint tests, the synchronous `TestClient` is sufficient. More advanced async API testing can use HTTPX's async client and an async test setup.

---

# Part 9: Common Testing Mistakes

## 35. Mistakes Freshers Should Avoid

| Common mistake | Better approach |
|---|---|
| Testing only successful input | Test normal, boundary and invalid input |
| Writing unclear assertions | Compare actual output with a specific expected value |
| Calling real payment services in unit tests | Use a mock when the real provider is outside the test scope |
| Tests depend on execution order | Give each test its own predictable data |
| Repeating the same setup in every test | Use fixtures |
| Testing only Python functions | Also test API responses and important integrations |
| Assuming one passing test proves everything | Add tests for other important scenarios |

## 36. Important pytest Commands

| Command | Purpose |
|---|---|
| `python -m pip install pytest` | Install pytest |
| `python -m pytest` | Run all discovered tests |
| `python -m pytest -v` | Show individual test names and results |
| `python -m pytest -q` | Show concise output |
| `python -m pytest tests/test_products.py` | Run one test file |
| `python -m pytest -k discount` | Run tests whose names match `discount` |
| `python -m pytest -x` | Stop after the first failure |
| `python -m pytest --tb=short` | Show shorter traceback output |

Run commands from the project root unless the project configuration says otherwise.

---

# Part 10: Practical Exercise for Participants

## Exercise 1: Discount Function

Create `pricing.py`:

```python
def calculate_discount(price, discount):
    if price < 0:
        raise ValueError("Price cannot be negative")

    if discount < 0 or discount > price:
        raise ValueError("Invalid discount")

    return price - discount
```

Create `tests/test_pricing.py`:

```python
import pytest

from pricing import calculate_discount


def test_normal_discount():
    assert calculate_discount(1000, 100) == 900


def test_zero_discount():
    assert calculate_discount(500, 0) == 500


def test_full_discount():
    assert calculate_discount(200, 200) == 0


def test_negative_price():
    with pytest.raises(ValueError):
        calculate_discount(-100, 10)


def test_discount_greater_than_price():
    with pytest.raises(ValueError):
        calculate_discount(100, 150)
```

Run:

```bash
python -m pytest -v
```

Expected outcome: all five tests pass.

## Exercise 2: Product API

Ask participants to write tests for:

- `GET /products`: returns a list of products.
- `GET /products/1`: returns one product.
- `GET /products/999`: returns the agreed not-found response.
- `POST /products`: creates a product.
- `POST /products`: rejects invalid product data.

Ask them to check both the status code and the response body.

## Exercise 3: Mock Payment Gateway

Ask participants to write a `place_order()` function that calls a payment gateway.

Then:
- Replace the gateway with a mock.
- Make the mock return `"approved"`.
- Check the order result.
- Check that the gateway was called with the expected amount.
- Add a second test where the mock returns `"declined"`.

Do not use a real payment provider or real card details in this exercise.

---

# Part 11: Knowledge Check with Answers

## Questions

1. What is software testing?
2. What is the difference between testing and debugging?
3. What are the four parts of a test case?
4. What is an assertion?
5. What is a unit test?
6. What is an integration test?
7. What is an E2E test?
8. What does TDD stand for?
9. Explain Red–Green–Refactor.
10. What does BDD stand for?
11. What is the meaning of Given–When–Then?
12. What is pytest?
13. How does pytest discover a test function?
14. Why are fixtures useful?
15. What does `yield` do in a setup/cleanup fixture?
16. What is parameterization?
17. What is a mock?
18. Why might we mock a payment gateway?
19. What is FastAPI `TestClient`?
20. What two things should a GET endpoint test check?

## Suggested answers

1. Checking whether software behaves according to expected requirements.
2. Testing identifies a mismatch; debugging investigates its cause.
3. Scenario, input, expected result and actual result.
4. A condition that must be true for the test to pass.
5. A test of one small piece of code in isolation.
6. A test that checks connected components working together.
7. A test that follows a complete user journey.
8. Test-Driven Development.
9. Write a failing test, implement enough code to pass, then improve the code safely.
10. Behaviour-Driven Development.
11. Given is the starting condition, When is the action, and Then is the expected outcome.
12. A Python framework for discovering and running tests.
13. It follows naming conventions such as files beginning with `test_` and functions beginning with `test_`.
14. They provide reusable test data and setup.
15. It separates setup before the test from cleanup after the test.
16. Running the same test definition with multiple sets of input data.
17. A fake replacement for a dependency.
18. To test order logic without making a real external payment call.
19. A client that sends requests to a FastAPI application during tests without a separately started server.
20. The HTTP status code and the response body/data.

---

# Part 12: Suggested Trainer Delivery Sequence

| Session | Topic | Suggested time |
|---|---|---:|
| 1 | What is testing, bugs, test cases and assertions | 25 min |
| 2 | Unit, integration and E2E testing | 30 min |
| 3 | TDD and BDD concepts | 25 min |
| 4 | pytest installation, first test and test discovery | 25 min |
| 5 | Fixtures, cleanup and parameterization | 30 min |
| 6 | Mocking and payment gateway example | 25 min |
| 7 | FastAPI GET, POST and invalid request testing | 35 min |
| 8 | Practical exercise and knowledge check | 30 min |

## Final message for participants

Testing is not just about checking whether code runs. It is about checking whether the application produces the correct result for the right reasons.

For every feature, ask:

1. What behaviour is expected?
2. What input should I test?
3. What result should I get?
4. What happens for boundary and invalid values?
5. Am I testing one function, connected components or a complete user journey?

Start with small unit tests, use fixtures for reusable data, use mocks for external dependencies when appropriate, and use FastAPI `TestClient` to verify API behaviour.
