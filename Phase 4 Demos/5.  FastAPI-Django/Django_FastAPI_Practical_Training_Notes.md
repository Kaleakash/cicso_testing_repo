# E-commerce Management System
## Django + FastAPI + Microservices — Complete Fresher-Level Training Guide

**Purpose:** A simple but meaningful project that teaches Django, FastAPI and microservices in one connected business example.

**Reference:** P4 — Python Web Framework Ecosystem: FastAPI and Django.

---

# 1. What are we going to build?

Imagine an online shopping company. It has customers who place orders and staff members who manage the business.

The company needs two applications:

1. **Customer Order API** — customers and other applications use APIs to view and create orders.
2. **Staff Management Portal** — company staff manage employees and view customer orders.

We will build:

- A **Django project** for the staff portal and employee management.
- A separate **FastAPI application** for order operations.
- A connection between them using **REST API calls**.
- A simple microservices architecture where the two applications have separate responsibilities and can run independently.

## Final project at a glance

| Application | Technology | Responsibility | Local port |
|---|---|---|---:|
| Staff Management Portal | Django | Employee management, staff pages and administration | 8000 |
| Customer Order Service | FastAPI | Create and retrieve orders | 8001 |

The Django portal calls the FastAPI Order Service when staff need to see order information.

---

# 2. First understand the basic terms

## 2.1 What is a web application?

A web application is software that users access through a browser or another client.

Examples:

- Online shopping.
- Banking portals.
- Employee management systems.
- Booking applications.

A typical web application contains:

```text
User
 |
 v
Browser / Mobile App
 |
 v
Backend Application
 |
 v
Database
```

## 2.2 What is the backend?

The backend is the server-side part of an application.

It is responsible for:

- Receiving requests.
- Applying business rules.
- Reading and writing data.
- Checking permissions.
- Returning responses.

## 2.3 What is a web framework?

A web framework provides ready-made features and structure to build web applications.

Python examples:

- Django
- FastAPI
- Flask

A framework handles common web development tasks so developers can focus on application requirements.

---

# PART A — DJANGO: BUILD THE STAFF MANAGEMENT PORTAL

# 3. What is Django?

Django is a full-featured Python web framework used to build database-driven web applications.

Django provides many features out of the box:

- URL routing.
- Views.
- Models and ORM.
- Database migrations.
- Admin dashboard.
- Authentication and user management.
- Forms and validation.
- HTML templates.
- Middleware and security features.

### When is Django useful?

Examples:

- Employee management portals.
- Admin dashboards.
- E-commerce administration.
- Content management systems.
- Internal enterprise applications.

**Simple way to remember:** Django is a good choice when we need a complete web application with database support, login and administration features.

# 4. Django project vs Django app

This is one of the most important beginner concepts.

### Django project

A project represents the complete website/application. It contains global settings and the main URL configuration.

Example:

```text
company_portal/
    manage.py
    company_portal/
        settings.py
        urls.py
```

### Django app

An app represents one functional area inside the project.

Examples:

- `employees` — employee management.
- `departments` — department management.
- `attendance` — attendance management.

One Django project can contain multiple apps:

```text
company_portal/
    employees/
    departments/
    attendance/
    payroll/
```

A Django app is normally a module inside the project. It is not automatically a separate microservice.

# 5. Create the Django project step by step

We will create a company staff portal.

**Project name:** `company_portal`  
**App name:** `employees`

### Step 1 — Create a working directory

```bash
mkdir ecommerce_training
cd ecommerce_training
```

### Step 2 — Create a virtual environment

Windows:

```bash
python -m venv venv
venv\Scripts\activate
```

Linux / macOS:

```bash
python3 -m venv venv
source venv/bin/activate
```

### Step 3 — Install Django

```bash
python -m pip install django
```

Verify installation:

```bash
python -m django --version
```

### Step 4 — Create the project

```bash
django-admin startproject company_portal .
```

The dot means create the project in the current directory.

### Step 5 — Understand the generated structure

```text
ecommerce_training/
|
|-- manage.py
|
|-- company_portal/
    |-- __init__.py
    |-- settings.py
    |-- urls.py
    |-- asgi.py
    |-- wsgi.py
```

| File | Meaning |
|---|---|
| `manage.py` | Runs Django commands |
| `settings.py` | Project configuration |
| `urls.py` | Main URL mapping |
| `wsgi.py` | WSGI deployment entry point |
| `asgi.py` | ASGI deployment entry point |

### Step 6 — Apply initial migrations

```bash
python manage.py migrate
```

Django creates its default database tables, including those used by authentication and administration.

### Step 7 — Run the application

```bash
python manage.py runserver
```

Open:

```text
http://127.0.0.1:8000/
```

You should see the Django welcome page.

# 6. Create the Employees app

Stop the server with `Ctrl + C`.

Run:

```bash
python manage.py startapp employees
```

Register the app in `company_portal/settings.py`:

```python
INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",

    "employees",
]
```

### Remember

- `company_portal` is the complete Django project.
- `employees` is one feature app inside that project.

# 7. Understand Django MTV architecture

Django follows the MTV pattern.

| Component | Responsibility | Simple question |
|---|---|---|
| Model | Data and database | What information do we store? |
| Template | HTML presentation | What does the user see? |
| View | Request handling | What should happen when a request arrives? |

Example request:

```text
Browser
   |
   | GET /employees/
   v
Project urls.py
   |
   v
App urls.py
   |
   v
View
   |
   v
Model / ORM
   |
   v
Database
   |
   v
Template
   |
   v
HTML Response
```

### MTV compared with MVC

| Django MTV | Traditional MVC |
|---|---|
| Model | Model |
| Template | View |
| View | Controller |

Django's View performs the Controller role in traditional MVC terminology. Django's Template performs the View role.

# 8. Create the Employee model

A model describes the data structure stored in a database.

Our employee record will contain:

| Field | Example |
|---|---|
| Name | Rahul Sharma |
| Email | rahul@example.com |
| Department | IT |
| Salary | 50000 |
| Active | Yes |

Open `employees/models.py`:

```python
from django.db import models


class Employee(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    department = models.CharField(max_length=50)
    salary = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )
    is_active = models.BooleanField(default=True)
    joining_date = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.name
```

### Understand the fields

- `CharField` — short text.
- `EmailField` — email address.
- `DecimalField` — decimal value such as salary.
- `BooleanField` — True or False.
- `DateField` — date.
- `unique=True` — prevents duplicate email addresses.

# 9. Create database tables using migrations

Run:

```bash
python manage.py makemigrations
python manage.py migrate
```

Remember:

- `makemigrations` creates migration instructions from model changes.
- `migrate` applies those instructions to the database.

Django uses SQLite by default in a new project, which is convenient for this classroom exercise.

# 10. Understand Django ORM with practical operations

ORM means Object Relational Mapper. It allows Python code to work with database records.

Open the Django shell:

```bash
python manage.py shell
```

Import the model:

```python
from employees.models import Employee
```

### Create an employee

```python
Employee.objects.create(
    name="Rahul Sharma",
    email="rahul@example.com",
    department="IT",
    salary=50000
)
```

### Create another employee

```python
Employee.objects.create(
    name="Priya Kumar",
    email="priya@example.com",
    department="HR",
    salary=45000
)
```

### Retrieve all employees

```python
Employee.objects.all()
```

### Retrieve one employee

```python
Employee.objects.get(id=1)
```

### Filter employees by department

```python
Employee.objects.filter(department="IT")
```

### Update salary

```python
employee = Employee.objects.get(id=1)
employee.salary = 55000
employee.save()
```

### Deactivate an employee

```python
employee = Employee.objects.get(id=1)
employee.is_active = False
employee.save()
```

### Delete an employee

```python
employee = Employee.objects.get(id=1)
employee.delete()
```

Exit:

```python
exit()
```

# 11. Create Django Admin

Django Admin is a built-in, login-protected interface for managing application records.

Open `employees/admin.py`:

```python
from django.contrib import admin
from .models import Employee


@admin.register(Employee)
class EmployeeAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "name",
        "email",
        "department",
        "salary",
        "is_active",
    )

    search_fields = ("name", "email")
    list_filter = ("department", "is_active")
```

Create an administrator:

```bash
python manage.py createsuperuser
```

Enter the username, email and password.

Run:

```bash
python manage.py runserver
```

Open:

```text
http://127.0.0.1:8000/admin/
```

Log in. You can now add, view, edit and delete employees.

**Meaning:** Django gives us a ready-made administration interface without building every management screen ourselves.

# 12. Create employee views, URLs and HTML templates

A Django view receives a request and returns a response.

Open `employees/views.py`:

```python
from django.shortcuts import render
from .models import Employee


def employee_list(request):
    employees = Employee.objects.all()

    return render(
        request,
        "employees/employee_list.html",
        {"employees": employees}
    )
```

Create `employees/urls.py`:

```python
from django.urls import path
from . import views

urlpatterns = [
    path("", views.employee_list, name="employee-list"),
]
```

Connect it in `company_portal/urls.py`:

```python
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path("admin/", admin.site.urls),
    path("employees/", include("employees.urls")),
]
```

Create this template folder structure:

```text
employees/
    templates/
        employees/
            employee_list.html
```

Add to `employee_list.html`:

```html
<!DOCTYPE html>
<html>
<head>
    <title>Employee Management</title>
</head>
<body>

    <h1>Employee Management Portal</h1>

    <table border="1" cellpadding="8">
        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Salary</th>
        </tr>

        {% for employee in employees %}
        <tr>
            <td>{{ employee.id }}</td>
            <td>{{ employee.name }}</td>
            <td>{{ employee.email }}</td>
            <td>{{ employee.department }}</td>
            <td>{{ employee.salary }}</td>
        </tr>
        {% empty %}
        <tr>
            <td colspan="5">No employees found</td>
        </tr>
        {% endfor %}
    </table>

</body>
</html>
```

Run:

```bash
python manage.py runserver
```

Open:

```text
http://127.0.0.1:8000/employees/
```

You should see employee records from the database.

## 12.1 What have we built?

```text
             COMPANY PORTAL
                    |
                    v
             DJANGO PROJECT
                    |
                    v
              EMPLOYEES APP
                    |
          +---------+---------+
          |         |         |
          v         v         v
        Model      View     Admin
          |         |
          v         v
       Database  Template
                    |
                    v
                  Browser
```

This is a complete, small Django application. It runs independently and has its own configuration, database, model, views, templates and admin.

At this stage, we have **not** built microservices. We have built one Django project with one feature app.

---

# PART B — FASTAPI: BUILD THE CUSTOMER ORDER SERVICE

# 13. What is FastAPI?

FastAPI is a Python framework commonly used to build REST APIs and backend services.

It provides:

- HTTP endpoint creation.
- Request validation using Pydantic.
- JSON responses.
- Automatic OpenAPI documentation.
- Support for asynchronous request handling.

### When is FastAPI useful?

- Backend APIs for React applications.
- APIs for mobile applications.
- Integration services.
- Microservices.
- Applications with many asynchronous I/O operations.

**Simple way to remember:** FastAPI is API-focused. It is a good choice when we mainly need to expose backend functionality through APIs.

# 14. Create a separate FastAPI project

We will create a separate folder. This is a different application from the Django project.

```text
ecommerce_training/
    company_portal/
        manage.py
        company_portal/
        employees/

    fastapi_order_service/
        main.py
```

Open a new terminal and navigate to the training folder.

Create the folder:

```bash
mkdir fastapi_order_service
cd fastapi_order_service
```

Install FastAPI and Uvicorn:

```bash
python -m pip install fastapi uvicorn
```

Create `main.py`:

```python
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI(title="Customer Order Service")


class Order(BaseModel):
    id: int
    customer: str
    total: float
    status: str


orders = [
    Order(
        id=101,
        customer="Rahul",
        total=2500,
        status="PLACED"
    ),
    Order(
        id=102,
        customer="Priya",
        total=4500,
        status="SHIPPED"
    )
]


@app.get("/orders")
def get_orders():
    return orders


@app.get("/orders/{order_id}")
def get_order(order_id: int):
    for order in orders:
        if order.id == order_id:
            return order

    raise HTTPException(
        status_code=404,
        detail="Order not found"
    )


@app.post("/orders")
def create_order(order: Order):
    orders.append(order)
    return order
```

Run the application:

```bash
uvicorn main:app --reload --port 8001
```

Open automatic API documentation:

```text
http://localhost:8001/docs
```

Test:

```text
GET http://localhost:8001/orders
```

Example response:

```json
[
  {
    "id": 101,
    "customer": "Rahul",
    "total": 2500,
    "status": "PLACED"
  },
  {
    "id": 102,
    "customer": "Priya",
    "total": 4500,
    "status": "SHIPPED"
  }
]
```

**Important:** This first example stores orders in an in-memory Python list. It is for learning API behavior only. Data is lost when the application restarts. A production Order Service should use persistent storage, such as its own database.

# 15. Understand the FastAPI code

| Code | Meaning |
|---|---|
| `FastAPI()` | Creates the application |
| `BaseModel` | Defines and validates request/response data |
| `@app.get()` | Defines a GET endpoint |
| `@app.post()` | Defines a POST endpoint |
| `HTTPException` | Returns an HTTP error |
| `uvicorn` | Runs the ASGI application |

### What is a REST API?

A REST API is a way for applications to communicate using HTTP methods and resources.

| Method | Meaning | Example |
|---|---|---|
| GET | Retrieve data | Get orders |
| POST | Create data | Create an order |
| PUT | Replace/update a resource | Update an order |
| PATCH | Partially update | Change order status |
| DELETE | Delete a resource | Delete an order |

---

# PART C — UNDERSTAND MONOLITHIC ARCHITECTURE AND MICROSERVICES

# 16. What is a monolithic application?

Imagine the company wants to manage employees, products, orders and payments.

One approach is to put all features inside one Django project.

```text
             ONE DJANGO PROJECT
                     |
       +-------------+-------------+
       |             |             |
       v             v             v
   Employees       Products      Orders
       |             |             |
       +-------------+-------------+
                     |
                  Payments
                     |
                     v
                  Database
```

This is a monolithic application when all these features are built and deployed together as one application.

### Advantages

- Easy to start.
- One application to deploy.
- Simple internal communication.
- Suitable for small and many medium-sized applications.

### Challenges as the application grows

- The codebase may become large.
- Teams may depend on each other.
- A small change can require deployment of the whole application.
- Scaling one busy feature independently can be difficult.

**Important:** Monolithic architecture is not automatically bad. A well-structured monolith is often the best starting point.

# 17. What is a microservice?

A microservice is an independently deployable application focused on a specific business responsibility.

Instead of building everything in one application, we divide the business into smaller services.

Example:

```text
                 E-COMMERCE SYSTEM
                         |
          +--------------+--------------+
          |              |              |
          v              v              v
     Employee         Product          Order
      Service          Service         Service
          |              |              |
          v              v              v
     Employee DB      Product DB       Order DB
```

### Simple real-world example

Think of a shopping mall:

- One shop sells electronics.
- Another shop sells clothes.
- Another shop sells groceries.

Each shop has a clear responsibility. They operate separately but are part of the same shopping mall.

Microservices follow a similar idea: each service handles a specific business capability.

### Main characteristics

1. Clear business responsibility.
2. Independent development.
3. Independent deployment.
4. Communication through APIs or messaging.
5. Controlled data ownership.
6. Independent scaling when needed.

# 18. Django project vs Django app vs microservice

| Term | Meaning | Example |
|---|---|---|
| Django project | Complete Django website/application | `company_portal` |
| Django app | Feature module inside the project | `employees` |
| FastAPI application | Python application built with FastAPI | Order API |
| Microservice | Independently deployable service with a clear responsibility | Order Service |

A Django app does not automatically become a microservice just because it is in a separate folder.

Microservices are about service boundaries, responsibility, independent deployment and data ownership.

---

# PART D — CONNECT DJANGO AND FASTAPI

# 19. Our combined architecture

Now let's connect the two applications.

### Application 1 — Django Staff Portal

Responsibilities:

- Employee management.
- Staff pages.
- Django Admin.
- Staff workflows.
- Display customer order information.

### Application 2 — FastAPI Order Service

Responsibilities:

- Create orders.
- Retrieve orders.
- Retrieve order details.
- Own order business logic and order data.

```text
                   E-COMMERCE COMPANY
                           |
              +------------+------------+
              |                         |
              v                         v
          CUSTOMERS                    STAFF
              |                         |
              v                         v
       React / Mobile App           Web Browser
              |                         |
              v                         v
       FASTAPI ORDER SERVICE       DJANGO PROJECT
          Customer APIs             Staff Portal
              |                         |
              v                         |
            Order DB                    |
                                        |
                                        | HTTP REST API
                                        |
                                        v
                                  FASTAPI SERVICE
                                        |
                                        v
                                     Order DB
```

### Why use both frameworks?

| Business requirement | Technology | Reason |
|---|---|---|
| Customer-facing order API | FastAPI | API-focused development |
| Create and retrieve orders | FastAPI | Order Service responsibility |
| Staff portal | Django | Full web framework |
| Employee management | Django | Django ORM and Admin |
| Staff administration | Django | Built-in authentication and admin features |

The choice is based on business requirements, not simply because two frameworks are available.

# 20. How do Django and FastAPI communicate?

They communicate through HTTP APIs.

Imagine a staff member wants to view customer orders.

1. Staff opens the Django portal.
2. Django receives the request.
3. Django calls the FastAPI Order Service.
4. FastAPI retrieves order data.
5. FastAPI returns JSON.
6. Django displays the result in an HTML page.

```text
Staff Browser
     |
     | GET /employees/orders/
     v
Django URL
     |
     v
Django View
     |
     v
Django Service
     |
     | HTTP GET /orders
     v
FastAPI Order Service
     |
     v
Order Data
     |
     v
JSON Response
     |
     v
Django Service
     |
     v
Django Template
     |
     v
Staff Browser
```

**Important:** Django does not call FastAPI's internal Python function directly. Django calls an HTTP endpoint exposed by FastAPI.

# 21. Call FastAPI from Django using HTTPX

HTTPX is a Python HTTP client that allows one application to call another application over HTTP.

### Step 1 — Install HTTPX in the Django environment

Activate the Django virtual environment and run:

```bash
python -m pip install httpx
```

### Step 2 — Create a service function

Create `employees/services.py`:

```python
import httpx


def get_orders():
    response = httpx.get(
        "http://localhost:8001/orders",
        timeout=5.0
    )

    response.raise_for_status()

    return response.json()
```

### Step 3 — Create a Django view

Update `employees/views.py`:

```python
from django.shortcuts import render
from .services import get_orders


def order_list(request):
    orders = get_orders()

    return render(
        request,
        "employees/order_list.html",
        {"orders": orders}
    )
```

### Step 4 — Add a URL

Update `employees/urls.py`:

```python
from django.urls import path
from . import views

urlpatterns = [
    path("", views.employee_list, name="employee-list"),
    path("orders/", views.order_list, name="order-list"),
]
```

### Step 5 — Create the template

Create:

```text
employees/templates/employees/order_list.html
```

Add:

```html
<!DOCTYPE html>
<html>
<head>
    <title>Staff Order Portal</title>
</head>
<body>

    <h1>Customer Orders</h1>

    <table border="1" cellpadding="8">
        <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Total</th>
            <th>Status</th>
        </tr>

        {% for order in orders %}
        <tr>
            <td>{{ order.id }}</td>
            <td>{{ order.customer }}</td>
            <td>{{ order.total }}</td>
            <td>{{ order.status }}</td>
        </tr>
        {% empty %}
        <tr>
            <td colspan="4">No orders found</td>
        </tr>
        {% endfor %}
    </table>

</body>
</html>
```

# 22. Run both applications

They are two separate applications, so start them in two terminals.

### Terminal 1 — FastAPI

Navigate to `fastapi_order_service`:

```bash
uvicorn main:app --reload --port 8001
```

### Terminal 2 — Django

Navigate to the Django project folder:

```bash
python manage.py runserver 8000
```

### Test the applications

| Application | URL |
|---|---|
| FastAPI API documentation | `http://localhost:8001/docs` |
| FastAPI order endpoint | `http://localhost:8001/orders` |
| Django employee portal | `http://localhost:8000/employees/` |
| Django staff order page | `http://localhost:8000/employees/orders/` |
| Django Admin | `http://localhost:8000/admin/` |

Open the Django staff order page. Django should call FastAPI and display the order information.

# 23. What happens if FastAPI is unavailable?

Suppose FastAPI is stopped but Django is running.

When Django tries to retrieve orders:

1. Django sends an HTTP request.
2. FastAPI is unavailable.
3. HTTPX raises a connection error.
4. Django must handle the failure and show a meaningful message.

A simple improved service:

```python
import httpx


def get_orders():
    try:
        response = httpx.get(
            "http://localhost:8001/orders",
            timeout=5.0
        )

        response.raise_for_status()
        return response.json()

    except httpx.HTTPError:
        return None
```

A simple Django view:

```python
from django.shortcuts import render
from .services import get_orders


def order_list(request):
    orders = get_orders()

    return render(
        request,
        "employees/order_list.html",
        {
            "orders": orders,
            "service_unavailable": orders is None
        }
    )
```

The template can display a friendly error:

```html
{% if service_unavailable %}
    <p>Order service is temporarily unavailable.</p>
{% else %}
    <!-- Display the orders table here -->
{% endif %}
```

In production, add proper logging, monitoring, authentication, response validation, timeouts and carefully designed retry policies.

---

# PART E — MICROSERVICE ARCHITECTURE AND PRODUCTION

# 24. Database ownership

In a strong microservice design, each service owns its data.

Example:

```text
FASTAPI ORDER SERVICE
          |
          v
       ORDER DB


DJANGO STAFF PORTAL
          |
          v
       STAFF DB
```

If Django needs order information, it calls the FastAPI API instead of directly querying the Order database.

This reduces direct database coupling.

### Can both services share a database?

Technically, yes. The PPT's example shows FastAPI and Django sharing a database, with one application responsible for schema changes and migrations.

However, shared databases create tighter coupling.

For a microservices design, prefer:

- FastAPI owns order data.
- Django owns staff/employee data.
- Django accesses order functionality through FastAPI APIs.

# 25. Independent deployment and scaling

One important microservices benefit is independent deployment.

For example:

- FastAPI can be updated without redeploying Django, provided the API contract remains compatible.
- Django can be updated without redeploying FastAPI.
- More FastAPI instances can be started if customer API traffic increases.
- Django can be scaled separately based on staff portal traffic.

### Development vs production

During development:

| Application | Port |
|---|---:|
| Django | 8000 |
| FastAPI | 8001 |

In production, each can run in its own deployment environment.

# 26. How applications run in production

The PPT shows Nginx as a reverse proxy and different application servers.

```text
                   INTERNET
                       |
                       v
                    NGINX
              HTTPS AND ROUTING
                       |
              +--------+--------+
              |                 |
              v                 v
           FASTAPI            DJANGO
            ASGI               WSGI
              |                 |
           UVICORN            GUNICORN
              |                 |
              v                 v
         ORDER SERVICE       STAFF PORTAL
              |                 |
              v                 v
           ORDER DB           STAFF DB
```

Simple meanings:

| Technology | Meaning |
|---|---|
| Nginx | Reverse proxy and web server |
| Uvicorn | ASGI server commonly used with FastAPI |
| Gunicorn | Commonly runs Django using WSGI workers |
| ASGI | Interface for asynchronous-capable Python applications |
| WSGI | Traditional synchronous Python web application interface |

Django can also run with ASGI. The diagram shows a common WSGI deployment for Django.

Do not use Django's development server or FastAPI's development configuration as the production deployment setup.

# 27. Other important microservice concepts

### 27.1 API contract

An API contract describes how one service communicates with another.

For example:

```http
GET /orders
```

Expected response:

```json
[
  {
    "id": 101,
    "customer": "Rahul",
    "total": 2500,
    "status": "PLACED"
  }
]
```

Django depends on the agreed response structure. If FastAPI changes field names or response formats unexpectedly, Django may stop working.

### 27.2 Authentication and authorization

- Authentication: Who are you?
- Authorization: What are you allowed to do?

In production, the staff portal should authenticate staff and the Order Service should verify that the caller is allowed to access the requested information.

Do not assume that an internal service is automatically trusted.

### 27.3 Logging and monitoring

Each service should record useful events.

Examples:

- Order created.
- Order retrieval failed.
- Staff login.
- API timeout.
- Unexpected application error.

Monitoring helps teams understand service health and failures.

### 27.4 Service failure

If the Order Service is down, the Staff Portal should not crash with an unhandled error. It should show an appropriate message and log the failure.

### 27.5 Message queues

Services can also communicate asynchronously using messaging systems.

Examples:

- RabbitMQ.
- Apache Kafka.

For this beginner project, we use REST APIs because the request-response pattern is easier to understand first.

---

# PART F — FASTAPI VS DJANGO VS MICROSERVICES

# 28. FastAPI vs Django

| Feature | FastAPI | Django |
|---|---|---|
| Main focus | APIs and backend services | Full web applications |
| Request validation | Pydantic | Forms / DRF serializers |
| API documentation | Automatic OpenAPI support | DRF schema tooling |
| ORM | Choose an ORM | Django ORM built in |
| Admin dashboard | Not built in | Built in |
| Authentication | Configure components | Built-in authentication system |
| HTML templates | Not its main focus | Built in |
| Common fit | APIs and services | Staff portals and database-driven applications |

# 29. Monolith vs microservices

| Topic | Monolithic | Microservices |
|---|---|---|
| Application | One main application | Multiple services |
| Deployment | Usually together | Independently |
| Communication | Internal function calls | APIs or messaging |
| Scaling | Often scale the whole application | Scale selected services |
| Database | Commonly shared | Preferably service-owned |
| Complexity | Lower initially | Higher operational complexity |

# 30. When should we choose microservices?

Microservices can be useful when:

- The application has several independent business capabilities.
- Different teams need independent ownership.
- Services have different scaling requirements.
- Separate release cycles are important.
- The organization can manage distributed-system complexity.

For small applications, a modular monolith may be a better starting point.

**Remember:** Microservices are not automatically faster, cheaper or easier.

---

# PART G — STUDENT PRACTICAL AND REVISION

# 31. Practical checklist

## Exercise A — Django

- [ ] Create a virtual environment.
- [ ] Install Django.
- [ ] Create `company_portal`.
- [ ] Create `employees` app.
- [ ] Register the app.
- [ ] Create Employee model.
- [ ] Generate and apply migrations.
- [ ] Create a superuser.
- [ ] Register Employee in Django Admin.
- [ ] Add sample employee records.
- [ ] Create employee list view.
- [ ] Create app URLs and project URLs.
- [ ] Create an HTML template.
- [ ] Display employees in the browser.

## Exercise B — FastAPI

- [ ] Create a separate `fastapi_order_service` folder.
- [ ] Install FastAPI and Uvicorn.
- [ ] Create `main.py`.
- [ ] Create `GET /orders`.
- [ ] Create `GET /orders/{order_id}`.
- [ ] Create `POST /orders`.
- [ ] Test APIs using `/docs`.

## Exercise C — Microservices communication

- [ ] Install HTTPX in the Django environment.
- [ ] Create `employees/services.py`.
- [ ] Call FastAPI from Django.
- [ ] Create a Django view for order information.
- [ ] Display order data in an HTML template.
- [ ] Run both applications at the same time.
- [ ] Stop FastAPI and observe the failure.
- [ ] Add graceful error handling.

# 32. Tricky conceptual questions

**Q1. What is a Django project?**

The complete Django website/application containing settings and main URL configuration.

**Q2. What is a Django app?**

A feature module inside a Django project, such as employees.

**Q3. Is a Django app automatically a microservice?**

No. It normally runs as part of its parent Django project.

**Q4. What is a web framework?**

A software framework that provides common functionality and structure for developing web applications.

**Q5. What is the difference between Django Model and Template?**

Model handles data and database interaction. Template defines the HTML presentation.

**Q6. What is a monolithic application?**

An application where multiple business features are developed and deployed together as one unit.

**Q7. What is a microservice?**

An independently deployable service that focuses on a specific business responsibility.

**Q8. Why are we using FastAPI and Django together?**

FastAPI handles order APIs, while Django provides the staff portal and employee administration.

**Q9. How does Django call FastAPI?**

Through HTTP requests using an HTTP client such as HTTPX.

**Q10. Does Django call FastAPI's Python function directly?**

No. It calls an HTTP endpoint exposed by FastAPI.

**Q11. Can both applications run at the same time?**

Yes. They can run on separate ports or servers.

**Q12. What happens if FastAPI is unavailable?**

Django cannot retrieve order information at that moment. It should handle the failure gracefully.

**Q13. Can two services share a database?**

Yes, but it creates coupling. Independent data ownership is generally preferred in microservice architecture.

**Q14. Does microservices always improve performance?**

No. Network calls and distributed-system complexity can make a system slower or harder to operate if poorly designed.

**Q15. Should every application use microservices?**

No. Start with a modular monolith unless independent deployment, scaling or team ownership justifies the added complexity.

---

# 33. Suggested classroom teaching sequence

| Session | Topic | Practical |
|---|---|---|
| 1 | Web application and framework basics | Understand request and response |
| 2 | Django project and app | Create company portal |
| 3 | Django MTV | Create view, URL and template |
| 4 | Django Model and ORM | Employee CRUD using shell |
| 5 | Django Admin | Manage employee records |
| 6 | FastAPI introduction | Create Order API |
| 7 | Monolithic architecture | Draw a single-application design |
| 8 | Microservices concepts | Divide the business into services |
| 9 | Django-FastAPI integration | Call FastAPI using HTTPX |
| 10 | Deployment and revision | Understand Nginx, Uvicorn and Gunicorn |

---

# 34. Final architecture to remember

```text
                    E-COMMERCE SYSTEM
                            |
                +-----------+-----------+
                |                       |
                v                       v
             CUSTOMER                  STAFF
                |                       |
                v                       v
          REACT / MOBILE            WEB BROWSER
                |                       |
                v                       v
        FASTAPI ORDER SERVICE      DJANGO PROJECT
          Customer APIs             Staff Portal
                |                       |
                v                       |
             ORDER DB                   |
                                        |
                                        | REST API
                                        |
                                        v
                                  FASTAPI SERVICE
                                        |
                                        v
                                     ORDER DB
```

## Final trainer explanation

Teach the concepts in this order:

1. First, create a complete Django project and understand its project, app, model, view, template, URL and Admin.
2. Next, create a separate FastAPI application and understand REST API development.
3. Explain monolithic architecture using the same e-commerce business.
4. Introduce microservices and explain why business responsibilities may be separated.
5. Connect Django and FastAPI using HTTPX.
6. Run both applications independently and demonstrate their communication.
7. Finish with database ownership, deployment and failure handling.

**One sentence to remember:**

> Django and FastAPI are Python web frameworks. Microservices is an architectural approach. In our project, Django manages the staff portal, FastAPI manages order APIs, and they communicate through REST APIs to support one e-commerce business.
