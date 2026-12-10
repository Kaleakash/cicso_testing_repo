# AWS Training Notes for Freshers
## AWS Core Services + EC2, RDS and S3
### Beginner-friendly guide for participants with Python and FastAPI background

> **Training approach:** Learn each AWS service by comparing it with something already familiar from Python/FastAPI development. The running example is a small E-Commerce Product API.

---

# 1. Training scenario and learning objectives

Imagine that we developed a FastAPI application on our laptop:

```python
from fastapi import FastAPI

app = FastAPI()

products = [
    {"id": 1, "name": "Keyboard", "price": 1200},
    {"id": 2, "name": "Mouse", "price": 600},
]

@app.get("/products")
def get_products():
    return products
```

It works locally at `http://127.0.0.1:8000`. But customers cannot reliably access our laptop-based application over the internet. We need cloud infrastructure.



## The project architecture

```text
Customer / Postman / Swagger
          |
        HTTPS
          |
     EC2 instance
     FastAPI application
       /         \
      /           \
 RDS MySQL       S3 bucket
 Products        Product images
 Orders          Invoices
```

- **EC2:** Runs our Python/FastAPI application.
- **RDS:** Stores structured relational data.
- **S3:** Stores files such as images and invoices.
- **IAM:** Controls which AWS resources a person or application can access.
- **VPC and Security Groups:** Control network placement and traffic.

---

# PART A — AWS CORE SERVICES

# 2. What is cloud computing?

Cloud computing means accessing computing resources—servers, databases, storage and networking—over a network when required.

### Explain using a simple example

**Traditional approach:** A company buys a physical server, installs an operating system, configures networking and maintains the hardware.

**Cloud approach:** The company requests a virtual server from AWS, configures it and pays according to the selected service and usage.

Think of it like electricity:
- You do not build a power station for your home.
- You use electricity when required.
- Your bill depends on usage and tariff.

Cloud computing follows a similar consumption model, although each AWS service has its own pricing rules.

## 2.1 Three important cloud characteristics

### On-demand provisioning
Create resources when needed instead of purchasing hardware in advance.

Example: Create an EC2 instance for a training exercise and remove it after the exercise.

### Elasticity
Increase or decrease capacity based on demand.

Example: During a festival sale, an online store may need more application capacity. When demand decreases, capacity can be reduced.

### Measured usage
AWS measures billable usage according to each service's pricing dimensions.

Examples:
- EC2: instance type and running time, plus related resources.
- S3: stored data, requests and data transfer.
- RDS: database configuration, running time, storage and related features.

**Important:** Cloud does not automatically mean free or inexpensive. Resources must be selected, monitored and cleaned up.

# 3. Traditional hosting vs AWS Cloud

| Area                  | Traditional hosting                       | AWS Cloud |
|---                    |---                                        |---                            |
| Provisioning          | Purchase and install hardware             | Provision services on demand |
| Capacity              | Plan hardware in advance                  | Scale within service limits   |
| Hardware              | Organization manages physical servers     | AWS manages physical infrastructure |
| Cost                  | Upfront investment and maintenance        | Usage-based charges and optional commitments |
| Flexibility           | Hardware changes can take time            | Resources can often be changed more quickly |

### Trainer question



# 4. AWS core service categories

| Category      | AWS service | Beginner-friendly meaning |
|---            |---|---|
| Compute       | EC2 | Virtual server for running applications |
| Compute       | Lambda | Run a function without managing a server |
| Storage       | S3 | Store files and objects |
| Database      | RDS | Managed relational database |
| Networking    | VPC | Isolated network for AWS resources |
| Networking    | Elastic Load Balancing | Distribute incoming traffic |
| Security      | IAM | Manage identities and permissions |

### Relate these services to FastAPI

- EC2 is where the FastAPI process can run.
- RDS is where SQLAlchemy can store product records.
- S3 is where the API can save product images.
- IAM gives the EC2 application permission to access selected S3 objects.
- A VPC provides the network in which EC2 and RDS communicate.

# 5. Scalability and elasticity

### Scalability
The ability to handle a larger workload by adding resources.

- Vertical scaling: increase the size of a server, for example more CPU or memory.
- Horizontal scaling: add more application instances.

### Elasticity
The ability to adjust capacity as demand changes.

### E-Commerce example

| Situation | Possible action |
|---|---|
| Normal traffic | Run the normal application capacity |
| Festival sale | Add application instances |
| Sale ends | Reduce excess capacity |
| High response time | Investigate CPU, memory, database and network metrics |

Scaling requires configuration, monitoring, suitable service limits and an application that can work across multiple instances. Adding servers alone does not automatically fix a slow database or inefficient code.

# 6. AWS global infrastructure

AWS resources are deployed in a geographical and logical infrastructure hierarchy.

## 6.1 Region

A Region is a separate geographical area where AWS provides services.

Example: `ap-south-1` is the Mumbai Region.

Why Region selection matters:
1. Latency: distance can affect response time.
2. Compliance: data residency and regulatory requirements.
3. Service availability: not every service or feature is available in every Region.
4. Cost: pricing and data-transfer costs can vary.

For an application serving Indian customers, Mumbai may be a candidate Region, but the final choice must consider compliance, availability, resilience and cost.

## 6.2 Availability Zone (AZ)

An Availability Zone is an isolated location within a Region. A Region contains multiple Availability Zones.

Why use multiple AZs?
- Reduce dependence on one location.
- Improve application availability.
- Support resilient designs.

Example: Run application instances in two AZs and use a load balancer to send traffic to healthy instances.

## 6.3 Edge location

An edge location is a point of presence used by services such as Amazon CloudFront to deliver cached content closer to users.

Example: Product images can be delivered through a content delivery network so users in different locations can receive content from a nearby edge location.

| Component | Meaning | Example purpose |
|---|---|---|
| Region | Geographic area | Select where the application runs |
| Availability Zone | Isolated location within a Region | Improve resilience |
| Edge location | Point of presence | Deliver cached content closer to users |

## 6.4 Multi-AZ application availability

Conceptual flow:

```text
Users
  |
Load Balancer
  |
  +-------------------+
  |                   |
AZ A                 AZ B
EC2 app              EC2 app
Healthy              Healthy
```

A load balancer can route requests to healthy targets. A resilient application also needs resilient data storage, health checks, deployment practices and tested recovery procedures.

### Ticket-booking example

If one AZ becomes unavailable:
1. A single-instance application in that AZ may become unavailable.
2. A multi-AZ design can continue serving traffic from healthy instances in another AZ.
3. The team must verify database availability and failover behaviour too.

# 7. IAM and the shared responsibility model

## 7.1 What is IAM?

IAM stands for Identity and Access Management. It controls who or what can perform actions on AWS resources.

Example:
- A trainer may be allowed to view EC2 instances.
- A deployment role may be allowed to upload files to one S3 bucket.
- A developer may be allowed to read application logs but not delete databases.

**Important distinction:** IAM controls access to AWS resources. It does not automatically implement login and roles for customers of our FastAPI application. FastAPI authentication and authorization are separate application concerns.

## 7.2 Authentication vs authorization

- Authentication: Who are you?
- Authorization: What are you allowed to do?

Example:
1. An engineer signs in using an approved identity.
2. AWS evaluates the permissions attached to that identity or assumed role.
3. AWS allows or denies the requested operation.

## 7.3 IAM users, groups, roles and policies

| Term | Meaning | Example |
|---|---|---|
| User | IAM identity | A specifically approved IAM user |
| Group | Collection of users | Developers group |
| Role | Assumable identity with temporary credentials | EC2 application role |
| Policy | JSON permission document | Allow reading selected logs |

Prefer workforce federation or IAM Identity Center where configured. Avoid creating long-lived IAM users and access keys for routine human access.

## 7.4 Shared responsibility model

AWS is responsible for security **of** the cloud. Customers remain responsible for security **in** the cloud, with the exact split depending on the service.

For EC2:

| Responsibility | AWS | Customer |
|---|---|---|
| Physical data centres and hardware | Manages | — |
| Underlying virtualization infrastructure | Manages | — |
| Guest operating system updates | Provides infrastructure | Updates and configures |
| Python application | — | Develops and secures |
| Application data and permissions | Provides security capabilities | Configures and protects |

For managed services such as RDS, AWS manages more of the underlying database infrastructure, but customers still manage schema, database users, application access and data.

## 7.5 IAM policy structure

An IAM policy is written in JSON. A policy contains statements describing allowed or denied actions on resources.

Illustrative policy structure:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:PutObject",
        "s3:GetObject"
      ],
      "Resource": "arn:aws:s3:::training-product-images/*"
    }
  ]
}
```

Explain the fields:
- `Effect`: Allow or Deny.
- `Action`: AWS API operation.
- `Resource`: Resource to which the rule applies.
- `Statement`: One or more permission statements.

This example is illustrative. In a real environment, confirm the bucket name, required actions, encryption requirements and organization policies. Do not grant `s3:*` or administrator access just to make a demo work.

## 7.6 Permission evaluation

At a beginner level:
1. A request is made.
2. AWS evaluates applicable policies.
3. An explicit Deny overrides an Allow.
4. If there is no applicable Allow, access is denied by default.

Permission boundaries, service control policies, resource policies and other controls can further restrict access.

## 7.7 Least privilege

Give only the permissions required to perform a task.

Example: A developer investigating FastAPI errors may need permission to read a specific CloudWatch log group. They do not need permission to delete RDS databases.

## 7.8 Root account security

- Protect the root user with MFA.
- Do not use root for routine work.
- Use approved workforce identities for daily administration.
- Use IAM roles for AWS workloads rather than embedding access keys in source code.

# 8. AWS Console, CLI and CloudShell

There are three common ways to work with AWS.

| Tool | Interface | Use |
|---|---|---|
| AWS Console | Browser | Explore services and settings |
| AWS CLI | Local terminal | Repeatable commands and scripts |
| AWS CloudShell | Browser-based shell | Run commands in a managed shell in supported Regions |

## 8.1 AWS CLI installation and verification

Install the AWS CLI using the official instructions for your operating system:
https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html

Verify:

```bash
aws --version
```

Check configuration:

```bash
aws configure list
```

Check the current identity:

```bash
aws sts get-caller-identity
```

This command helps confirm which AWS identity is active. Avoid sharing account identifiers or credential output publicly.

## 8.2 Configure credentials

For a local personal learning environment, use an approved authentication method such as AWS IAM Identity Center or a configured profile.

Do not paste access keys into Python source files, Git repositories, screenshots or classroom slides.

## 8.3 Explore Regions

```bash
aws ec2 describe-regions
```

List Availability Zones in Mumbai:

```bash
aws ec2 describe-availability-zones --region ap-south-1
```

List accessible S3 buckets:

```bash
aws s3 ls
```

If you see `AccessDenied`, check the active identity and assigned permissions. Do not try to bypass the restriction.

# 9. AWS pricing and cost management

AWS charges depend on the service, Region, configuration and usage.

Common billing dimensions:
- Compute: instance runtime or function execution.
- Storage: amount stored, storage class and requests.
- Networking: data transfer and network services.
- Database: database instance, storage, backups and related options.

## 9.1 Common pricing approaches

| Model | Meaning | Example |
|---|---|---|
| On-Demand | Pay for usage without a long-term commitment | Short training EC2 exercise |
| Savings Plans / reservations | Commitment-based discounts where applicable | Predictable ongoing workloads |
| Spot | Use spare EC2 capacity at a discount, but it can be interrupted | Suitable fault-tolerant batch jobs |

## 9.2 Cost tools

| Tool | Purpose | When |
|---|---|---|
| AWS Pricing Calculator | Estimate expected costs | Before deployment |
| AWS Cost Explorer | Analyze cost and usage | After billing data is available |
| AWS Budgets | Set thresholds and notifications | Ongoing monitoring |

Budget alerts may be delayed and do not guarantee a spending cap.

## 9.3 Forgotten training environment

A team creates an EC2 instance for a demo and forgets it.

Correct process:
1. Detect usage through billing information and budget notifications.
2. Stop or terminate resources when authorized and no longer required.
3. Check related EBS volumes, snapshots, Elastic IP addresses, RDS instances, S3 objects and other billable resources.
4. Verify that cleanup is complete.

**Trainer reminder:** Demonstrate cost awareness before asking learners to create cloud resources.

---

# PART B — EC2, NETWORKING, RDS AND S3

# 10. Amazon EC2 fundamentals

## 10.1 What is EC2?

Amazon EC2 (Elastic Compute Cloud) provides virtual servers in AWS.

Think of EC2 as renting a computer in the cloud.

In our FastAPI project:
- EC2 is the machine.
- Linux is the operating system.
- Python is the runtime.
- FastAPI is the application framework.
- Uvicorn runs the ASGI application server.

## 10.2 Anatomy of an EC2 instance

| Component | Meaning |
|---|---|
| AMI | Starting machine image, including operating system |
| Instance type | CPU, memory and network capacity selection |
| Operating system | Linux or Windows running on the instance |
| EBS | Persistent block storage volume |
| Application | FastAPI code running on the server |

AWS manages the physical infrastructure. The customer manages the guest operating system and application for a typical EC2 deployment.

## 10.3 Choose an instance family

| Family | Main strength | Example |
|---|---|---|
| General purpose | Balanced CPU and memory | Small FastAPI application |
| Compute optimized | Higher CPU capability | CPU-intensive processing |
| Memory optimized | Larger memory capacity | In-memory analytics |

Choose a size suitable for the exercise and approved by the training account. Availability and pricing vary by Region.

## 10.4 AMI, instance type and EBS

- AMI: What operating system/image should the server start from?
- Instance type: How much compute capacity should it have?
- EBS: What block storage should be attached?

Analogy:
- AMI = prepared computer image.
- Instance type = computer specification.
- EBS = disk.

## 10.5 EC2 lifecycle

Typical lifecycle:
1. Launch an instance.
2. Instance enters pending state.
3. Instance becomes running.
4. Stop it when appropriate.
5. Start it again if it is retained.
6. Terminate it when no longer needed.

Stopping and terminating are different. Termination is a separate action and may result in loss of instance data depending on storage configuration.

## 10.6 EBS storage

EBS provides block storage volumes for EC2.

Examples:
- Root volume: operating system and application files.
- Additional volume: application data.

EBS is not the same as S3:
- EBS is block storage attached to compute.
- S3 is object storage accessed through APIs.

## 10.7 Connect to EC2

Common methods:
- SSH using an approved key and network path.
- EC2 Instance Connect where supported.
- Systems Manager Session Manager where configured.

Do not assume every training sandbox supports every connection method.

---

# 11. VPC, networking and security

## 11.1 What is a VPC?

A VPC (Virtual Private Cloud) is a logically isolated network in AWS where resources can be placed.

Think of it as a private network for our cloud application.

## 11.2 Subnet

A subnet is a range of IP addresses inside a VPC. A subnet belongs to one Availability Zone.

- Public subnet: has a route to an Internet Gateway. A resource also needs suitable addressing and security rules to be reachable.
- Private subnet: does not have a direct route to an Internet Gateway. It may use controlled outbound paths such as NAT where required.

Typical application design:
- EC2 application may be placed in a public subnet for a simple training deployment.
- RDS should normally be in private database subnets.

## 11.3 Internet Gateway and route table

- Internet Gateway: enables internet connectivity for a VPC when routes and addressing are configured.
- Route table: controls where network traffic is directed.

A public subnet normally has a route to an Internet Gateway. A public subnet alone does not automatically make an instance reachable.

## 11.4 Security Group

A Security Group is a stateful virtual firewall associated with AWS resources. It contains allow rules.

Example rules for a basic FastAPI exercise:

| Purpose | Port | Source |
|---|---:|---|
| FastAPI demo | 8000 | Your approved public IP only |
| SSH | 22 | Your approved public IP only |
| HTTPS | 443 | Approved clients |
| MySQL | 3306 | EC2 application Security Group |

Do not open SSH, FastAPI or MySQL to `0.0.0.0/0` as a general troubleshooting shortcut. Use only the minimum access required for the approved exercise.

## 11.5 IAM vs Security Group

| IAM | Security Group |
|---|---|
| Controls AWS API permissions | Controls network traffic |
| Answers: Can this identity call S3 PutObject? | Answers: Can this source connect to port 3306? |
| Identity/resource authorization | Network-level traffic filtering |

## 11.6 Why an EC2 instance can be running but unreachable

Check in this order:

1. Address: Is the correct public/private IP being used?
2. Route: Does the subnet have the required route?
3. Public addressing: Does the instance have an appropriate public IP if public access is intended?
4. Security Group: Is the required port allowed from the correct source?
5. Network ACL and other network controls: Are they blocking traffic?
6. Process: Is Uvicorn/FastAPI actually running and listening on the expected interface and port?
7. Operating system firewall and logs: Are they blocking or reporting an error?

Never fix connectivity by opening every port.

---

# 12. Deploy a simple FastAPI application on EC2

This is the first practical demonstration. Use an approved training account and low-cost permitted resources.

## 12.1 Create the FastAPI project locally

Project structure:

```text
fastapi-aws-demo/
├── app.py
└── requirements.txt
```

`app.py`:

```python
from fastapi import FastAPI

app = FastAPI(title="AWS FastAPI Demo")

products = [
    {"id": 1, "name": "Keyboard", "price": 1200},
    {"id": 2, "name": "Mouse", "price": 600},
]

@app.get("/")
def home():
    return {"message": "FastAPI running on AWS EC2"}

@app.get("/products")
def get_products():
    return products

@app.get("/products/{product_id}")
def get_product(product_id: int):
    for product in products:
        if product["id"] == product_id:
            return product
    return {"message": "Product not found"}
```

`requirements.txt`:

```text
fastapi
uvicorn[standard]
```

Test locally:

```bash
python -m venv .venv
```

Windows:

```powershell
.venv\Scripts\activate
```

Ubuntu/Linux/macOS:

```bash
source .venv/bin/activate
```

Install and run:

```bash
pip install -r requirements.txt
uvicorn app:app --host 0.0.0.0 --port 8000
```

Open:

```text
http://127.0.0.1:8000
http://127.0.0.1:8000/docs
```

## 12.2 Launch EC2 from AWS Console

1. Open the AWS Management Console.
2. Select the approved Region.
3. Search for EC2.
4. Select Launch instance.
5. Enter a name such as `fastapi-training`.
6. Select an approved Linux AMI.
7. Select an approved low-cost instance type.
8. Configure the VPC and subnet as instructed.
9. Create or select a Security Group.
10. Allow SSH only from the approved source if SSH is used.
11. Allow TCP 8000 only from the approved source for this temporary demonstration.
12. Review storage and launch the instance.
13. Connect using the approved method.

The exact screens and available instance types can vary by account and Region.

## 12.3 Install Python on Ubuntu EC2

After connecting to the Ubuntu instance:

```bash
sudo apt update
sudo apt install -y python3 python3-pip python3-venv
```

Create the application folder:

```bash
mkdir fastapi-aws-demo
cd fastapi-aws-demo
```

Create `app.py` and `requirements.txt` using an editor, or transfer the files using an approved method.

Create and activate a virtual environment:

```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

Run:

```bash
uvicorn app:app --host 0.0.0.0 --port 8000
```

Use the EC2 public address in a browser:

```text
http://EC2_PUBLIC_IP:8000/docs
```
----------------------------------------------------------------------------------------

**Deploy project on EC2 instance with AWS linux and clone the project from sample github repository and deploy **

2. Update Amazon Linux
   
For Amazon Linux 2:

sudo yum update -y


For Amazon Linux 2023:

sudo dnf update -y


1. Install Python and Git

Amazon Linux 2:

sudo yum install git python3 python3-pip -y


Amazon Linux 2023:

sudo dnf install git python3 python3-pip -y


Verify:

sudo python3 --version


sudo git --version


4. Clone GitHub repository

sudo git clone https://github.com/Kaleakash/fastapi-aws-demo.git /home/ec2-user/fastapi-aws-demo


Set ownership:

sudo chown -R ec2-user:ec2-user /home/ec2-user/fastapi-aws-demo


5. Create virtual environment

sudo python3 -m venv /home/ec2-user/fastapi-aws-demo/venv


6. Install dependencies

sudo /home/ec2-user/fastapi-aws-demo/venv/bin/pip install -r /home/ec2-user/fastapi-aws-demo/requirements.txt


7. Run FastAPI application

Your Python application is app.py, and FastAPI object is app.

sudo /home/ec2-user/fastapi-aws-demo/venv/bin/uvicorn app:app --app-dir /home/ec2-user/fastapi-aws-demo --host 0.0.0.0 --port 8000


Expected output:

INFO: Application startup complete.
INFO: Uvicorn running on http://0.0.0.0:8000


8. Configure AWS Security Group
Go to:

EC2 → Instances → Select Instance → Security → Security Groups → Edit inbound rules.

Add:

Type	Protocol	Port	Source
SSH	TCP	22	My IP
Custom TCP	TCP	8000	My IP

For a public classroom demo, you can temporarily use 0.0.0.0/0 for port 8000.

9. Access FastAPI application
Open your browser:
http://YOUR_PUBLIC_IP:8000


Swagger documentation:

http://YOUR_PUBLIC_IP:8000/docs




For this basic classroom demo, port 8000 is temporarily exposed only to the approved source IP. For a real deployment, use a reverse proxy or load balancer with HTTPS, appropriate authentication, monitoring and production process management. Do not present the development Uvicorn command as a complete production deployment.

## 12.4 Verify and troubleshoot

- Confirm the EC2 instance is running.
- Confirm the application process is running.
- Confirm Uvicorn listens on `0.0.0.0`, not only `127.0.0.1`.
- Confirm the Security Group allows the required port from the correct source.
- Confirm the public IP and route are correct.
- Inspect the terminal output and application logs.

---

# 13. Amazon RDS fundamentals

## 13.1 What is RDS?

Amazon RDS (Relational Database Service) is a managed relational database service.

Instead of installing and maintaining the database server ourselves, AWS manages much of the underlying database infrastructure.

We still manage:
- Database schema and tables.
- SQL queries.
- Database users and access.
- Application connection settings.
- Data modelling and query performance.

## 13.2 MySQL on EC2 vs Amazon RDS

| Task | MySQL installed on EC2 | Amazon RDS |
|---|---|---|
| OS maintenance | Customer | AWS manages underlying host |
| Database installation | Customer | Managed provisioning |
| Backups | Customer implements | Managed backup features; customer configures |
| Schema and SQL | Customer | Customer |
| Database users | Customer | Customer |

## 13.3 RDS engines and configuration

RDS supports multiple database engines, including MySQL and PostgreSQL.

For this training, use MySQL to match the participants' SQL and FastAPI background.

Important choices:
- Engine and engine version.
- DB instance class.
- Storage.
- Availability configuration.
- Network placement and access.
- Backup and retention settings.

## 13.4 How FastAPI connects to RDS

The browser does not connect directly to MySQL.

```text
Postman / Browser
       |
       v
FastAPI on EC2
       |
       | SQL over protected network
       v
Amazon RDS MySQL
```

FastAPI validates the request, applies business logic and communicates with the database.

## 13.5 RDS connection details

You need:
1. Endpoint: RDS DNS hostname.
2. Port: MySQL commonly uses 3306.
3. Database name.
4. Database username and password.
5. Network path and Security Group permission.
6. TLS configuration where required.

Never hardcode real credentials in source code or commit them to Git.

## 13.6 Create an RDS MySQL database (guided console demo)

1. Open RDS in the AWS Console.
2. Select Create database.
3. Choose MySQL.
4. Choose an approved development or training template/configuration.
5. Set a database identifier.
6. Configure credentials using the approved secure method.
7. Select the VPC used by the application.
8. Select a DB subnet group spanning the required Availability Zones.
9. Keep public access disabled.
10. Configure the database Security Group to allow MySQL port 3306 only from the EC2 application Security Group.
11. Review storage, backup and cost settings.
12. Create the database.
13. Wait until the database is available.
14. Copy the endpoint from the RDS console.

Use a pre-provisioned database if creating RDS would take too much time during a short classroom session.

## 13.7 Connect from EC2 to RDS

The RDS Security Group should allow inbound TCP 3306 from the EC2 application's Security Group, not from the entire internet.

If a MySQL client is available on EC2, connect using the endpoint and approved credentials. Avoid putting passwords directly in shell history.

Example command shape:

```bash
mysql -h YOUR_RDS_ENDPOINT -P 3306 -u YOUR_DB_USER -p
```

After entering the password securely:

```sql
SHOW DATABASES;
```

Select the application database:

```sql
USE shopdb;
```

Create a simple table:

```sql
CREATE TABLE products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL
);
```

Insert and retrieve:

```sql
INSERT INTO products (name, price)
VALUES ('Keyboard', 1200.00), ('Mouse', 600.00);

SELECT * FROM products;
```

## 13.8 Connect FastAPI to MySQL using SQLAlchemy

Install packages:

```bash
pip install fastapi uvicorn sqlalchemy pymysql
```

For classroom simplicity, the following uses environment variables for connection settings. In production, use a managed secrets solution and secure credential rotation.

Example environment variables (illustrative values only):

```bash
export DB_HOST="YOUR_RDS_ENDPOINT"
export DB_NAME="shopdb"
export DB_USER="YOUR_DB_USER"
export DB_PASSWORD="YOUR_DB_PASSWORD"
```

`database.py`:

```python
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

DB_HOST = os.environ["DB_HOST"]
DB_NAME = os.environ["DB_NAME"]
DB_USER = os.environ["DB_USER"]
DB_PASSWORD = os.environ["DB_PASSWORD"]

DATABASE_URL = (
    f"mysql+pymysql://{DB_USER}:{DB_PASSWORD}"
    f"@{DB_HOST}:3306/{DB_NAME}"
)

engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True
)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

Base = declarative_base()
```

`app.py`:

```python
from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from database import SessionLocal

app = FastAPI(title="FastAPI with Amazon RDS")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
def home():
    return {"message": "FastAPI connected to RDS configuration"}
```

This endpoint demonstrates application startup and dependency structure; it does not yet execute a SQL query. Add a SQLAlchemy model and repository/service layer as the next exercise. Also configure TLS, connection-pool sizing and secret storage appropriately before production use.

## 13.9 Single-AZ, Multi-AZ and read replicas

| Option | Purpose | Trade-off |
|---|---|---|
| Single-AZ | Basic database deployment | No standby failover |
| Multi-AZ DB instance | High availability | Additional cost |
| Read replica | Scale read workloads | Replication lag can occur |

A classic Multi-AZ DB instance uses a standby for failover. The standby is not intended for normal read scaling. Read replicas solve a different problem.

## 13.10 Backups and snapshots

- Automated backups: support point-in-time recovery within configured retention.
- Manual snapshots: retained until explicitly deleted.
- Restore: creates a new DB instance.

Recovery should be tested, and backup/snapshot retention should be included in cost planning.

---

# 14. Amazon S3 fundamentals

## 14.1 What is S3?

Amazon S3 is object storage. It stores files and other data as objects inside buckets.

Examples:
- Product images.
- Invoice PDFs.
- CSV reports.
- Application log exports.
- Backup files.

S3 is not a relational database and is not the same as an attached disk.

## 14.2 Bucket and object

- Bucket: a container for objects.
- Object: stored data plus metadata.
- Key: the object's name/path-like identifier.

Example:

```text
Bucket: training-product-images
    images/keyboard.png
    images/mouse.png
    invoices/order-101.pdf
    reports/monthly-sales.csv
```

The slash-separated prefixes help organize object keys. They are not necessarily physical folders.

An S3 bucket name must be globally unique within the AWS partition.

## 14.3 Common object operations

| Operation | Meaning |
|---|---|
| PUT | Upload an object |
| GET | Download/read an object |
| LIST | List objects |
| DELETE | Delete an object |

Versioning changes how overwrites and deletes behave.

## 14.4 Storage classes

| Storage class | Typical access pattern |
|---|---|
| S3 Standard | Frequent access, such as active product images |
| S3 Intelligent-Tiering | Access patterns that change |
| S3 Standard-IA | Infrequently accessed data |
| S3 Glacier classes | Archive and long-term retention |

Retrieval charges, minimum storage durations and restore times vary. Choose based on actual access requirements, not simply the lowest storage price.

## 14.5 Versioning

When versioning is enabled:
- Uploading a new object with the same key creates another version.
- A delete can create a delete marker.
- Older versions may still be recoverable.
- Older versions consume storage and can incur charges.

## 14.6 Lifecycle rules

Lifecycle policies automate transitions or expiration.

Illustrative example:
- Day 0: Store in Standard.
- Later: Transition to a suitable infrequent-access class.
- Later: Archive if appropriate.
- At the approved retention end: Expire objects.

The exact policy must follow business retention and compliance requirements. The slide's day counts are examples, not universal recommendations.

## 14.7 S3 security

1. Keep Block Public Access enabled unless a reviewed requirement says otherwise.
2. Grant access using least-privilege IAM policies and bucket policies.
3. Use HTTPS.
4. Protect encryption and key-management configuration.
5. Review access before sharing objects.

S3 encrypts new objects at rest by default, but teams must still understand encryption settings and any required customer-managed keys.

## 14.8 Presigned URL

A presigned URL provides time-limited access to an object for a permitted operation.

Example:
1. FastAPI authenticates the user.
2. FastAPI checks whether the user is allowed to access the requested document.
3. The application generates a presigned URL.
4. The user downloads the object before the URL expires.

Treat a presigned URL like a temporary secret. Anyone who obtains it may use it within its permissions and validity period.

## 14.9 S3 cost and cleanup

Charges can depend on:
- Stored data size and storage class.
- API requests.
- Data transfer and retrieval.
- Retained object versions.

Before deleting a version-enabled training bucket, remove all versions and delete markers according to the exercise's cleanup instructions.

# 15. Upload a file to S3 from FastAPI using Boto3

## 15.1 Install packages

```bash
pip install fastapi uvicorn boto3 python-multipart
```

## 15.2 Give EC2 permission using an IAM role

For an EC2-hosted application:
1. Create or select an IAM role for EC2.
2. Attach a least-privilege policy for the specific training bucket and required object actions.
3. Attach the role to the EC2 instance.
4. Do not store AWS access keys in the Python source code.

Example permission policy (replace the bucket name):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:PutObject", "s3:GetObject"],
      "Resource": "arn:aws:s3:::YOUR_TRAINING_BUCKET/products/*"
    }
  ]
}
```

If the application must list objects or delete them, add only the specific additional permissions and bucket-level resources required.

## 15.3 Create a private S3 bucket

1. Open S3 in the AWS Console.
2. Choose Create bucket.
3. Enter a globally unique training bucket name.
4. Select the approved Region.
5. Keep Block Public Access enabled.
6. Leave versioning disabled for the simplest first exercise, or enable it for the versioning demonstration.
7. Review encryption and other settings.
8. Create the bucket.

## 15.4 FastAPI upload example

`app.py`:

```python
import os
import boto3
from fastapi import FastAPI, UploadFile, File, HTTPException

app = FastAPI(title="FastAPI S3 Upload Demo")

BUCKET_NAME = os.environ["S3_BUCKET_NAME"]

s3 = boto3.client("s3")

@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    try:
        object_key = f"products/{file.filename}"

        s3.upload_fileobj(
            file.file,
            BUCKET_NAME,
            object_key,
            ExtraArgs={"ContentType": file.content_type or "application/octet-stream"}
        )

        return {
            "message": "File uploaded successfully",
            "bucket": BUCKET_NAME,
            "key": object_key
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="File upload failed"
        )
```

Set the bucket environment variable on the EC2 instance:

```bash
export S3_BUCKET_NAME="YOUR_TRAINING_BUCKET"
```

Run:

```bash
uvicorn app:app --host 0.0.0.0 --port 8000
```

Open Swagger:

```text
http://EC2_PUBLIC_IP:8000/docs
```

Try the `/upload` endpoint with a non-sensitive sample image.

**Production improvements:** Validate file type and size, generate safe object keys rather than trusting user filenames, add authentication/authorization, handle errors safely, configure logging, and consider malware scanning where appropriate.

## 15.5 Generate a presigned download URL

```python
url = s3.generate_presigned_url(
    "get_object",
    Params={
        "Bucket": BUCKET_NAME,
        "Key": "products/sample.png"
    },
    ExpiresIn=300
)
```

The URL is valid for five minutes in this example, subject to the credentials and permissions used to sign it.

---

# PART C — INTEGRATED APPLICATION

# 16. How EC2, RDS and S3 work together

Consider a customer placing an order.

1. Customer sends an HTTP request to FastAPI.
2. FastAPI running on EC2 validates the request.
3. FastAPI saves order and customer information in RDS MySQL.
4. FastAPI stores the generated invoice PDF in S3.
5. FastAPI returns an order confirmation.

```text
Customer
   |
   | POST /orders
   v
FastAPI on EC2
   |
   +----------------------+
   |                      |
   v                      v
RDS MySQL                 S3
Order data                Invoice PDF
Customer data             Product images
```

Keep database credentials separate from S3 access permissions. EC2 should access S3 through its IAM role. RDS should remain private and accept database traffic only from the application tier.

## 16.1 Service comparison

| Service | Main responsibility | Example |
|---|---|---|
| EC2 | Execute application code | FastAPI REST API |
| RDS | Store relational records | Products, customers, orders |
| S3 | Store objects/files | Product images, invoices |
| IAM | Authorize AWS operations | Permit EC2 to upload to S3 |
| VPC | Network isolation | Connect app and database securely |

# 17. Troubleshooting guide

Start with evidence and identify the failing layer.

| Symptom | What to check | Likely area |
|---|---|---|
| Browser timeout | IP, route, Security Group, process | EC2/network |
| FastAPI connection refused | Uvicorn process, host and port | Application |
| Database connection error | Endpoint, port, credentials, DB Security Group | RDS/network |
| `AccessDenied` from S3 | IAM role, policy, bucket policy, encryption key | IAM/S3 |
| Upload fails | File handling, object key, permissions, logs | FastAPI/S3 |

### EC2 running but API is unavailable

- Is the instance running?
- Is the public address correct?
- Is the required inbound port allowed from the approved source?
- Is Uvicorn listening on `0.0.0.0`?
- Is the application process still running?
- What do the logs say?

### RDS connection fails

- Is the database available?
- Is the endpoint correct?
- Is the port correct?
- Does the RDS Security Group allow traffic from the EC2 Security Group?
- Are the username, password and database name correct?
- Is the application in a network that can reach RDS?

### S3 returns AccessDenied

- Which IAM role is attached to EC2?
- Does its policy allow the exact action?
- Does the resource ARN match the bucket/key?
- Is there a bucket policy or organization policy denying the request?
- Is a KMS key involved?

Do not solve these issues by granting administrator permissions or making resources public.

---

# PART D — GUIDED CLASSROOM DEMONSTRATIONS

# 18. Demo 1: Launch and connect to EC2 (about 25 minutes)

### Objective
Launch a permitted virtual server and verify that learners can connect.

### Steps
1. Open the AWS Console and select the approved Region.
2. Open EC2.
3. Select Launch instance.
4. Choose the approved AMI and instance type.
5. Configure the VPC, subnet and Security Group.
6. Review EBS storage.
7. Launch the instance.
8. Wait for instance status checks.
9. Connect using the approved method.
10. Verify the operating system and install Python.

### Verification questions
- What is an AMI?
- What does an instance type define?
- What is EBS?
- Why can an instance be running but unreachable?

# 19. Demo 2: Explore RDS MySQL connectivity (about 25 minutes)

### Objective
Understand how the application connects to a managed database.

### Steps
1. Use an instructor-provisioned RDS instance if time or permissions are limited.
2. Inspect the database engine, endpoint, port and status.
3. Inspect the VPC and DB subnet group.
4. Inspect the database Security Group.
5. Confirm MySQL port 3306 is allowed only from the EC2 application Security Group.
6. Connect from an approved client or EC2.
7. Run `SHOW DATABASES;`.
8. Create a simple table and run a SELECT query.

### Verification questions
- Why should RDS normally be private?
- Why should MySQL not be open to the internet?
- What is an RDS endpoint?
- What does Multi-AZ provide?

# 20. Demo 3: Create a private S3 bucket (about 20 minutes)

### Objective
Upload and retrieve a non-sensitive sample object.

### Steps
1. Open S3.
2. Create a bucket with a unique name.
3. Keep Block Public Access enabled.
4. Upload a sample file.
5. View the object key and metadata.
6. Download the object using authorized access.
7. Demonstrate versioning or lifecycle settings if time permits.
8. Remove objects and bucket after the exercise.

### Verification questions
- What is a bucket?
- What is an object key?
- Is S3 a relational database?
- What does versioning do?
- Why should public access remain blocked by default?

---

# PART E — PRACTICE EXERCISES

# 21. Exercise 1: Deploy FastAPI on EC2

**Task:** Deploy the `/products` GET endpoint on an EC2 instance.

Expected result:

```json
[
  {"id": 1, "name": "Keyboard", "price": 1200},
  {"id": 2, "name": "Mouse", "price": 600}
]
```

Participants should demonstrate:
- EC2 instance running.
- FastAPI process running.
- Swagger page accessible from an approved source.
- Security Group rules explained.

# 22. Exercise 2: Connect FastAPI to RDS

**Task:** Create a `products` table in RDS MySQL and retrieve the records through a FastAPI endpoint.

Suggested endpoint:

```text
GET /products
```

Expected result:

```json
[
  {"id": 1, "name": "Keyboard", "price": 1200.00},
  {"id": 2, "name": "Mouse", "price": 600.00}
]
```

# 23. Exercise 3: Upload product image to S3

**Task:** Create a private bucket and upload a sample product image through FastAPI.

Suggested endpoint:

```text
POST /upload
```

Expected response:

```json
{
  "message": "File uploaded successfully",
  "bucket": "YOUR_TRAINING_BUCKET",
  "key": "products/sample.png"
}
```

# 24. Exercise 4: IAM role

**Task:** Explain and demonstrate how the EC2 application receives permission to upload an object to a specific S3 bucket without storing access keys in Python code.

Participants should identify:
- EC2 IAM role.
- Attached policy.
- Allowed S3 actions.
- Restricted bucket/object resource.

# 25. Knowledge check with answers

1. **What is cloud computing?**  
   On-demand access to computing resources over a network.

2. **What is EC2?**  
   A virtual server service used to run applications.

3. **What is RDS?**  
   A managed relational database service.

4. **What is S3?**  
   Object storage for files and data.

5. **What is an AWS Region?**  
   A geographical area containing AWS infrastructure.

6. **What is an Availability Zone?**  
   An isolated location within a Region.

7. **What is IAM?**  
   Identity and access management for AWS resources.

8. **What is the difference between IAM and a Security Group?**  
   IAM controls AWS API permissions; Security Groups control network traffic.

9. **Why should RDS normally be private?**  
   To reduce exposure and allow database access only from approved application resources.

10. **Why use an EC2 IAM role for S3 access?**  
    It provides temporary credentials without embedding long-lived access keys in source code.

11. **What is a presigned URL?**  
    A time-limited URL granting access to an object for a permitted operation.

12. **Do AWS Budget alerts guarantee a spending cap?**  
    No. They notify; they do not automatically guarantee that spending stops.

# 26. Suggested trainer delivery plan

The two presentations can be taught as a connected learning path.

| Session | Topics | Suggested time |
|---|---|---:|
| 1 | Cloud computing, AWS categories, scalability | 20 min |
| 2 | Regions, AZs, edge locations and resilience | 15 min |
| 3 | IAM and shared responsibility | 20 min |
| 4 | Console, CLI, CloudShell and cost awareness | 15 min |
| 5 | EC2 and FastAPI deployment | 35 min |
| 6 | VPC, subnets and Security Groups | 20 min |
| 7 | RDS and FastAPI database connectivity | 35 min |
| 8 | S3 and Boto3 upload | 25 min |
| 9 | Integrated architecture, troubleshooting and quiz | 15 min |

Adjust timings based on the training duration, account permissions and whether AWS resources are pre-provisioned.

# 27. Important AWS training safety checklist

Before the class:
- Use an authorized AWS training account or sandbox.
- Confirm which Regions and instance types are permitted.
- Confirm whether learners can create EC2, RDS, S3 and IAM resources.
- Prefer instructor-created IAM roles and pre-provisioned RDS if permissions are restricted.
- Explain cost implications before resource creation.

During the class:
- Never share root credentials or access keys.
- Do not paste credentials into code, slides or chat.
- Keep RDS private.
- Keep S3 Block Public Access enabled.
- Restrict inbound Security Group rules to approved sources.
- Use IAM roles and least privilege.
- Use non-sensitive sample data.

After the class:
- Stop or terminate EC2 resources as appropriate.
- Delete unused RDS instances only after confirming no required data remains.
- Remove S3 objects, versions and delete markers before deleting a versioned bucket.
- Review EBS volumes, snapshots, Elastic IPs and other billable resources.
- Verify that the training environment has been cleaned up.

---

# 28. Official learning references

- AWS documentation: https://docs.aws.amazon.com/
- AWS Global Infrastructure: https://aws.amazon.com/about-aws/global-infrastructure/
- EC2 documentation: https://docs.aws.amazon.com/ec2/
- IAM documentation: https://docs.aws.amazon.com/iam/
- VPC documentation: https://docs.aws.amazon.com/vpc/
- RDS documentation: https://docs.aws.amazon.com/rds/
- S3 documentation: https://docs.aws.amazon.com/s3/
- AWS CLI documentation: https://docs.aws.amazon.com/cli/latest/userguide/
- Boto3 documentation: https://boto3.amazonaws.com/v1/documentation/api/latest/index.html
- FastAPI documentation: https://fastapi.tiangolo.com/

**Trainer closing message:** Participants already know how to build REST APIs with FastAPI. AWS provides the infrastructure and managed services needed to run that application for real users. EC2 runs the API, RDS stores structured business data, S3 stores files, IAM controls AWS permissions, and VPC networking controls how the services communicate.
