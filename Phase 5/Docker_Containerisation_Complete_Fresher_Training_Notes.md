# Docker & Containerisation – Complete Fresher-Level Training Notes

**Reference PPTs:** 1. Docker & Containerisation Fundamentals; 2. Docker Architecture, Images and Containers; 3. Building and Running Docker Applications; 4. Docker Networking and Storage; 5. Docker Compose.  
**Reference:** Docker Commands Learner Handbook.  
**Audience:** Freshers | **Examples:** Python and FastAPI | **Environment:** Docker Desktop on Windows or Docker Engine on Linux.

## 3. Learning objectives and roadmap

The five stages in this module are:

1. Containerisation fundamentals.
2. Docker architecture, images and containers.
3. Build and run applications.
4. Networking and storage.
5. Docker Compose.

## Learning outcome

By the end, participants should be able to explain containerisation, distinguish images from containers, build and run a FastAPI image, connect containers, preserve data, and start multiple services with Docker Compose.

## Running example

We will package a small Employee API, run it in Docker, and later run it alongside a database service.

---

1. What is Virtualization?
Virtualization is a technology that allows us to create multiple virtual computers (Virtual Machines) on a single physical computer.

Each Virtual Machine (VM) behaves like an independent computer with its own:
- Operating System (OS).
- CPU and memory allocation.
- Storage.
- Applications and dependencies.
- Network configuration.
A software layer called a Hypervisor manages and runs these virtual machines.
Simple Example
Suppose we have one physical server with 32 GB RAM and 8 CPU cores.

Using virtualization, we can create:
Virtual Machine	Operating System	RAM
VM 1	Ubuntu Linux	8 GB
VM 2	Windows Server	8 GB
VM 3	Ubuntu Linux	8 GB

All three virtual machines run on the same physical server but operate independently.
Virtualization Architecture
       Physical Computer / Server
       (CPU, RAM, Storage)
                 |
                 v
             Hypervisor
          /      |      \
         v       v       v
       VM 1     VM 2    VM 3
         |       |       |
       Ubuntu  Windows  Ubuntu
         |       |       |
       Apps    Apps     Apps


What is a Hypervisor?
A Hypervisor is software that creates, manages and runs virtual machines.

Examples:
- VMware ESXi
- Oracle VirtualBox
- Microsoft Hyper-V
- KVM
- 

# Section 1 – Containerisation Fundamentals
*Reference: 1.Docker_Containerisation Fundamentals.pptx*

## 1. Docker and Containerisation

**Containerisation** packages an application with the user-space runtime and dependencies it needs. The package is called an image. A container is an instance created from that image.

Example: A FastAPI app works on a developer's laptop but fails on the test server because Python versions or packages differ. Packaging the app and dependencies in an image makes the runtime environment more consistent.

```text
Application + Python runtime + libraries
                  |
                  v
             Docker image
                  |
                  v
           Running container
```

Trainer explanation: “Instead of asking every machine to install Python and packages manually, we package the environment and run it through Docker.”

## 2. “It works on my machine!” – the deployment problem

Traditional manual deployment can fail because of:
- Dependency mismatch: Python or library versions differ.
- Configuration drift: environment settings differ.
- Repeated setup: teams repeat installation steps.
- Release inconsistency: the tested environment differs from production.

Example: FastAPI is installed locally, but Uvicorn is missing on the test server. The API cannot start.

**Discussion:** Why might the same application work on one machine and fail on another?  
**Answer:** Runtime, libraries, configuration or setup steps may differ.



## 4. What is containerisation?

Containerisation packages application code and user-space dependencies into a portable image.

| Term | Meaning | Analogy |
|---|---|---|
| Image | Read-only application package/template | Recipe |
| Container | Instance created from an image | Prepared dish |
| Registry | Stores and distributes images | Recipe library |
| Dockerfile | Instructions to build an image | Recipe instructions |

An image is not a running application. A container is created from an image.

## 5. Containers vs. virtual machines

A virtual machine runs a guest operating system on virtualised hardware. A container runs an isolated application process using the host OS kernel.

| Feature | Virtual machine | Container |
|---|---|---|
| OS | Guest OS per VM | Shares host kernel |
| Packaging | OS plus application | Application and user-space dependencies |
| Typical footprint | Often larger | Often smaller |
| Startup | Often slower | Often faster |
| Isolation | Virtualised hardware/OS boundary | Process and resource isolation |

Analogy: A VM is like a separate house with its own utilities; containers are like separate apartments sharing some underlying building infrastructure.

**Important:** Containers are isolated but are not identical to VMs. Apply security controls and use trusted images.

## 6. Docker benefits and use cases

Benefits:
- Consistent environments.
- Repeatable deployment.
- Easier sharing of application packages.
- Isolation between application processes.
- Supports automation and scaling.

Use cases:
- FastAPI/Django backend.
- React frontend.
- MySQL or MongoDB for local development.
- Background workers and microservices.
- CI/CD build and test environments.

---

# Section 2 – Docker Architecture, Images and Containers
*Reference: 2.Docker_Architecture Images and Containers.pptx*

## 7. What is Docker?

Docker is a platform and set of tools to build, share and run containerised applications.

```text
Source code -> Build image -> Share image -> Pull image -> Run container
```

Example: Build an Employee API image and let a colleague run the same image on another compatible Docker host.

## 8. Docker architecture

Main components:

- **Docker Client:** CLI used by the developer.
- **Docker API:** Interface used by the client to communicate with the engine.
- **Docker daemon (`dockerd`):** Manages images, containers, networks and volumes.
- **Docker Engine:** Core engine that builds and runs containers.
- **Registry:** Stores and distributes images, e.g. Docker Hub.

```text
Developer -> Docker CLI -> Docker API -> Docker Engine / daemon
                                      |-- Images
                                      |-- Containers
                                      |-- Networks
                                      |-- Volumes

Docker Hub <----------- pull / push -----------> Docker Engine
```

When we run `docker run nginx:alpine`, the engine checks for the image locally, pulls it if necessary, creates a container and starts its process.

## 9. Docker Engine vs. Docker Desktop

| Docker Engine | Docker Desktop |
|---|---|
| Core container engine | Desktop app for local development |
| Commonly installed directly on Linux servers | Common on Windows and macOS |
| Includes daemon and APIs | Includes engine integration, CLI, dashboard and developer features |

On Windows, Docker Desktop commonly uses WSL 2 to run Linux containers. A Linux server can run Docker Engine directly; Docker Desktop is not required there.

## 10. What is a Docker image?

An image is a reusable, read-only template used to create containers. It may contain base user-space files, Python runtime, libraries, application code and startup configuration.

Practical 1 – Running the First Docker Image (Hello World)
Objective
Understand how to download and run an existing Docker image.
Step 1: Verify Docker installation
Open the terminal or PowerShell and execute:
docker --version
docker info


Step 2: Run the Hello World image
docker run hello-world


What happens internally?
1. Docker checks whether the hello-world image is available locally.
2. If it is not available, Docker downloads it from Docker Hub.
3. Docker creates a container from the image.
4. The container executes a small program.
5. The program displays a success message and exits.
Step 3: Verify downloaded image
docker images


You should see the hello-world image in the list.
Step 4: Check containers
docker ps
docker ps -a


Important observation:
- docker ps displays running containers.
- docker ps -a displays all containers, including stopped containers.
- The Hello World container exits after displaying its message because its task is completed.
Expected output
Hello from Docker!
This message shows that your installation appears to be working correctly.


Trainer explanation: We did not write any application code or Dockerfile. We simply downloaded an existing image and ran it.

Practical 2 – Running a Base Operating System Image
Objective
Understand how to run an operating system image and access its terminal through Docker.

For this example, we will use Ubuntu.
Step 1: Download Ubuntu image
docker pull ubuntu:24.04


Here:
- ubuntu – Image name.
- 24.04 – Image tag/version.
Step 2: Verify the image
docker images


Step 3: Create and run an Ubuntu container
docker run -it --name ubuntu-lab ubuntu:24.04 bash


Explanation:
Option	Meaning
docker run	Create and start a container
-i	Keep standard input open
-t	Allocate a terminal
--name	Assign a container name
ubuntu:24.04	Base image
bash	Start Bash terminal

Step 4: Execute Linux commands inside the container
After running the command, you will enter the Ubuntu terminal.

Try these commands:
pwd
ls
whoami
cat /etc/os-release
uname -a


Install a simple utility:
apt update
apt install -y curl
curl --version


Step 5: Exit the container
exit


This exits the terminal and stops the container because its main process was the interactive Bash shell.
Step 6: Start the same container again
docker start -ai ubuntu-lab


You can enter the same container again.
Step 7: Stop and remove the container
docker stop ubuntu-lab
docker rm ubuntu-lab


Trainer explanation:

We have downloaded an Ubuntu base image and created a container from it. We can access its Linux terminal and execute commands without installing a separate Ubuntu operating system on our computer.

Important concept: A base image provides the foundation for building our own application images.

Practical 3 – Creating a Custom Docker Image to Run a Python Program
Objective
Understand how to create our own Docker image using a Dockerfile and execute a Python application inside a container.
Step 1: Create a project folder
Create a folder named python-docker-demo.

Project structure:
python-docker-demo/
    |
    |--- main.py
    |
    |--- Dockerfile


Step 2: Create a Python program
Create main.py:
print("Hello from Python Docker Container!")name = "Akash"print("Welcome", name)a = 10b = 20result = a + bprint("Addition Result:", result)



Step 3: Create a Dockerfile
Create a file named exactly Dockerfile (without an extension).
# Select Python base image
FROM python:3.12-slim

# Set working directory
WORKDIR /app

# Copy Python program into container
COPY main.py .

# Execute Python program
CMD ["python", "main.py"]


Step 4: Understand the Dockerfile
Instruction	Explanation
FROM	Selects the base image
WORKDIR	Sets the working directory inside the container
COPY	Copies application files into the image
CMD	Defines the default command when the container starts

Architecture:
        Python Base Image
        python:3.12-slim
                |
                v
           Dockerfile
                |
                v
          Custom Image
       python-demo:1.0
                |
                v
          Docker Container
                |
                v
             main.py
                |
                v
          Python Output


Step 5: Build the custom Docker image
Open the terminal inside the python-docker-demo folder.

Execute:
docker build -t python-demo:1.0 .


Explanation:
- docker build – Builds an image.
- -t – Assigns a name and tag.
- python-demo – Custom image name.
- 1.0 – Image version.
- . – Current directory is the build context.
Step 6: Verify the custom image
docker images


You should see:
REPOSITORY       TAG
python-demo      1.0


Step 7: Run the custom container
docker run --name python-container python-demo:1.0


Expected output
Hello from Python Docker Container!
Welcome Akash
Addition Result: 30


Step 8: Check container status
docker ps
docker ps -a


The container will be in the exited state because the Python program completed execution.
Step 9: Run the same image again
docker run --name python-container-2 python-demo:1.0


Notice that we are using the same image to create another container.

Important observation: One Docker image can create multiple containers.

Comparison of the Three Practicals
Practical	Image	What we learn
1	hello-world	Download and run an existing image
2	ubuntu:24.04	Run a base OS image and access its terminal
3	python-demo:1.0	Build a custom image and run our own program

Example image: `nginx:alpine`.

One image can create multiple containers.

## 11. Image names and tags

Example:

```text
docker.io/library/nginx:alpine
```

| Part | Meaning |
|---|---|
| `docker.io` | Registry |
| `library` | Official image namespace |
| `nginx` | Repository |
| `alpine` | Tag / variant |

Commands:

```bash
docker pull nginx:alpine
docker images
```

Tags can change over time. Use trusted images and select versions deliberately. A digest can identify exact image content.

## 12. What is a container?

A container is an instance of an image with its own configuration, runtime state and writable layer.

```text
             nginx:alpine image
                /       \
               v         v
            web-a      web-b
           running    running
         writable A  writable B
```

Two containers can use the same image while keeping separate writable layers.

## 13. Image vs. container vs. registry

| Concept | Responsibility | Example |
|---|---|---|
| Image | Application package | `nginx:alpine` |
| Container | Instance created from image | `web-demo` |
| Registry | Stores images | Docker Hub |

A registry stores images, not running containers.

## 14. Docker Hub

Docker Hub is a hosted registry for discovering and distributing images.

```bash
docker pull nginx:alpine
docker images
```

Typical workflow: build and tag an image, push it to a registry, then another host pulls and runs it. Pushing normally requires authentication and repository permission.

Use trusted publishers; do not blindly run unknown images.

## 15. Docker image layers

Images are built from reusable filesystem layers. If images use identical layers, Docker can reuse content rather than downloading/storing the same content again.

Benefits include faster builds when cache is available and reduced repeated downloads.

## 16. Read-only image vs. writable container layer

Image layers are read-only. A container adds a writable layer for its changes.

- Stopping a container retains its writable layer.
- Starting it again uses that same layer.
- Removing the container removes its writable layer.
- A volume can preserve data independently.

Demonstration:

```bash
docker run -d --name test-web nginx:alpine
docker exec test-web sh -c "echo hello > /tmp/demo.txt"
docker stop test-web
docker start test-web
docker exec test-web cat /tmp/demo.txt
```

The file remains after stop/start. Removing the container removes this writable-layer file.

## 17. Container lifecycle

```text
Created --docker start--> Running --docker stop--> Stopped
   ^                                                |
   |---------------- docker start -----------------|
Stopped --docker rm--> Removed
```

| Command | Meaning |
|---|---|
| `docker create` | Create without starting |
| `docker start` | Start an existing container |
| `docker run` | Create and start a new container |
| `docker stop` | Stop a running container |
| `docker restart` | Restart a container |
| `docker rm` | Remove a stopped container |

## 18. Essential Docker commands

Check installation and engine:

```bash
docker --version
docker version
docker info
docker run hello-world
```

Images:

```bash
docker pull nginx:alpine
docker images
docker image inspect nginx:alpine
docker tag nginx:alpine myweb:1.0
docker rmi myweb:1.0
```

Containers:

```bash
docker ps
docker ps -a
docker logs web-demo
docker stop web-demo
docker start web-demo
docker restart web-demo
docker rm web-demo
```

Common options:

| Option | Meaning |
|---|---|
| `-d` | Run in background |
| `-it` | Interactive terminal |
| `--name` | Assign container name |
| `-p` | Publish/map host port to container port |
| `--rm` | Remove container automatically when it exits |

## 19. Port mapping

A container port is not automatically available to the host browser. Publish it:

```bash
docker run -d --name web-demo -p 127.0.0.1:8080:80 nginx:alpine
```

```text
Browser: localhost:8080
       |
Host port 8080
       |
Container port 80
       |
Nginx
```

- `8080` = host port.
- `80` = container port.
- `127.0.0.1` = bind only to local machine.

Open `http://localhost:8080`.

`EXPOSE` in a Dockerfile does not publish a port. Use `-p` or Compose `ports`.

## 20. What happens during docker run?

For this command:

```bash
docker run -d --name web-demo -p 127.0.0.1:8080:80 nginx:alpine
```

Docker checks for the image, pulls it if needed, creates a container, applies its configuration and starts the main process.

## 21. Troubleshooting containers

Use this order:

```bash
docker ps -a
docker logs web-demo
docker inspect web-demo
```

1. Check status: running or exited?
2. Check logs: what did the application report?
3. Check configuration: state, ports and settings.

If port 8080 is already occupied, use another available host port:

```bash
docker run -d --name web-demo2 -p 127.0.0.1:8081:80 nginx:alpine
```

## 22. Practical 1 – Run Nginx

Goal: Run a web server without writing application code.

```bash
docker pull nginx:alpine
docker run -d --name web-demo -p 127.0.0.1:8080:80 nginx:alpine
docker ps
docker logs web-demo
```

Open `http://localhost:8080`. Expected: Nginx welcome page.

Cleanup:

```bash
docker stop web-demo
docker rm web-demo
```

Questions:
- Did we write an Nginx Dockerfile? No.
- What is `nginx:alpine`? An image reference.
- What is `web-demo`? Container name.
- Why use `-p`? To publish the container port to the host.

---

# Section 3 – Building and Running Docker Applications
*Reference: 3.Building and Running Docker Applications.pptx*

## 23. From source code to a running API

We will build a Docker image for FastAPI.

```text
Project files -> docker build -> fastapi-demo:1.0 image
             -> docker run -> FastAPI container
             -> Browser / Postman at localhost:8000
```

## 24. What is a Dockerfile?

A Dockerfile is a text file containing instructions used to build an image. It is the recipe; the image is the build result.

Example:

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY main.py .
```

## 25. Dockerfile build-time instructions

| Instruction | Meaning | Example |
|---|---|---|
| `FROM` | Select base image | `FROM python:3.12-slim` |
| `WORKDIR` | Set working directory | `WORKDIR /app` |
| `COPY` | Copy files from build context | `COPY main.py .` |
| `RUN` | Execute during image build | `RUN pip install ...` |

`RUN` executes while the image is built, not every time a container starts.

## 26. Dockerfile runtime instructions

| Instruction | Meaning |
|---|---|
| `EXPOSE` | Documents intended container port |
| `CMD` | Default command/arguments when container starts |
| `ENTRYPOINT` | Configures executable to run |

Example:

```dockerfile
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

Uvicorn listens on `0.0.0.0` inside the container so published-port traffic can reach it. Listening only on `127.0.0.1` inside the container prevents normal external container access.

## 27. Build time vs. runtime

| Build time | Runtime |
|---|---|
| `docker build` | `docker run` |
| Reads Dockerfile | Starts application process |
| Copies files and installs packages | Serves HTTP requests |
| Produces image | Produces running container |

## 28. Create a minimal FastAPI project

Folder structure:

```text
fastapi-demo/
    main.py
    requirements.txt
    Dockerfile
    .dockerignore
```

`main.py`:

```python
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Hello Docker"}

@app.get("/employees/101")
def get_employee():
    return {
        "id": 101,
        "name": "Asha",
        "department": "Engineering"
    }
```

`requirements.txt`:

```text
fastapi
uvicorn
```

Optional local test:

```bash
python -m pip install -r requirements.txt
uvicorn main:app --reload
```

Open `http://127.0.0.1:8000/docs`. Stop the local server before using the same host port for Docker.

## 29. Complete FastAPI Dockerfile

Create a file named exactly `Dockerfile`:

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
1. `FROM`: Python base image.
2. `WORKDIR`: Set `/app`.
3. `COPY requirements.txt .`: Copy dependency list.
4. `RUN`: Install dependencies.
5. `COPY main.py .`: Copy source code.
6. `EXPOSE`: Document port 8000.
7. `CMD`: Start Uvicorn.

## 30. How Docker builds the image

Docker uses the Dockerfile and files in the build context. The output is an image, not a running API.

From the `fastapi-demo` folder:

```bash
docker build -t fastapi-demo:1.0 .
docker images
```

Meaning:
- `docker build`: Build image.
- `-t`: Assign name and tag.
- `fastapi-demo`: Image name.
- `1.0`: Tag.
- `.`: Current directory is build context.

## 31. Docker build cache

Docker may reuse results from unchanged build steps. We copy `requirements.txt` and install dependencies before copying `main.py`. If only `main.py` changes, the dependency layer may be reused when cache is valid.

This can reduce rebuild time. Cache reuse depends on inputs and cache availability.

## 32. Keep the build context clean

Create `.dockerignore`:

```text
.venv/
__pycache__/
.git/
.env
*.pyc
```

This excludes unnecessary local files from the build context.

Never copy passwords or API keys into an image. `.dockerignore` helps prevent accidental inclusion but is not a complete secrets-management solution.

## 33. Build and tag the image

From the project folder:

```bash
docker build -t fastapi-demo:1.0 .
docker images
```

Expected: `fastapi-demo` with tag `1.0`.

## 34. Run the FastAPI container

Linux/macOS shell:

```bash
docker run -d --name api-demo -p 127.0.0.1:8000:8000 fastapi-demo:1.0
```

Windows PowerShell (one line):

```powershell
docker run -d --name api-demo -p 127.0.0.1:8000:8000 fastapi-demo:1.0
```

- `-d`: Background mode.
- `--name`: Container name.
- `-p`: Host port 8000 to container port 8000.
- Last value: Image to run.

## 35. Verify the FastAPI application

```bash
docker ps
docker logs api-demo
```

Open:

```text
http://localhost:8000
http://localhost:8000/employees/101
http://localhost:8000/docs
```

Expected root response:

```json
{"message": "Hello Docker"}
```

Expected employee response:

```json
{
  "id": 101,
  "name": "Asha",
  "department": "Engineering"
}
```

## 36. Update and rebuild the application

Changing `main.py` on the host does not automatically update the source already copied into an existing image.

After editing `main.py`:

```bash
docker build -t fastapi-demo:1.1 .
docker stop api-demo
docker rm api-demo
docker run -d --name api-demo -p 127.0.0.1:8000:8000 fastapi-demo:1.1
```

A new image does not replace the image used by an existing container. Create a new container from the updated image.

---

# Section 4 – Docker Networking and Storage
*Reference: 4.Docker Networking and Storage.pptx*

## 37. Why networking and storage matter

Applications often contain a frontend, backend, database, cache or message broker.

- Networking allows components to communicate.
- Storage preserves data beyond a container's lifecycle.

## 38. Docker networking architecture

```text
Host browser: localhost:8080
          |
      Host port 8080
          |
Docker host / user-defined bridge: lab-net
          |
       +--+------+
       |         |
       v         v
      web      client
    Nginx :80  BusyBox
                 |
        HTTP request to http://web
```

The browser uses a published host port. A client container uses Docker DNS on the shared network.

## 39. Network drivers: bridge, host and none

| Driver | Meaning | Typical use |
|---|---|---|
| Bridge | Separate container network | Local multi-container applications |
| Host | Uses host network namespace | Specific networking scenarios |
| None | No normal external networking | Isolated workloads |

Host networking availability and behavior differ by platform. For the beginner practical, use a user-defined bridge.

## 40. Default bridge vs. user-defined bridge

| Default bridge | User-defined bridge |
|---|---|
| Docker's default bridge | Created for an application/lab |
| Containers can communicate by IP | Containers can resolve each other by name |
| Less convenient service discovery | Easier service discovery and grouping |

Prefer service/container names instead of hard-coded IP addresses.

## 41. Container-to-container HTTP

Inside a container, `localhost` means that same container.

- `localhost` inside `client` means the client container.
- It does not mean `web`.

On a user-defined bridge, a client can use the web container name:

```bash
docker run --rm --network lab-net busybox wget -qO- http://web
```

Requirements: network exists, a reachable container is named `web`, Nginx listens on port 80, and both containers share the network.

## 42. Create and inspect a network

```bash
docker network create lab-net
docker network ls
docker network inspect lab-net
```

Create the network before attaching containers. Inspect shows driver, network name and connected containers.

## 43. Practical – Connect two containers

Step 1:

```bash
docker network create lab-net
```

Step 2:

```bash
docker run -d --name web --network lab-net -p 127.0.0.1:8080:80 nginx:alpine
```

Step 3:

```bash
docker run --rm --network lab-net busybox wget -qO- http://web
```

Expected: Nginx HTML appears in the terminal.

Step 4: Open `http://localhost:8080`.

Step 5 – Cleanup:

```bash
docker stop web
docker rm web
docker network rm lab-net
```

## 44. Why container data needs persistence

A container's writable layer belongs to that container.

- Stop: writable layer remains.
- Start again: same layer is used.
- Remove: writable layer is removed.

Example: If a database writes customer records only inside its container layer, removing the container can remove those records. Use a volume or external storage for data that must persist.

## 45. Volumes and bind mounts

**Named volume:** Storage managed by Docker; useful for application data.

**Bind mount:** Maps a specific host directory or file into the container; useful for local development.

| Named volume | Bind mount |
|---|---|
| Managed by Docker | Points to a host path |
| Good for persistent application data | Good for direct host file access |
| Example `lab-data:/data` | Example `./app-data:/data` |

## 46. Practical – Persist a file using a named volume

Create a volume:

```bash
docker volume create lab-data
```

Write a file from the first container:

```bash
docker run --name data-one -v lab-data:/data busybox sh -c "echo DockerTraining > /data/message.txt"
```

Remove the first container:

```bash
docker rm data-one
```

Read the same file from a second container:

```bash
docker run --rm -v lab-data:/data busybox cat /data/message.txt
```

Expected:

```text
DockerTraining
```

Inspect and clean up:

```bash
docker volume ls
docker volume inspect lab-data
docker volume rm lab-data
```

Only remove the volume when its data is no longer needed.

---

# Section 5 – Docker Compose
*Reference: 5.Docker Compose.pptx*

## 47. What is Docker Compose?

Docker Compose defines and runs multi-container applications.

Example application:
- FastAPI backend.
- MySQL database.
- React frontend.

Instead of starting each container manually, describe the services in a YAML file and manage them as one project.

## 48. Why Compose?

Without Compose:
1. Create a network.
2. Start database container.
3. Start backend container.
4. Configure settings.
5. Repeat for other developers.

With Compose, describe the services in `compose.yaml` and start them together:

```bash
docker compose up -d
```

Compose is useful for local development and testing. It does not replace Docker Engine.

## 49. Docker CLI vs. Docker Compose

| Docker CLI individually | Docker Compose |
|---|---|
| Start each container separately | Define multiple services in YAML |
| Manage each container separately | Manage services as a project |
| More manual setup | Repeatable configuration |

Compose v2 uses:

```bash
docker compose
```

This is the preferred syntax rather than the older standalone `docker-compose` command.

## 50. Multi-container architecture

The slide example has:
- `web`: Nginx server.
- `client`: BusyBox test client.
- Both services share the default Compose network.

The browser accesses `localhost:8080`. The client accesses the web service using `http://web`.

## 51. Understanding compose.yaml

Create `compose.yaml`:

```yaml
services:
  web:
    image: nginx:alpine
    ports:
      - "127.0.0.1:8080:80"

  client:
    image: busybox
    command: sleep 3600
```

Explanation:
- `services`: Application components.
- `web`: First service.
- `image`: Image used for the container.
- `ports`: Host-to-container port mapping.
- `client`: Second service.
- `command`: Keeps BusyBox running for one hour for the lab.

YAML rules: use spaces, not tabs; indentation matters; save as `compose.yaml`; select an unused host port.

## 52. Services, networks and volumes

- **Services:** Containers that make up the application, e.g. `web`, `api`, `database`.
- **Networks:** Connect services. Compose creates a default network if one is not specified. Services can reach one another by service name.
- **Volumes:** Preserve data independently of an individual container.

## 53. Essential Compose commands

Run commands from the folder containing `compose.yaml`.

Validate:

```bash
docker compose config
```

Start in background:

```bash
docker compose up -d
```

List services:

```bash
docker compose ps
```

View logs:

```bash
docker compose logs
docker compose logs web
```

Stop:

```bash
docker compose stop
```

Remove project containers and network:

```bash
docker compose down
```

## 54. Compose lifecycle

```text
Create compose.yaml
       |
       v
Validate: docker compose config
       |
       v
Start: docker compose up -d
       |
       v
Inspect: ps / logs
       |
       v
Stop or clean: stop / down
```

After editing the YAML, run `docker compose up -d` again to apply changes.

| Command | Result |
|---|---|
| `stop` | Stops containers but keeps them |
| `start` | Starts existing stopped containers |
| `down` | Removes project containers and network |
| `down -v` | Also removes named volumes declared by the project; use carefully |

Images generally remain after `down`.

## 55. Practical – Run a multi-container application

Create folder `compose-lab/` and add `compose.yaml`:

```yaml
services:
  web:
    image: nginx:alpine
    ports:
      - "127.0.0.1:8080:80"

  client:
    image: busybox
    command: sleep 3600
```

Run:

```bash
docker compose config
docker compose up -d
docker compose ps
```

Expected: two running services, `web` and `client`.

Open `http://localhost:8080`. Expected: Nginx welcome page.

## 56. Verify container communication

Run an HTTP request from client to web:

```bash
docker compose exec client wget -qO- http://web
```

Expected: Nginx HTML.

Why it works:
- Compose creates a default network.
- Both services join it.
- Compose DNS resolves `web` to the web service container.
- No fixed IP is required.

Inside `client`, `localhost` refers to `client`, not `web`.

## 57. Stop and clean up

```bash
docker compose stop
docker compose start
docker compose down
docker compose ps
```

- `stop`: stops services but retains containers.
- `start`: restarts stopped containers.
- `down`: removes project containers and network.
- Images remain.
- Named volumes normally remain after `down`.

Avoid `docker compose down -v` unless you intentionally want to delete the project's named volumes and data.

## 58. Knowledge check

1. Which file defines Compose services?  
   **Answer:** `compose.yaml` (Compose also recognizes other supported Compose file names).

2. How does a client reach web without a fixed IP?  
   **Answer:** Service-name DNS on the shared Compose network; use `http://web`.

3. Difference between `stop` and `down`?  
   **Answer:** `stop` retains stopped containers; `down` removes project containers and network.

---

# End-to-End Practical – FastAPI and MySQL with Compose

This combines concepts from all five presentations. This starter lab demonstrates two services and environment configuration. The API example below does not yet connect to MySQL; that can be a follow-on database integration exercise.

## Step 1 – Project structure

```text
employee-compose/
    main.py
    requirements.txt
    Dockerfile
    compose.yaml
```

## Step 2 – main.py

```python
import os
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Employee API running in Docker"}

@app.get("/config")
def config():
    return {
        "database_host": os.getenv("DB_HOST", "not-configured"),
        "database_name": os.getenv("DB_NAME", "not-configured")
    }

@app.get("/employees/101")
def get_employee():
    return {
        "id": 101,
        "name": "Asha",
        "department": "Engineering"
    }
```

## Step 3 – requirements.txt

```text
fastapi
uvicorn
```

## Step 4 – Dockerfile

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY main.py .
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## Step 5 – compose.yaml

```yaml
services:
  api:
    build: .
    ports:
      - "127.0.0.1:8000:8000"
    environment:
      DB_HOST: db
      DB_NAME: employee_db
    depends_on:
      - db

  db:
    image: mysql:8.4
    environment:
      MYSQL_ROOT_PASSWORD: training-root-password
      MYSQL_DATABASE: employee_db
    volumes:
      - mysql-data:/var/lib/mysql

volumes:
  mysql-data:
```

Explanation:
- `api`: FastAPI service built from the current directory.
- `build: .`: Build image using the Dockerfile in this folder.
- `ports`: Publish API port 8000 locally.
- `environment`: Pass configuration to the API container.
- `db`: MySQL service.
- `MYSQL_DATABASE`: Requests initial database creation.
- `volumes`: Persists MySQL data outside the database container.
- `depends_on`: Controls start order, but does not guarantee MySQL is ready to accept connections.

**Security:** The sample password is only for a disposable local classroom lab. Do not use it in production. Use secrets management and stronger credentials in real deployments.

## Step 6 – Start services

```bash
docker compose config
docker compose up -d
```

## Step 7 – Verify

```bash
docker compose ps
docker compose logs api
docker compose logs db
```

Open:

```text
http://localhost:8000
http://localhost:8000/employees/101
http://localhost:8000/config
http://localhost:8000/docs
```

Expected `/config`:

```json
{
  "database_host": "db",
  "database_name": "employee_db"
}
```

The API receives `db` as the hostname because it is the Compose service name on the shared network.

## Step 8 – Cleanup

```bash
docker compose stop
docker compose down
```

To also delete the lab database volume and its data:

```bash
docker compose down -v
```

Only run the last command when participants intentionally want to reset the database.

---

# Docker Command Quick Reference

| Task | Command |
|---|---|
| Docker version | `docker --version` |
| Engine info | `docker info` |
| Test Docker | `docker run hello-world` |
| Download image | `docker pull nginx:alpine` |
| List images | `docker images` |
| Build image | `docker build -t app:1.0 .` |
| List running containers | `docker ps` |
| List all containers | `docker ps -a` |
| Run container | `docker run -d --name web -p 8080:80 nginx:alpine` |
| View logs | `docker logs web` |
| Open shell | `docker exec -it web sh` |
| Stop container | `docker stop web` |
| Remove container | `docker rm web` |
| Create network | `docker network create lab-net` |
| List networks | `docker network ls` |
| Create volume | `docker volume create lab-data` |
| List volumes | `docker volume ls` |
| Validate Compose | `docker compose config` |
| Start Compose | `docker compose up -d` |
| List Compose services | `docker compose ps` |
| View Compose logs | `docker compose logs` |
| Stop Compose | `docker compose stop` |
| Remove Compose resources | `docker compose down` |

# Common Errors and Troubleshooting

## Docker daemon is not running
Start Docker Desktop on Windows, wait until it is ready, or check Docker Engine service status on Linux.

## Port is already allocated
Choose another host port:

```bash
docker run -d --name api-demo -p 127.0.0.1:8001:8000 fastapi-demo:1.0
```

Then browse to `http://localhost:8001`.

## Container exits immediately
Check:

```bash
docker ps -a
docker logs <container-name>
```

A container stops when its main process exits or fails.

## FastAPI works locally but not through Docker
Check:
- Uvicorn listens on `0.0.0.0`.
- Container port is correct.
- Host-to-container port mapping is correct.
- Logs show no startup error.

## Client cannot reach another container
Check both containers share a network, use the service/container name rather than `localhost`, and verify the target service is listening on the expected port.

## Database data disappears
Check whether the database uses a named volume or bind mount. Data written only to the container writable layer is not durable after container removal.

## Compose YAML error
Check indentation, service names under `services:`, file name and validate:

```bash
docker compose config
```

# Trainer Knowledge Check – Questions and Answers

1. **What is an image?** A reusable read-only template used to create containers.
2. **What is a container?** An instance created from an image.
3. **What is Docker Hub?** A registry for storing and distributing images.
4. **What does `docker pull` do?** Downloads an image from a registry.
5. **What does `docker run` do?** Creates and starts a container.
6. **What does `-d` mean?** Detached/background mode.
7. **What does `-p 8080:80` mean?** Map host port 8080 to container port 80.
8. **What is a Dockerfile?** Instructions to build an image.
9. **Does `EXPOSE` publish a port?** No; use `-p` or Compose `ports`.
10. **What is a Docker volume?** Docker-managed storage that can persist beyond a container's lifecycle.
11. **What is a bind mount?** A mapping from a host path into a container.
12. **Why use a user-defined bridge?** Containers can communicate and resolve one another by name.
13. **What is Docker Compose?** A tool to define and run multi-container applications with YAML.
14. **What does `docker compose up -d` do?** Creates/starts project services in the background.
15. **Difference between Compose `stop` and `down`?** `stop` retains stopped containers; `down` removes project containers and network.

# Suggested Trainer Delivery Plan

| Session | Topics | Suggested time |
|---|---|---:|
| 1 | Containerisation, deployment problems, containers vs VMs | 30 min |
| 2 | Docker architecture, images, containers, Docker Hub and commands | 45 min |
| 3 | Dockerfile and FastAPI image build/run practical | 45 min |
| 4 | Networking and storage practicals | 40 min |
| 5 | Docker Compose and multi-container practical | 40 min |
| 6 | Knowledge check and troubleshooting | 20 min |

Suggested total: approximately 3 hours 40 minutes. Adjust for participant questions and installation readiness.

# Official References

- Docker getting started: https://docs.docker.com/get-started/
- Docker overview: https://docs.docker.com/get-started/docker-overview/
- What is a container?: https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/
- What is an image?: https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/
- Docker networking: https://docs.docker.com/engine/network/
- Docker storage: https://docs.docker.com/engine/storage/
- Dockerfile reference: https://docs.docker.com/reference/dockerfile/
- Docker Compose: https://docs.docker.com/compose/
- Compose networking: https://docs.docker.com/compose/networking/
- FastAPI documentation: https://fastapi.tiangolo.com/

## Final takeaway

**Docker packages an application and its dependencies. An image is the package, a container is its running instance, networking enables communication, volumes preserve data, and Compose manages multiple services together.**
