# Incident Management and Blameless Post-Mortems
## Beginner-Friendly Trainer Notes with Docker Compose Practical

These notes follow the two supplied presentations:
1. **Incident Management Fundamentals**
2. **Blameless Post-Mortems & Continuous Improvement**

The recurring example is the presentation's **NetPulse** application, which allows users to list and register network devices. All measurements and failures in the classroom scenario are illustrative/simulated.

---

# Part 1 — Incident Management Fundamentals

## 1. What is incident management?

Incident management is the coordinated process of identifying a service disruption, understanding its impact, responding to it, restoring service, and learning from it.

**Simple example:** A user opens the NetPulse application and clicks **List Devices**. Normally the API responds quickly. Suddenly, the API becomes very slow and some requests fail. The team must work together to restore the service.

Remember: focus on **user impact**, not only the technical symptom.

A routine bug is not automatically an incident. A bug becomes an incident when it causes an unplanned disruption or degradation that needs a coordinated response.

## 2. Event vs alert vs incident

| Term | Meaning | NetPulse example |
|---|---|---|
| Event | Something happened and was recorded | One API request returned HTTP 500 |
| Alert | A configured rule detects a condition | Error rate stays above a configured threshold |
| Incident | Responders assess that users are affected | Users cannot reliably list devices |

An alert is a signal; it is not automatically an incident. An incident can also be reported by a user before monitoring generates an alert.

**Classroom question:** If one request fails but all other users can work normally, is it automatically a P1 incident? No. Assess impact and urgency first.

## 3. Common application incidents

- **Frontend:** dashboard does not load or displays incorrect information.
- **Backend:** FastAPI repeatedly returns 5xx errors or times out.
- **Database:** writes fail, queries are blocked, or contention affects requests.

Do not assume the layer showing the symptom is the layer causing it. A frontend error may originate in the backend or database.

## 4. Connect monitoring to incident detection

A simple response flow:

1. Prometheus collects metrics.
2. Grafana evaluates configured alert rules.
3. A responder receives or reviews the alert.
4. The responder validates the time window and user impact.
5. The responder checks structured logs, request IDs and affected API operations.

Use more than one signal where possible. For example, check latency, error rate, logs and whether the user journey works.

**Important:** The Docker Compose practical in this package demonstrates a simulated API failure and logs. It does not deploy Prometheus or Grafana, and it does not prove a database problem.

## 5. Incident management lifecycle

| Stage | Simple meaning | Example |
|---|---|---|
| Detect | Notice an abnormal signal | API errors increase |
| Assess | Confirm impact and urgency | Device listing fails for many users |
| Respond | Organize people and work | Assign commander and technical responders |
| Mitigate | Reduce immediate impact | Temporarily limit an expensive operation |
| Recover | Verify service is healthy again | Check latency, errors and device listing |
| Learn | Review and improve | Prepare a post-mortem and track actions |

Mitigation can start before the root cause is known. Recovery must be verified; do not close the incident just because one request succeeded.

## 6. Severity classification: P1 to P4

The presentations use an **illustrative** P1–P4 model. Every organization should define its own thresholds and response targets.

| Severity | Meaning | Example |
|---|---|---|
| P1 — Critical | Core service unavailable for most users | All users cannot access device management |
| P2 — High | Major degradation or important feature unavailable | Device listing is very slow and 12% of requests fail |
| P3 — Moderate | Limited impact; workaround exists | Registration fails for a small group, but a workaround exists |
| P4 — Low | Minor issue with minimal impact | Noncritical dashboard label is incorrect |

Severity depends on business impact, affected users and urgency—not the number of log entries. Reassess it as new evidence appears. Priority and severity terminology can vary between organizations.

## 7. Incident response team

| Role | Responsibility |
|---|---|
| Incident Commander | Coordinates the overall response, confirms objectives and manages escalation |
| Technical responders | Investigate evidence, propose and implement mitigation, verify results |
| Scribe | Records timestamps, observations, decisions, actions and owners |
| Communications lead | Shares concise stakeholder updates, impact and next update time |

Small teams may combine roles, but responsibilities should remain explicit.

**Example:** The Incident Commander coordinates. A backend engineer checks API logs. The scribe records the timeline. The communications lead sends stakeholder updates.

The Incident Commander coordinates the response; this person does not have to make every technical decision.

## 8. Escalation

Escalate when:
- Impact is increasing.
- The current team lacks the required expertise.
- The incident is not improving.
- A decision requires additional authority.

An illustrative path is: on-call responder → Incident Commander → specialist/service owner → leadership when business decisions are needed. Specialists can be contacted immediately; this is not a mandatory sequence.

Escalation brings the right people into the response. It is not a way to assign blame.

## 9. Incident communication

A useful update contains:
- Impact
- Severity
- Current status
- Action being taken
- Owner, where useful
- Next update time

**Example update (illustrative):**

> 10:15 — Device listing is slow and 12% of requests are failing. The team has declared a P2 incident and is reviewing metrics and application logs. The cause is not yet confirmed. Next update: 10:25.

Do not state “the database caused the incident” unless evidence supports it. Say what is known and what remains unknown.

## 10. Mitigation vs resolution vs recovery

- **Mitigation:** reduce immediate impact. Example: temporarily limit expensive requests.
- **Resolution:** address the confirmed issue. Example: correct a faulty query, if evidence confirms it.
- **Recovery:** verify user-facing service is back to acceptable levels. Example: check latency, error rate and device listing.

A permanent fix may happen after service restoration.

---

# Part 2 — Blameless Post-Mortems & Continuous Improvement

## 11. What happens after an incident?

Restoring service is not the end of the work.

1. Recover — verify the service.
2. Review — collect logs, metrics, timeline and decisions.
3. Improve — create actions with owners and due dates.
4. Validate — check whether the actions are effective.

Preserve relevant logs and metrics before they expire due to retention settings.

## 12. What does blameless mean?

Blameless means focusing on system conditions, decisions, safeguards and available information—not attacking an individual.

| Blame-focused | Learning-focused |
|---|---|
| Who broke the application? | What conditions allowed this failure? |
| Why did the engineer make a mistake? | What information and safeguards were available at that time? |

Blameless does **not** mean accountability-free. People still own improvements. The review investigates the system and helps prevent recurrence.

## 13. What is a post-mortem?

A post-mortem is a written record of an incident, its impact, response, evidence, lessons and improvement actions.

A useful post-mortem includes:
- Impact
- Timeline
- Contributing factors
- Lessons
- Actions and owners

It is more than a technical report. It creates shared understanding and makes improvement work visible.

## 14. Who participates?

- **Facilitator:** sets the agenda, keeps the discussion constructive and captures decisions.
- **Responders:** explain observations, actions and constraints during the incident.
- **Service owners:** agree on improvements, owners and verification criteria.

Invite relevant perspectives, not only the person who fixed the issue. Distinguish what people knew at the time from what became clear later.

## 15. Build an incident timeline

The NetPulse presentation provides this simulated timeline:

| Time | Observation |
|---|---|
| 10:05 | Normal latency: 125 ms |
| 10:10 | Degradation: 850 ms |
| 10:15 | P2 declared: 2,400 ms |
| 10:25 | Improving: 650 ms |
| 10:30 | Verification point: 130 ms |

Use a common timezone. Align dashboard metrics with application log timestamps and request IDs.

A single latency sample does not prove full recovery. Verify error rates and important user journeys too.

## 16. Root cause vs contributing factor vs symptom

- **Symptom:** what users or systems experienced. Example: slow API and errors.
- **Candidate cause:** a possible explanation that needs evidence. Example: database contention.
- **Contributing factor:** a condition that increased the likelihood or impact of the incident. Example: missing concurrency tests, if verified.

Investigation branches from the presentation:

| Area | What to check |
|---|---|
| Database | Lock errors and transaction duration |
| Application | Request volume and slow operations |
| Safeguards | Timeouts, testing and alert coverage |

The presentation does **not** establish database contention as the actual NetPulse root cause. Treat it as a hypothesis until logs, metrics and other evidence confirm or reject it. More than one contributing factor may exist.

## 17. Five Whys

Five Whys is a questioning technique to explore conditions behind a problem. It is not a guarantee that there is exactly one root cause.

The presentation gives this **hypothetical** chain:

1. Why slow? Requests waited for database access.
2. Why waiting? A write transaction held a lock.
3. Why long? Work was performed inside the transaction.
4. Why unnoticed? Concurrent access was not tested.
5. Why test gap? Concurrency checks were absent from review criteria.

Every step requires validation. The actual NetPulse cause is unknown in the supplied scenario. Branch into multiple lines of investigation when evidence suggests multiple factors.

## 18. Post-mortem document structure

| Section | What to write |
|---|---|
| Summary and impact | What failed, who was affected and duration |
| Timeline | Evidence, decisions and response actions |
| Analysis | Confirmed causes, contributing factors and unknowns |
| Lessons and actions | What worked, gaps, owners and due dates |

Write for readers who were not present. Link to evidence where access permits. Remove secrets and sensitive information from shared documents.

## 19. Corrective and preventive actions

- **Corrective action:** addresses a confirmed issue. Example: if long transactions are confirmed, shorten transaction scope and verify latency under load.
- **Preventive action:** reduces recurrence or impact. Example: add a concurrent-write regression test and alert on sustained API errors.

Use this chain:

**Finding → Action → Owner → Due date → Evidence of completion**

Avoid vague actions such as “be more careful.” Each action needs a person or role accountable for it, a due date and a verification method.

Illustrative action tracker from the presentation:

| Action | Owner | Due | Verification |
|---|---|---|---|
| Concurrency test | QA engineer | Day 7 | Test passes |
| Review transactions | Backend owner | Day 10 | Load-test evidence |
| Tune error alert | Service owner | Day 14 | Alert simulation |

These are example assignments, not actual commitments.

## 20. Continuous improvement

A post-mortem is useful only if actions are completed and verified.

- Track open actions in tickets or a team backlog.
- Review owners and due dates regularly.
- Verify the change with tests, load tests or alert simulations.
- Share relevant learning across teams.
- Revisit whether the improvement actually reduced risk.

---

# Part 3 — Docker Compose Practical

## 21. What will we build?

A small FastAPI application named **NetPulse Incident Demo**. It runs in Docker Compose and lets learners:
- Check a normal API.
- Switch on a simulated service degradation.
- Observe an HTTP 503 response and application logs.
- Inspect evidence and distinguish facts from hypotheses.
- Restore the service.

This is a teaching simulator. It does not use a database, and it does not establish database contention as a cause.

## 22. Requirements

Install and verify:
```bash
docker --version
docker compose version
```

If Docker is already installed on the training VM, do not reinstall it unnecessarily.

## 23. Project structure

```text
incident-management-compose/
├── app/
│   ├── main.py
│   ├── requirements.txt
│   └── Dockerfile
├── docker-compose.yml
├── POSTMORTEM_TEMPLATE.md
└── README.md
```

## 24. Start the application

Open a terminal in the project folder:
```bash
docker compose up --build -d
docker compose ps
```

Open:
- API: http://localhost:8000
- Swagger UI: http://localhost:8000/docs
- Health endpoint: http://localhost:8000/health

If running on a remote VM, use the VM's reachable address instead of `localhost`, and allow port 8000 only where appropriate for the training environment.

## 25. Practical exercise A — Check normal service

```bash
curl http://localhost:8000/health
curl http://localhost:8000/devices
```

Expected: health reports `healthy`, and `/devices` returns three sample devices.

Ask learners: Is there an incident now? No; the example service is responding normally.

## 26. Practical exercise B — Simulate an incident

Enable simulated degradation:
```bash
curl -X POST http://localhost:8000/simulate/degradation
```

Call the affected API:
```bash
curl -i http://localhost:8000/devices
```

Expected:
- The request waits briefly.
- The API returns HTTP 503.
- The application logs the simulated failure.

This is an intentional training failure, not a real production outage.

## 27. Practical exercise C — Inspect evidence

```bash
curl http://localhost:8000/incident/status
curl http://localhost:8000/incident/evidence
docker compose logs -f netpulse-api
```

Ask learners to separate:

**Observed facts**
- The `/devices` endpoint returned HTTP 503 during the simulation.
- The endpoint added artificial delay.
- Application logs recorded the simulated failure.

**Hypotheses to investigate**
- Database contention.
- Slow application operation.
- Insufficient timeout or concurrency testing.

The demo has no database. Therefore, database contention is not proven by this exercise.

## 28. Practical exercise D — Restore service

```bash
curl -X POST http://localhost:8000/simulate/recover
curl http://localhost:8000/health
curl http://localhost:8000/devices
```

Expected: mode returns to normal and `/devices` responds successfully.

Ask learners what additional checks would be needed in a real incident:
- Is latency back to normal?
- Has the error rate returned to normal?
- Can users complete the affected workflow?
- Are there any continuing errors?

## 29. Stop the containers

```bash
docker compose down
```

The demo stores its state in memory. Restarting the container resets the simulated mode and counters.

## 30. Suggested classroom activity

Divide learners into four roles:
1. Incident Commander
2. Technical responder
3. Scribe
4. Communications lead

Ask the technical responder to enable the simulated degradation. The team should:
- Identify the user impact.
- Suggest a severity and explain the reasoning.
- Send a status update.
- Record the timeline.
- Restore the service.
- Draft a post-mortem using `POSTMORTEM_TEMPLATE.md`.

### Sample status update

> NetPulse device listing is currently returning errors in the training simulation. The team is investigating and has not confirmed the underlying cause. The next update will be shared after recovery checks.

### Sample learning questions

1. What was the user-visible impact?
2. Which details are facts and which are hypotheses?
3. Who coordinated the response?
4. What evidence was used to verify recovery?
5. What corrective or preventive action would you propose?
6. Who owns the action, and how will completion be verified?

---

# Part 4 — Quick Revision

## Important terms

| Term | Remember |
|---|---|
| Incident | User-impacting disruption requiring coordinated response |
| Event | Recorded occurrence |
| Alert | Signal that a configured condition was met |
| Severity | Classification based on impact and urgency |
| Incident Commander | Coordinates the response |
| Mitigation | Reduces immediate impact |
| Resolution | Addresses the confirmed issue |
| Recovery | Verifies acceptable service |
| Post-mortem | Written review of incident evidence and learning |
| Blameless | Learn from system conditions without personal blame |
| Five Whys | Technique for exploring contributing conditions |
| Corrective action | Addresses a confirmed issue |
| Preventive action | Reduces recurrence or impact |

## Fresher-level questions

1. Is every alert an incident? **No.** Responders must assess impact.
2. What should severity be based on? **Business impact, affected users and urgency.**
3. Who coordinates an incident? **Incident Commander.**
4. What does a scribe record? **Timeline, observations, decisions, actions and owners.**
5. Does mitigation always require knowing the root cause? **No.** Reduce impact while investigation continues.
6. Does a successful API request alone prove recovery? **No.** Verify metrics and user journeys.
7. Does blameless mean no accountability? **No.** People still own improvement actions.
8. Is a hypothesis the same as a confirmed root cause? **No.** Validate it with evidence.
9. What should every improvement action contain? **Owner, due date and verification method.**
10. When is a post-mortem complete? **After findings and actions are documented and follow-up is tracked; action effectiveness should be checked.**

## Trainer delivery suggestion

- 15 minutes: incident, event, alert and severity.
- 20 minutes: lifecycle, roles, escalation and communication.
- 15 minutes: mitigation, resolution and recovery.
- 20 minutes: blameless culture, timeline and Five Whys.
- 20 minutes: post-mortem template and action tracking.
- 30–40 minutes: Docker Compose practical and role-play.

Adjust the timing to the cohort. Keep asking learners to distinguish evidence from assumptions.
