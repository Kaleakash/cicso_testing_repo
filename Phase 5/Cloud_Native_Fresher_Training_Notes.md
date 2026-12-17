# Cloud-Native Application Development -- Fresher-Friendly Training Notes

.

# Part 1 -- Cloud-Native Application Fundamentals

## 1. What does cloud-native mean?

A **cloud-native application** is designed to run reliably in
environments where servers, containers, network connections, and
application instances can change.

Cloud-native is an application design approach. It does not mean that an
application must use AWS, Azure, or Google Cloud.

### Simple example

Imagine a college attendance application.

**Basic approach:** - The application runs on one computer. - The
database is stored on that computer. - An administrator manually starts
the application. - If the computer stops working, students cannot access
the application until it is repaired.

**Cloud-native target approach:** - The application can run as multiple
replaceable instances. - Configuration is supplied separately from the
source code. - Important data is stored outside the replaceable
application process. - Failed instances can be replaced. - New versions
can be deployed using a repeatable process.

### Remember

Cloud-native applications aim for: 1. Portability 2. Resilience 3.
Scalability 4. Automation



## 2. Learning objectives

After this module, learners should be able to: - Explain cloud-native
fundamentals. - Distinguish cloud-hosted applications from cloud-native
applications. - Recognize the Twelve-Factor principles. - Explain basic
resilience and safe deployment patterns.

## 3. Module roadmap

The three sections connect application design with reliable operations.

  -----------------------------------------------------------------------
  Section                 Main question           What we learn
  ----------------------- ----------------------- -----------------------
  Cloud-native            Why do we need          Portability,
  fundamentals            cloud-native design?    resilience, scaling

  Twelve-Factor           How should we design    Configuration,
  methodology             application code?       dependencies,
                                                  processes, logs

  Engineering patterns    How do we handle        Timeout, retry, circuit
                          failures and releases?  breaker, deployment
                                                  strategies
  -----------------------------------------------------------------------

## 4. What is a cloud-native application?

A cloud-native application is designed to operate reliably in a dynamic,
distributed environment.

The presentation uses **NetPulse**, a network device monitoring
application, as its running example.

### NetPulse example

Suppose NetPulse provides an API:

``` http
GET /devices
GET /devices/101/status
```

The API returns registered network devices and their current status.

A cloud-native design aims for the following properties.

### 4.1 Portability

**Meaning:** The application can run consistently in different
environments.

For example: - Developer laptop - Testing VM - Staging environment -
Production environment

A Docker image can help package the application and its dependencies
consistently.

### 4.2 Resilience

**Meaning:** The application can continue useful operation or recover
when something fails.

Example: - NetPulse API instance 1 stops. - The system detects that it
is unhealthy. - Traffic can be directed to another healthy instance, if
the application has been designed and deployed with that capability.

Resilience is not automatic just because Docker or Kubernetes is
installed.

### 4.3 Scalability

**Meaning:** Application capacity can be increased when demand grows.

Example: - At normal load, two API instances may be sufficient. - During
a busy period, more instances may be required. - The system can add
capacity based on workload and available resources.


Use a simple shopping website example. During a normal period, 100 users
may visit the site. During a major sale, thousands may visit it. A
scalable design allows the application capacity to increase.

**Ask learners:** What might happen if thousands of users access one
small API server at the same time?

**Expected answer:** The server may become overloaded, requests may
become slow, or requests may fail.

## 5. Challenges with a traditional single-server application

Imagine NetPulse is running on one server with manually managed
settings.

  -----------------------------------------------------------------------
  Challenge               Simple explanation      Example
  ----------------------- ----------------------- -----------------------
  Configuration drift     Settings become         Database URL differs on
                          different across        two servers
                          machines                

  Traffic growth          One API instance may    Many users request
                          become overloaded       device status

  Process failure         The application process Monitoring requests
                          stops                   stop

  Risky releases          Manual updates are      A developer edits files
                          difficult to reproduce  directly on the server
                          or undo                 
  -----------------------------------------------------------------------

These are risks of a single, manually managed setup. They are not
unavoidable properties of every traditional application.

### Practical scenario

A developer changes the database URL on a production server manually.
Later, another server is created, but the developer forgets to apply the
same change.

Now the two servers behave differently. This is an example of
configuration drift.

**Ask learners:** Why is a repeatable deployment process better than
manually editing each server?

**Answer:** It reduces mistakes and makes environments easier to
reproduce.

## 6. Traditional vs cloud-native target architecture

The same NetPulse API can be operated in different ways.

### Traditional single-server approach

``` text
User
  |
React Dashboard
  |
FastAPI Application
  |
Local SQLite Database
  |
One Server
```

Possible limitations: - One application instance handles all requests. -
Local settings may be manually maintained. - If the server stops, the
application may become unavailable. - Scaling requires additional design
and operational work.

### Cloud-native target approach

``` text
                 Users
                   |
             React Dashboard
                   |
              API Service
                   |
        +----------+----------+
        |          |          |
      API 1      API 2      API 3
        |          |          |
        +----------+----------+
                   |
             Shared Database

       External Configuration
       Health Checks
       Logs and Metrics
```

The API instances are replaceable. Durable data is stored outside the
API processes.



## 7. Cloud-hosted vs cloud-native

These terms are related but not identical.

  -----------------------------------------------------------------------
  Cloud-hosted                        Cloud-native
  ----------------------------------- -----------------------------------
  Describes where the application     Describes how the application is
  runs                                designed

  Application runs on a remote cloud  Application is designed for dynamic
  server                              environments

  May still use hardcoded settings    Uses externalized configuration

  May need manual recovery            Designed for repeatable recovery

  May run as one instance             Can support replaceable and
                                      scalable instances
  -----------------------------------------------------------------------

### Example

Suppose we take an existing FastAPI application and install it on a
virtual machine in AWS.

It is **cloud-hosted**.

If we redesign its configuration, process lifecycle, deployment, data
handling, and recovery so that it operates reliably in a dynamic
environment, it moves towards a **cloud-native design**.

**Key point:** Moving an application to a cloud server does not
automatically make it cloud-native.

## 8. Four characteristics of cloud-native applications

### 8.1 Scalability

Add application capacity as demand increases.

``` text
Low traffic:
Users ---> API 1

Higher traffic:
Users ---> API 1
       ---> API 2
       ---> API 3
```

### 8.2 Resilience

Replace a failed application instance with a healthy one.

``` text
Before:
API 1 (Healthy)
API 2 (Failed)

After recovery:
API 1 (Healthy)
API 3 (Replacement)
```

### 8.3 Portability

Use a consistent application artifact across environments.

``` text
             Docker Image
                  |
          +-------+-------+
          |       |       |
         Dev   Testing   Production
```

### 8.4 Automation

Automate repeatable build, test, and release activities.

``` text
Developer
    |
Git Repository
    |
Build
    |
Test
    |
Release
    |
Deploy
```

**Remember:** These are engineering goals. Containers and Kubernetes
provide useful capabilities, but they do not guarantee these properties
without suitable application design and configuration.

## 9. Stateful vs stateless application processes

This is one of the most important cloud-native concepts.

### What is state?

State is information that must be retained between requests.

Examples: - Customer details - Employee records - Device records -
Shopping cart data - User session information

### Stateful process example

Consider this simple Python code:

``` python
devices = []

def add_device(device):
    devices.append(device)

def get_devices():
    return devices
```

The list is stored in application memory.

If the Python process stops and restarts, the list becomes empty.

This is process-local state.

### Stateless process target

In a stateless application process, important durable data is stored
outside the API process, such as in a database.

``` text
              User Request
                   |
             Load Balancer
              /         \
          API 1         API 2
              \         /
               \       /
             Shared Database
```

Either API instance can handle the next request because the important
records are not held only in one API process's memory.

### Important distinction

**Stateless does not mean that the application has no database.**

It means the replaceable API process does not depend on its own
temporary memory to preserve important business data.

The presentation's external state store is a conceptual target. The
current NetPulse example uses SQLite.


## 10. Cloud-native application architecture

The NetPulse target architecture has three main flows.

### A. Delivery pipeline

``` text
Git Repository
      |
  Build & Test
      |
 Image Registry
      |
 Deploy to Cluster
```

### B. Runtime request flow

``` text
React Dashboard
      |
  API Service
      |
  +---+---+
  |       |
FastAPI  FastAPI
 Pod 1    Pod 2
  |       |
  +---+---+
      |
Shared Database
```

### C. Operational feedback

The application also needs: - External configuration - Health checks -
Logs - Metrics

Kubernetes is one possible orchestration platform for this target
architecture; it is not the only option.


------------------------------------------------------------------------

# Part 2 -- Twelve-Factor App Methodology

## 1. What is the Twelve-Factor App methodology?

The Twelve-Factor App is a set of twelve design principles for
applications delivered as a service.

The principles help developers build applications that are: - Portable -
Maintainable - Easier to deploy - Consistent across environments -
Suitable for dynamic runtime environments

The presentation groups the twelve factors into four teaching
categories. These categories are for learning; the factors themselves
are presented in their original order.

  -----------------------------------------------------------------------
  Teaching group                      Factors
  ----------------------------------- -----------------------------------
  Foundation                          1\. Codebase, 2. Dependencies, 3.
                                      Config, 4. Backing services

  Runtime                             5\. Build, release, run, 6.
                                      Processes, 7. Port binding

  Reliability                         8\. Concurrency, 9. Disposability,
                                      10. Dev/prod parity

  Operations                          11\. Logs, 12. Admin processes
  -----------------------------------------------------------------------

## Factor 1 -- Codebase

**Principle:** One codebase tracked in revision control, with many
deployments.

### Simple explanation

Maintain one source-code repository for the application. Deploy tracked
versions of that codebase into development, testing, staging, and
production.

### Example

``` text
             Git Repository
              NetPulse API
                   |
          +--------+--------+
          |        |        |
         Dev    Staging  Production
        v1.2      v1.1      v1.0
```

All environments originate from the same tracked codebase, although they
may run different approved versions.

### Why is this useful?

Without version control, developers may maintain separate copies of the
application. Over time, those copies can become different.

With Git: - Changes are tracked. - Earlier versions can be reviewed. -
Teams can collaborate. - A known version can be deployed again.

### Simple Git commands

``` bash
git init
git add .
git commit -m "Initial NetPulse application"
git branch
git log --oneline
```


## Factor 2 -- Dependencies

**Principle:** Explicitly declare and isolate dependencies.

### Simple explanation

A dependency is an external library or package required by an
application.

A FastAPI application may require: - fastapi - uvicorn - sqlalchemy -
httpx

Do not depend on packages being installed globally on a developer's
computer.

### Example: requirements.txt

``` text
fastapi==0.115.0
uvicorn==0.30.6
httpx==0.27.2
```

These versions are illustrative examples, not required versions for the
NetPulse project.

### Create a virtual environment

``` bash
python3 -m venv .venv
```

Activate it on Linux or macOS:

``` bash
source .venv/bin/activate
```

Activate it on Windows PowerShell:

``` powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

``` bash
pip install -r requirements.txt
```

Save installed packages:

``` bash
pip freeze > requirements.txt
```

### Why use a virtual environment?

Imagine: - Project A requires one version of a library. - Project B
requires another version. - Installing both globally may create
conflicts.

A virtual environment isolates project dependencies.


## Factor 3 -- Config

**Principle:** Store deploy-specific configuration in the environment.

### Simple explanation

Configuration means values that may change between environments.

Examples: - Database URL - Application port - External API URL - Debug
mode

Do not hardcode environment-specific settings into application source
code.

### Before: Hardcoded configuration

``` python
DATABASE_URL = "sqlite:///netpulse.db"
```

If the database location changes, a developer must edit the source code.

### After: Externalized configuration

``` python
import os

DATABASE_URL = os.environ["DATABASE_URL"]

print(DATABASE_URL)
```

The value is supplied when the application runs.

### Set an environment variable on Linux

``` bash
export DATABASE_URL="sqlite:///netpulse.db"
python main.py
```

On Windows PowerShell:

``` powershell
$env:DATABASE_URL = "sqlite:///netpulse.db"
python main.py
```

### Optional default value

``` python
import os

PORT = int(os.getenv("PORT", "8000"))

print("Application port:", PORT)
```

If `PORT` is not supplied, the example uses `8000`.

### Configuration vs secrets

  Configuration          Sensitive configuration
  ---------------------- -------------------------
  Application port       Database password
  Database location      API token
  External service URL   Private key

Never commit real passwords, tokens, or secrets to Git.

A safe `.env.example` can be committed:

``` text
DATABASE_URL=replace-with-your-database-url
API_TOKEN=replace-with-your-token
```

A real `.env` file containing secrets should be excluded from Git.

**Important Python note:** Python does not automatically load `.env`
files. A suitable loader or runtime environment-variable injection is
required.



## Factor 4 -- Backing services

**Principle:** Treat backing services as attached resources.

### What is a backing service?

A backing service is an external service that an application uses to
perform its work.

Examples: - Database - Cache - Message broker - External HTTP API -
Email service

### NetPulse example

``` text
              FastAPI
             NetPulse
                 |
        +--------+--------+
        |        |        |
     Database  Probe API  Cache
```

The FastAPI application connects to these resources using connection
settings and credentials.

### Simple example

Suppose NetPulse uses a device-monitoring service:

``` python
import os
import httpx

PROBE_API_URL = os.environ["PROBE_API_URL"]

def get_probe_status():
    response = httpx.get(PROBE_API_URL, timeout=2.0)
    response.raise_for_status()
    return response.json()
```

If the external API URL changes, the URL can be supplied through
configuration.

Changing a compatible backing service may require only configuration
changes. Changing database engines may also require application-code and
schema changes.

**Current NetPulse note:** The learning example uses local SQLite today.


## Factor 5 -- Build, release, run

**Principle:** Strictly separate build, release, and run stages.

### Simple explanation

These are three different stages in application delivery.

  -----------------------------------------------------------------------
  Stage                               Meaning
  ----------------------------------- -----------------------------------
  Build                               Convert source code into a
                                      deployable artifact

  Release                             Combine the artifact with
                                      deployment-specific configuration

  Run                                 Start the application processes
  -----------------------------------------------------------------------

### Example

``` text
Source Code
    |
  BUILD
    |
Docker Image v1.2
    |
  RELEASE
    |
Image + Environment Configuration
    |
   RUN
    |
Running FastAPI Application
```

### Practical Docker example

Build:

``` bash
docker build -t netpulse:v1 .
```

Release/deployment configuration is supplied separately, for example
through environment variables or a Kubernetes Deployment.

Run:

``` bash
docker run -p 8000:8000 \
  -e DATABASE_URL="sqlite:///netpulse.db" \
  netpulse:v1
```

### Why is separation important?

Suppose only the database URL changes between testing and production.

We should not need to modify application source code and rebuild the
application just to change that environment-specific setting.

Create a new release rather than editing code directly on a running
server.


## Factor 6 -- Processes

**Principle:** Execute the application as one or more stateless
processes.

### Simple explanation

The application process should not be the only place where important
business data is stored.

### Problem example

``` python
employees = []

def add_employee(name):
    employees.append(name)

def get_employees():
    return employees
```

If the process restarts, the list is lost.

### Better target design

Store durable records in a database.

``` text
Client
  |
API Process
  |
Database
  |
Persistent Employee Records
```

Multiple API processes can then access the same suitable data store.

### Important point

In-flight requests can still fail when a process stops. Safe retries may
be needed depending on the operation. The database remains stateful; the
API process is designed to be replaceable.



## Factor 7 -- Port binding

**Principle:** Export services via port binding.

### Simple explanation

An application provides its service through a network port.

For example, a FastAPI application may listen on port `8000`.

``` text
React Client
     |
 HTTP Request
     |
Uvicorn Server
127.0.0.1:8000
     |
FastAPI Route
     |
 JSON Response
```

### Example FastAPI application

``` python
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Welcome to NetPulse"}
```

Run locally:

``` bash
uvicorn main:app --host 127.0.0.1 --port 8000
```

Open:

``` text
http://127.0.0.1:8000
```

For access from outside the local machine, a container commonly binds to
`0.0.0.0`, with appropriate network and firewall controls:

``` bash
uvicorn main:app --host 0.0.0.0 --port 8000
```

### What is port 8000?

A port identifies the network endpoint through which the application
accepts connections.


## Factor 8 -- Concurrency

**Principle:** Scale out via the process model.

### Simple explanation

Concurrency is about handling multiple tasks or requests without
unnecessarily waiting for one task to finish before doing another.

The presentation highlights an important distinction:

**Async is not the same as scale-out.**

-   Async can help one process handle concurrent I/O operations.
-   Multiple processes or replicas add application capacity.
-   CPU-intensive work may need separate workers.
-   Scaling API instances does not automatically remove database
    bottlenecks.

### Async example

``` python
import asyncio

async def get_device_status():
    await asyncio.sleep(2)
    return "Device is online"
```

This example uses asynchronous waiting.

### Multiple process/replica idea

``` text
             Incoming Requests
                    |
               API Service
             /      |      \
          API 1   API 2   API 3
```

A routing layer distributes requests among available instances.


## Factor 9 -- Disposability

**Principle:** Maximize robustness with fast startup and graceful
shutdown.

### Simple explanation

Application processes should start quickly and shut down in a controlled
way.

### Startup lifecycle

``` text
Start Process
     |
Initialize Application
     |
Check Required Resources
     |
Ready for Traffic
```

### Shutdown lifecycle

``` text
Stop New Traffic
      |
Finish Active Work
      |
Release Resources
      |
Exit
```

### Why is readiness important?

Suppose the application starts, but its database connection is not
ready.

If it receives requests too early, users may see errors.

Readiness should become true only after the application is ready to
handle traffic.

### Why is graceful shutdown important?

Suppose Kubernetes needs to replace an application Pod.

The application should: - Stop accepting new work. - Finish active work
where possible. - Close database connections and other resources. - Exit
within the allowed shutdown period.

Abrupt crashes can still happen, so important data must be stored
durably.


## Factor 10 -- Dev/prod parity

**Principle:** Keep development, staging, and production as similar as
possible.

### Simple explanation

An application should be tested in environments that are reasonably
similar to the environment where it will run.

The presentation describes three gaps.

### 10.1 Time gap

Reduce the time between a code change and its deployment.

Example: Use an automated build and test pipeline rather than waiting
weeks for manual integration.

### 10.2 Personnel gap

Developers and operations teams should collaborate.

Example: Developers should understand deployment and monitoring needs,
while operations teams should understand application behavior.

### 10.3 Technology gap

Keep runtime versions, dependencies, and backing-service types
compatible.

Example: - Development uses SQLite. - Production uses PostgreSQL.

This creates a technology difference. Database behavior and SQL
compatibility should be tested against the intended production database.

### Comparison

  Development        Production
  ------------------ ---------------------------
  Python version A   Different Python version
  SQLite             PostgreSQL
  Local settings     Different server settings

The goal is to reduce unnecessary differences, not to copy production
secrets or production data into development.


## Factor 11 -- Logs

**Principle:** Treat logs as event streams.

### Simple explanation

Logs are records of events that happen while an application is running.

Examples: - User logged in. - Device status requested. - Database
connection failed. - API request completed.

### Simple FastAPI example

``` python
import logging
from fastapi import FastAPI

logging.basicConfig(level=logging.INFO)

app = FastAPI()
logger = logging.getLogger(__name__)

@app.get("/devices")
def get_devices():
    logger.info("Device list requested")
    return {"devices": ["Router-1", "Switch-1"]}
```

Run the application and observe its output in the terminal.

### Structured log example

``` json
{
  "level": "info",
  "event": "device_read",
  "request_id": "req-101"
}
```

### What is a request ID?

A request ID helps connect log entries related to one request.

For example, if a user reports a failure, a support engineer can search
for that request ID.

### Typical logging flow

``` text
FastAPI Application
       |
      stdout
       |
 Log Collector
       |
 Search / Monitoring
```

Never log passwords, access tokens, or other credentials.


## Factor 12 -- Admin processes

**Principle:** Run administrative and management tasks as one-off
processes.

### Simple explanation

Some tasks should run separately from the normal API request-handling
process.

Examples: - Database migration - Data import - Data cleanup - Initial
data setup - One-time report generation

### Example project structure

``` text
netpulse/
|
|-- main.py
|-- database.py
|-- models.py
|-- requirements.txt
|
|-- scripts/
    |-- import_devices.py
    |-- cleanup_devices.py
```

Run the normal API:

``` bash
uvicorn main:app --reload
```

Run an administrative task separately:

``` bash
python scripts/import_devices.py
```

### Why not run migrations on every API startup?

If five API replicas start at the same time, all five might attempt the
same database migration.

This can cause conflicts or unpredictable behavior.

Run administrative tasks deliberately, with appropriate coordination and
permissions.

## 11. Putting all twelve factors together

The NetPulse target architecture combines delivery, runtime, and
operations.

``` text
                 DELIVERY
                    |
              Git Repository
                    |
              Dependencies
                    |
                Build
                    |
              Release + Config
                    |
                   Run
                    |
                 RUNTIME
                    |
              React Dashboard
                    |
               HTTP Routing
                    |
             +------+------+
             |             |
          FastAPI        FastAPI
          Replica 1      Replica 2
             |             |
             +------+------+
                    |
              Shared Data Store

                 OPERATIONS
                    |
              Logs to stdout
                    |
               Log Collector

          One-off Admin Processes
                    |
                 Database
```

### Factor-to-practice revision table

  -----------------------------------------------------------------------
  Factor                  Beginner-friendly       NetPulse practice
                          meaning                 
  ----------------------- ----------------------- -----------------------
  1\. Codebase            One tracked source      Git repository
                          codebase                

  2\. Dependencies        Declare required        requirements.txt and
                          packages                venv

  3\. Config              Keep environment        Environment variables
                          settings outside code   

  4\. Backing services    Treat external          Database and probe API
                          resources as attached   
                          services                

  5\. Build, release, run Separate delivery       Build image, configure
                          stages                  release, run

  6\. Processes           Keep API processes      Store durable data
                          stateless               externally

  7\. Port binding        Expose application      Uvicorn on port 8000
                          using a port            

  8\. Concurrency         Scale through processes Multiple API replicas

  9\. Disposability       Start and stop safely   Readiness and graceful
                                                  shutdown

  10\. Dev/prod parity    Keep environments       Test matching runtime
                          compatible              and database

  11\. Logs               Emit events for         Log to stdout
                          collection              

  12\. Admin processes    Run management tasks    One-off
                          separately              migration/import task
  -----------------------------------------------------------------------


------------------------------------------------------------------------

# Part 3 -- Cloud-Native Engineering Patterns

## 1. What are engineering patterns?

An engineering pattern is a reusable approach to a recurring engineering
problem.

A pattern is a design idea, not necessarily a ready-made library or
product.

### Simple real-world example

Imagine a shop's payment terminal stops responding.

A sensible shop may: - Wait briefly for a temporary network issue to
recover. - Avoid repeatedly sending requests when the payment service is
unavailable. - Inform the customer that payment is temporarily
unavailable. - Use an alternative approved process if one exists.

Software systems use similar ideas to handle failures.

### Two major areas in this module

1.  Resilience patterns -- how to handle failures.
2.  Deployment patterns -- how to release changes safely.

## 2. Understanding application failures

The presentation describes three failure scenarios.

### 2.1 Temporary failure

A temporary failure may disappear after a short time.

Example: - NetPulse calls an external device probe service. - A brief
network interruption occurs. - The next request succeeds.

A retry may help.

### 2.2 Persistent failure

A persistent failure continues for a longer period.

Example: - The external probe service is down. - Every request to it
fails.

Repeated calls should be stopped or limited.

### 2.3 Cascading failure

A cascading failure occurs when one failure causes problems in other
parts of the system.

Example: - NetPulse sends requests to a slow external service. -
Requests wait for too long. - API workers become occupied. - Other
users' requests also become slow or fail.

### Quick comparison

  -----------------------------------------------------------------------
  Failure type            Meaning                 Possible response
  ----------------------- ----------------------- -----------------------
  Temporary               Short-lived issue       Bounded retry

  Persistent              Dependency remains      Circuit breaker
                          unavailable             

  Cascading               Failure spreads and     Timeouts and failure
                          consumes resources      containment
  -----------------------------------------------------------------------


## 3. What is application resilience?

Resilience means that an application can continue useful operation or
recover when failures occur.

### NetPulse scenario

``` text
React Dashboard
       |
   NetPulse API
       |
 External Probe Service
       |
   Device Network
```

Suppose the external probe service is slow or unavailable.

The API may wait for a response. Waiting requests consume application
resources.

A resilient design protects both: - The caller. - The failing
dependency.

Useful techniques include: - Timeout - Retry - Circuit breaker

## 4. Pattern 1 -- Timeout

### What is a timeout?

A timeout limits how long an application waits for another service.

Without a timeout, a request may wait for too long.

### Simple real-world example

You call a customer-care number. If nobody answers after a reasonable
period, you stop waiting and try again later.

An application timeout provides a similar limit.

### NetPulse example

Suppose NetPulse requests the device status from an external service.

We allow a maximum of two seconds for an attempt in this illustrative
example.

If the service does not respond within that limit, the API handles the
timeout.

### Python example using HTTPX

Install:

``` bash
pip install httpx
```

Code:

``` python
import httpx

def get_device_status():
    try:
        response = httpx.get(
            "https://example.com/device-status",
            timeout=2.0
        )

        response.raise_for_status()
        return response.json()

    except httpx.TimeoutException:
        return {"status": "unavailable", "reason": "timeout"}
```

### Explanation

-   `httpx.get()` sends an HTTP request.
-   `timeout=2.0` limits the wait for the HTTP operation.
-   `raise_for_status()` raises an error for unsuccessful HTTP status
    codes.
-   The timeout exception is handled and a controlled response is
    returned.

A timeout limits the caller's wait. It does not guarantee that remote
work has stopped.


## 5. Pattern 2 -- Retry

### What is retry?

Retry means attempting an operation again after a failure.

Retry is useful when the failure is likely to be temporary.

### Simple example

You send a message, but the network disconnects briefly.

You try again after the connection returns.

### NetPulse example

NetPulse requests device status.

-   Attempt 1: Temporary network failure.
-   Wait briefly.
-   Attempt 2: Temporary failure.
-   Wait longer.
-   Attempt 3: Success or stop.

### Why should we limit retries?

Imagine an external service is completely down.

If every client retries continuously: - More requests reach the failing
service. - The service may become even more overloaded. - Network and
application resources are wasted.

Therefore: - Set a maximum number of attempts. - Use a delay between
attempts. - Use a timeout for each attempt. - Consider an overall
deadline. - Retry only suitable errors.

Avoid blindly retrying operations that may create duplicate effects,
such as a payment or order submission. Such operations need appropriate
idempotency protection.

## 6. Exponential backoff

Exponential backoff increases the delay after each failed attempt.

Example:

  Attempt             Illustrative wait
  ----------------- -------------------
  After attempt 1              1 second
  After attempt 2             2 seconds
  After attempt 3             4 seconds

### Why use exponential backoff?

It gives a struggling service time to recover and avoids continuously
sending requests.

In distributed systems, random jitter is often added to prevent many
clients from retrying at exactly the same time.

The delays above are illustrative, not universal settings.

## 7. Python retry example using Tenacity

Install:

``` bash
pip install tenacity httpx
```

Example based on the presentation:

``` python
import httpx

from tenacity import (
    retry,
    stop_after_attempt,
    wait_exponential,
    retry_if_exception_type
)

@retry(
    stop=stop_after_attempt(3),
    wait=wait_exponential(multiplier=0.5),
    retry=retry_if_exception_type(httpx.TransportError),
    reraise=True
)
def get_status(url):
    response = httpx.get(url, timeout=2.0)
    response.raise_for_status()
    return response.json()
```

### Step-by-step explanation

**1. `@retry(...)`**

This decorator adds retry behavior to the function.

**2. `stop_after_attempt(3)`**

The function makes a maximum of three attempts.

**3. `wait_exponential(multiplier=0.5)`**

The delay increases exponentially between attempts.

**4. `retry_if_exception_type(httpx.TransportError)`**

In this example, retry occurs for HTTPX transport errors.

**5. `reraise=True`**

If all attempts fail, the final exception is raised to the caller.

**6. `timeout=2.0`**

Each HTTP operation has a timeout.

### Important distinction

Tenacity implements retry behavior. It is not a circuit breaker and does
not independently manage OPEN, CLOSED, and HALF-OPEN states.

The example is a teaching example. Production applications should select
retryable errors carefully and define an overall time budget.


## 8. Pattern 3 -- Circuit breaker

### What is a circuit breaker?

A circuit breaker temporarily stops requests to a dependency that is
repeatedly failing.

It protects application resources by failing fast rather than
continuously calling an unhealthy service.

### Real-world analogy

An electrical circuit breaker interrupts current when a fault occurs.

A software circuit breaker uses a similar idea: it blocks calls when the
failure policy says the dependency is unhealthy.

### Three circuit breaker states

#### CLOSED

-   Calls are allowed.
-   The system tracks failures.
-   If the configured failure threshold is reached, the breaker opens.

#### OPEN

-   Normal calls are rejected immediately.
-   The application does not repeatedly call the failing service.
-   The system waits for the cooldown period.

#### HALF-OPEN

-   A limited number of test calls are allowed.
-   If the test succeeds, the breaker closes.
-   If the test fails, the breaker opens again.

### State transition diagram

``` text
              CLOSED
           Calls allowed
                |
       Failure threshold reached
                |
                v
               OPEN
          Calls rejected
                |
          Cooldown expires
                |
                v
            HALF-OPEN
          Limited test calls
             /       \
        Success      Failure
           |            |
           v            v
        CLOSED         OPEN
```

### NetPulse example

Imagine the external device probe service is unavailable.

Illustrative policy: - After three qualifying failures, open the
circuit. - Wait for 30 seconds. - Allow a limited test request. - If the
test succeeds, close the circuit. - If it fails, open the circuit again.

These thresholds and times are teaching examples, not universal
production settings.

### What does the user see?

During the open state, the dashboard may show:

``` text
Device status: Temporarily unavailable
Last known status: Online
Last updated: 10:30 AM
```

If a last-known status is displayed, it must be clearly labeled as old
or stale rather than presented as live data.

### Important point

A circuit breaker does not repair the external service. It protects the
calling application while the dependency is unhealthy.

**Ask learners:** Why do we need HALF-OPEN?

**Answer:** It allows limited test calls to check whether the dependency
has recovered without immediately sending normal traffic again.

## 9. Combining timeout, retry, and circuit breaker

These patterns solve related but different problems.

  Pattern           Main purpose
  ----------------- ------------------------------------------------
  Timeout           Stop waiting too long
  Retry             Try again after a suitable temporary failure
  Circuit breaker   Stop repeated calls to an unhealthy dependency

### NetPulse request flow

``` text
User Request
     |
NetPulse API
     |
Overall Request Deadline
     |
Circuit Breaker
     |
Is breaker OPEN?
   /       \
 Yes       No
  |         |
Fail Fast  Bounded Retry
              |
           HTTP Timeout
              |
        Probe Service
          /       \
      Success    Failure
         |          |
      Return     Controlled
      Status     Unavailable
```

This is one possible policy composition, not the only valid ordering.

### Practical guidelines

-   Use timeouts for dependency calls.
-   Retry only suitable failures.
-   Limit retry attempts.
-   Use backoff and jitter where appropriate.
-   Do not retry circuit-breaker-open errors.
-   Monitor error rate and latency.
-   Clearly identify stale cached data.

------------------------------------------------------------------------

# Deployment Engineering Patterns

## 10. What is application deployment?

Deployment means making a tested application version available in a
running environment.

### Simple example

Suppose NetPulse version 1 supports device listing.

Now developers add a device-filtering feature.

A simple delivery process is:

``` text
Code Change
    |
Build and Test
    |
Create Version 2
    |
Deploy
    |
Validate
```

After deployment, check: - Does the application start? - Are health
checks successful? - Can users access the API? - Are errors
increasing? - Is response time acceptable?

A successful build does not automatically mean a successful deployment.

## 11. Why does deployment strategy matter?

A new version may introduce defects even after automated tests.

For example: - A new API endpoint may return an incorrect response. - A
database change may break an older application version. - A new release
may increase response time.

Safe releases require: - Health checks - Monitoring - Validation - A
rollback plan where possible

Database changes must also be compatible with the intended rollback
approach.

## 12. Deployment pattern 1 -- Rolling deployment

### What is a rolling deployment?

A rolling deployment replaces old application instances gradually while
other healthy instances continue serving requests.

### Example

Suppose NetPulse has three API replicas running version 1.

**Before:**

``` text
API 1 -> Version 1
API 2 -> Version 1
API 3 -> Version 1
```

**During:**

``` text
API 1 -> Version 2
API 2 -> Version 1
API 3 -> Version 1
```

After the first new instance becomes healthy, the next instance can be
updated.

**After:**

``` text
API 1 -> Version 2
API 2 -> Version 2
API 3 -> Version 2
```

### Advantages

-   Gradual replacement.
-   Other healthy replicas can continue serving traffic.
-   Often uses existing cluster capacity efficiently.

### Important consideration

Both versions may serve requests during the rollout. Their APIs and
database interactions must be compatible.

### Kubernetes connection

Kubernetes Deployments support rolling updates. A basic example is:

``` bash
kubectl set image deployment/netpulse-api \
  netpulse-api=your-image: v2
```

In an actual command, remove the space after the image colon:

``` bash
kubectl set image deployment/netpulse-api netpulse-api=your-image:v2
```

Check rollout:

``` bash
kubectl rollout status deployment/netpulse-api
```

Check deployment history:

``` bash
kubectl rollout history deployment/netpulse-api
```

Rollback:

``` bash
kubectl rollout undo deployment/netpulse-api
```

These commands assume that a Deployment and a matching container name
already exist.

## 13. Deployment pattern 2 -- Blue-green deployment

### What is blue-green deployment?

Two environments run side by side: - Blue: previous application
version. - Green: new application version.

The new environment is tested before user traffic is switched.

### Example

**Before switch:**

``` text
Users
  |
Traffic Router
  |
Blue Environment – Version 1

Green Environment – Version 2
(Testing)
```

**After switch:**

``` text
Users
  |
Traffic Router
  |
Green Environment – Version 2

Blue Environment – Version 1
(Kept temporarily for rollback)
```

### Advantages

-   New version can be validated before the traffic switch.
-   Traffic can be switched back if the old environment remains
    compatible.
-   The previous environment can be retained temporarily.

### Disadvantages

-   Requires additional infrastructure capacity.
-   Data and database schema compatibility still matter.
-   The traffic switch must be managed correctly.

### Real-world analogy

Imagine a college website being upgraded.

Instead of modifying the live website directly, create a new copy, test
it, and then switch users to the new version.

## 14. Deployment pattern 3 -- Canary deployment

### What is canary deployment?

A new application version is first exposed to a small share of traffic.

If it behaves correctly, traffic is increased gradually.

### Example

NetPulse version 1 is stable. Version 2 introduces a new
device-filtering feature.

Illustrative traffic progression:

  Stage       Version 1   Version 2
  --------- ----------- -----------
  Initial           90%         10%
  Stage 2           75%         25%
  Stage 3           50%         50%
  Final              0%        100%

### Why is this useful?

If version 2 has a problem, only a limited share of traffic may be
affected initially.

### What should we monitor?

-   Error rate
-   Response time
-   Application health
-   Relevant business outcomes

If the new version performs poorly, stop increasing traffic and revert
or investigate.

### Important note

Traffic percentages are illustrative. Canary deployment requires
suitable traffic routing and monitoring.

## 15. Compare rolling, blue-green, and canary

  -----------------------------------------------------------------------
  Feature           Rolling           Blue-green        Canary
  ----------------- ----------------- ----------------- -----------------
  Main idea         Replace instances Switch between    Expose new
                    gradually         two environments  version to a
                                                        small traffic
                                                        share

  Traffic           May reach both    Switches to the   Gradually
                    versions during   new environment   increases to new
                    rollout                             version

  Extra capacity    Depends on        Usually needs     Depends on
                    rollout settings  additional        deployment design
                                      environment       
                                      capacity          

  Rollback          Rollout undo or   Switch traffic    Reduce or stop
                    redeploy          back if           new-version
                                      compatible        traffic

  Key requirement   Version           Environment and   Traffic control
                    compatibility and data              and monitoring
                    readiness         compatibility     
  -----------------------------------------------------------------------

### Which strategy should we choose?

-   **Rolling:** A practical gradual replacement strategy.
-   **Blue-green:** Useful when a separate environment and traffic
    switch are available.
-   **Canary:** Useful when we want to limit initial exposure and
    measure the new version.

All three need health checks, monitoring, and compatible data changes.

## 16. Mutable infrastructure

### What is mutable infrastructure?

Mutable infrastructure means modifying an existing running environment
when an update is needed.

### Example

A server is running NetPulse version 1.

An administrator logs in and manually changes Python packages and
application files.

``` text
Running Version 1
       |
 Manual Changes
       |
Running Version 2
```

### Benefit

A small change may be applied quickly.

### Risk

Manual changes can cause: - Configuration drift - Differences between
servers - Difficulty reproducing the environment - Harder
troubleshooting

Mutable infrastructure is not always wrong. Managed and automated
updates can be valid. The concern is untracked or inconsistent change.

## 17. Immutable infrastructure

### What is immutable infrastructure?

Instead of manually modifying a running application instance, build and
test a new artifact, then replace the old instance.

### Example

``` text
Existing Image
  NetPulse v1
      |
Build New Image
  NetPulse v2
      |
Test New Image
      |
Deploy New Image
      |
Replace Old Instance
```

### Advantages

-   Versioned artifacts.
-   Repeatable deployments.
-   Less configuration drift.
-   Easier reproduction of a known release.

### Important distinction

Immutable does not mean never updating software or never patching
security vulnerabilities.

When a security update is needed: 1. Update the source or dependency. 2.
Build a new image. 3. Test the image. 4. Deploy the new version. 5.
Retire the old version.

Persistent data and configuration must remain separate from replaceable
application artifacts.

## 18. Mutable vs immutable infrastructure

  -----------------------------------------------------------------------
  Mutable                             Immutable
  ----------------------------------- -----------------------------------
  Modify an existing running instance Replace it with a new tested
                                      artifact

  Manual changes may accumulate       Changes are captured in versioned
                                      artifacts

  Can be quick for small updates      Supports repeatable deployments

  Greater risk of configuration drift Easier to reproduce a release
  when unmanaged                      
  -----------------------------------------------------------------------


## 19. Putting engineering patterns together

The NetPulse target design combines safe releases and resilient
requests.

### Delivery flow

``` text
Git Repository
      |
Automated Tests
      |
Build Versioned Image
      |
Choose Deployment Strategy
(Rolling / Blue-Green / Canary)
      |
Deploy API Instances
```

### Runtime flow

``` text
React Dashboard
      |
NetPulse API
      |
Timeout + Retry + Circuit Breaker
      |
External Probe Service
```

### Operational feedback

``` text
Application
    |
Health Checks
    |
Logs and Metrics
    |
Monitoring
    |
Release or Recovery Decision
```

Patterns should be chosen to solve specific problems. Monitoring helps
determine whether the application and its releases are behaving
correctly.


------------------------------------------------------------------------

# Part 4 -- Consolidated Practical Learning Example

This section connects the three presentations using a small FastAPI
application.

## 1. Create the project

``` text
netpulse/
|
|-- main.py
|-- requirements.txt
|-- .gitignore
|-- .env.example
```

Create a virtual environment:

``` bash
python3 -m venv .venv
source .venv/bin/activate
```


Create `requirements.txt`:

``` text
fastapi
uvicorn
httpx
```

Install:

``` bash
pip install -r requirements.txt
```

## 2. Create main.py

``` python
import os
import logging

from fastapi import FastAPI, HTTPException

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="NetPulse API")

APP_NAME = os.getenv("APP_NAME", "NetPulse")
APP_VERSION = os.getenv("APP_VERSION", "1.0")

# Sample data for a beginner demonstration.
# This list is in memory and is not durable storage.
devices = [
    {"id": 101, "name": "Router-1", "status": "online"},
    {"id": 102, "name": "Switch-1", "status": "offline"}
]


@app.get("/")
def home():
    logger.info("Home endpoint requested")
    return {
        "application": APP_NAME,
        "version": APP_VERSION,
        "message": "Welcome to NetPulse"
    }


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.get("/devices")
def get_devices():
    logger.info("Device list requested")
    return {"devices": devices}


@app.get("/devices/{device_id}")
def get_device(device_id: int):
    logger.info("Device requested: %s", device_id)

    for device in devices:
        if device["id"] == device_id:
            return device

    raise HTTPException(
        status_code=404,
        detail="Device not found"
    )
```

## 3. Run the application

``` bash
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

Open the API:

``` text
http://127.0.0.1:8000
```

Open interactive API documentation:

``` text
http://127.0.0.1:8000/docs
```

Try these endpoints:

  Method   Endpoint         Purpose
  -------- ---------------- -------------------------
  GET      `/`              Application information
  GET      `/health`        Health status
  GET      `/devices`       List devices
  GET      `/devices/101`   Get one device

## 4. Demonstrate configuration

Linux/macOS:

``` bash
export APP_NAME="NetPulse Training"
export APP_VERSION="1.1"
uvicorn main:app --reload
```


The application reads the values from environment variables. The source
code does not need to change.

## 5. Demonstrate Git

``` bash
git init
git add .
git commit -m "Create NetPulse API"
```

Create `.gitignore`:

``` text
.venv/
__pycache__/
.env
*.pyc
```

This demonstrates codebase tracking and helps avoid committing local
environment files.

## 6. Demonstrate Docker

Create a `Dockerfile`:

``` dockerfile
FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

COPY main.py .

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

Build:

``` bash
docker build -t netpulse:v1 .
```

Run:

``` bash
docker run --rm -p 8000:8000 netpulse:v1
```

Open:

``` text
http://localhost:8000/docs
```

This demonstrates: - Dependencies declared in a file. - A repeatable
container image. - Port binding. - A replaceable application artifact.

The in-memory `devices` list is only for a beginner demonstration. It is
lost when the process restarts. A production-style distributed design
needs suitable persistent shared storage.

## 7. Demonstrate Kubernetes conceptually

After building and making the image available to the Kubernetes cluster,
create a Deployment and Service.

Example `deployment.yaml`:

``` yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: netpulse-api
spec:
  replicas: 2
  selector:
    matchLabels:
      app: netpulse
  template:
    metadata:
      labels:
        app: netpulse
    spec:
      containers:
        - name: netpulse-api
          image: netpulse:v1
          imagePullPolicy: IfNotPresent
          ports:
            - containerPort: 8000
          readinessProbe:
            httpGet:
              path: /health
              port: 8000
            initialDelaySeconds: 5
            periodSeconds: 10
```

Example `service.yaml`:

``` yaml
apiVersion: v1
kind: Service
metadata:
  name: netpulse-service
spec:
  type: NodePort
  selector:
    app: netpulse
  ports:
    - port: 8000
      targetPort: 8000
      nodePort: 30080
```

Apply the resources:

``` bash
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml
```

Check:

``` bash
kubectl get nodes
kubectl get deployments
kubectl get pods
kubectl get services
```

For Minikube, open the service using:

``` bash
minikube service netpulse-service
```

**Image availability note:** The example assumes the `netpulse:v1` image
is available to the cluster. For a local Minikube cluster, one approach
is to build directly into Minikube's image environment:

``` bash
minikube image build -t netpulse:v1 .
```

If using a remote cluster, publish the image to a registry accessible to
that cluster and update the Deployment image reference.

**Persistence note:** This sample does not configure a database or
persistent volume. The two replicas are useful for demonstrating
Kubernetes deployment mechanics, but their in-memory sample data is
separate and can be lost on restart. Do not treat this as a production
data architecture.

------------------------------------------------------------------------

