# Incident Management and Blameless Post-Mortems
## Fresher-Level Concepts + GUI Practical + Complete Source Code

# Part 1 – Incident Management Fundamentals

## 1. What is Incident Management?

Incident Management is the coordinated process of identifying a service disruption, understanding its impact, responding to it, restoring service and learning how to prevent similar incidents.

**Simple example:** A user opens the NetPulse application and clicks **List Devices**. Normally, the API responds quickly. Suddenly, the API becomes slow and some requests fail. The team works together to restore the service.

**Remember:** Focus on user impact, not only the technical symptom. A routine bug is not automatically an incident. It becomes an incident when it causes an unplanned disruption or degradation that needs a coordinated response.

## 2. Event vs Alert vs Incident

| Term | Meaning | NetPulse example |
|---|---|---|
| Event | Something happened and was recorded | One API request returned HTTP 500 |
| Alert | A configured rule detects a condition | Error rate stays above a threshold |
| Incident | Responders assess that users are affected | Users cannot reliably list devices |

An alert is a signal; it is not automatically an incident. An incident can also be reported by a user before monitoring generates an alert.

## 3. Common Application Incidents

- **Frontend:** dashboard does not load or displays incorrect information.
- **Backend:** FastAPI repeatedly returns 5xx errors or times out.
- **Database:** writes fail, queries are blocked, or contention affects requests.

Do not assume the layer showing the symptom is the layer causing it. A frontend error may originate in the backend or database.

## 4. Incident Management Lifecycle

| Stage | Simple meaning | Example |
|---|---|---|
| Detect | Notice an abnormal signal | API errors increase |
| Assess | Confirm impact and urgency | Device listing fails for many users |
| Respond | Organize people and work | Assign incident commander and responders |
| Mitigate | Reduce immediate impact | Temporarily limit an expensive operation |
| Recover | Verify service is healthy again | Check latency, errors and device listing |
| Learn | Review and improve | Prepare a post-mortem and track actions |

Mitigation can start before the root cause is known. Recovery must be verified; do not close the incident just because one request succeeded.

## 5. Severity Classification: P1 to P4

These are illustrative levels. Each organization should define its own thresholds and response targets.

| Severity | Meaning | Example |
|---|---|---|
| P1 – Critical | Core service unavailable for most users | Most users cannot access device management |
| P2 – High | Major degradation or important feature unavailable | Device listing is very slow and requests fail |
| P3 – Moderate | Limited impact; workaround exists | Registration fails for a small group |
| P4 – Low | Minor issue with minimal impact | Noncritical dashboard label is incorrect |

Severity depends on business impact, affected users and urgency—not the number of log entries. Reassess it as new evidence appears.

## 6. Incident Response Team

| Role | Responsibility |
|---|---|
| Incident Commander | Coordinates the overall response, confirms objectives and manages escalation |
| Technical responders | Investigate evidence, implement mitigation and verify results |
| Scribe | Records timestamps, observations, decisions, actions and owners |
| Communications lead | Shares stakeholder updates, impact and next update time |

Small teams may combine roles, but responsibilities should remain explicit. The Incident Commander coordinates the response; this person does not have to make every technical decision.

## 7. Escalation

Escalate when:
- Impact is increasing.
- The current team lacks the required expertise.
- The incident is not improving.
- A decision requires additional authority.

Escalation brings the right people into the response. It is not a way to assign blame.

## 8. Incident Communication

A useful update contains:
- Impact and severity.
- Current status.
- Action being taken.
- Owner, where useful.
- Next update time.

**Example:**

> 10:15 – Device listing is slow and requests are failing. The team has declared an illustrative P2 incident and is reviewing application logs. The cause is not yet confirmed. Next update: 10:25.

Do not state that the database caused the incident unless evidence supports it. Say what is known and what remains unknown.

## 9. Mitigation vs Resolution vs Recovery

- **Mitigation:** reduces immediate impact. Example: temporarily limit expensive requests.
- **Resolution:** addresses the confirmed issue. Example: correct a faulty query if evidence confirms it.
- **Recovery:** verifies user-facing service is back to acceptable levels. Example: check latency, error rate and device listing.

A permanent fix may happen after service restoration.

# Part 2 – Blameless Post-Mortems and Continuous Improvement

## 10. What is a Post-Mortem?

A post-mortem is a written record of an incident, its impact, response, evidence, lessons and improvement actions.

A useful post-mortem includes:
- Incident summary and user impact.
- Timeline.
- Contributing factors and confirmed causes.
- Lessons learned.
- Corrective and preventive actions with owners and due dates.

## 11. What Does Blameless Mean?

Blameless means focusing on system conditions, decisions, safeguards and available information—not attacking an individual.

| Blame-focused | Learning-focused |
|---|---|
| Who broke the application? | What conditions allowed this failure? |
| Why did the engineer make a mistake? | What information and safeguards were available at that time? |

Blameless does not mean accountability-free. People still own improvements. The review investigates the system and helps prevent recurrence.

## 12. Symptom vs Root Cause vs Contributing Factor

- **Symptom:** what users or systems experienced. Example: slow API and errors.
- **Candidate cause:** a possible explanation that needs evidence. Example: database contention.
- **Contributing factor:** a condition that increased the likelihood or impact. Example: missing concurrency tests, if verified.

A hypothesis is not a confirmed root cause. Validate it using logs, metrics and other evidence. More than one contributing factor may exist.

## 13. Five Whys

Five Whys is a questioning technique to explore conditions behind a problem. It is not a guarantee that there is exactly one root cause.

Example (hypothetical):
1. Why was the API slow? Requests waited for database access.
2. Why were they waiting? A write transaction held a lock.
3. Why was the transaction long? Too much work happened inside it.
4. Why was this not noticed? Concurrent access was not tested.
5. Why was the test missing? Concurrency checks were absent from review criteria.

Every step requires validation. Do not assume this example explains a real incident.

## 14. Corrective and Preventive Actions

- **Corrective action:** addresses a confirmed issue.
- **Preventive action:** reduces recurrence or impact.

Use this chain:

**Finding → Action → Owner → Due date → Evidence of completion**

Avoid vague actions such as “be more careful.” Each action needs an owner, due date and verification method.

## 15. Continuous Improvement

A post-mortem is useful only if actions are completed and verified.

- Track open actions in tickets or a team backlog.
- Review owners and due dates regularly.
- Verify changes with tests, load tests or alert simulations.
- Share relevant learning across teams.
- Revisit whether the improvement actually reduced risk.

---

# Part 3 – Monitoring and Incident Detection

Monitoring helps teams detect abnormal service behaviour.

A simple monitoring flow:

1. Prometheus collects metrics from applications and infrastructure.
2. Alert rules detect configured conditions.
3. Grafana displays metrics and dashboards; it can also evaluate alert rules.
4. A responder reviews the alert and validates user impact.
5. The team checks logs, request IDs, latency, error rate and affected operations.

**Prometheus:** collects and stores time-series metrics.

**Grafana:** visualizes data from Prometheus and other data sources.

Use more than one signal where possible. For example, check latency, error rate, logs and whether the user journey works.

The GUI practical below is a simulated application failure. It does not deploy Prometheus or Grafana and does not prove a database problem.

---

# Part 4 – GUI-Based Working Practical

# Incident Management – GUI-Based Working Practical

## 1. What this practical demonstrates

This is a browser-based NetPulse Incident Management simulator built with FastAPI and Docker Compose.

The GUI allows learners to:
- View application health.
- Trigger a simulated incident.
- Observe device API failure.
- Review incident status and event history.
- Recover the service and verify it.

This is a classroom simulation. It has no database and does not prove database contention or a real production root cause.

## 2. Project structure

```text
incident-management-gui-demo/
├── app/
│   ├── main.py
│   ├── requirements.txt
│   └── Dockerfile
└── docker-compose.yml
```

## 3. Run on Ubuntu

Check Docker is available:

```bash
docker --version
docker compose version
```

From the extracted project directory:

```bash
docker compose up --build -d
docker compose ps
```

## 4. Open the GUI

Open this URL in your browser:

```text
http://localhost:8000
```

For a remote Ubuntu VM, use its reachable IP address, for example:

```text
http://YOUR_VM_IP:8000
```

Allow port 8000 only to the intended training audience. Do not expose the training control endpoints publicly.

## 5. GUI demonstration steps

### Step A – Normal state

The dashboard should show:
- Application status: HEALTHY
- Incident status: No active incident
- Device API: 3 devices

Click **Test Device API**. It should succeed.

### Step B – Simulate an incident

Click **Simulate Incident**.

The dashboard should show:
- Application status: DEGRADED
- Incident status: ACTIVE – P2 example

Click **Test Device API**. The request should fail with HTTP 503.

P2 is only an illustrative label. Real severity depends on user impact and urgency.

### Step C – Inspect evidence

Review the event timeline on the page. It records the simulated incident and API requests.

You can also open the JSON evidence endpoint:

```text
http://localhost:8000/incident/evidence
```

To see container logs:

```bash
docker compose logs -f netpulse-api
```

### Step D – Recover

Click **Recover Service**.

Then click **Test Device API**. The API should succeed again and return three devices.

Confirm the health and incident status on the dashboard.

Recovery in a real incident requires checking error rates, latency and complete user journeys—not only pressing a recovery button.

## 6. Swagger GUI alternative

FastAPI also provides Swagger UI at:

```text
http://localhost:8000/docs
```

Expand an endpoint, click **Try it out**, then **Execute**. Use:
- `POST /simulate/degradation`
- `GET /devices`
- `GET /incident/status`
- `GET /incident/evidence`
- `POST /simulate/recover`

## 7. Useful API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Browser dashboard |
| GET | `/health` | Application health |
| GET | `/devices` | List devices |
| POST | `/simulate/degradation` | Turn on simulated failure |
| POST | `/simulate/recover` | Restore simulated service |
| GET | `/incident/status` | Check incident status |
| GET | `/incident/evidence` | View event history |

## 8. Stop the project

```bash
docker compose down
```

## 9. Trainer activity

Assign four roles:
1. Incident Commander
2. Technical responder
3. Scribe
4. Communications lead

Ask learners to trigger the incident, identify the user impact, record the timeline, communicate the status, recover the service and write a blameless post-mortem.

**Learning point:** Separate observed facts from hypotheses. This simulation does not include a database, so it cannot establish database contention as the cause.


---

# Appendix: Complete source code


## `app/main.py`

```python
import logging
import time
from datetime import datetime, timezone
from fastapi import FastAPI, HTTPException
from fastapi.responses import HTMLResponse

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
logger = logging.getLogger("netpulse")

app = FastAPI(title="NetPulse Incident Management GUI Demo")
degraded = False
events = []

def record_event(message: str):
    event = {"time": datetime.now(timezone.utc).isoformat(), "message": message}
    events.append(event)
    logger.info(message)

@app.get("/", response_class=HTMLResponse)
def dashboard():
    return HTMLResponse(r"""
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>NetPulse Incident Dashboard</title>
<style>
body{font-family:Arial,sans-serif;background:#f3f5f8;color:#1f2937;margin:0}
header{background:#172554;color:white;padding:22px 5%}
main{max-width:1000px;margin:28px auto;padding:0 18px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px}
.card{background:white;border-radius:12px;padding:20px;box-shadow:0 2px 8px #0001}
.value{font-size:25px;font-weight:bold;margin:12px 0}
button{border:0;border-radius:8px;padding:12px 16px;margin:5px 5px 5px 0;cursor:pointer;font-weight:bold}
.primary{background:#2563eb;color:white}.danger{background:#dc2626;color:white}
.success{background:#15803d;color:white}.muted{background:#e5e7eb;color:#111827}
#status{font-weight:bold}.pill{padding:6px 10px;border-radius:20px;background:#dcfce7;color:#166534}
table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:10px;border-bottom:1px solid #e5e7eb}
small{color:#64748b}.message{margin-top:12px;min-height:24px}
</style>
</head>
<body>
<header><h1>NetPulse – Incident Management Dashboard</h1>
<p>Training simulation: detect, assess, respond, recover and learn.</p></header>
<main>
<div class="grid">
 <section class="card"><small>APPLICATION STATUS</small><div class="value" id="status">Checking...</div><span id="badge" class="pill">Loading</span></section>
 <section class="card"><small>INCIDENT STATUS</small><div class="value" id="incident">Checking...</div><small>Illustrative severity only</small></section>
 <section class="card"><small>DEVICE API</small><div class="value" id="deviceCount">--</div><small>Sample devices returned when healthy</small></section>
</div>
<section class="card" style="margin-top:18px">
<h2>Incident controls</h2>
<p>Use these buttons to simulate a service disruption and recovery.</p>
<button class="danger" onclick="action('/simulate/degradation')">Simulate Incident</button>
<button class="success" onclick="action('/simulate/recover')">Recover Service</button>
<button class="primary" onclick="refreshAll()">Refresh Status</button>
<button class="muted" onclick="testDevices()">Test Device API</button>
<div class="message" id="message" role="status"></div>
</section>
<section class="card" style="margin-top:18px">
<h2>Incident evidence / event timeline</h2>
<button class="primary" onclick="loadEvents()">Refresh Events</button>
<table><thead><tr><th>Time (UTC)</th><th>Event</th></tr></thead>
<tbody id="events"><tr><td colspan="2">No events loaded</td></tr></tbody></table>
</section>
<section class="card" style="margin-top:18px">
<h2>Learning reminder</h2>
<p><b>Observed facts</b> are what the application actually recorded. A possible database issue is only a hypothesis unless evidence confirms it.</p>
<p><b>Recovery</b> means verifying health and the user-facing device API, not simply clicking the recovery button.</p>
</section>
</main>
<script>
async function getJson(url, options={}) {
  const response = await fetch(url, options);
  const data = await response.json();
  return {response, data};
}
async function refreshAll(){
  try{
    const [health, incident, devices] = await Promise.all([
      getJson('/health'), getJson('/incident/status'), getJson('/devices')
    ]);
    const active = incident.data.incident_active;
    document.getElementById('status').textContent = health.data.status.toUpperCase();
    document.getElementById('badge').textContent = active ? 'Degraded' : 'Healthy';
    document.getElementById('badge').style.background = active ? '#fee2e2' : '#dcfce7';
    document.getElementById('badge').style.color = active ? '#991b1b' : '#166534';
    document.getElementById('incident').textContent = active ? 'ACTIVE – P2 example' : 'No active incident';
    document.getElementById('deviceCount').textContent =
      devices.response.ok ? devices.data.length + ' devices' : 'API failing';
  }catch(e){document.getElementById('message').textContent='Cannot reach API: '+e}
}
async function action(url){
  try{
    const result = await getJson(url,{method:'POST'});
    document.getElementById('message').textContent = result.data.message;
    await refreshAll(); await loadEvents();
  }catch(e){document.getElementById('message').textContent='Action failed: '+e}
}
async function testDevices(){
  try{
    const result = await getJson('/devices');
    document.getElementById('message').textContent = result.response.ok
      ? 'Device API succeeded: '+result.data.length+' devices returned.'
      : 'Device API failed with HTTP '+result.response.status;
  }catch(e){document.getElementById('message').textContent='Request failed: '+e}
  await refreshAll(); await loadEvents();
}
async function loadEvents(){
  const result = await getJson('/incident/evidence');
  const rows = result.data.events.map(e =>
    '<tr><td>'+new Date(e.time).toLocaleString()+'</td><td>'+e.message+'</td></tr>'
  ).join('');
  document.getElementById('events').innerHTML = rows || '<tr><td colspan="2">No events yet</td></tr>';
}
refreshAll(); loadEvents(); setInterval(refreshAll,5000);
</script>
</body>
</html>
""")

@app.get("/health")
def health():
    return {"service": "netpulse-api", "status": "degraded" if degraded else "healthy"}

@app.get("/devices")
def list_devices():
    if degraded:
        record_event("GET /devices failed: simulated HTTP 503")
        time.sleep(1)
        raise HTTPException(status_code=503, detail="Device service temporarily unavailable")
    record_event("GET /devices succeeded")
    return [
        {"id": 1, "name": "Router-A"},
        {"id": 2, "name": "Switch-B"},
        {"id": 3, "name": "Firewall-C"}
    ]

@app.post("/simulate/degradation")
def simulate_degradation():
    global degraded
    degraded = True
    record_event("SIMULATION: service degradation enabled")
    return {"message": "Incident simulation enabled. Device API will return HTTP 503."}

@app.post("/simulate/recover")
def simulate_recover():
    global degraded
    degraded = False
    record_event("SIMULATION: service restored")
    return {"message": "Recovery mode enabled. Verify health and device API."}

@app.get("/incident/status")
def incident_status():
    return {
        "incident_active": degraded,
        "severity_example": "P2" if degraded else None,
        "note": "P2 is illustrative; assess real user impact before assigning severity."
    }

@app.get("/incident/evidence")
def incident_evidence():
    return {
        "events": events,
        "observed_facts": [
            "The simulation can make GET /devices return HTTP 503.",
            "The application records simulated failures in its event log."
        ],
        "not_proven": ["Database contention", "A real infrastructure failure"]
    }

```

## `app/requirements.txt`

```text
fastapi
uvicorn[standard]

```

## `app/Dockerfile`

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY main.py .
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]

```

## `docker-compose.yml`

```yaml
services:
  netpulse-api:
    build: ./app
    container_name: netpulse-api
    ports:
      - "8000:8000"

```
