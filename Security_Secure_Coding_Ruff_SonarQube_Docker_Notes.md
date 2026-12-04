# Application Security, Secure Python Coding and Code Quality
## Beginner-Friendly Training Notes for Freshers

These notes explain the concepts in simple language and use one small example throughout: an **online shopping application** built with **Python and FastAPI**.

---

# 1. What is Application Security?

Imagine that you are developing an online shopping website. Customers can:
- Register and log in.
- View products.
- Place orders.
- View their own orders.
- Make payments.

Application security means **protecting the application, its users and its data from misuse or attack**.

For example:
- A customer should see only their own orders.
- A user should not be able to change the price of a product.
- A password should not be visible in the source code.
- A search box should not allow someone to run database commands.

**Simple comparison:** A shopping application is like a physical shop. The shop needs a lock, a security guard, rules about who can enter the store room, and a cash counter that cannot be manipulated. A software application needs similar protections.

## 1.1 Important security words

| Word | Simple meaning | Shopping website example |
|---|---|---|
| Asset | Something valuable to protect | Customer details, passwords, orders |
| Threat | Something that may cause harm | An attacker trying to access another account |
| Vulnerability | A weakness in the application | Missing ownership check |
| Attack | An attempt to use a weakness | Changing an order ID in the URL |
| Impact | The damage caused | Someone sees another customer's order |
| Attack surface | Places where outside data enters | Forms, URLs, APIs and file uploads |

A **vulnerability** is a weakness. A **threat** is a possible source of danger. An **attack** is an attempt to exploit the weakness.

## 1.2 What is OWASP?

**OWASP** stands for **Open Worldwide Application Security Project**. It is a nonprofit organisation that provides resources and guidance to help people build more secure software.

The **OWASP Top 10** is a well-known awareness list of important web application security risks. It helps developers understand common security problems. It is not a complete security checklist, and following it alone does not guarantee that an application is secure.

Some examples of risks are:
- Broken Access Control: users can access things they should not.
- Injection: user input changes the meaning of a database command.
- Security Misconfiguration: unsafe settings are left enabled.
- Authentication Failures: login and identity checks are weak.
- Vulnerable or Outdated Components: old libraries contain known weaknesses.

Official resource: https://owasp.org/www-project-top-ten/

## 1.3 Authentication vs Authorisation

These two words are important and are often confused.

- **Authentication:** Who are you? Example: logging in with a username and password.
- **Authorisation:** What are you allowed to do? Example: a customer can view their own orders, while an administrator can manage products.

**Remember:** Authentication checks identity. Authorisation checks permission.

---

# 2. Common Web Application Security Problems

## 2.1 SQL Injection

### What is it?

SQL injection happens when an application joins user input directly into a database query. A user may enter unexpected text that changes the meaning of the query.

Imagine a login page asking for a username. The application should treat the username as **data**, not as part of the SQL command.

### Unsafe example

```python
# Do not write queries this way
username = input("Enter username: ")

query = f"SELECT * FROM users WHERE username = '{username}'"
```

The problem is that user input is joined directly into the SQL text.

### Safer example using SQLAlchemy

```python
from sqlalchemy import select

statement = select(User).where(User.username == username)
user = session.scalar(statement)
```

SQLAlchemy treats `username` as a value in the query, rather than allowing it to rewrite the SQL command.

**Trainer explanation:** Never build SQL by joining strings received from a user. Use parameters or ORM query methods.

## 2.2 Cross-Site Scripting (XSS)

### What is it?

XSS happens when an application displays untrusted user content in a way that makes the browser execute it as code.

Example: a shopping website allows customers to add product reviews. An attacker tries to place browser code inside a review. If the website displays it unsafely, the browser may run that code.

### Unsafe JavaScript

```javascript
const review = userInput;
document.getElementById("review").innerHTML = review;
```

`innerHTML` interprets the value as HTML. Do not use it with untrusted content unless it has been safely sanitised by an appropriate trusted method.

### Safer JavaScript for plain text

```javascript
const review = userInput;
document.getElementById("review").textContent = review;
```

`textContent` displays the value as text instead of interpreting it as HTML.

**Remember:** Treat customer comments, reviews and profile details as untrusted input.

## 2.3 Broken Access Control / IDOR

### What is it?

Suppose a customer opens this URL:

```text
GET /orders/101
```

The customer owns order `101`. What if they change the URL to:

```text
GET /orders/102
```

If the application returns another customer's order, it has an access-control problem.

This type of issue is often called **IDOR** (Insecure Direct Object Reference). The important lesson is that knowing an ID does not mean the user has permission to access that record.

### Unsafe idea

```python
# Unsafe if it checks only the order ID
order = db.query(Order).filter(Order.id == order_id).first()
```

### Safer idea

```python
# current_user must come from trusted authentication logic
order = (
    db.query(Order)
    .filter(
        Order.id == order_id,
        Order.customer_id == current_user.id
    )
    .first()
)
```

The query checks both the order ID and the logged-in customer's ID.

**Remember:** Check ownership on the server for every request. Hiding a link or button in the frontend is not security.

## 2.4 Mass Assignment

### What is it?

Mass assignment happens when an application accepts more fields from a request than the user should be allowed to change.

For example, a customer updates their profile. They should be allowed to change their name, but not their role or account balance.

### Unsafe idea

```python
# Do not blindly copy every request field into a database object
for key, value in request_data.items():
    setattr(user, key, value)
```

### Safer idea

Define exactly which fields are accepted:

```python
from pydantic import BaseModel, Field, ConfigDict

class ProfileUpdate(BaseModel):
    model_config = ConfigDict(extra="forbid")

    name: str = Field(min_length=2, max_length=50)
    phone: str = Field(max_length=15)
```

Then update only the allowed fields:

```python
user.name = data.name
user.phone = data.phone
```

The server should control sensitive fields such as `role`, `is_admin` and account status.

---

# 3. Secure Coding with Python and FastAPI

Secure coding means writing code in a way that prevents common security mistakes.

A useful rule is:

1. Validate incoming data.
2. Check the user's permission.
3. Perform the business operation.
4. Return only safe information.
5. Keep secrets and internal error details private.

## 3.1 Validate input with Pydantic

Validation means checking whether incoming data follows the rules expected by the application.

For an order, we may expect:
- A valid product code.
- A quantity between 1 and 10.
- A note with a maximum length.

```python
from pydantic import BaseModel, Field, ConfigDict

class OrderItemIn(BaseModel):
    model_config = ConfigDict(extra="forbid")

    sku: str = Field(pattern=r"^[A-Z]{3}-\d{3}$")
    quantity: int = Field(ge=1, le=10)
    note: str = Field(default="", max_length=200)
```

Examples:
- `LAP-101` is a valid product code.
- `quantity=3` is valid.
- `quantity=0` is invalid.
- An unexpected field such as `is_admin=True` is rejected.

FastAPI uses Pydantic models to validate request data. Invalid request data normally receives a `422` response.

**Simple comparison:** Pydantic is like a form checker. It checks whether the submitted information follows the rules before your main code processes it.

## 3.2 Validate on the backend, not only in the browser

A frontend may check that quantity is between 1 and 10. But a user can call the API directly using Postman, curl or another program.

Therefore:
- Frontend validation improves user experience.
- Backend validation protects the application.

Always validate important rules on the backend.

## 3.3 Check user ownership

For customer-specific data, use the authenticated user identity provided by trusted server-side authentication logic.

```python
from fastapi import Depends, HTTPException

@app.get("/orders/{order_id}")
def get_order(
    order_id: int,
    current_user = Depends(get_current_user)
):
    order = find_order_for_customer(
        order_id=order_id,
        customer_id=current_user.id
    )

    if order is None:
        raise HTTPException(status_code=404, detail="Order not found")

    return order
```

`get_current_user` represents the authentication dependency in this example. It must verify the user's identity; do not take the trusted user ID from a request body or URL.

## 3.4 Admin-only operations

Some actions should be available only to administrators, such as deleting products or issuing refunds.

```python
from fastapi import Depends, HTTPException

def require_admin(current_user = Depends(get_current_user)):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not allowed")

    return current_user

@app.delete("/products/{product_id}")
def delete_product(
    product_id: int,
    admin = Depends(require_admin)
):
    return {"message": "Product deletion authorised"}
```

A `403 Forbidden` response means the user is not allowed to perform the action.

**Important:** Hiding an Admin button in React is not enough. The FastAPI backend must check the role too.

## 3.5 Rate limiting

Rate limiting means limiting how many times a user or client can call an API within a period.

Example: allow only five login attempts per minute from one client address.

Why is it useful?
- Reduces repeated password guessing.
- Helps protect password-reset endpoints.
- Reduces excessive requests to sensitive APIs.

A common FastAPI option is SlowAPI.

Install:

```bash
pip install slowapi
```

Illustrative route setup:

```python
from fastapi import FastAPI, Request
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from slowapi.util import get_remote_address

app = FastAPI()

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
app.add_exception_handler(
    RateLimitExceeded,
    _rate_limit_exceeded_handler
)

@app.post("/login")
@limiter.limit("5/minute")
async def login(request: Request):
    return {"message": "Login endpoint"}
```

A client that exceeds the configured limit receives `429 Too Many Requests`.

For a real application, configure limits carefully and consider both account-based and IP-based limits. Proxy and deployment configuration also affect client IP detection.

## 3.6 Return safe error messages

During development, detailed error messages help developers debug. In production, returning full stack traces can reveal internal information.

A user-facing response should be simple:

```json
{
  "message": "Something went wrong",
  "request_id": "req-12345"
}
```

The developer can use the request ID to find the detailed error in private application logs.

**Remember:** Give users a safe message. Keep technical details in protected logs.

## 3.7 Least privilege

Least privilege means giving a user, service or application only the permissions it needs.

Example:
- A shopping API that reads products should not need permission to delete every database table.
- A reporting account may need read-only access.
- An administrator may need additional permissions, but only for approved tasks.

Avoid running applications with database administrator or root accounts unless absolutely necessary.

## 3.8 Protect secrets

Secrets include:
- Database passwords.
- API keys.
- JWT signing keys.
- Cloud credentials.

Do not write real secrets directly in source code or commit them to Git.

Example `.env` file for local development:

```env
DATABASE_URL=sqlite:///./shop.db
SECRET_KEY=replace-with-a-long-random-secret
```

Read values through environment settings:

```python
import os

secret_key = os.environ["SECRET_KEY"]
```

Add `.env` to `.gitignore`:

```gitignore
.env
.venv/
__pycache__/
```

Share a safe `.env.example` file with placeholder values:

```env
DATABASE_URL=
SECRET_KEY=
```

For production, use an appropriate secrets manager or protected environment configuration. Never paste real passwords, API keys or customer data into public repositories or unapproved AI tools.

---

# 4. Code Quality: Why Do We Need It?

Code quality means writing code that is:
- Easy to read.
- Easy to understand.
- Easy to test.
- Easy to maintain.
- Less likely to contain defects.

Imagine two developers writing the same feature.

Developer A writes a very long function with unclear names and repeated logic.

Developer B writes smaller functions with meaningful names and handles errors clearly.

Both may produce the same output today, but Developer B's code is generally easier for a team to maintain tomorrow.

## 4.1 What is Ruff?

**Ruff** is a fast Python tool that checks code for common problems and can also format code.

**Simple comparison:** Ruff is like a spelling and grammar checker for Python code.

It can help identify:
- Unused imports.
- Some coding-style problems.
- Common programming mistakes.
- Certain security-related patterns when the relevant rules are enabled.

Install:

```bash
pip install ruff
```

Check code:

```bash
ruff check .
```

Automatically fix supported issues:

```bash
ruff check . --fix
```

Format code:

```bash
ruff format .
```

Example:

```python

import math
import os

def add(a, b):
    return a + b

print(add(10, 20))

```

If `os` and `math` is not used, Ruff can report an unused import.

Ruff is useful on a developer's laptop because it gives quick feedback while coding. It does not replace testing, code review or a full security assessment.

---

# 5. SonarQube: A Report Card for Your Project

## 5.1 What is SonarQube?

SonarQube is a code quality and security analysis platform. It scans a project and presents findings in a central dashboard.

**Simple comparison:**
- Ruff is like a spelling checker that a student uses while writing.
- SonarQube is like a teacher's report card that reviews the project and shows the team what needs attention.

SonarQube can help a team understand:
- Where potential code problems exist.
- Which security risks need review.
- Whether the project meets the team's quality rules.
- How much of the code is covered by tests.

## 5.2 Four important terms in SonarQube

| Term | Beginner-friendly meaning | Example |
|---|---|---|
| Bug | A coding problem that may cause incorrect behaviour | A function returns the wrong total |
| Vulnerability | A security weakness that may be exploitable | Unsafe handling of user input |
| Code smell | Code that may be difficult to maintain | A very large function doing many jobs |
| Security hotspot | Code that needs a human security review | A place where sensitive data is handled |

A security hotspot is not automatically a confirmed vulnerability. It is a place that deserves review.

## 5.3 What is a Quality Gate?

A Quality Gate is a set of pass/fail conditions configured for a project.

For example, a team may decide:
- No new critical vulnerabilities.
- No new blocker bugs.
- Minimum test coverage on new code.
- No unacceptable issues in new code.

If the conditions pass, the Quality Gate passes. If they fail, the team reviews and fixes the findings before merging or releasing, according to its process.

**Simple comparison:** A Quality Gate is like the pass mark in an examination.

The exact conditions depend on the team's SonarQube configuration and edition.

## 5.4 What is test coverage?

Test coverage indicates how much of the code was executed when automated tests ran.

For example:
- A project has 100 executable lines.
- Tests execute 80 of those lines.
- Line coverage is approximately 80%.

**Important:** 100% coverage does not guarantee that the application has no bugs. Tests may execute a line without checking every possible result or edge case.

---

# 6. Run SonarQube Locally Using Docker

This section demonstrates a local learning setup. Docker runs SonarQube and its database in containers, so learners do not need to install those services manually on their laptops.

## 6.1 What is Docker?

Docker runs applications inside containers.

A container packages an application with the environment it needs. For this exercise:
- SonarQube runs in one container.
- PostgreSQL runs in another container.
- Docker Compose starts and connects both services.

**Simple comparison:** Think of Docker containers as separate rooms. SonarQube has its own room, PostgreSQL has its own room, and Docker Compose helps them work together.

Before starting, install Docker Desktop (Windows/Mac) or Docker Engine with the Docker Compose plugin (Linux).

Official Docker documentation: https://docs.docker.com/

## 6.2 Create a practice folder

```bash
mkdir sonar-demo
cd sonar-demo
```

Create a file named `compose.yaml`.

```yaml
services:
  db:
    image: postgres:16
    container_name: sonar-db
    environment:
      POSTGRES_USER: sonar
      POSTGRES_PASSWORD: change_this_local_password
      POSTGRES_DB: sonarqube
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: unless-stopped

  sonarqube:
    image: sonarqube:lts-community
    container_name: sonarqube
    depends_on:
      - db
    environment:
      SONAR_JDBC_URL: jdbc:postgresql://db:5432/sonarqube
      SONAR_JDBC_USERNAME: sonar
      SONAR_JDBC_PASSWORD: change_this_local_password
    ports:
      - "9000:9000"
    volumes:
      - sonarqube_data:/opt/sonarqube/data
      - sonarqube_extensions:/opt/sonarqube/extensions
      - sonarqube_logs:/opt/sonarqube/logs
    restart: unless-stopped

volumes:
  postgres_data:
  sonarqube_data:
  sonarqube_extensions:
  sonarqube_logs:
```

For this local exercise, use the same placeholder password in both services. Replace it with a strong local-only password before starting. Do not reuse production credentials. For production, follow SonarQube's official deployment and security guidance.

## 6.3 Start SonarQube

Run:

```bash
docker compose up -d
```

Check running containers:

```bash
docker compose ps
```

View logs:

```bash
docker compose logs -f sonarqube
```

The first startup may take a few minutes.

Open this URL in your browser:

```text
http://localhost:9000
```

Complete the initial setup/login flow shown by your SonarQube version. If the default initial credentials are presented by the installed version, change them immediately.

Stop the services:

```bash
docker compose down
```

Stop and remove the containers and stored volumes:

```bash
docker compose down -v
```

**Warning:** `-v` removes the database and SonarQube data volumes. Do not run it if you want to keep your local SonarQube data.

## 6.4 Create a small Python project

Inside the `sonar-demo` folder, create:

```text
sonar-demo/
│
├── compose.yaml
└── python-shop/
    ├── app.py
    ├── test_app.py
    └── sonar-project.properties
```

Create `python-shop/app.py`:

```python
def calculate_discount(price: float, percentage: float) -> float:
    if price < 0:
        raise ValueError("Price cannot be negative")

    if percentage < 0 or percentage > 100:
        raise ValueError("Invalid discount percentage")

    return price - (price * percentage / 100)


if __name__ == "__main__":
    print(calculate_discount(1000, 10))
```

Expected output:

```text
900.0
```

Create `python-shop/test_app.py`:

```python
import pytest

from app import calculate_discount


def test_ten_percent_discount():
    assert calculate_discount(1000, 10) == 900


def test_zero_discount():
    assert calculate_discount(1000, 0) == 1000


def test_invalid_price():
    with pytest.raises(ValueError):
        calculate_discount(-100, 10)


def test_invalid_discount():
    with pytest.raises(ValueError):
        calculate_discount(1000, 150)
```

Run tests:

```bash
cd python-shop
pip install pytest
pytest -q
```

## 6.5 Generate test coverage

Install the coverage tool:

```bash
pip install pytest-cov
```

Run:

```bash
pytest --cov=. --cov-report=xml
```

This creates a file named `coverage.xml`.

Coverage report is useful because SonarQube can read test coverage information when it is configured to do so. Coverage is not automatically created by SonarQube; your test tool generates the report.

## 6.6 Configure the SonarQube project

In SonarQube:
1. Create a new project.
2. Give it a project key, for example `python-shop`.
3. Generate a project analysis token.
4. Copy the token securely. Treat it like a password.

Create `python-shop/sonar-project.properties`:

```properties
sonar.projectKey=python-shop
sonar.projectName=Python Shop Demo
sonar.sources=.
sonar.tests=.
sonar.test.inclusions=test_*.py
sonar.python.coverage.reportPaths=coverage.xml
sonar.sourceEncoding=UTF-8
```

For a larger project, configure source and test folders separately so test files are not treated as production source.

## 6.7 Run the SonarScanner using Docker

The scanner needs to communicate with the SonarQube server.

Because SonarQube is running inside Docker Compose, the scanner can join the same Compose network and use the service name `sonarqube`.

From the `sonar-demo` folder, run the following command after replacing the token placeholder:

```bash
docker run --rm \
  --network sonar-demo_default \
  -e SONAR_HOST_URL="http://sonarqube:9000" \
  -e SONAR_TOKEN="YOUR_PROJECT_TOKEN" \
  -v "${PWD}/python-shop:/usr/src" \
  sonarsource/sonar-scanner-cli
```

The default Compose network name is commonly based on the folder/project name. If your network has a different name, check it with:

```bash
docker network ls
```

**Windows PowerShell note:** `${PWD}` is PowerShell syntax too, but Docker Desktop path sharing and quoting can vary. If the mount fails, use the full absolute path to the `python-shop` folder.

Do not use `localhost:9000` as the scanner's server URL from inside the scanner container. Inside that container, `localhost` refers to the scanner container itself, not the SonarQube container.

After the scan finishes:
1. Open `http://localhost:9000`.
2. Open the `Python Shop Demo` project.
3. Review the findings.
4. Open the Quality Gate status.
5. Discuss one finding with the class.

**Version note:** SonarQube images, scanner behaviour, supported language analysis and edition features can change. If a tag or setting is unavailable, follow the current SonarQube documentation for the installed version: https://docs.sonarsource.com/sonarqube-server/

---

# 7. Automate Checks Before Sharing Code

A developer should not have to remember every check manually. We can automate checks at different stages.

## 7.1 What is pre-commit?

Pre-commit runs selected checks before Git creates a commit.

**Simple comparison:** It is like a checklist before submitting homework.

Install:

```bash
pip install pre-commit
```

Create `.pre-commit-config.yaml`:

```yaml
repos:
  - repo: https://github.com/astral-sh/ruff-pre-commit
    rev: v0.14.0
    hooks:
      - id: ruff
      - id: ruff-format
```

The version shown is an example. Use a currently supported release for your training environment.

Install the Git hook:

```bash
pre-commit install
```

Now when a developer runs:

```bash
git commit -m "Add discount calculation"
```

the configured checks run before the commit is created. If a check fails, fix the issue and try again.

## 7.2 What is CI?

CI stands for **Continuous Integration**.

When a developer pushes code or creates a pull request, a CI server can automatically:
1. Download the latest code.
2. Install project dependencies.
3. Run Ruff.
4. Run automated tests.
5. Generate test coverage.
6. Run SonarQube analysis.
7. Report whether the checks passed.

**Simple comparison:** Pre-commit is the checklist on your own desk. CI is the common checkpoint used by the whole team.

---

# 8. Understand the Complete Development Flow

```text
Developer writes Python code
          |
          v
       Ruff check
          |
          v
      Run unit tests
          |
          v
      Git commit
          |
          v
    Pre-commit checks
          |
          v
 Push code / Pull Request
          |
          v
       CI pipeline
          |
          v
  Tests + SonarQube scan
          |
          v
     Quality Gate
          |
     +----+----+
     |         |
   Pass       Fail
     |         |
  Review     Fix issues
  / Merge       |
             Run again
```

The goal is to find problems early, when they are easier and cheaper to fix.

---

# 9. Fresher-Level Practical Exercise

## Scenario: Shopping Cart Discount

You are developing a shopping cart API. A customer can apply a discount to an order.

Ask participants to identify and fix these problems:

1. The API accepts a negative product price.
2. The API accepts a discount greater than 100%.
3. The customer can update another customer's order by changing the order ID.
4. The application returns a full stack trace to the browser.
5. The database password is written directly in Python code.
6. The project contains unused imports and inconsistent formatting.
7. The team does not run tests before merging code.

### Expected solutions

| Problem | Expected solution |
|---|---|
| Negative price | Validate the value using Pydantic and business rules |
| Discount above 100% | Set an allowed range from 0 to 100 |
| Access to another order | Check order ownership using the authenticated user |
| Stack trace shown | Return a safe message and log details privately |
| Password in code | Use environment variables or a secrets manager |
| Poor code style | Run Ruff |
| No checks before merge | Configure CI and a SonarQube Quality Gate |

---

# 10. Quick Knowledge Check

1. What does OWASP stand for?
2. What is the difference between authentication and authorisation?
3. Why should we use SQL parameters instead of joining user input into SQL?
4. What does Pydantic do in FastAPI?
5. Why must the backend check order ownership?
6. What does HTTP 403 mean?
7. What is rate limiting?
8. What is the purpose of Ruff?
9. What is SonarQube used for?
10. Does 100% test coverage guarantee that there are no bugs?
11. What is a Quality Gate?
12. Why should `.env` normally not be committed to Git?

## Suggested answers

1. Open Worldwide Application Security Project.
2. Authentication checks who the user is; authorisation checks what they may do.
3. Parameters keep user input as data instead of allowing it to change the SQL command.
4. It validates request data against defined rules.
5. To stop one customer from accessing another customer's records.
6. The user is authenticated or identified but is not allowed to perform that action.
7. It limits the number of requests allowed during a period.
8. It checks Python code for common problems and formats code.
9. It analyses code quality and security and reports findings.
10. No. Coverage measures execution, not whether every expected behaviour was tested correctly.
11. A configured pass/fail set of quality conditions.
12. It may contain passwords, API keys or other secrets.

---

# 11. Suggested Trainer Delivery Sequence

| Session | Topic | Suggested time |
|---|---|---:|
| 1 | Application security, OWASP and basic terminology | 25 min |
| 2 | SQL injection, XSS and access control | 35 min |
| 3 | Secure coding with Pydantic and FastAPI | 35 min |
| 4 | Ruff: install, check and fix | 20 min |
| 5 | SonarQube concepts and Docker setup | 40 min |
| 6 | Tests, coverage, Quality Gate and CI flow | 25 min |
| 7 | Practical exercise and knowledge check | 30 min |

## Final message for participants

Security and code quality are not separate activities that happen only before deployment. They are part of everyday development.

Before completing any API, ask:

1. Is the input valid?
2. Is this user allowed to perform this action?
3. Am I exposing passwords or internal information?
4. Have I tested the important behaviour?
5. Have I checked the code quality?

If developers follow these habits consistently, applications become safer, easier to maintain and more reliable.
