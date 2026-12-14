# Kubernetes Training Notes – Ubuntu 22.04 ARM64 VM, Docker and Minikube

**Based on the three Kubernetes PPTs and the uploaded Kubernetes lab documents**

**Level:** Beginner / Fresher  
**Main example:** A simple web application (Nginx/Apache)  
**Cluster type:** Minikube learning cluster using Docker on one AWS EC2 Amazon Linux 2023 instance

> **Important:** This is a classroom learning environment, not a production-ready Kubernetes architecture. Minikube is intended for learning and development.

---

# Part 1 – Understand Kubernetes in Simple Words

## 1. What is Docker?

Imagine we developed a Python FastAPI application. It needs Python, libraries and application code.

Docker packages the application and its dependencies into an image. We run that image as a container.

**Simple meaning:** Docker helps us package and run an application in a container.

## 2. Why do we need Kubernetes?

Suppose our Employee Directory application runs in one container.

Now:
- Many employees start using it.
- The container crashes.
- We need three copies of the application.
- We want to release a new version.
- We need users to reach the application even if a Pod is replaced.

Managing all these things manually becomes difficult.

**Kubernetes manages containerised applications for us.** It helps deploy, scale, connect, update and recover application workloads.

## 3. Docker vs Docker Compose vs Kubernetes

| Technology | Simple meaning |
|---|---|
| Docker | Builds images and runs containers. |
| Docker Compose | Runs multiple related containers together, usually on one Docker host. |
| Kubernetes | Manages application workloads across a cluster of machines. |

Example:
- Docker: Run one FastAPI container.
- Compose: Run FastAPI and MySQL together.
- Kubernetes: Run and manage multiple FastAPI Pods across cluster nodes.

## 4. What is a Kubernetes cluster?

A cluster is a group of machines working together.

It has two main parts:

- **Control Plane:** Manages the cluster and makes decisions.
- **Worker Node:** Runs application Pods.

```text
                 Kubernetes Cluster
                 ------------------
                    Control Plane
                   (Management)
                         |
              -----------+-----------
              |                     |
         Worker Node 1         Worker Node 2
         Application Pods      Application Pods
```

## 5. Important Kubernetes components

| Component | Very simple explanation |
|---|---|
| API Server | Main entry point for Kubernetes requests. |
| Scheduler | Selects a suitable Worker Node for a new Pod. |
| Controller Manager | Checks the current state and works to correct differences. |
| etcd | Stores Kubernetes cluster information. |
| Kubelet | Agent on a node that looks after assigned Pods. |
| Container runtime | Actually runs containers, for example containerd. |
| kube-proxy | Helps implement Service networking in clusters that use it. |

## 6. Pod, Deployment, ReplicaSet and Service

### Pod
A Pod is the smallest deployable unit in Kubernetes. It contains one or more containers. For beginners, normally start with one application container per Pod.

### Deployment
A Deployment describes how an application should run. It manages ReplicaSets and helps with application updates.

### ReplicaSet
A ReplicaSet maintains the requested number of matching Pods.

Example: If three Pods are requested and one disappears, the ReplicaSet controller works to create a replacement.

### Service
A Pod can be replaced and its IP address can change. A Service gives a stable network endpoint to reach a group of matching Pods.

```text
             Deployment
                  |
              ReplicaSet
             /    |    \
           Pod1  Pod2  Pod3

Frontend ------> Service ------> Ready matching Pods
```

Remember:
- Deployment manages application versions and ReplicaSets.
- ReplicaSet maintains the requested Pod count.
- Pod runs the container(s).
- Service provides stable network access to matching Pods.

## 7. Desired state and actual state

- **Desired state:** What we ask Kubernetes to maintain.
- **Actual state:** What currently exists.

Example: We request three Pods, but only two are running. Kubernetes controllers work to bring the actual state closer to the desired state.

This is called **reconciliation**.

```text
Observe → Compare → Act → Repeat
```

## 8. Scaling, self-healing, rolling update and rollback

- **Scaling:** Increase or decrease application capacity.
- **Horizontal scaling:** Increase or decrease the number of Pods.
- **Self-healing:** Kubernetes can restart a failed container or replace a missing managed Pod.
- **Rolling update:** Gradually replace old application Pods with new ones.
- **Rollback:** Return a Deployment to a previous retained revision.

Kubernetes does not automatically repair a bug in application code, and a Deployment rollback does not reverse database changes.

---


> **Training environment decision:** This version uses **Minikube on one Amazon Linux 2023 EC2 instance** for all hands-on Kubernetes modules. It does not use kubeadm, containerd manual setup, separate control-plane EC2 instances, or worker-node join scripts. The kubeadm route has been removed from this training version to keep installation simple for participants.

# Part 2 – Our Actual Training Environment

These notes are written specifically for the VM shown in the training screenshots. This is **not an AWS EC2 instance**.

| Item | Actual configuration |
|---|---|
| Machine | Normal Linux virtual machine accessed through the training browser |
| Operating system | Ubuntu 22.04.4 LTS (Jammy Jellyfish) |
| CPU architecture | ARM64 / AArch64 |
| Docker | Already installed; screenshot showed Docker 27.1.1 |
| Minikube | Installed and working; screenshot showed v1.39.0 |
| Kubernetes | Minikube-managed cluster; screenshot showed Kubernetes v1.37.0 |
| Kubernetes node | `minikube`, status `Ready` |
| Container driver | Docker |
| Dashboard | Add-on enabled; ARM64 kubectl is required for the Dashboard proxy |

**Do not follow AWS EC2, Amazon Linux, kubeadm, master-node, worker-node, or manual containerd installation instructions in this guide.** They are not part of this training environment.

## 1. Tools used in this practical

| Tool | Why we use it | Status in this VM |
|---|---|---|
| Ubuntu Linux | Operating system for the lab | Already available |
| Docker Engine | Runs containers and is used by Minikube's Docker driver | Already installed |
| Minikube | Creates and manages the Kubernetes learning cluster | Installed |
| kubectl | Sends commands to the Kubernetes API | Install ARM64 version |
| curl | Downloads tools and tests HTTP endpoints | Install if missing |
| Git | Downloads source code from repositories | Optional |
| Python 3 and pip | Develop and optionally test FastAPI locally | Optional; container build can be used |
| Dockerfile | Defines how to package FastAPI as an image | Created in the practical |
| YAML files | Define Kubernetes Deployments, Pods and Services | Created in the practical |
| Kubernetes Dashboard | GUI to view cluster resources | Add-on enabled |
| metrics-server | Provides CPU/memory metrics for `kubectl top` and some Dashboard views | Optional |

## 2. Verify Ubuntu version and CPU architecture

Run:

```bash
cat /etc/os-release
uname -m
dpkg --print-architecture
```

Expected results:

```text
Ubuntu 22.04.4 LTS
aarch64
arm64
```

Why this matters: software binaries must match the VM architecture. The earlier `Exec format error` happened because an AMD64 binary was downloaded for this ARM64 VM.

## 3. Verify existing Docker

Docker is already installed in this VM. Do not reinstall it unless it is missing.

```bash
docker --version
docker info
docker ps
```

If Docker is not running:

```bash
sudo systemctl enable --now docker
sudo systemctl status docker
```

If `docker ps` reports permission denied:

```bash
sudo usermod -aG docker "$USER"
```

Log out of the Linux VM session and log back in. Then run:

```bash
groups
docker ps
```

The `groups` output should include `docker`.

Security note: Docker group membership provides powerful privileges, effectively similar to root. Use it only on a trusted training VM.

## 4. Install basic helper tools

Install only if these commands are missing:

```bash
sudo apt update
sudo apt install -y curl wget git nano ca-certificates
```

These tools help download software, retrieve code and edit files.

## 5. Install kubectl for ARM64

The Dashboard proxy needs a working `kubectl` binary. This VM uses ARM64, so download the ARM64 version.

Remove any earlier incorrect binary:

```bash
sudo rm -f /usr/local/bin/kubectl
hash -r
```

Download the stable ARM64 binary:

```bash
KUBECTL_VERSION="$(curl -L -s https://dl.k8s.io/release/stable.txt)"

curl -LO "https://dl.k8s.io/release/${KUBECTL_VERSION}/bin/linux/arm64/kubectl"
```

Install:

```bash
sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl
rm -f kubectl
```

Verify:

```bash
kubectl version --client
file /usr/local/bin/kubectl
```

The `file` output should identify an ARM/AArch64 executable, not x86-64.

## 6. Install or verify Minikube for ARM64

The screenshots confirm Minikube v1.39.0 is already installed. Check:

```bash
minikube version
```

If Minikube is missing, install the ARM64 version:

```bash
curl -LO https://github.com/kubernetes/minikube/releases/latest/download/minikube-linux-arm64

sudo install minikube-linux-arm64 /usr/local/bin/minikube

rm -f minikube-linux-arm64
```

Verify:

```bash
minikube version
```

Do not download `minikube-linux-amd64` for this VM.

## 7. Start the Kubernetes cluster

Run as the normal login user, such as `labuser`. Do not use `sudo`.

```bash
minikube start --driver=docker
```

The first start downloads the Kubernetes node image and other required images. It may take several minutes.

Verify:

```bash
minikube status
kubectl get nodes -o wide
kubectl get pods -A
```

Expected:
- Minikube components are running.
- The `minikube` node reports `Ready`.
- Kubernetes system Pods become `Running` or complete successfully.

If you do not want to install standalone kubectl for basic commands, Minikube also provides:

```bash
minikube kubectl -- get nodes
minikube kubectl -- get pods -A
```

However, keep the correct ARM64 standalone `kubectl` installed because the Dashboard proxy in this training VM uses it.

## 8. Optional kubectl shortcut

For the current terminal:

```bash
alias k=kubectl
```

For future Bash sessions:

```bash
echo 'alias k=kubectl' >> ~/.bashrc
source ~/.bashrc
```

Example:

```bash
k get nodes
k get pods -A
```

# Part 3 – Open Kubernetes in a GUI: Minikube Dashboard

The Kubernetes Dashboard is a browser-based interface to inspect Kubernetes resources.

## 1. Enable the Dashboard add-on

```bash
minikube addons enable dashboard
```

The expected message indicates that the Dashboard add-on is enabled.

## 2. Optional: enable metrics-server

```bash
minikube addons enable metrics-server
```

This provides resource metrics used by commands such as `kubectl top`. Wait for the metrics-server Pod to become ready before testing metrics.

## 3. Start the Dashboard

```bash
minikube dashboard
```

Keep this terminal running while using the Dashboard.

If the browser does not open automatically:

```bash
minikube dashboard --url
```

Copy the URL printed by the command and open it in the browser inside the same Linux VM desktop session.

**Important:** The Dashboard proxy is temporary. Keep its terminal command running while using the GUI. Do not expose the Dashboard or proxy directly to the public internet.

## 4. What to show in the Dashboard

- Overview: cluster resource summary.
- Workloads → Deployments: application Deployments.
- Workloads → Pods: running Pods.
- Workloads → Replica Sets: ReplicaSets created by Deployments.
- Service → Services: ClusterIP and NodePort Services.
- Pod details: status, events and logs.

# Part 4 – Basic Kubernetes Command Demonstration

Run each command and explain what it displays.

## 1. Minikube status

```bash
minikube status
```

Shows whether the Minikube host, Kubernetes control plane and kubelet are running.

## 2. Cluster information

```bash
kubectl cluster-info
```

Shows the Kubernetes control-plane endpoint and cluster service information.

## 3. List nodes

```bash
kubectl get nodes
kubectl get nodes -o wide
```

The default Minikube cluster normally has one node named `minikube`.

## 4. List namespaces

```bash
kubectl get namespaces
```

Namespaces logically separate resources inside a cluster.

## 5. List Pods in all namespaces

```bash
kubectl get pods -A
```

`-A` means all namespaces, including Kubernetes system Pods.

## 6. List common resources

```bash
kubectl get all
```

This displays common resource types in the current namespace. It does not literally display every Kubernetes resource type.

## 7. Describe a Pod

```bash
kubectl describe pod <POD-NAME>
```

Shows details, conditions, events, container information and scheduling status.

## 8. View Pod logs

```bash
kubectl logs <POD-NAME>
```

For a Deployment:

```bash
kubectl logs deployment/nginx-demo
```

## 9. Execute a command inside a container

```bash
kubectl exec deployment/nginx-demo -- nginx -v
```

This runs `nginx -v` inside the container.

## 10. View Deployments and ReplicaSets

```bash
kubectl get deployments
kubectl get replicasets
```

Deployment declares the desired application state; ReplicaSet maintains the requested number of Pods.

## 11. View Services

```bash
kubectl get services
kubectl describe service <SERVICE-NAME>
```

A Service provides a stable network endpoint for selected Pods.

## 12. View events

```bash
kubectl get events --sort-by=.metadata.creationTimestamp
```

Events help investigate scheduling, image-pull and container-start problems.

## 13. Check resource metrics

After metrics-server is enabled and ready:

```bash
kubectl top nodes
kubectl top pods -A
```

# Part 5 – First Kubernetes Application: Nginx

## 1. Create a Deployment

```bash
kubectl create deployment nginx-demo --image=nginx
```

## 2. Check the Deployment, ReplicaSet and Pod

```bash
kubectl get deployments
kubectl get replicasets
kubectl get pods
```

Wait until the Pod is `Running` and readiness is `1/1`:

```bash
kubectl get pods -w
```

Press `Ctrl+C` after it becomes ready.

## 3. Create a Service

```bash
kubectl expose deployment nginx-demo --name=nginx-service --port=80 --target-port=80 --type=ClusterIP
```

Check:

```bash
kubectl get services
kubectl describe service nginx-service
```

## 4. Access Nginx using port forwarding

Run and keep this command active:

```bash
kubectl port-forward service/nginx-service 8080:80
```

Open another terminal in the same VM and execute:

```bash
curl http://127.0.0.1:8080
```

Expected result: Nginx welcome page HTML.

In a browser-based remote VM, the host computer's `localhost` is not the same as the Linux VM's `localhost`. Run `curl` inside the VM or open the forwarded URL through the training platform's supported mechanism.

## 5. Scale the Deployment

```bash
kubectl scale deployment nginx-demo --replicas=3
kubectl get deployments
kubectl get pods -o wide
```

## 6. Demonstrate self-healing

```bash
kubectl get pods
kubectl delete pod <ONE-POD-NAME>
kubectl get pods -w
```

Kubernetes creates a replacement Pod because the Deployment still requests three replicas. Press `Ctrl+C` after observing it.

## 7. Scale down

```bash
kubectl scale deployment nginx-demo --replicas=1
kubectl get pods
```

# Part 6 – Python FastAPI Application on Kubernetes

We will deploy a simple Python FastAPI application that returns plain text. This connects application development, Docker images and Kubernetes resources.

## 1. Create the project

```bash
mkdir fastapi-k8s-demo
cd fastapi-k8s-demo
```

Project structure:

```text
fastapi-k8s-demo/
├── main.py
├── requirements.txt
├── Dockerfile
├── fastapi-deployment.yaml
└── fastapi-service.yaml
```

## 2. Create main.py

```bash
nano main.py
```

Paste:

```python
from fastapi import FastAPI
from fastapi.responses import PlainTextResponse

app = FastAPI(title="Kubernetes FastAPI Demo")


@app.get("/", response_class=PlainTextResponse)
def home():
    return "Hello! My FastAPI application is running inside Kubernetes."


@app.get("/health", response_class=PlainTextResponse)
def health():
    return "Application is healthy."
```

Explanation:
- `FastAPI()` creates the API application.
- `@app.get("/")` maps a GET request to the home function.
- `PlainTextResponse` returns simple text instead of JSON.
- `/health` is another endpoint that returns a health message.

## 3. Create requirements.txt

```bash
nano requirements.txt
```

Paste:

```text
fastapi
uvicorn[standard]
```

## 4. Create Dockerfile

```bash
nano Dockerfile
```

Paste:

```dockerfile
FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY main.py .

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

Explanation:
- `FROM`: base Python image.
- `WORKDIR`: application directory inside the image.
- `COPY`: copies files into the image.
- `RUN`: installs dependencies.
- `EXPOSE`: documents the application port.
- `CMD`: starts Uvicorn and listens on all container interfaces.

## 5. Optional: test FastAPI locally

This is optional; the application can be built directly as a container image.

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000
```

Open another VM terminal:

```bash
curl http://127.0.0.1:8000/
curl http://127.0.0.1:8000/health
```

Expected:

```text
Hello! My FastAPI application is running inside Kubernetes.
Application is healthy.
```

Stop the local server with `Ctrl+C`.

## 6. Build the image for Minikube

The VM is ARM64. Docker and the official Python base image support ARM64. Build the image directly into Minikube:

```bash
minikube image build -t fastapi-k8s-demo:1.0 .
```

Verify:

```bash
minikube image ls | grep fastapi-k8s-demo
```

If the filter does not show it, inspect:

```bash
minikube image ls
```

This avoids pushing the training image to Docker Hub.

## 7. Create the FastAPI Deployment YAML

```bash
nano fastapi-deployment.yaml
```

Paste:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: fastapi-demo
spec:
  replicas: 1
  selector:
    matchLabels:
      app: fastapi-demo
  template:
    metadata:
      labels:
        app: fastapi-demo
    spec:
      containers:
        - name: fastapi-container
          image: fastapi-k8s-demo:1.0
          imagePullPolicy: Never
          ports:
            - containerPort: 8000
```

Apply:

```bash
kubectl apply -f fastapi-deployment.yaml
```

Check:

```bash
kubectl get deployments
kubectl get replicasets
kubectl get pods -o wide
```

Wait until the Pod is ready:

```bash
kubectl get pods -w
```

`imagePullPolicy: Never` tells Kubernetes to use the image already loaded into Minikube. If the image is not present, the Pod will fail to start.

## 8. Create the FastAPI Service YAML

```bash
nano fastapi-service.yaml
```

Paste:

```yaml
apiVersion: v1
kind: Service
metadata:
  name: fastapi-service
spec:
  type: ClusterIP
  selector:
    app: fastapi-demo
  ports:
    - name: http
      port: 80
      targetPort: 8000
      protocol: TCP
```

Apply and inspect:

```bash
kubectl apply -f fastapi-service.yaml
kubectl get services
kubectl describe service fastapi-service
```

Explanation:
- Service port `80` is the stable port exposed inside the cluster.
- `targetPort: 8000` forwards traffic to FastAPI.
- Selector `app: fastapi-demo` finds Pods with the matching label.
- ClusterIP makes the Service available inside the cluster.

## 9. Access FastAPI

Run and keep this command active:

```bash
kubectl port-forward service/fastapi-service 8080:80
```

Open another terminal in the same VM:

```bash
curl http://127.0.0.1:8080/
curl http://127.0.0.1:8080/health
```

Expected:

```text
Hello! My FastAPI application is running inside Kubernetes.
Application is healthy.
```

Open Swagger UI in the browser inside the VM:

```text
http://127.0.0.1:8080/docs
```

Use the `/` and `/health` endpoints from Swagger UI.

If the browser-based remote VM intercepts loopback requests, test using `curl` inside the VM first. Keep the port-forward command running while accessing the URL.

## 10. View FastAPI in the Dashboard

Keep the Dashboard running:

```bash
minikube dashboard
```

Navigate to:
- Workloads → Deployments: `fastapi-demo`.
- Workloads → Pods: FastAPI Pod.
- Service → Services: `fastapi-service`.

Select the Pod to inspect its status, events and logs.

# Part 7 – FastAPI and Kubernetes Practice Exercises

## Practical 1 – Check all resources

```bash
kubectl get all
kubectl get nodes
kubectl get pods -o wide
kubectl get deployments
kubectl get replicasets
kubectl get services
```

## Practical 2 – Read application logs

```bash
kubectl logs deployment/fastapi-demo
```

Or:

```bash
kubectl get pods
kubectl logs <POD-NAME>
```

## Practical 3 – Execute a command inside the container

```bash
kubectl exec deployment/fastapi-demo -- python -c "print('Hello from inside the FastAPI container')"
```

## Practical 4 – Scale FastAPI to three Pods

```bash
kubectl scale deployment fastapi-demo --replicas=3
kubectl get deployments
kubectl get pods -o wide
```

## Practical 5 – Demonstrate self-healing

```bash
kubectl get pods
kubectl delete pod <POD-NAME>
kubectl get pods -w
```

A replacement Pod should be created because the Deployment still requests three replicas.

## Practical 6 – Scale down

```bash
kubectl scale deployment fastapi-demo --replicas=1
kubectl get pods
```

## Practical 7 – Update the application

Edit `main.py` and change the home message. Build a new image tag:

```bash
minikube image build -t fastapi-k8s-demo:2.0 .
```

Update the Deployment:

```bash
kubectl set image deployment/fastapi-demo fastapi-container=fastapi-k8s-demo:2.0
kubectl rollout status deployment/fastapi-demo
kubectl rollout history deployment/fastapi-demo
```

Because the Deployment uses `imagePullPolicy: Never`, the new image must be built into Minikube before the update.

## Practical 8 – Roll back

```bash
kubectl rollout undo deployment/fastapi-demo
kubectl rollout status deployment/fastapi-demo
kubectl rollout history deployment/fastapi-demo
```

## Practical 9 – Create a namespace

```bash
kubectl create namespace training
kubectl create deployment namespace-demo --image=nginx -n training
kubectl get all -n training
```

Delete it:

```bash
kubectl delete namespace training
```

## Practical 10 – Inspect Service endpoints

```bash
kubectl get endpoints fastapi-service
kubectl describe service fastapi-service
kubectl get endpointslices
```

The Service selects matching Pods and forwards traffic to their target port.

## Practical 11 – View events

```bash
kubectl get events --sort-by=.metadata.creationTimestamp
```

## Practical 12 – Delete and recreate FastAPI resources

```bash
kubectl delete -f fastapi-service.yaml
kubectl delete -f fastapi-deployment.yaml

kubectl apply -f fastapi-deployment.yaml
kubectl apply -f fastapi-service.yaml
kubectl get all
```

# Part 8 – Optional Advanced Pod Exercises

## 1. Multi-container Pod

Create `multi-container-pod.yaml`:

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: multi-container-demo
spec:
  containers:
    - name: nginx
      image: nginx
    - name: redis
      image: redis
```

Apply and inspect:

```bash
kubectl apply -f multi-container-pod.yaml
kubectl get pods
kubectl describe pod multi-container-demo
kubectl logs multi-container-demo -c nginx
kubectl logs multi-container-demo -c redis
```

Both containers share the Pod network namespace. They can communicate through `localhost` using their respective ports.

Delete:

```bash
kubectl delete -f multi-container-pod.yaml
```

## 2. Init Container

Create `init-demo.yaml`:

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: init-demo
spec:
  initContainers:
    - name: setup-message
      image: busybox:1.36
      command: ["sh", "-c", "echo 'Initialization completed'"]
  containers:
    - name: main-nginx
      image: nginx
      ports:
        - containerPort: 80
```

Apply and inspect:

```bash
kubectl apply -f init-demo.yaml
kubectl get pods
kubectl describe pod init-demo
kubectl logs init-demo -c setup-message
kubectl logs init-demo -c main-nginx
```

Kubernetes runs the init container to completion before starting the main application container.

Delete:

```bash
kubectl delete -f init-demo.yaml
```

# Part 9 – Troubleshooting for This Ubuntu ARM64 VM

## 1. `Exec format error`

Cause: wrong CPU architecture binary.

Check:

```bash
uname -m
dpkg --print-architecture
file /usr/local/bin/kubectl
file /usr/local/bin/minikube
```

Expected architecture is ARM64/AArch64. Download `linux/arm64` binaries for this VM, not `linux/amd64`.

## 2. Dashboard reports `HOST_KUBECTL_PROXY` or `Exec format error`

The earlier Dashboard error occurred because Minikube attempted to execute an AMD64 kubectl binary on ARM64.

Remove the incorrect binary:

```bash
sudo rm -f /usr/local/bin/kubectl
```

Install the ARM64 kubectl using Part 2, section 5. Verify:

```bash
file /usr/local/bin/kubectl
kubectl version --client
```

Then retry:

```bash
minikube dashboard
```

The Dashboard add-on does not need to be re-enabled if it is already enabled.

## 3. Docker permission denied

```bash
sudo usermod -aG docker "$USER"
```

Log out and log back in, then:

```bash
groups
docker ps
```

## 4. Docker daemon not running

```bash
sudo systemctl enable --now docker
sudo systemctl status docker
```

## 5. FastAPI Pod shows ImagePullBackOff or ErrImageNeverPull

Check the image inside Minikube:

```bash
minikube image ls | grep fastapi-k8s-demo
```

If missing, go to the project directory and rebuild:

```bash
minikube image build -t fastapi-k8s-demo:1.0 .
```

Then:

```bash
kubectl rollout restart deployment/fastapi-demo
kubectl get pods
```

## 6. Pod is not Ready

```bash
kubectl describe pod <POD-NAME>
kubectl logs <POD-NAME>
kubectl get events --sort-by=.metadata.creationTimestamp
```

## 7. Service cannot reach the Pod

```bash
kubectl get pods --show-labels
kubectl describe service fastapi-service
kubectl get endpoints fastapi-service
```

Confirm:
- Pod label is `app=fastapi-demo`.
- Service selector is `app=fastapi-demo`.
- FastAPI listens on `0.0.0.0:8000`.
- Service target port is `8000`.

## 8. Port-forward cannot bind to 8080

Use another local port:

```bash
kubectl port-forward service/fastapi-service 8081:80
```

Test:

```bash
curl http://127.0.0.1:8081/
```

## 9. Hostname warning: `unable to resolve host master.example.com`

This warning appeared after the VM hostname was changed. It is separate from Kubernetes and ARM64.

Inspect:

```bash
hostname
cat /etc/hostname
cat /etc/hosts
getent hosts "$(hostname)"
```

If the actual hostname is `master.example.com`, make sure `/etc/hosts` has a local mapping, for example:

```text
127.0.1.1 master.example.com master
```

Use the actual hostname and avoid duplicate or incorrect entries. Hostname modification is not required for Minikube.

# Part 10 – Cleanup and Useful Command Sheet

## 1. Stop port forwarding

Press `Ctrl+C` in the terminal running `kubectl port-forward`.

## 2. Delete FastAPI and Nginx resources

From the relevant project directories:

```bash
kubectl delete -f fastapi-service.yaml --ignore-not-found
kubectl delete -f fastapi-deployment.yaml --ignore-not-found
kubectl delete deployment nginx-demo --ignore-not-found
kubectl delete service nginx-service --ignore-not-found
kubectl delete -f multi-container-pod.yaml --ignore-not-found
kubectl delete -f init-demo.yaml --ignore-not-found
kubectl delete namespace training --ignore-not-found
```

## 3. Stop or delete Minikube

Stop but keep the cluster:

```bash
minikube stop
```

Start it again later:

```bash
minikube start --driver=docker
```

Delete the cluster completely:

```bash
minikube delete
```

## 4. Quick command reference

```bash
# VM architecture
uname -m
dpkg --print-architecture

# Docker
docker --version
docker info
docker ps

# Minikube
minikube version
minikube start --driver=docker
minikube status
minikube stop

# Cluster
kubectl cluster-info
kubectl get nodes -o wide
kubectl get namespaces
kubectl get pods -A
kubectl get all

# Workloads
kubectl get deployments
kubectl get replicasets
kubectl get pods
kubectl describe pod <POD-NAME>
kubectl logs <POD-NAME>
kubectl exec deployment/fastapi-demo -- python -c "print('Hello')"

# Services and access
kubectl get services
kubectl describe service <SERVICE-NAME>
kubectl port-forward service/fastapi-service 8080:80

# Scaling and rollout
kubectl scale deployment fastapi-demo --replicas=3
kubectl rollout status deployment/fastapi-demo
kubectl rollout history deployment/fastapi-demo
kubectl rollout undo deployment/fastapi-demo

# Troubleshooting
kubectl get events --sort-by=.metadata.creationTimestamp
kubectl top nodes
kubectl top pods -A

# Dashboard
minikube addons enable dashboard
minikube dashboard
minikube dashboard --url
```

# Part 11 – Recommended Trainer Flow for This Exact VM

| Order | Topic | Activity |
|---|---|---|
| 1 | Docker and containers | Explain image and container |
| 2 | Ubuntu architecture | Verify `aarch64` and `arm64` |
| 3 | Docker verification | Run `docker ps` |
| 4 | kubectl | Install correct ARM64 binary and verify |
| 5 | Minikube | Start cluster using Docker driver |
| 6 | Cluster verification | Check node is Ready |
| 7 | Dashboard | Open GUI and inspect resources |
| 8 | Basic kubectl commands | Nodes, Pods, namespaces and events |
| 9 | Nginx | Deployment, Service and port-forward |
| 10 | FastAPI | Build image and deploy using YAML |
| 11 | Scaling | Increase replicas |
| 12 | Self-healing | Delete Pod and watch replacement |
| 13 | Rollout | Update image and roll back |
| 14 | Advanced Pods | Multi-container and Init Container |
| 15 | Cleanup | Delete resources and stop Minikube |

## Official documentation

- Ubuntu: https://ubuntu.com/
- Docker Engine: https://docs.docker.com/engine/
- Minikube start: https://minikube.sigs.k8s.io/docs/start/
- Minikube Docker driver: https://minikube.sigs.k8s.io/docs/drivers/docker/
- Minikube Dashboard: https://minikube.sigs.k8s.io/docs/handbook/dashboard/
- Minikube image build: https://minikube.sigs.k8s.io/docs/commands/image/
- Kubernetes kubectl: https://kubernetes.io/docs/reference/kubectl/
- FastAPI: https://fastapi.tiangolo.com/
