# React JS Frontend Development – High-Level Training Notes

## Training Objective

By the end of this training, learners should be able to:

- Understand the role of frontend development in a full-stack application.
- Understand the essential HTML, CSS and JavaScript concepts required by React.
- Create a React application using Vite.
- Build reusable React components.
- Manage component data using props, state and React Hooks.
- Call existing FastAPI REST APIs using Axios.
- Implement frontend CRUD operations.
- Handle loading states, errors, forms and API responses.
- Organize a React application using a clean, maintainable structure.
- Navigate between pages using React Router.

> **Training approach:** Participants already know Python, FastAPI and REST API development. Therefore, backend implementation is not repeated. The focus is on consuming the existing FastAPI APIs from a React frontend.

---

# 1. Full-Stack Application Overview

A typical full-stack application contains three major parts:

1. **Frontend:** User interface displayed in the browser.
2. **Backend:** Business logic and REST API endpoints.
3. **Database:** Persistent storage for application data.

### Application flow

```text
User
  |
  v
React Application (Browser)
  |
  | HTTP Request (Axios)
  v
FastAPI REST API
  |
  v
Service / Business Logic
  |
  v
Repository / ORM
  |
  v
Database
```

### Responsibilities

| Layer | Responsibility | Example |
|---|---|---|
| React | User interface and interaction | Employee list and form |
| Axios | HTTP communication | GET /employees |
| FastAPI | API and business logic | Validate and process request |
| Database | Store application data | Employee records |

### Example use case: Employee Management

The user should be able to:

- View all employees.
- Search for an employee.
- Add a new employee.
- Update employee information.
- Delete an employee.

FastAPI already exposes the required endpoints. React will consume those endpoints.

---

# 2. Frontend Technologies – High-Level Overview

## 2.1 HTML

**HTML (HyperText Markup Language)** defines the structure of a web page.

Common elements:

| Element | Purpose |
|---|---|
| `html` | Root of an HTML document |
| `head` | Metadata and resource references |
| `body` | Visible page content |
| `h1` to `h6` | Headings |
| `p` | Paragraph |
| `div` | Generic block container |
| `span` | Inline container |
| `form` | User input form |
| `input` | Input control |
| `button` | Clickable button |
| `table` | Tabular data |
| `ul`, `ol`, `li` | Lists |

Example:

```html
<div>
  <h1>Employee Management</h1>
  <input type="text" placeholder="Enter employee name">
  <button>Search</button>
</div>
```

### HTML forms

Forms collect information from users.

Common input types:

- `text`
- `email`
- `number`
- `password`
- `date`
- `radio`
- `checkbox`
- `submit`

In React, forms are usually handled using controlled components and event handlers.

## 2.2 CSS

**CSS (Cascading Style Sheets)** controls the presentation of HTML elements.

Main concepts:

- Selectors
- Colors and backgrounds
- Fonts and text
- Margin and padding
- Borders
- Box model
- Width and height
- Display properties
- Flexbox
- CSS Grid
- Positioning
- Responsive design
- Media queries
- Pseudo-classes

Example:

```css
.employee-card {
  border: 1px solid #ccc;
  padding: 16px;
  margin: 10px;
  border-radius: 8px;
}

.primary-button {
  background: blue;
  color: white;
  padding: 8px 14px;
}
```

### Box model

Every HTML element can be understood as a box:

```text
+---------------------------+
|          Margin           |
|  +---------------------+  |
|  |       Border        |  |
|  |  +---------------+  |  |
|  |  |    Padding    |  |  |
|  |  |  +---------+  |  |  |
|  |  |  | Content |  |  |  |
|  |  |  +---------+  |  |  |
|  |  +---------------+  |  |
|  +---------------------+  |
+---------------------------+
```

### Flexbox and Grid

- **Flexbox:** Useful for arranging elements in a row or column.
- **CSS Grid:** Useful for two-dimensional layouts with rows and columns.
- **Media queries:** Help make layouts responsive across screen sizes.

---

# 3. JavaScript – Essential Concepts for React

JavaScript is the programming language used to add behavior and logic to web applications.

The objective here is not to teach all JavaScript features. Cover the concepts needed to understand React code and API integration.

## 3.1 Variables

```javascript
let employeeName = "Rahul";
const department = "IT";
var salary = 50000;
```

- `let`: Block-scoped variable that can be reassigned.
- `const`: Block-scoped binding that cannot be reassigned.
- `var`: Older function-scoped declaration; generally avoid in modern code.

## 3.2 Data types

Common types:

- String
- Number
- Boolean
- Undefined
- Null
- Object
- Array

```javascript
const name = "Rahul";
const salary = 50000;
const active = true;

const employee = {
  id: 101,
  name: "Rahul",
  department: "IT"
};

const employees = ["Rahul", "Priya", "Amit"];
```

## 3.3 Functions

Functions contain reusable logic.

```javascript
function calculateBonus(salary) {
  return salary * 0.10;
}

const bonus = calculateBonus(50000);
```

Arrow function:

```javascript
const calculateBonus = (salary) => salary * 0.10;
```

React components and event handlers commonly use functions and arrow functions.

## 3.4 Objects and arrays

Objects represent structured information.

```javascript
const employee = {
  id: 101,
  name: "Rahul",
  department: "IT"
};

console.log(employee.name);
```

Arrays store collections.

```javascript
const employees = [
  { id: 101, name: "Rahul" },
  { id: 102, name: "Priya" }
];
```

## 3.5 Array methods

These methods are frequently used when displaying and filtering API data.

### map()

Transforms every array element.

```javascript
const names = employees.map(employee => employee.name);
```

### filter()

Returns elements matching a condition.

```javascript
const activeEmployees = employees.filter(
  employee => employee.active === true
);
```

### find()

Returns the first matching element.

```javascript
const employee = employees.find(
  employee => employee.id === 101
);
```

### reduce()

Combines array values into a single result.

```javascript
const totalSalary = employees.reduce(
  (total, employee) => total + employee.salary,
  0
);
```

## 3.6 Destructuring

Extract values from objects and arrays.

```javascript
const employee = {
  id: 101,
  name: "Rahul"
};

const { id, name } = employee;
```

React commonly uses destructuring for props and hook results.

## 3.7 Spread operator

Creates a shallow copy or combines objects and arrays.

```javascript
const updatedEmployee = {
  ...employee,
  department: "Finance"
};
```

This is important because React state should generally be updated immutably.

## 3.8 Promise and asynchronous programming

A Promise represents the eventual result of an asynchronous operation.

A REST API call is asynchronous because the browser must wait for a server response.

```javascript
fetch("http://localhost:8000/employees")
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));
```

### async and await

```javascript
async function loadEmployees() {
  try {
    const response = await fetch(
      "http://localhost:8000/employees"
    );

    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}
```

**Key idea:** `await` makes asynchronous code easier to read. It does not block the browser's main thread while waiting for the network response.

## 3.9 JavaScript topics to cover briefly

- Conditional statements
- Loops
- Template literals
- Modules: `export` and `import`
- Event handling
- JSON
- Error handling with `try/catch`

Advanced JavaScript topics can be introduced only when required by the React application.

---

# 4. Node.js and npm – Why React Needs Them

Node.js is a JavaScript runtime that allows JavaScript to execute outside the browser.

For this training, Node.js is mainly required for frontend development tools.

### Important terms

| Term | Meaning |
|---|---|
| Node.js | JavaScript runtime |
| npm | Package manager |
| Package | Reusable library or tool |
| `package.json` | Project metadata and dependency configuration |
| `node_modules` | Installed project dependencies |
| Vite | Frontend development and build tool |

### Verify installation

```bash
node --version
npm --version
```

### Common npm commands

```bash
npm init -y
npm install
npm install axios
npm install react-router-dom
npm run dev
npm run build
```

> Node.js is used to run the development tooling. The React application itself runs in the user's browser.

No Express.js backend is required in this training.

---

# 5. React JS – Introduction

React is a JavaScript library for building user interfaces.

It helps developers create reusable UI components and manage changing data on a page.

### Why React?

Without a UI library, developers may manually update HTML elements when data changes. React provides a component-based approach and updates the UI when relevant state changes.

### Main React concepts

1. Components
2. JSX
3. Props
4. State
5. Event handling
6. Conditional rendering
7. List rendering
8. Hooks
9. Forms
10. API integration
11. Routing
12. Component lifecycle concepts

### Component-based architecture

```text
App
 |
 +-- Header
 |
 +-- EmployeePage
       |
       +-- EmployeeForm
       |
       +-- EmployeeSearch
       |
       +-- EmployeeList
              |
              +-- EmployeeCard
```

Each component has a focused responsibility and can be reused.

---

# 6. Create a React Project Using Vite

Vite provides a quick development server and build process for frontend applications.

### Step 1: Create the project

```bash
npm create vite@latest employee-ui
```

Choose:

- Framework: React
- Variant: JavaScript

### Step 2: Navigate to the project

```bash
cd employee-ui
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Start the development server

```bash
npm run dev
```

Vite normally serves the application at:

```text
http://localhost:5173
```

### Step 5: Build for production

```bash
npm run build
```

### Typical project structure

```text
employee-ui/
|
+-- public/
|
+-- src/
|   |
|   +-- assets/
|   +-- components/
|   |     +-- Header.jsx
|   |     +-- EmployeeForm.jsx
|   |     +-- EmployeeList.jsx
|   |
|   +-- pages/
|   |     +-- EmployeePage.jsx
|   |
|   +-- services/
|   |     +-- employeeService.js
|   |
|   +-- App.jsx
|   +-- main.jsx
|   +-- index.css
|
+-- package.json
+-- index.html
```

---

# 7. JSX

JSX stands for JavaScript XML. It allows developers to write HTML-like syntax inside JavaScript.

```jsx
function Welcome() {
  return <h1>Welcome to React</h1>;
}

export default Welcome;
```

### JSX rules

- Return one parent element, or use a fragment.
- Use `className` instead of HTML `class`.
- Use `{}` to embed JavaScript expressions.
- Close elements properly.
- Use camelCase for many JSX attributes and event names.

Example:

```jsx
function Employee() {
  const name = "Rahul";

  return (
    <div>
      <h2>Employee Details</h2>
      <p>Name: {name}</p>
    </div>
  );
}
```

---

# 8. React Components

A component is a reusable part of a user interface.

### Functional component

```jsx
function Header() {
  return <h1>Employee Management</h1>;
}

export default Header;
```

### Reusing a component

```jsx
function App() {
  return (
    <div>
      <Header />
      <Header />
    </div>
  );
}
```

### Component design principles

- Keep each component focused on one responsibility.
- Use meaningful component names.
- Reuse components when appropriate.
- Keep API communication separate from presentation where practical.
- Avoid putting the entire application into one component.

---

# 9. Props – Passing Data Between Components

Props allow a parent component to pass data to a child component.

```jsx
function EmployeeCard({ name, department }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>{department}</p>
    </div>
  );
}

function App() {
  return (
    <EmployeeCard
      name="Rahul"
      department="IT"
    />
  );
}
```

### Important points

- Props are passed from parent to child.
- Props are read-only.
- A child should not directly modify its props.
- Props support component reuse.

### Props vs State

| Props                             | State                           |
|---                                |---                              |
| Passed by parent                  | Managed by a component or hook  |
| Read-only to receiving component  | Updated using state setter      |
| Used for communication            | Used for changing data          |
| Example: employee name            | Example: current search text    |

---

# 10. React State – useState

State stores data that can change during the lifetime of a component.

When state changes, React renders the component again to reflect the new value.

### Syntax

```jsx
const [value, setValue] = useState(initialValue);
```

### Example: Counter

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

### State with strings

```jsx
const [name, setName] = useState("");
```

### State with objects

```jsx
const [employee, setEmployee] = useState({
  name: "",
  department: ""
});
```

### State with arrays

```jsx
const [employees, setEmployees] = useState([]);
```

### Updating object state

```jsx
setEmployee(previous => ({
  ...previous,
  department: "Finance"
}));
```

### Updating array state

```jsx
setEmployees(previous => [
  ...previous,
  newEmployee
]);
```

### Important concepts

- Do not directly mutate React state.
- Use the setter function to update state.
- Treat objects and arrays in state as immutable.
- State updates can cause a re-render.
- State is local to a component unless shared through props or another state-management approach.

---

# 11. Event Handling in React

Events allow the application to respond to user actions.

Common events:

- `onClick`
- `onChange`
- `onSubmit`
- `onFocus`
- `onBlur`
- `onKeyDown`

Example:

```jsx
function SearchButton() {
  function handleSearch() {
    console.log("Search clicked");
  }

  return (
    <button onClick={handleSearch}>
      Search
    </button>
  );
}
```

### Event handler with a value

```jsx
<button onClick={() => deleteEmployee(101)}>
  Delete
</button>
```

### Important point

Pass a function to the event handler. Do not call the function immediately while rendering.

---

# 12. Conditional Rendering

Conditional rendering displays different UI depending on a condition.

```jsx
function EmployeeStatus({ active }) {
  return (
    <div>
      {active ? "Active" : "Inactive"}
    </div>
  );
}
```

### Common use cases

- Show a loading message.
- Show an error message.
- Display data only when available.
- Show a login or logout option.
- Display different actions based on user permissions.

Example:

```jsx
{loading && <p>Loading employees...</p>}

{error && <p>{error}</p>}

{!loading && !error && <EmployeeList />}
```

---

# 13. Rendering Lists and Keys

React commonly renders arrays using the `map()` method.

```jsx
const employees = [
  { id: 101, name: "Rahul" },
  { id: 102, name: "Priya" }
];

function EmployeeList() {
  return (
    <ul>
      {employees.map(employee => (
        <li key={employee.id}>
          {employee.name}
        </li>
      ))}
    </ul>
  );
}
```

### Why is key required?

A key helps React identify list items when items are added, removed or reordered.

Use a stable unique identifier such as an employee ID. Avoid array indexes as keys when list items can change order or be inserted or deleted.

---

# 14. React Forms

Forms collect data and submit it to the backend.

### Controlled components

In a controlled component, React state stores the current input value.

```jsx
import { useState } from "react";

function EmployeeForm() {
  const [name, setName] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    console.log(name);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={event => setName(event.target.value)}
        placeholder="Employee name"
      />

      <button type="submit">Save</button>
    </form>
  );
}
```

### Form concepts

- Controlled and uncontrolled inputs
- `value` and `onChange`
- Form submission
- `event.preventDefault()`
- Required field validation
- Email and number validation
- Displaying validation messages
- Resetting a form after successful submission

For a larger application, form libraries such as React Hook Form can be introduced as an optional topic.

---

# 15. React Hooks – Overview

Hooks are functions that allow functional components to use React features such as state and effects.

| Hook | Main purpose | Example use case |
|---|---|---|
| `useState` | Manage local state | Store employee records |
| `useEffect` | Synchronize with external systems | Load data from FastAPI |
| `useContext` | Share values across components | Logged-in user details |
| `useRef` | Hold a mutable reference | Focus an input |
| `useMemo` | Cache a calculated value | Expensive filtering |
| `useCallback` | Cache a function reference | Optimize child rendering |
| Custom Hook | Reuse stateful logic | Reuse employee-fetching logic |

## 15.1 useEffect

`useEffect` is used to synchronize a component with external systems, such as APIs, subscriptions or browser APIs.

Common patterns:

### Run after every render

```jsx
useEffect(() => {
  console.log("Component rendered");
});
```

### Run after initial mount

```jsx
useEffect(() => {
  console.log("Component mounted");
}, []);
```

### Run when a dependency changes

```jsx
useEffect(() => {
  console.log("Search value changed");
}, [searchText]);
```

### Cleanup

Some effects need cleanup, such as removing an event listener or cancelling an ongoing request.

```jsx
useEffect(() => {
  const timer = setInterval(() => {
    console.log("Running");
  }, 1000);

  return () => clearInterval(timer);
}, []);
```

> Do not use `useEffect` for every calculation or event. Use it when synchronization with an external system is needed.

---

# 16. REST API Integration – Frontend and FastAPI

This is the most important practical section for this training.

The FastAPI backend already provides REST endpoints. React sends HTTP requests and displays the returned data.

### Example API endpoints

The exact URLs and request/response schemas must match the participants' existing FastAPI project.

| Operation | HTTP method   | Example endpoint |
|---                        |---|---|
| Retrieve all employees    | GET | `/employees` |
| Retrieve one employee     | GET | `/employees/101` |
| Create employee           | POST | `/employees` |
| Update employee           | PUT | `/employees/101` |
| Partially update employee | PATCH | `/employees/101` |
| Delete employee           | DELETE | `/employees/101` |

### Request-response flow

```text
React Component
      |
      v
Axios Service Function
      |
      | HTTP request
      v
FastAPI Endpoint
      |
      v
Business Logic / Database
      |
      v
JSON Response
      |
      v
React State Update
      |
      v
Updated UI
```

---

# 17. Fetch API – Basic REST API Call

The browser provides the Fetch API for HTTP communication.

```javascript
async function getEmployees() {
  try {
    const response = await fetch(
      "http://localhost:8000/employees"
    );

    if (!response.ok) {
      throw new Error("Unable to load employees");
    }

    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}
```

### Important Fetch concepts

- `fetch()` sends the request.
- `response.ok` checks whether the response status is successful.
- `response.json()` parses JSON response data.
- `try/catch` handles network and parsing errors.

Fetch does not automatically reject for HTTP error status codes such as 404 or 500, so check `response.ok`.

---

# 18. Axios – HTTP Client for React

Axios is a popular HTTP client library used to communicate with REST APIs.

### Install Axios

```bash
npm install axios
```

### Fetch API vs Axios

| Fetch                                 | Axios |
|---                                    |---|
| Built into modern browsers            | External package |
| Requires explicit JSON parsing        | Automatically transforms JSON responses |
| HTTP error statuses need manual checking | Rejects non-2xx responses by default |
| Supports request configuration     | Supports request and response interceptors |
| No installation needed                  | Install using npm |

### GET request

```javascript
const response = await axios.get(
  "http://localhost:8000/employees"
);

console.log(response.data);
```

### POST request

```javascript
const employee = {
  name: "Rahul",
  department: "IT",
  salary: 50000
};

const response = await axios.post(
  "http://localhost:8000/employees",
  employee
);
```

### PUT request

```javascript
await axios.put(
  "http://localhost:8000/employees/101",
  employee
);
```

### PATCH request

```javascript
await axios.patch(
  "http://localhost:8000/employees/101",
  { department: "Finance" }
);
```

### DELETE request

```javascript
await axios.delete(
  "http://localhost:8000/employees/101"
);
```

> Request bodies, endpoint paths and response handling must follow the actual FastAPI API contract.

---

# 19. Create a Centralized Axios Configuration

Instead of repeating the backend URL in every component, create one Axios instance.

File: `src/services/apiClient.js`

```javascript
import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:8000",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json"
  }
});

export default apiClient;
```

### Benefits

- Centralized backend URL.
- Common timeout configuration.
- Common headers.
- Easier environment-specific configuration.
- Can add request and response interceptors later.

For production, configure the API base URL using Vite environment variables, for example `import.meta.env.VITE_API_BASE_URL`.

---

# 20. Create a Service Layer

The service layer separates API communication from UI components.

File: `src/services/employeeService.js`

```javascript
import apiClient from "./apiClient";

export const getEmployees = () =>
  apiClient.get("/employees");

export const getEmployeeById = (id) =>
  apiClient.get(`/employees/${id}`);

export const createEmployee = (employee) =>
  apiClient.post("/employees", employee);

export const updateEmployee = (id, employee) =>
  apiClient.put(`/employees/${id}`, employee);

export const deleteEmployee = (id) =>
  apiClient.delete(`/employees/${id}`);
```

### Why use a service layer?

- Components remain focused on UI.
- API logic is reusable.
- Endpoint changes are easier to manage.
- Testing and maintenance become easier.
- Multiple components can call the same service.

---

# 21. useEffect + Axios – Retrieve Data from FastAPI

This is a core React integration pattern.

```jsx
import { useEffect, useState } from "react";
import { getEmployees } from "./services/employeeService";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadEmployees() {
      try {
        const response = await getEmployees();
        setEmployees(response.data);
      } catch (err) {
        setError("Unable to load employees");
      } finally {
        setLoading(false);
      }
    }

    loadEmployees();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>Employee List</h2>

      {employees.map(employee => (
        <p key={employee.id}>
          {employee.name}
        </p>
      ))}
    </div>
  );
}

export default EmployeeList;
```

### Concepts demonstrated

- `useState` stores API data.
- `useEffect` loads data after the component mounts.
- Axios calls the FastAPI endpoint.
- `response.data` contains the response body.
- `map()` displays the records.
- Loading and error states improve user experience.

The `id` and `name` fields are illustrative. Replace them with the actual fields returned by FastAPI.

---

# 22. Complete CRUD Flow

CRUD means Create, Read, Update and Delete.

| CRUD | HTTP method | React action |
|---|---|---|
| Create | POST | Submit employee form |
| Read | GET | Display employee list |
| Update | PUT/PATCH | Edit employee |
| Delete | DELETE | Remove employee |

### Recommended UI structure

```text
App
 |
 +-- Header
 |
 +-- EmployeePage
       |
       +-- EmployeeForm
       |
       +-- EmployeeList
              |
              +-- EmployeeCard
```

### Create flow

1. User enters employee details.
2. React stores form values in state.
3. User clicks Save.
4. React calls the create service.
5. Axios sends a POST request.
6. FastAPI validates and stores the record.
7. FastAPI returns a response.
8. React updates the list or reloads the records.

### Read flow

1. Employee page loads.
2. `useEffect` calls the service.
3. Axios sends GET request.
4. FastAPI returns employee data.
5. React stores data in state.
6. React renders the list.

### Update flow

1. User selects Edit.
2. Existing employee data is loaded into the form.
3. User changes values.
4. React sends PUT or PATCH request.
5. Backend updates the record.
6. React refreshes the displayed data.

### Delete flow

1. User selects Delete.
2. React may ask for confirmation.
3. Axios sends DELETE request.
4. FastAPI deletes the record.
5. React removes the record from the UI or reloads the list.

---

# 23. CORS – React to FastAPI Communication

CORS means Cross-Origin Resource Sharing.

During local development, React and FastAPI commonly run on different origins:

- React: `http://localhost:5173`
- FastAPI: `http://localhost:8000`

The browser enforces cross-origin rules. FastAPI must allow the frontend origin.

Example FastAPI configuration:

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### Important points

- CORS is enforced by browsers.
- Configure the allowed frontend origin explicitly.
- Do not use unrestricted origins in production when credentials are involved.
- CORS is not authentication or authorization.

---

# 24. API Error Handling and Loading States

A frontend must handle more than successful responses.

Common scenarios:

- Server is unavailable.
- Network connection fails.
- API returns 400 validation error.
- API returns 401 unauthorized.
- API returns 403 forbidden.
- API returns 404 not found.
- API returns 500 internal server error.

Example:

```javascript
try {
  const response = await getEmployees();
  setEmployees(response.data);
} catch (error) {
  if (error.response) {
    console.error("API status:", error.response.status);
    console.error("API response:", error.response.data);
  } else {
    console.error("Network or request error:", error.message);
  }
}
```

### User experience states

A good page should represent:

1. Loading state.
2. Success state.
3. Empty state.
4. Error state.

Example:

```jsx
{loading && <p>Loading...</p>}
{error && <p>{error}</p>}
{!loading && !error && employees.length === 0 && (
  <p>No employees found</p>
)}
{!loading && !error && employees.length > 0 && (
  <EmployeeList employees={employees} />
)}
```

---

# 25. React Router – Multiple Pages

React Router supports navigation between pages in a React application without requiring a full browser page reload for every route.

### Install

```bash
npm install react-router-dom
```

### Common routing concepts

- BrowserRouter
- Routes
- Route
- Link
- NavLink
- useNavigate
- useParams
- Nested routes
- Route parameters
- Protected routes

Example:

```jsx
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

function Home() {
  return <h2>Home Page</h2>;
}

function Employees() {
  return <h2>Employees Page</h2>;
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/employees">Employees</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/employees" element={<Employees />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```

---

# 26. Context API – Sharing Data Across Components

Context API helps share values across a component tree without passing props through every intermediate component.

Common use cases:

- Logged-in user details.
- Theme settings.
- Language preferences.
- Authentication state.

Conceptual flow:

```text
AuthContext
    |
    v
App
    |
    +-- Header
    |     |
    |     +-- User Information
    |
    +-- EmployeePage
          |
          +-- EmployeeList
```

For larger applications, dedicated state-management libraries may be considered, but Context API is sufficient for introducing shared state concepts.

---

# 27. Other Important React Concepts

These topics can be introduced after the CRUD application is working.

## 27.1 useRef

Stores a mutable reference that does not cause a render when changed.

Use cases:

- Focus an input.
- Access a DOM element.
- Store a timer or other mutable value.

## 27.2 useMemo

Caches the result of a calculation between renders when dependencies have not changed.

Use case: expensive filtering or transformation of a large employee list.

## 27.3 useCallback

Caches a function reference between renders.

Use case: passing callbacks to memoized child components when avoiding unnecessary renders is useful.

## 27.4 Custom Hooks

A custom Hook is a reusable function that uses React Hooks.

Example naming convention:

```javascript
function useEmployees() {
  // Reusable employee-related state and logic
}
```

Possible custom Hooks:

- `useEmployees`
- `useEmployeeSearch`
- `useDebounce`
- `useAuth`

## 27.5 Component lifecycle concepts

At a high level, discuss:

- Mount: component appears.
- Update: component renders with changed props or state.
- Unmount: component is removed.

Modern React functional components commonly use Hooks such as `useEffect` to synchronize with external systems and clean up effects.

## 27.6 React performance concepts

- Avoid unnecessary state.
- Keep components focused.
- Use stable list keys.
- Avoid unnecessary effects.
- Use `useMemo` and `useCallback` only when useful.
- Consider `React.memo` when profiling shows avoidable child renders.

---

# 28. Authentication and Authorization – Frontend Integration

Participants already know backend security concepts. The frontend needs to understand how to work with the authentication API.

### Typical token-based flow

```text
User Login Form
      |
      v
React sends credentials
      |
      v
FastAPI Authentication API
      |
      v
Backend validates credentials
      |
      v
Access Token returned
      |
      v
Frontend uses token for authorized API calls
      |
      v
FastAPI validates token and permissions
```

### Frontend concepts

- Login form.
- Authentication response.
- Handling access tokens securely.
- Sending authorization headers.
- Logout.
- Handling 401 and 403 responses.
- Protected routes.

Example authorization header:

```javascript
apiClient.get("/employees", {
  headers: {
    Authorization: `Bearer ${accessToken}`
  }
});
```

**Security note:** Avoid storing sensitive tokens in insecure locations. Token storage choices should be made with the application's threat model in mind. HttpOnly, Secure, SameSite cookies are often preferable when the backend is designed to support them. Frontend route protection is not a substitute for backend authorization.

---

# 29. Environment Configuration

Different environments may use different backend URLs.

Example `.env.development`:

```text
VITE_API_BASE_URL=http://localhost:8000
```

Use the variable in the Axios configuration:

```javascript
import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL
});

export default apiClient;
```

### Important points

- Vite exposes client-side environment variables prefixed with `VITE_`.
- Values bundled into frontend code are visible to users.
- Never store passwords, private keys or backend secrets in frontend environment variables.

---

# 30. Recommended React Project Architecture

```text
src/
|
+-- components/
|     +-- Header.jsx
|     +-- EmployeeForm.jsx
|     +-- EmployeeList.jsx
|     +-- EmployeeCard.jsx
|
+-- pages/
|     +-- HomePage.jsx
|     +-- EmployeePage.jsx
|     +-- LoginPage.jsx
|
+-- services/
|     +-- apiClient.js
|     +-- employeeService.js
|     +-- authService.js
|
+-- hooks/
|     +-- useEmployees.js
|
+-- context/
|     +-- AuthContext.jsx
|
+-- routes/
|     +-- AppRoutes.jsx
|
+-- App.jsx
+-- main.jsx
+-- index.css
```

### Responsibilities

| Folder | Responsibility |
|---|---|
| components | Reusable UI components |
| pages | Page-level components |
| services | Backend API communication |
| hooks | Reusable stateful logic |
| context | Shared application state |
| routes | Route configuration |
| assets | Images, icons and other static assets |

The structure can be simplified for small projects. Do not introduce folders or abstractions without a practical need.

---

# 31. Practical Training Project – Employee Management UI

## Backend

Use the participants' existing FastAPI Employee Management API.

Illustrative endpoints:

```text
GET     /employees
GET     /employees/{id}
POST    /employees
PUT     /employees/{id}
PATCH   /employees/{id}
DELETE  /employees/{id}
```

Confirm the exact API contract before writing the React service functions.

## Frontend requirements

### Employee list page

- Display all employees.
- Show employee ID, name, department and salary.
- Show loading and error messages.
- Display an empty state when there are no records.

### Add employee page or form

- Enter employee name.
- Enter email.
- Select department.
- Enter salary.
- Validate required fields.
- Submit to FastAPI using POST.

### Update employee

- Select an employee.
- Load existing data.
- Edit details.
- Submit using PUT or PATCH.

### Delete employee

- Select an employee.
- Confirm deletion.
- Call DELETE endpoint.
- Update the UI.

### Search and filtering

- Search by employee name.
- Filter by department.
- Filter by active status.
- Combine search and filters.
- Display a no-results message.

### Optional enhancements

- Pagination.
- Sorting.
- React Router.
- Login page.
- JWT integration.
- Dashboard summary.
- Reusable custom Hooks.

---

# 32. Suggested Training Sequence

| Session | Topics | Practical outcome |
|---|---|---|
| 1 | Frontend overview, HTML, CSS, essential JavaScript | Understand browser UI fundamentals |
| 2 | Node.js, npm, Vite, React introduction, JSX | Create and run a React project |
| 3 | Components, props, state, events | Build reusable UI components |
| 4 | Forms, conditional rendering, lists, `useEffect` | Build interactive employee UI |
| 5 | Fetch, Axios, service layer, CORS | Connect React to FastAPI |
| 6 | CRUD operations, loading, errors, search and filters | Complete Employee Management UI |
| 7 | React Router, Context API, custom Hooks, authentication overview | Organize and extend the application |

The schedule can be adjusted based on the available training hours and participants' progress.

---

# 33. Recommended Time Allocation

A suggested allocation for a React-focused training program:

| Area | Approximate allocation |
|---|---:|
| HTML, CSS and essential JavaScript | 15% |
| Node.js, npm and Vite | 5% |
| React fundamentals and components | 20% |
| State, Hooks and forms | 20% |
| Axios and FastAPI integration | 25% |
| CRUD, routing and application structure | 15% |

The main emphasis should be on React and integrating it with the existing FastAPI backend.

---

# 34. Common Errors and Troubleshooting

| Problem | Possible reason | What to check |
|---|---|---|
| `npm` not recognized | Node.js not installed or PATH issue | Verify Node.js installation |
| Vite server does not start | Dependencies missing | Run `npm install` |
| API request fails | Backend not running | Start FastAPI |
| CORS error | Frontend origin not allowed | Configure FastAPI CORS |
| 404 response | Incorrect endpoint | Compare with FastAPI routes |
| 422 response | Request data does not match schema | Check Pydantic model and payload |
| 401 response | Missing or invalid authentication | Check token and login flow |
| Data not displayed | Wrong response field or state update | Inspect `response.data` |
| List key warning | Missing or unstable key | Use a unique record ID |
| Input not updating | Incorrect controlled input handler | Check `value` and `onChange` |
| UI not updating | State mutated directly | Use state setter and immutable updates |

---

# 35. Exercises for Learners

## Exercise 1 – React Fundamentals

1. Create a React application using Vite.
2. Create a Header component.
3. Create an EmployeeCard component.
4. Pass employee data using props.
5. Display multiple employee cards using `map()`.

## Exercise 2 – State and Events

1. Create a counter using `useState`.
2. Create a search input.
3. Store the input value in state.
4. Display the entered value.
5. Add a button to clear the input.

## Exercise 3 – Forms

1. Create an employee form.
2. Add name, email, department and salary fields.
3. Use controlled components.
4. Validate required fields.
5. Display the form data before API integration.

## Exercise 4 – GET API

1. Connect React to FastAPI.
2. Call `GET /employees`.
3. Store the response in state.
4. Display employees in a table.
5. Add loading, error and empty states.

## Exercise 5 – POST API

1. Submit the employee form.
2. Call `POST /employees`.
3. Display a success or error message.
4. Refresh the employee list.

## Exercise 6 – PUT/PATCH and DELETE

1. Add an Edit button.
2. Load the selected employee into the form.
3. Update the employee.
4. Add a Delete button.
5. Refresh the list after deletion.

## Exercise 7 – Search and Filter

1. Search by employee name.
2. Filter by department.
3. Combine search and filter.
4. Display a no-results message.

## Exercise 8 – Routing

1. Create Home and Employees pages.
2. Add navigation links.
3. Add an employee details route.
4. Navigate to the details page using an employee ID.

---

# 36. Final Learning Checklist

By the end of the training, learners should understand:

- [ ] Role of frontend, backend and database
- [ ] HTML page structure and forms
- [ ] CSS styling, Flexbox and Grid
- [ ] Essential JavaScript syntax and array methods
- [ ] Promise and async/await
- [ ] Node.js and npm fundamentals
- [ ] Vite project creation and commands
- [ ] JSX and functional components
- [ ] Props and component reuse
- [ ] `useState` and event handling
- [ ] Conditional and list rendering
- [ ] React forms and controlled components
- [ ] `useEffect`
- [ ] Fetch API and Axios
- [ ] Axios configuration and service layer
- [ ] React and FastAPI integration
- [ ] GET, POST, PUT, PATCH and DELETE
- [ ] CORS and API error handling
- [ ] React Router
- [ ] Context API and custom Hooks
- [ ] Basic authentication integration
- [ ] React project organization

---

# 37. Trainer's Key Message

The goal is not to teach JavaScript in isolation or to build another backend. Participants already understand Python, FastAPI and REST APIs.

The key learning transition is:

```text
Known Skill:
Python + FastAPI + REST API
             |
             v
New Skill:
React + Components + Hooks
             |
             v
Integration:
React + Axios + FastAPI
             |
             v
Outcome:
Complete Full-Stack Application
```

Teach each React concept through the Employee Management application. After explaining a concept, immediately demonstrate where it is used in the application.

**Recommended teaching order:** Explain the concept → demonstrate a small example → integrate it into the employee application → give learners a short exercise.
