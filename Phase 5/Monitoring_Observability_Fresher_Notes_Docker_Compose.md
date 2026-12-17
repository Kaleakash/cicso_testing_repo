# Monitoring & Observability – Fresher-Friendly Notes with Docker Compose

**Based on the three uploaded presentations**
1. Monitoring & Observability Fundamentals
2. Service Reliability & Performance Indicators
3. Observability Tools & Application Monitoring

**Running example:** NetPulse, a small FastAPI network-device API.

**Practical stack:** Docker Compose + FastAPI + Prometheus + Grafana.

---

# Part 1 – Monitoring & Observability Fundamentals

## 1. Learning objectives

After this module, learners should be able to:
- Explain monitoring and observability.
- Distinguish logs, metrics and traces.
- Understand the four Golden Signals.
- Calculate availability, error rate, SLI, SLO, SLA and error budgets.
- Run a FastAPI monitoring lab with Docker Compose.
- Query Prometheus and view Grafana dashboards.
- Investigate errors and slow requests.

## 2. What is monitoring?

**Monitoring** means collecting and checking known signals to understand whether an application is behaving as expected.

Simple example: A shop owner checks customer traffic every hour. If the number suddenly drops to zero during business hours, the owner investigates.

In software, monitoring checks:
- Is the API responding?
- How many requests are arriving?
- How many requests are failing?
- How long do requests take?
- Are resources approaching their limits?

Example alert: HTTP 5xx error rate is above 5% for five minutes. This is illustrative, not a universal recommended threshold.

## 3. What is observability?

**Observability** is the ability to understand internal system behavior by examining telemetry emitted by the application.

Monitoring may tell us: “The API is slow.”

Observability helps investigate: “Which request was slow? Which operation consumed the time? Did the database query take longer?”

Observability is an engineering capability, not a product that automatically finds every root cause.

## 4. Monitoring vs observability

| Monitoring | Observability |
|---|---|
| Detects known symptoms and conditions | Supports deeper investigation |
| Uses checks, metrics and alerts | Explores and correlates logs, metrics and traces |
| Answers: Is something wrong? | Helps answer: Why might it be wrong? |
| Example: Error rate increased | Example: Database operation dominates latency |

They are complementary: monitoring helps identify when to investigate; observability provides evidence.

## 5. Three pillars of observability

### 5.1 Logs – what happened?

A **log** is a timestamped record of an event.

```json
{
  "event": "device_list_failed",
  "level": "error",
  "request_id": "req-101",
  "status_code": 500
}
```

- `event`: what happened.
- `level`: severity.
- `request_id`: identifier to correlate events.
- `status_code`: HTTP result.

Logs help investigate individual events. Never log passwords, access tokens, private keys or unnecessary personal data.

### 5.2 Metrics – how much or how often?

A **metric** is a numerical measurement observed over time.

Examples:
- Number of API requests.
- Failed request rate.
- Request duration.
- Memory usage.
- Active requests.

Metrics help identify trends and service health.

### 5.3 Traces – where was time spent?

A **trace** follows one request through the operations it performs.

```text
GET /devices                 2.4 seconds
  |
  +-- API handler             2.4 seconds
        |
        +-- Database query    2.1 seconds
        |
        +-- Serialize result  0.1 seconds
```

A trace contains timed spans and parent-child relationships. A request ID can correlate logs, but a request ID alone is not a distributed trace.

| Signal | Question | Example |
|---|---|---|
| Logs | What happened? | Device request failed |
| Metrics | How much/how often? | 5% requests failed |
| Traces | Where was time spent? | Database query took 2.1 seconds |

## 6. What can go wrong in production?

```text
React Dashboard
      |
      | GET /devices
      v
FastAPI Service
      |
      v
SQLite Database
```

Possible problems:
1. Slow response – device list takes seconds to load.
2. Application error – API returns HTTP 500.
3. Resource pressure – CPU, memory, workers or database capacity is constrained.
4. Unavailability – users cannot reach the API.
5. Incorrect response – API returns HTTP 200 but the data is wrong.

A process being alive does not guarantee that the user-facing service is healthy. A `/health` endpoint is useful, but it does not prove every dependency or business operation is working.

---

# Part 2 – Service Reliability & Performance Indicators

## 7. What is reliability?

Reliability means delivering the expected service consistently from the user's point of view.

Ask:
- **Available:** Can users access it?
- **Correct:** Does it return the expected result?
- **Timely:** Is it fast enough?

A service can be running while its database connection is failing.

## 8. Availability

Availability measures whether a service is usable when needed.

\[
Availability(\%)=\frac{Available\ Time}{Total\ Observed\ Time}\times100
\]

Example:
- Observation window: 60 minutes.
- Available: 55 minutes.
- Unavailable: 5 minutes.

\[
\frac{55}{60}\times100=91.67\%
\]

Availability is approximately **91.7%**.

Define what counts as available. A process health check may succeed while the device-list operation fails.

## 9. Four Golden Signals

The four Golden Signals are Traffic, Latency, Errors and Saturation.

### 9.1 Traffic – demand

Traffic measures the volume of work arriving at a service.

| Time | Requests per second |
|---|---:|
| 9 AM | 20 |
| 10 AM | 40 |
| 11 AM | 80 |
| 12 PM | 60 |

Higher traffic is not automatically a problem. Check whether latency, errors or saturation also increase.

### 9.2 Latency – response time

Latency is the time taken to complete a request.

Suppose ten requests take:

```text
100, 100, 100, 100, 100,
100, 100, 100, 100, 2100 milliseconds
```

Average:

\[
\frac{9(100)+2100}{10}=300\ ms
\]

The average is 300 ms, but one request took 2,100 ms. Percentiles help reveal slow requests.

- **p50:** median; about half the observations are at or below this value.
- **p95:** about 95% of observations are at or below this value.
- **p99:** about 99% of observations are at or below this value.

| Percentile | Example latency |
|---|---:|
| p50 | 120 ms |
| p95 | 350 ms |
| p99 | 900 ms |

These are illustrative values. Percentile estimates depend on sample size and method.

### 9.3 Errors – failed outcomes

\[
Error\ Rate(\%)=\frac{Failed\ Eligible\ Requests}{Total\ Eligible\ Requests}\times100
\]

Example:
- Total eligible requests: 1,000.
- Successful: 980.
- Failed: 20.

\[
\frac{20}{1000}\times100=2\%
\]

Error rate is **2%**. Define what counts as a failure. HTTP 5xx and timeouts commonly indicate service failures. A 404 may or may not count, depending on the user-facing service definition.

### 9.4 Saturation – resource pressure

Saturation measures how close a resource is to its practical limit.

| Resource | Usage |
|---|---:|
| CPU | 75% |
| Memory | 60% |
| Worker capacity | 95% |

Worker capacity is nearly exhausted in this example. Requests may queue and latency may rise.

High utilization is a clue, not proof of saturation. Queue depth and contention provide more evidence.

### Golden Signals together

Imagine traffic rises from 20 to 180 requests/sec, worker capacity reaches 98%, latency rises from 120 ms to 2,400 ms, and errors rise from 0.1% to 12%.

These signals are correlated. Investigate queues, database locks, logs and traces before deciding the root cause.

## 10. SLI – Service Level Indicator

An **SLI** is a measured indicator of service performance or reliability.

\[
SLI(\%)=\frac{Successful\ Eligible\ Requests}{Total\ Eligible\ Requests}\times100
\]

Example:
- 9,980 successful requests.
- 10,000 eligible requests.

\[
\frac{9980}{10000}\times100=99.8\%
\]

The measured SLI is **99.8%**. It is the measurement, not the target.

## 11. SLO – Service Level Objective

An **SLO** sets a target for an SLI over a defined window.

Example:

> At least 99.9% of eligible NetPulse device-list requests should succeed over a rolling 30-day period.

A useful SLO includes the indicator, target and measurement window.

If measured SLI is 99.8%, the 99.9% SLO is missed.

## 12. SLA – Service Level Agreement

An **SLA** is a formal service commitment, often documented in a customer agreement. It may define availability, measurement rules, exclusions, responsibilities and service credits.

Example: A hypothetical customer agreement promises 99.5% monthly availability subject to its terms.

An SLA is not just another dashboard metric.

## 13. SLI vs SLO vs SLA

| Term | Meaning | Example |
|---|---|---|
| SLI | Actual measurement | 99.8% successful requests |
| SLO | Internal target | 99.9% successful requests |
| SLA | Customer commitment | 99.5% availability under contract terms |

If SLI is 99.8%, SLO is 99.9%, and SLA threshold is 99.5%, the internal SLO is missed while the illustrative SLA threshold is met, assuming compatible definitions and windows.

## 14. Example NetPulse SLOs

These are teaching examples, not production commitments.

| Operation | SLI | Example SLO |
|---|---|---|
| List devices | Eligible request success | 99.9% successful |
| Register device | Eligible registration success | 99.5% successful |
| Load dashboard | End-to-end response time | 95% within 500 ms |
| API availability | Time available / observed time | 99.9% available |

Dashboard end-to-end latency needs frontend instrumentation; measuring FastAPI latency alone is not enough.

## 15. Error budget

An **error budget** is the permitted amount of unreliability within an SLO window.

For a 99.9% success SLO:

\[
Error\ Budget=100\%-99.9\%=0.1\%
\]

For 100,000 eligible requests:

\[
100000\times0.001=100
\]

The request-based budget permits 100 unsuccessful requests.

If 80 have occurred, 80% is consumed and 20 remain at this request volume.

### Time-based example

For 30 days:

\[
30\times24\times60=43200\ minutes
\]

At 99.9% availability:

\[
43200\times0.001=43.2\ minutes
\]

If 35 minutes have been consumed, 8.2 minutes remain.

Do not mix request-based and time-based budgets. Use the same SLI definition and window throughout.

### How teams use error budgets

- Budget healthy: normal release checks.
- Budget nearly exhausted: investigate and prioritize reliability work.
- Budget exhausted: follow the team's agreed policy; this may include pausing risky changes.

An exhausted budget does not automatically mean a universal release freeze.

---

# Part 3 – Observability Tools & Application Monitoring

## 16. Telemetry to action

```text
Application
    |
Generate telemetry
    |
Collection
    |
Storage
    |
Queries and dashboards
    |
Alerts and investigation
```

Different tools have different responsibilities.

## 17. Prometheus

**Prometheus** is an open-source monitoring system for numerical time-series metrics.

It can:
1. Scrape metrics endpoints.
2. Store timestamped samples.
3. Query time series using PromQL.
4. Evaluate alerting rules.

Prometheus is not a log database.

### Pull-based collection

Prometheus initiates an HTTP request to the application's metrics endpoint.

```text
Prometheus
    |
    | HTTP GET /metrics
    v
FastAPI
    |
    | Metric samples
    v
Prometheus stores samples
```

A failed scrape means Prometheus could not scrape the target; it does not prove every user request failed.

## 18. Metric types

| Type | Meaning | Example |
|---|---|---|
| Counter | Accumulates, usually increases until reset | Total requests |
| Gauge | Can increase or decrease | Active requests |
| Histogram | Records distributions in buckets | Request duration |

## 19. PromQL – Prometheus Query Language

```promql
netpulse_http_requests_total
```

Shows request counter series.

```promql
sum(rate(netpulse_http_requests_total[5m]))
```

Estimates total requests per second over the recent five-minute range.

```promql
sum(rate(netpulse_http_requests_total{status=~"5.."}[5m]))
```

Estimates HTTP 5xx responses per second.

Error percentage:

```promql
100 *
sum(rate(netpulse_http_requests_total{status=~"5.."}[5m]))
/
sum(rate(netpulse_http_requests_total[5m]))
```

For production, handle zero traffic and define eligible requests consistently.

## 20. Grafana

**Grafana** queries and visualizes data sources.

It can:
- Connect to Prometheus.
- Create dashboards.
- Display charts, tables and stat panels.
- Evaluate alert rules.
- Route notifications.

Grafana is not a replacement for Prometheus storage.

| Panel | Purpose |
|---|---|
| Time series | Show traffic or latency over time |
| Stat | Show a current value |
| Gauge | Show utilization against a defined capacity |
| Table | Display detailed values |

## 21. OpenTelemetry

**OpenTelemetry (OTel)** is a vendor-neutral framework for generating and exporting telemetry.

It supports instrumentation, context propagation and export to compatible backends.

OpenTelemetry is not itself a telemetry storage backend.

A trace groups operations belonging to a request into timed spans. A request ID alone does not create a distributed trace.

## 22. Centralized logging

In the lab, FastAPI writes JSON logs to standard output.

```text
FastAPI container
      |
JSON logs to stdout
      |
Docker logging driver
      |
docker compose logs
```

A larger deployment may use a log collector and a log backend. Prometheus is not a log backend; logs and metrics have separate paths.

## 23. Alerts

An alert rule evaluates a query against a condition.

Illustrative example:
- Query: error rate over five minutes.
- Condition: above 5%.
- Pending: condition remains true for five minutes.
- Firing: notification is sent.

Tune thresholds to the service's normal behavior and SLO. A useful alert includes the service, impact, time window, dashboard/runbook link and owner.

## 24. AI-assisted log analysis

Example prompt for sanitized logs:

```text
Group these sanitized errors by route and HTTP status.
Identify repeated errors and unusual response durations.
Summarize the timeline.
Suggest investigation steps.
Separate facts from hypotheses.
Do not claim a root cause unless evidence supports it.
```

Treat AI output as a hypothesis. Validate it against metrics, logs and traces. Use only approved tools and never share secrets or confidential production data with an unapproved service.

---

# Part 4 – Practical Lab: FastAPI + Prometheus + Grafana with Docker Compose

## 25. What will we build?

```text
                 Browser
                    |
       +------------+-------------+
       |            |             |
   FastAPI       Prometheus     Grafana
   :8000          :9090          :3000
       |            ^
       | /metrics   | Scrape every 5 seconds
       +------------+

Grafana queries Prometheus and displays charts.
FastAPI emits JSON logs to container stdout.
```

| Component | Purpose |
|---|---|
| FastAPI | Sample application |
| Prometheus | Collect and query metrics |
| Grafana | Dashboards |
| Docker Compose | Run services together |

The lab tests normal requests, slow requests, HTTP 500 errors, request count, latency, active requests and structured logs.

## 26. Prerequisites

Install Docker Engine or Docker Desktop and Docker Compose plugin.

Verify:

```bash
docker --version
docker compose version
```

On Linux:

```bash
sudo systemctl status docker
```

If your user cannot access Docker, use `sudo docker compose ...` or configure Docker group access according to your system's security policy.

## 27. Project structure

```text
netpulse-observability-compose/
|
|-- docker-compose.yml
|
|-- app/
|   |-- Dockerfile
|   |-- requirements.txt
|   |-- main.py
|
|-- prometheus/
|   |-- prometheus.yml
|
|-- grafana/
    |-- provisioning/
    |   |-- datasources/prometheus.yml
    |   |-- dashboards/provider.yml
    |
    |-- dashboards/netpulse.json
```

The downloadable ZIP contains the complete files.

## 28. FastAPI application

File: `app/main.py`

```python
import json
import logging
import os
import random
import time
import uuid

from fastapi import FastAPI, Request, HTTPException
from fastapi.responses import Response
from prometheus_client import (
    Counter, Gauge, Histogram,
    CONTENT_TYPE_LATEST, generate_latest
)

class JsonFormatter(logging.Formatter):
    def format(self, record):
        data = {
            "timestamp": time.strftime(
                "%Y-%m-%dT%H:%M:%S", time.gmtime(record.created)
            ),
            "level": record.levelname.lower(),
            "message": record.getMessage()
        }
        for key in ("request_id", "method", "route", "status_code", "duration_ms"):
            if hasattr(record, key):
                data[key] = getattr(record, key)
        if record.exc_info:
            data["exception"] = self.formatException(record.exc_info)
        return json.dumps(data)

handler = logging.StreamHandler()
handler.setFormatter(JsonFormatter())
logger = logging.getLogger("netpulse")
logger.handlers.clear()
logger.addHandler(handler)
logger.setLevel(logging.INFO)
logger.propagate = False

REQUESTS = Counter(
    "netpulse_http_requests_total",
    "Completed HTTP requests",
    ["method", "route", "status"]
)

DURATION = Histogram(
    "netpulse_http_request_duration_seconds",
    "Request duration in seconds",
    ["method", "route"],
    buckets=(0.05, 0.1, 0.2, 0.3, 0.5, 1, 2, 5)
)

ACTIVE = Gauge(
    "netpulse_http_active_requests",
    "Requests currently being processed"
)

app = FastAPI(title="NetPulse Observability Demo")

devices = [
    {"id": 101, "name": "Router-1", "status": "online"},
    {"id": 102, "name": "Switch-1", "status": "offline"},
    {"id": 103, "name": "Firewall-1", "status": "online"}
]

@app.middleware("http")
async def observe_requests(request: Request, call_next):
    if request.url.path == "/metrics":
        return await call_next(request)

    request_id = request.headers.get("X-Request-ID", str(uuid.uuid4()))
    start = time.perf_counter()
    ACTIVE.inc()
    status = 500

    try:
        response = await call_next(request)
        status = response.status_code
        response.headers["X-Request-ID"] = request_id
        return response
    except Exception:
        logger.exception(
            "unhandled_request_exception",
            extra={
                "request_id": request_id,
                "method": request.method,
                "route": request.url.path
            }
        )
        raise
    finally:
        elapsed = time.perf_counter() - start
        route_obj = request.scope.get("route")
        route = getattr(route_obj, "path", request.url.path)

        REQUESTS.labels(request.method, route, str(status)).inc()
        DURATION.labels(request.method, route).observe(elapsed)
        ACTIVE.dec()

        logger.info(
            "request_completed",
            extra={
                "request_id": request_id,
                "method": request.method,
                "route": route,
                "status_code": status,
                "duration_ms": round(elapsed * 1000, 2)
            }
        )

@app.get("/")
def home():
    return {"application": "NetPulse", "message": "Observability demo"}

@app.get("/health")
def health():
    return {"status": "healthy"}

@app.get("/devices")
def get_devices():
    return {"count": len(devices), "devices": devices}

@app.get("/devices/{device_id}")
def get_device(device_id: int):
    for device in devices:
        if device["id"] == device_id:
            return device
    raise HTTPException(status_code=404, detail="Device not found")

@app.get("/slow")
def slow():
    delay = random.uniform(0.7, 1.8)
    time.sleep(delay)
    return {"message": "Slow request completed", "delay_seconds": round(delay, 2)}

@app.get("/error")
def error():
    raise HTTPException(status_code=500, detail="Simulated application error")

@app.get("/metrics")
def metrics():
    return Response(generate_latest(), media_type=CONTENT_TYPE_LATEST)
```

### Explain the important parts

- `Counter`: counts completed requests.
- `Histogram`: measures request duration and groups observations into buckets.
- `Gauge`: tracks requests currently being processed.
- Middleware: runs around requests and records status, duration and a log event.
- Route templates such as `/devices/{device_id}` are used as metric labels to avoid a separate time series for every device ID.

This is a learning implementation. Production systems should review exception handling, instrumentation boundaries, metric cardinality and concurrency behavior.

## 29. requirements.txt

File: `app/requirements.txt`

```text
fastapi==0.115.0
uvicorn[standard]==0.30.6
prometheus-client==0.21.0
```

These pinned versions are examples for a reproducible training lab.

## 30. Dockerfile

File: `app/Dockerfile`

```dockerfile
FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY main.py .

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

- `FROM`: base Python image.
- `WORKDIR`: working directory.
- `COPY`: copy dependency file and source.
- `RUN`: install packages.
- `EXPOSE`: documents application port.
- `CMD`: starts FastAPI.

## 31. Prometheus configuration

File: `prometheus/prometheus.yml`

```yaml
global:
  scrape_interval: 5s
  evaluation_interval: 5s

scrape_configs:
  - job_name: "netpulse"
    metrics_path: /metrics
    static_configs:
      - targets: ["api:8000"]
```

Prometheus attempts a scrape every five seconds. `api:8000` uses the Docker Compose service name and internal port. Do not use `localhost:8000` inside the Prometheus container; localhost would refer to Prometheus itself.

## 32. Grafana data source

File: `grafana/provisioning/datasources/prometheus.yml`

```yaml
apiVersion: 1
datasources:
  - name: Prometheus
    type: prometheus
    access: proxy
    url: http://prometheus:9090
    isDefault: true
    editable: true
```

This provisions Prometheus as a Grafana data source.

## 33. Grafana dashboard provider

File: `grafana/provisioning/dashboards/provider.yml`

```yaml
apiVersion: 1
providers:
  - name: "NetPulse"
    orgId: 1
    folder: "NetPulse"
    type: file
    editable: true
    options:
      path: /var/lib/grafana/dashboards
```

The ZIP includes `grafana/dashboards/netpulse.json`, which creates four panels: request rate, HTTP 5xx rate, p95 latency and active requests.

## 34. Docker Compose file

File: `docker-compose.yml`

```yaml
services:
  api:
    build: ./app
    container_name: netpulse-api
    environment:
      APP_NAME: NetPulse
      LOG_LEVEL: INFO
    ports:
      - "8000:8000"
    restart: unless-stopped

  prometheus:
    image: prom/prometheus:v2.54.1
    container_name: netpulse-prometheus
    command:
      - "--config.file=/etc/prometheus/prometheus.yml"
      - "--storage.tsdb.path=/prometheus"
    volumes:
      - ./prometheus/prometheus.yml:/etc/prometheus/prometheus.yml:ro
      - prometheus-data:/prometheus
    ports:
      - "9090:9090"
    depends_on:
      - api
    restart: unless-stopped

  grafana:
    image: grafana/grafana:11.2.0
    container_name: netpulse-grafana
    environment:
      GF_SECURITY_ADMIN_USER: admin
      GF_SECURITY_ADMIN_PASSWORD: admin
      GF_USERS_ALLOW_SIGN_UP: "false"
    volumes:
      - grafana-data:/var/lib/grafana
      - ./grafana/provisioning:/etc/grafana/provisioning:ro
      - ./grafana/dashboards:/var/lib/grafana/dashboards:ro
    ports:
      - "3000:3000"
    depends_on:
      - prometheus
    restart: unless-stopped

volumes:
  prometheus-data:
  grafana-data:
```

### Understand Docker Compose

| Item | Meaning |
|---|---|
| `services` | Containers forming the application |
| `build` | Build image from Dockerfile |
| `image` | Use an existing image |
| `ports` | Map host port to container port |
| `volumes` | Persist data or mount configuration |
| `depends_on` | Startup ordering |
| `restart` | Restart policy |
| `environment` | Supply environment variables |

`depends_on` controls startup ordering; it does not guarantee a dependency is ready to accept requests.

## 35. Start the environment

From the folder containing `docker-compose.yml`:

```bash
docker compose up --build -d
```

Check:

```bash
docker compose ps
```

View logs:

```bash
docker compose logs
```

Follow API logs:

```bash
docker compose logs -f api
```

## 36. Open the applications

| Application | URL |
|---|---|
| FastAPI | http://localhost:8000 |
| Swagger UI | http://localhost:8000/docs |
| Metrics | http://localhost:8000/metrics |
| Prometheus | http://localhost:9090 |
| Grafana | http://localhost:3000 |

Grafana local lab login:

```text
Username: admin
Password: admin
```

These credentials are only for local training. Change them before shared or production use.

## 37. Test FastAPI

Try:

| Endpoint | Expected result |
|---|---|
| `/` | Welcome message |
| `/health` | Healthy status |
| `/devices` | Device list |
| `/devices/101` | Router-1 details |
| `/devices/999` | HTTP 404 |
| `/slow` | Delayed response |
| `/error` | HTTP 500 |

Use terminal commands:

```bash
curl http://localhost:8000/devices
curl http://localhost:8000/devices/101
curl http://localhost:8000/slow
curl http://localhost:8000/error
```

On Windows PowerShell, use `curl.exe` if `curl` is an alias.

## 38. Verify Prometheus

Open:

```text
http://localhost:8000/metrics
```

Look for:

```text
netpulse_http_requests_total
netpulse_http_request_duration_seconds
netpulse_http_active_requests
```

Open Prometheus:

```text
http://localhost:9090
```

Select **Status → Targets**. The `netpulse` target should show **UP**.

If it is DOWN:
- Check the API container.
- Check `/metrics`.
- Check target `api:8000`.
- Review API and Prometheus logs.
- Confirm both services are on the Compose network.

## 39. Run PromQL queries

In Prometheus Graph, try:

**Total requests**
```promql
netpulse_http_requests_total
```

**Requests per second**
```promql
sum(rate(netpulse_http_requests_total[1m]))
```

**HTTP 5xx requests per second**
```promql
sum(rate(netpulse_http_requests_total{status=~"5.."}[1m]))
```

**HTTP 5xx percentage**
```promql
100 *
sum(rate(netpulse_http_requests_total{status=~"5.."}[5m]))
/
sum(rate(netpulse_http_requests_total[5m]))
```

**Active requests**
```promql
netpulse_http_active_requests
```

**p95 latency in seconds**
```promql
histogram_quantile(
  0.95,
  sum by (le) (
    rate(netpulse_http_request_duration_seconds_bucket[5m])
  )
)
```

The percentage query is a simple server-error ratio. Production SLI definitions must define eligible requests and handle zero traffic.

## 40. Open Grafana dashboard

Open:

```text
http://localhost:3000
```

Go to:

```text
Dashboards → NetPulse → NetPulse Application Monitoring
```

Panels:
- Request rate.
- HTTP 5xx error rate.
- p95 latency.
- Active requests.

If the dashboard is initially empty, generate requests and wait a few scrape intervals.

## 41. Generate traffic

Run these commands several times:

```bash
curl http://localhost:8000/devices
curl http://localhost:8000/devices/101
curl http://localhost:8000/slow
curl http://localhost:8000/error
```

Observe:
- Request rate changes.
- 5xx rate rises after `/error`.
- Latency rises after `/slow`.
- Active requests may briefly increase during slow calls.

The `/slow` endpoint deliberately uses blocking sleep for this simple demonstration; it is not a recommended production asynchronous API pattern.

## 42. Inspect structured logs

```bash
docker compose logs api
```

Follow continuously:

```bash
docker compose logs -f api
```

Example log:

```json
{
  "timestamp": "2026-01-01T10:30:00",
  "level": "info",
  "message": "request_completed",
  "request_id": "generated-id",
  "method": "GET",
  "route": "/devices",
  "status_code": 200,
  "duration_ms": 12.5
}
```

The actual timestamp, ID and duration will differ.

Try:
1. Call `/devices`.
2. Call `/error`.
3. Inspect the logs.
4. Compare status and duration.
5. Find the same behavior in Prometheus and Grafana.

## 43. What about distributed tracing?

This basic Compose lab implements metrics and structured logs. It does not export distributed traces to a trace backend.

A later tracing lab can:
1. Instrument FastAPI with OpenTelemetry.
2. Create spans for API and database operations.
3. Export spans using OTLP.
4. Run a compatible trace backend such as Jaeger or Grafana Tempo.
5. Correlate trace IDs with logs and metrics where supported.

Remember:
- Request ID helps correlate logs.
- Trace ID identifies a distributed trace.
- Span represents one timed operation within a trace.

## 44. Troubleshooting

### Port already in use

Example:
```text
Bind for 0.0.0.0:8000 failed: port is already allocated
```

Stop the application using the port, or change the host-side port mapping:

```yaml
ports:
  - "8001:8000"
```

Then open `http://localhost:8001`.

### Container not running

```bash
docker compose ps
docker compose logs api
```

### Prometheus target DOWN

Check API availability, `/metrics`, target `api:8000` and Compose networking.

### Grafana dashboard empty

Check Prometheus target status, Grafana data source, recent API requests and dashboard time range.

### Rebuild after application source change

```bash
docker compose up --build -d
```

## 45. Stop and clean up

Stop containers:

```bash
docker compose down
```

Stop and remove named data volumes too:

```bash
docker compose down -v
```

The second command deletes the Prometheus and Grafana lab data.

---

# Part 5 – Alerts, AI Investigation and Classroom Exercises

## 46. Alerting

An alert notifies engineers when a defined condition is met.

Example: the 5xx error rate exceeds a threshold for a sustained period.

A good alert is actionable and includes:
- Service name.
- User impact.
- Time window.
- Dashboard/runbook link.
- Response owner.

Tune thresholds to the service's SLO and normal traffic.

## 47. AI-assisted log analysis

Use an approved AI tool with sanitized logs. Ask it to group errors by route/status, identify repeated patterns and unusual durations, summarize the timeline, suggest investigation steps, and separate facts from hypotheses.

Verify its output using metrics, logs and traces. Never share secrets or confidential production data with an unapproved AI service.

## 48. Scenario exercises

### Exercise 1 – API is slow

NetPulse users report that the device list takes several seconds.

Questions:
1. Which Golden Signal is affected?
2. Which Grafana panel should you inspect?
3. What additional evidence helps?

Expected:
- Latency.
- p95 latency.
- Logs and traces to identify the slow operation.

### Exercise 2 – HTTP 500 increases

Questions:
1. Which Golden Signal is affected?
2. Which metric shows the increase?
3. Where can you inspect the individual event?

Expected:
- Errors.
- HTTP 5xx request rate.
- Structured application logs.

### Exercise 3 – Traffic increases

Is high traffic automatically an incident? Which signals should be checked?

Expected: No. Check latency, errors and saturation.

### Exercise 4 – SLO calculation

NetPulse receives 50,000 eligible requests and 25 fail.

\[
Success\ Rate=\frac{50000-25}{50000}\times100=99.95\%
\]

Answer: **99.95%**.

### Exercise 5 – Error budget

SLO is 99.9%, and there are 200,000 eligible requests.

\[
200000\times0.001=200
\]

Answer: **200 unsuccessful requests allowed**.

### Exercise 6 – Prometheus target DOWN

Check API availability, `/metrics`, target configuration and container networking before changing Grafana.

## 49. Multiple-choice questions

1. Which signal answers “What happened?”  
   A. Metrics B. Logs C. Traces D. SLO  
   **Answer: B – Logs.**

2. Which tool scrapes application metrics in this lab?  
   A. Grafana B. Prometheus C. Swagger D. Dockerfile  
   **Answer: B – Prometheus.**

3. Which tool displays dashboards using Prometheus as a data source?  
   A. Grafana B. SQLite C. Uvicorn D. Git  
   **Answer: A – Grafana.**

4. What does p95 latency mean?  
   A. Every request takes that time.  
   B. Approximately 95% of measured requests complete within that value.  
   C. 95 requests failed.  
   D. Average response time.  
   **Answer: B.**

5. What is an SLI?  
   A. Customer contract B. Measured reliability indicator C. Deployment image D. Container  
   **Answer: B.**

6. What is an SLO?  
   A. Target for an SLI over a defined period B. Log file C. Network port D. Trace span  
   **Answer: A.**

7. What is an error budget?  
   A. CPU usage B. Permitted unreliability under an SLO C. Dashboards D. Images  
   **Answer: B.**

8. Does a request ID automatically create a distributed trace?  
   A. Yes B. No  
   **Answer: B – No.**

## 50. Final revision

| Topic | Remember |
|---|---|
| Monitoring | Detect known symptoms |
| Observability | Investigate system behavior using telemetry |
| Logs | What happened? |
| Metrics | How much/how often? |
| Traces | Where was time spent? |
| Traffic | Demand |
| Latency | Response time |
| Errors | Failed outcomes |
| Saturation | Resource pressure |
| SLI | Measurement |
| SLO | Target |
| SLA | Formal commitment |
| Error budget | Allowed unreliability |
| Prometheus | Metrics collection and querying |
| Grafana | Dashboards and alerting |
| OpenTelemetry | Generate and export telemetry |
| Docker Compose | Run multiple services together |

## 51. Suggested teaching sequence

| Session | Topic | Practical activity |
|---|---|---|
| 1 | Monitoring vs observability | NetPulse failure scenario |
| 2 | Logs, metrics and traces | Classify sample telemetry |
| 3 | Golden Signals | Calculate latency and error rate |
| 4 | SLI, SLO and SLA | Calculate success and availability |
| 5 | Error budgets | Request and time examples |
| 6 | Docker Compose | Start FastAPI, Prometheus and Grafana |
| 7 | Prometheus | Inspect `/metrics` and run PromQL |
| 8 | Grafana | Explore dashboard panels |
| 9 | Logs and alerts | Generate errors and inspect logs |
| 10 | Revision | Scenario-based troubleshooting |

---

# Official references

1. [OpenTelemetry – Observability Primer](https://opentelemetry.io/docs/concepts/observability-primer/)
2. [Google SRE – Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/)
3. [Google SRE – Service Level Objectives](https://sre.google/sre-book/service-level-objectives/)
4. [Google SRE Workbook – Error Budget Policy](https://sre.google/workbook/error-budget-policy/)
5. [Prometheus Documentation](https://prometheus.io/docs/introduction/overview/)
6. [Prometheus Querying Basics](https://prometheus.io/docs/prometheus/latest/querying/basics/)
7. [Grafana Documentation](https://grafana.com/docs/grafana/latest/)
8. [Docker Compose Documentation](https://docs.docker.com/compose/)
9. [FastAPI Documentation](https://fastapi.tiangolo.com/)
10. [Prometheus Python Client](https://github.com/prometheus/client_python)

---

**End of training notes**
