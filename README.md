# CPU Scheduling Simulator

A Web-Based Operating System CPU Scheduling Simulator Built with Python, Flask, MySQL, HTML, CSS, and JavaScript.

---

## Overview

**CPU Scheduling Simulator** is a web-based application designed to demonstrate, simulate, and analyze different CPU scheduling algorithms used by modern operating systems.

CPU scheduling is one of the fundamental responsibilities of an operating system. It determines the order in which processes are allocated CPU time, directly influencing system performance, resource utilization, and process execution efficiency.

This project provides an interactive environment where users can create process workloads, execute different scheduling algorithms, visualize execution sequences through Gantt charts, and analyze scheduling performance using calculated metrics.

The application also supports workload management, persistent simulation history, and CSV exports, allowing users to save, revisit, and compare simulation results.

---

## Key Features

### 1. CPU Scheduling Algorithms

The simulator implements five fundamental CPU scheduling algorithms, including both preemptive and non-preemptive Priority Scheduling.

| Algorithm | Type | Description |
|---|---|---|
| First Come, First Served (FCFS) | Non-Preemptive | Executes processes in their order of arrival. |
| Shortest Job First (SJF) | Non-Preemptive | Selects the process with the shortest burst time. |
| Shortest Remaining Time First (SRTF) | Preemptive | Executes the process with the shortest remaining burst time. |
| Priority Scheduling | Preemptive / Non-Preemptive | Selects processes according to their assigned priorities. |
| Round Robin (RR) | Preemptive | Allocates CPU time using a fixed time quantum. |

### 2. Process Management

- Create and configure multiple processes.
- Specify process IDs, arrival times, burst times, and priorities.
- Configure scheduling parameters where applicable.
- Validate process input before simulation.
- Manage process workloads for scheduling experiments.

### 3. Scheduling Performance Analysis

The simulator calculates and presents scheduling results and performance metrics.

These metrics help users understand and evaluate the efficiency of different CPU scheduling algorithms.

### 4. Interactive Gantt Chart Visualization

- Visual representation of process execution.
- Displays the execution order of processes.
- Shows CPU scheduling intervals.
- Helps understand process switching and execution timelines.

### 5. Workload Management

- Save process configurations as reusable workloads.
- Load previously saved workloads.
- Reuse the same process set across different scheduling algorithms.
- Maintain workload information in the database.

### 6. Simulation History

- Automatically maintain a history of simulation runs.
- Store simulation results for future reference.
- Retrieve previously executed simulations.
- Review historical scheduling information.

### 7. CSV Export

The application supports two types of CSV exports:

- **Simulation History Export:** Export stored simulation history for external analysis.
- **Individual Simulation Export:** Export the detailed results of a particular simulation.

---

## Technology Stack

The project uses a traditional frontend-backend architecture with a relational database for persistent storage.

| Component | Technology | Purpose |
|---|---|---|
| Frontend | HTML5 | Application structure |
| Styling | CSS3 | User interface and layout |
| Client-Side Logic | JavaScript | User interactions and API communication |
| Backend | Python | Application logic and scheduling operations |
| Web Framework | Flask | Backend routing and REST API |
| Database | MySQL 8.0 | Persistent data storage |
| Database Connector | MySQL Connector/Python | Python-MySQL communication |
| Version Control | Git & GitHub | Source code management |

---

## System Architecture

The application follows a three-layer architecture.

### 1. Presentation Layer (Frontend)

The frontend is responsible for user interaction and displaying simulation results.

**Technologies:**
- HTML
- CSS
- JavaScript

**Responsibilities:**
- Collecting process information.
- Sending requests to the backend.
- Displaying scheduling results.
- Rendering Gantt charts.
- Displaying workloads and simulation history.
- Handling CSV downloads.

### 2. Application Layer (Backend)

The backend is developed using Python and Flask.

**Responsibilities:**
- Handling HTTP requests.
- Validating incoming data.
- Executing CPU scheduling algorithms.
- Calculating scheduling metrics.
- Processing workload operations.
- Managing simulation history.
- Communicating with the MySQL database.

### 3. Data Layer (Database)

MySQL is used for persistent storage.

**Responsibilities:**
- Storing saved workloads.
- Maintaining simulation records.
- Storing process information and scheduling results.
- Retrieving historical simulation data.

### Application Workflow

1. The user enters process information through the frontend.
2. JavaScript sends the required data to the Flask backend.
3. The backend validates the input.
4. The selected CPU scheduling algorithm processes the workload.
5. Scheduling results and performance metrics are generated.
6. The frontend receives and displays the results.
7. Relevant workload and simulation information is stored in MySQL when applicable.

---

## Project Structure

```text
smart-cpu-scheduling-simulator/
│
├── database/
│   ├── db.py
│   ├── schema.sql
│   └── test_connection.py
│
├── frontend/
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── scheduler/
│   ├── __init__.py
│   ├── fcfs.py
│   ├── priority.py
│   ├── priority_preemptive.py
│   ├── round_robin.py
│   ├── sjf.py
│   └── srtf.py
│
├── services/
│   ├── __init__.py
│   └── simulation_service.py
│
├── tests/
│   ├── test_fcfs.py
│   ├── test_priority.py
│   ├── test_priority_preemptive.py
│   ├── test_round_robin.py
│   ├── test_sjf.py
│   └── test_srtf.py
│
├── .env.example
├── .gitignore
├── README.md
├── app.py
└── requirements.txt
```

### Directory and File Description

| File / Directory | Description |
|---|---|
| `database/` | Contains database connection utilities, SQL schema, and connection testing. |
| `database/db.py` | Handles connectivity between the Flask application and MySQL database. |
| `database/schema.sql` | Defines the database and required tables. |
| `database/test_connection.py` | Tests the MySQL database connection. |
| `frontend/` | Contains the application's user interface. |
| `frontend/index.html` | Defines the application structure and interface elements. |
| `frontend/style.css` | Handles application styling and layout. |
| `frontend/script.js` | Manages frontend interactions and backend API communication. |
| `scheduler/` | Contains individual CPU scheduling algorithm implementations. |
| `scheduler/__init__.py` | Initializes the scheduler Python package. |
| `scheduler/fcfs.py` | Implements First Come, First Served scheduling. |
| `scheduler/sjf.py` | Implements Shortest Job First scheduling. |
| `scheduler/srtf.py` | Implements Shortest Remaining Time First scheduling. |
| `scheduler/priority.py` | Contains the Priority Scheduling implementation. |
| `scheduler/priority_preemptive.py` | Contains the preemptive Priority Scheduling implementation. |
| `scheduler/round_robin.py` | Implements Round Robin scheduling. |
| `services/` | Contains application-level simulation logic. |
| `services/__init__.py` | Initializes the services Python package. |
| `services/simulation_service.py` | Coordinates scheduling operations and simulation-related business logic. |
| `tests/` | Contains automated tests for scheduling algorithms. |
| `tests/test_fcfs.py` | Tests FCFS implementation. |
| `tests/test_sjf.py` | Tests SJF implementation. |
| `tests/test_srtf.py` | Tests SRTF implementation. |
| `tests/test_priority.py` | Tests Priority Scheduling implementation. |
| `tests/test_priority_preemptive.py` | Tests preemptive Priority Scheduling implementation. |
| `tests/test_round_robin.py` | Tests Round Robin scheduling implementation. |
| `app.py` | Main Flask application and backend entry point. |
| `requirements.txt` | Lists required Python dependencies. |
| `.env.example` | Provides an example environment configuration. |
| `.gitignore` | Specifies files and directories excluded from Git tracking. |
| `README.md` | Project documentation and setup instructions. |

---

## Prerequisites

Before installing the application, ensure that the following software is installed:

| Software | Requirement |
|---|---|
| Python | 3.10 or compatible version |
| MySQL Server | 8.0 or compatible version |
| Git | Latest stable version |
| MySQL Workbench | Recommended for database management |

---

## Installation and Setup

Follow these steps to run the project locally.

### Step 1: Clone the Repository

```bash
git clone https://github.com/Ayush-Mehtoliya/smart-cpu-scheduling-simulator
```

Navigate into the project directory:

```bash
cd smart-cpu-scheduling-simulator
```

### Step 2: Create a Virtual Environment

Create a Python virtual environment:

```bash
python -m venv .venv
```

Activate the virtual environment.

**Windows PowerShell:**

```powershell
.\.venv\Scripts\Activate.ps1
```

**Linux / macOS:**

```bash
source .venv/bin/activate
```

### Step 3: Install Dependencies

Install the required Python packages:

```bash
python -m pip install -r requirements.txt
```

### Step 4: Configure MySQL Database

1. Start your MySQL Server.
2. Open MySQL Workbench.
3. Connect to your MySQL instance.
4. Open the `database/schema.sql` file.
5. Execute the SQL script.

This creates the required database and tables for the application.

### Step 5: Configure Environment Variables

Create a `.env` file in the project root by copying the example configuration.

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

**Linux / macOS:**

```bash
cp .env.example .env
```

Open the `.env` file and configure your MySQL credentials.

**Example configuration:**

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=cpu_scheduler_db
```

Replace the example credentials with your actual MySQL configuration.

**Important:** Never commit your actual `.env` file or expose database credentials publicly.

### Step 6: Run the Application

Make sure the virtual environment is activated.

Start the Flask application:

```bash
python app.py
```

Once the server starts successfully, open your browser and navigate to:

```text
http://127.0.0.1:5000/
```

The application should now be accessible locally.

---

## How to Use

1. Open the application in your browser.
2. Add processes by providing their required scheduling information.
3. Select the CPU scheduling algorithm you want to simulate.
4. Configure additional algorithm-specific parameters when required.
5. Run the simulation.
6. Analyze the generated scheduling results and performance metrics.
7. View the execution sequence through the Gantt chart.
8. Save the workload for future use if required.
9. Access previous simulations through simulation history.
10. Export simulation results or history as CSV files.

---

## Learning Objectives

This project demonstrates practical implementation and understanding of fundamental Operating System and Database Management System concepts.

By exploring this simulator, users can understand:

- How CPU scheduling works in an operating system.
- Differences between preemptive and non-preemptive scheduling.
- How different scheduling algorithms select processes.
- How arrival time, burst time, priority, and time quantum influence execution.
- How scheduling decisions affect process waiting and execution.
- How Gantt charts represent CPU execution.
- How scheduling performance can be evaluated.
- How a backend application communicates with a relational database.
- How REST APIs connect frontend and backend components.

---

## Future Enhancements

Potential improvements that can extend the functionality of this project include:

- Side-by-side comparison of multiple scheduling algorithms.
- Advanced performance analytics and graphical comparisons.
- Additional scheduling algorithms such as Multilevel Queue and Multilevel Feedback Queue.
- Improved workload management and filtering.
- Automated algorithm recommendations based on workload characteristics.
- Enhanced responsive design for mobile devices.
- User authentication and personalized simulation history.

---

## Testing

The project includes a dedicated `tests/` directory for testing application functionality.

Testing can cover:

- CPU scheduling algorithm correctness.
- Process input validation.
- Scheduling metric calculations.

---

## Database Configuration Notes

- Every developer must configure their own MySQL credentials.
- The database schema is provided in `database/schema.sql`.
- Running the schema creates the required database structure.
- Existing simulation records are not included in the schema.
- Simulation history and saved workloads are maintained in the configured MySQL database.

---

## Contributing

Contributions, bug reports, and suggestions are welcome.

To contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Test your implementation.
5. Commit your changes with a descriptive commit message.
6. Open a Pull Request describing your changes.

**Example:**

```bash
git checkout -b feature/your-feature
git add .
git commit -m "Add your feature"
git push origin feature/your-feature
```

---

**Understand CPU Scheduling. Visualize Execution. Analyze Performance.**
