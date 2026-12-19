# CPU Scheduling Simulator

A Web-Based Operating System CPU Scheduling Simulator Built with Python, Flask, MySQL, HTML, CSS, and JavaScript.

## Features

- FCFS (First Come, First Served)
- SJF (Shortest Job First)
- SRTF (Shortest Remaining Time First)
- Priority Scheduling
- Round Robin Scheduling
- Process scheduling results and performance metrics
- Gantt chart visualization
- Save and load workloads
- Simulation history
- Export simulation history to CSV
- Export individual simulation results to CSV

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Python, Flask
- **Database:** MySQL
- **Database Connector:** MySQL Connector/Python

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

Example configuration:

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

Example:

```bash
git checkout -b feature/your-feature
git add .
git commit -m "Add your feature"
git push origin feature/your-feature
```
<p align="center">
  <b>Understand CPU Scheduling. Visualize Execution. Analyze Performance.</b>
</p>
