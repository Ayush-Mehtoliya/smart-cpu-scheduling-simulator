
document.addEventListener("DOMContentLoaded", () => {
    const $ = (id) => document.getElementById(id);

    const processTable = $("process-table");
    const addButton = $("add-process");
    const resetButton = $("reset-processes");
    const runButton = $("run-simulation");
    const algorithmSelect = $("algorithm");

    
    const usesPriority = (name) =>
        name === "Priority" || name === "Priority Preemptive";
    const workloadName = $("workload-name");
    const savedWorkloadSelect = $("saved-workload");
    const loadWorkloadButton = $("load-workload");
    const refreshHistoryButton = $("refresh-history");
    const exportHistoryButton = $("export-history");
    const exportProcessDetailsButton = $("export-process-details");
    const exportRunSelect = $("export-run-id");
    const quantumField = $("quantum-field");
    const priorityHeading = $("priority-heading");
    const quantumInput = $("quantum");
    const message = $("message");

    // ---- Light / dark theme toggle (choice is remembered) ----
    const themeToggle = $("theme-toggle");
    const root = document.documentElement;

    function applyTheme(theme) {
        const activeTheme = theme === "dark" ? "dark" : "light";
        root.dataset.theme = activeTheme;

        const nextTheme = activeTheme === "dark" ? "light" : "dark";
        themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
        themeToggle.title = `Switch to ${nextTheme} mode`;
    }

    let savedTheme = null;
    try {
        savedTheme = localStorage.getItem("schedsim-theme");
    } catch {
        // Storage can be unavailable in restricted browsing contexts.
    }

    applyTheme(savedTheme || root.dataset.theme || "light");

    themeToggle.addEventListener("click", () => {
        const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(nextTheme);

        try {
            localStorage.setItem("schedsim-theme", nextTheme);
        } catch {
            // The theme still works for the current page when storage is unavailable.
        }
    });

    function showMessage(text, isError = false) {
        message.textContent = text;
        message.classList.toggle("error", isError);
        message.classList.toggle("success", !isError && Boolean(text));
    }

    async function requestJson(url, options = {}, fallbackMessage = "Request failed.") {
        const response = await fetch(url, options);
        let data;

        try {
            data = await response.json();
        } catch {
            throw new Error(fallbackMessage);
        }

        if (!response.ok) {
            throw new Error(data?.error || fallbackMessage);
        }

        return data;
    }

    function setButtonBusy(button, isBusy, busyLabel, idleLabel) {
        button.disabled = isBusy;
        button.textContent = isBusy ? busyLabel : idleLabel;
    }

    function addProcess(pid = `P${processTable.children.length + 1}`) {
        const row = document.createElement("tr");

        const values = [
            { className: "pid", value: pid, type: "text" },
            { className: "arrival", value: 0, type: "number", min: 0 },
            { className: "burst", value: 1, type: "number", min: 1 },
            { className: "priority", value: 1, type: "number" }
        ];

        for (const item of values) {
            const cell = document.createElement("td");
            const input = document.createElement("input");

            input.type = item.type;
            input.className = item.className;
            input.value = item.value;
            input.required = true;

            if (item.min !== undefined) input.min = item.min;
            if (item.type === "number") input.step = "1";
            if (item.className === "priority") {
                cell.hidden = !usesPriority(algorithmSelect.value);
            }

            cell.appendChild(input);
            row.appendChild(cell);
        }

        const actionCell = document.createElement("td");
        const removeButton = document.createElement("button");

        removeButton.type = "button";
        removeButton.textContent = "Remove";
        removeButton.className = "button secondary";

        removeButton.addEventListener("click", () => row.remove());

        actionCell.appendChild(removeButton);
        row.appendChild(actionCell);
        processTable.appendChild(row);
    }

    function collectProcesses() {
        const rows = [...processTable.querySelectorAll("tr")];

        if (rows.length === 0) {
            throw new Error("Add at least one process.");
        }

        const seen = new Set();

        return rows.map((row) => {
            const pid = row.querySelector(".pid").value.trim();
            const arrival = Number(row.querySelector(".arrival").value);
            const burst = Number(row.querySelector(".burst").value);
            const priority = Number(row.querySelector(".priority").value);

            if (!pid) throw new Error("Process ID cannot be empty.");
            if (seen.has(pid)) throw new Error(`Duplicate process ID: ${pid}`);
            seen.add(pid);

            if (!Number.isInteger(arrival) || arrival < 0) {
                throw new Error(`Arrival time for ${pid} must be a non-negative integer.`);
            }

            if (!Number.isInteger(burst) || burst <= 0) {
                throw new Error(`Burst time for ${pid} must be a positive integer.`);
            }

            if (!Number.isInteger(priority)) {
                throw new Error(`Priority for ${pid} must be an integer.`);
            }

            return {
                pid,
                arrival_time: arrival,
                burst_time: burst,
                priority
            };
        });
    }

    function renderResults(result) {
        $("results-placeholder").hidden = true;
        $("results-content").hidden = false;

        const gantt = $("gantt-chart");
        gantt.replaceChildren();

        const colorIndex = new Map();

        for (const segment of result.gantt) {
            const block = document.createElement("div");
            block.className = "gantt-block";

            if (segment.pid === "IDLE") {
                block.classList.add("idle");
            } else {
                if (!colorIndex.has(segment.pid)) {
                    colorIndex.set(segment.pid, colorIndex.size % 8);
                }
                block.dataset.c = colorIndex.get(segment.pid);
            }
            block.style.flexGrow = Math.max(1, segment.end - segment.start);
            block.title = `${segment.pid}: ${segment.start}–${segment.end}`;

            const label = document.createElement("strong");
            label.textContent = segment.pid;

            const times = document.createElement("span");
            times.textContent = `${segment.start} – ${segment.end}`;

            block.append(label, times);
            gantt.appendChild(block);
        }

        const metrics = $("metrics");
        metrics.replaceChildren();

        // Throughput and CPU utilization come from the timeline itself.
        const totalTime = Math.max(
            ...result.processes.map((p) => p.completion_time)
        );
        const busyTime = result.gantt
            .filter((segment) => segment.pid !== "IDLE")
            .reduce((sum, segment) => sum + (segment.end - segment.start), 0);

        const throughput = result.processes.length / totalTime;
        const cpuUtilization = (busyTime / totalTime) * 100;

        const metricLabels = [
            ["Average Waiting Time", result.averages.waiting_time.toFixed(2), ""],
            ["Average Turnaround Time", result.averages.turnaround_time.toFixed(2), ""],
            ["Average Response Time", result.averages.response_time.toFixed(2), ""],
            ["Throughput", throughput.toFixed(2), "processes per time unit"],
            ["CPU Utilization", `${cpuUtilization.toFixed(1)}%`, `busy ${busyTime} of ${totalTime} time units`]
        ];

        for (const [label, value, note] of metricLabels) {
            const card = document.createElement("div");
            card.className = "metric-card";

            const heading = document.createElement("h4");
            heading.textContent = label;

            const number = document.createElement("p");
            number.textContent = value;

            card.append(heading, number);

            if (note) {
                const hint = document.createElement("span");
                hint.className = "metric-note";
                hint.textContent = note;
                card.appendChild(hint);
            }

            metrics.appendChild(card);
        }

        const resultsTable = $("results-table");
        resultsTable.replaceChildren();

        for (const process of result.processes) {
            const row = document.createElement("tr");

            const columns = [
                process.pid,
                process.arrival_time,
                process.burst_time,
                process.start_time,
                process.completion_time,
                process.turnaround_time,
                process.waiting_time,
                process.response_time
            ];

            for (const value of columns) {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            }

            resultsTable.appendChild(row);
        }
    }
    
    async function loadSavedWorkloads() {
        savedWorkloadSelect.replaceChildren(
            new Option("Loading saved workloads...", "")
        );

        try {
            const data = await requestJson(
                "/api/workloads",
                {},
                "Could not load workloads."
            );

            const options = document.createDocumentFragment();

            if (!data.workloads.length) {
                options.appendChild(new Option("No saved workloads found", ""));
            } else {
                options.appendChild(new Option("Select a saved workload", ""));

                for (const workload of data.workloads) {
                    options.appendChild(
                        new Option(
                            `${workload.workload_name} (ID: ${workload.workload_id})`,
                            workload.workload_id
                        )
                    );
                }
            }

            savedWorkloadSelect.replaceChildren(options);
        } catch (error) {
            savedWorkloadSelect.replaceChildren(
                new Option("Failed to load workloads", "")
            );
            showMessage(error.message, true);
        }
    }

    async function loadSelectedWorkload() {
        const workloadId = savedWorkloadSelect.value;

        if (!workloadId) {
            showMessage("Select a saved workload first.", true);
            return;
        }

        setButtonBusy(loadWorkloadButton, true, "Loading...", "Load Workload");

        try {
            const data = await requestJson(
                `/api/workloads/${encodeURIComponent(workloadId)}`,
                {},
                "Could not load workload."
            );

            processTable.replaceChildren();

            for (const process of data.processes) {
                addProcess(process.pid);
                const row = processTable.lastElementChild;

                row.querySelector(".arrival").value = process.arrival_time;
                row.querySelector(".burst").value = process.burst_time;
                row.querySelector(".priority").value = process.priority;
            }

            workloadName.value = data.workload.workload_name;
            updateAlgorithmFields();

            showMessage(
                `Loaded "${data.workload.workload_name}" with ${data.processes.length} processes.`
            );
        } catch (error) {
            showMessage(error.message, true);
        } finally {
            setButtonBusy(loadWorkloadButton, false, "Loading...", "Load Workload");
        }
    }

    function downloadCsv(url) {
        window.location.href = url;
    }

    exportHistoryButton.addEventListener("click", () => {
        downloadCsv("/api/export/history");
    });

    exportProcessDetailsButton.addEventListener("click", () => {
        const runId = exportRunSelect.value;

        if (!runId) {
            showMessage("Select a simulation run first.", true);
            return;
        }

        downloadCsv(`/api/export/simulation/${encodeURIComponent(runId)}`);
    });




   
    async function loadHistory() {
        const historyMessage = $("history-message");
        const table = $("history-table");

        historyMessage.textContent = "Loading history...";

        try {
            const data = await requestJson(
                "/api/history",
                {},
                "Could not load history."
            );

            const history = data.history || [];
            const tableRows = document.createDocumentFragment();
            const exportOptions = document.createDocumentFragment();

            exportOptions.appendChild(new Option("Select a simulation run", ""));

            for (const run of history) {
                exportOptions.appendChild(
                    new Option(
                        `Run ${run.run_id} — ${run.workload_name} (${run.algorithm})`,
                        run.run_id
                    )
                );

                const row = document.createElement("tr");
                const values = [
                    run.run_id,
                    run.workload_name,
                    run.algorithm,
                    Number(run.average_waiting_time).toFixed(2),
                    Number(run.average_turnaround_time).toFixed(2),
                    Number(run.average_response_time).toFixed(2),
                    run.created_at
                ];

                for (const value of values) {
                    const cell = document.createElement("td");
                    cell.textContent = value ?? "—";
                    row.appendChild(cell);
                }

                const actionCell = document.createElement("td");
                const deleteButton = document.createElement("button");

                deleteButton.type = "button";
                deleteButton.textContent = "Delete";
                deleteButton.className = "button secondary";
                deleteButton.dataset.runId = run.run_id;

                actionCell.appendChild(deleteButton);
                row.appendChild(actionCell);
                tableRows.appendChild(row);
            }

            table.replaceChildren(tableRows);
            exportRunSelect.replaceChildren(exportOptions);

            historyMessage.textContent = history.length
                ? `${data.count ?? history.length} saved simulation(s).`
                : "No simulation history yet.";
        } catch (error) {
            historyMessage.textContent = `History error: ${error.message}`;
            exportRunSelect.replaceChildren(
                new Option("Could not load simulation runs", "")
            );
        }
    }

    $("history-table").addEventListener("click", async (event) => {
        const deleteButton = event.target.closest("button[data-run-id]");

        if (!deleteButton) return;

        const runId = deleteButton.dataset.runId;
        const confirmed = window.confirm(
            `Delete simulation run ${runId}? This cannot be undone.`
        );

        if (!confirmed) return;

        deleteButton.disabled = true;
        deleteButton.textContent = "Deleting...";

        try {
            const result = await requestJson(
                `/api/history/${encodeURIComponent(runId)}`,
                { method: "DELETE" },
                "Could not delete simulation."
            );

            showMessage(result.message || "Simulation deleted successfully.");
            await loadHistory();
        } catch (error) {
            showMessage(`Delete failed: ${error.message}`, true);
            deleteButton.disabled = false;
            deleteButton.textContent = "Delete";
        }
    });

    async function checkApi() {
        const status = $("api-status");

        try {
            await requestJson("/api/health", {}, "API unavailable");
            status.textContent = "API connected";
            status.classList.remove("offline");
            status.classList.add("connected");
        } catch {
            status.textContent = "API disconnected";
            status.classList.remove("connected");
            status.classList.add("offline");
        }
    }

    addButton.addEventListener("click", () => {
        addProcess();
        showMessage("Process added.");
    });

    resetButton.addEventListener("click", () => {
        processTable.replaceChildren();
        addProcess("P1");
        updateAlgorithmFields();
        $("results-content").hidden = true;
        $("results-placeholder").hidden = false;
        showMessage("Processes reset.");
    });

    function updateAlgorithmFields() {
        const algorithm = algorithmSelect.value;

        quantumField.hidden = algorithm !== "Round Robin";
        priorityHeading.hidden = !usesPriority(algorithm);

        processTable.querySelectorAll(".priority").forEach((input) => {
            input.closest("td").hidden = !usesPriority(algorithm);
        });
    }

    algorithmSelect.addEventListener("change", updateAlgorithmFields);

    runButton.addEventListener("click", async () => {
        try {
            const processes = collectProcesses();
            const algorithm = algorithmSelect.value;
            const body = {
                workload_name: workloadName.value.trim(),
                algorithm,
                processes
            };

            if (!body.workload_name) {
                throw new Error("Enter a workload name.");
            }

            if (algorithm === "Round Robin") {
                body.quantum = Number(quantumInput.value);

                if (!Number.isInteger(body.quantum) || body.quantum <= 0) {
                    throw new Error("Time quantum must be a positive integer.");
                }
            }

            runButton.disabled = true;
            runButton.textContent = "Running...";
            showMessage("Running simulation...");

            const result = await requestJson(
                "/api/simulate",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(body)
                },
                "Simulation failed."
            );

            renderResults(result);
            showMessage(
                `Simulation saved successfully. Run ID: ${result.run_id}`
            );

            await loadHistory();
        } catch (error) {
            showMessage(error.message, true);
        } finally {
            runButton.disabled = false;
            runButton.textContent = "Run Simulation";
        }
    });

   
    refreshHistoryButton.addEventListener("click", loadHistory);


    addProcess("P1");

    loadWorkloadButton.addEventListener("click", loadSelectedWorkload);

    checkApi();
    loadHistory();
    loadSavedWorkloads();

    // ---- Floating section dock: sliding highlight + scroll spy ----
    const dock = $("dock");
    const dockLinks = [...dock.querySelectorAll("a")];
    const dockBlob = dock.querySelector(".dock-blob");
    const dockSections = dockLinks.map((a) => $(a.dataset.target));

    function setActive(id) {
        let activeLink = dockLinks[0];

        for (const link of dockLinks) {
            const isActive = link.dataset.target === id;
            link.setAttribute("aria-current", isActive ? "true" : "false");
            if (isActive) activeLink = link;
        }

        dockBlob.style.width = `${activeLink.offsetWidth}px`;
        dockBlob.style.transform = `translateX(${activeLink.offsetLeft}px)`;
    }

    function updateActiveFromScroll() {
        const atBottom =
            window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6;

        if (atBottom) {
            setActive(dockSections[dockSections.length - 1].id);
            return;
        }

        const probe = window.innerHeight * 0.4;
        let current = dockSections[0];

        for (const section of dockSections) {
            if (section.getBoundingClientRect().top <= probe) current = section;
        }

        setActive(current.id);
    }

    for (const link of dockLinks) {
        link.addEventListener("click", () => setActive(link.dataset.target));
    }

    let scrollUpdatePending = false;

    function scheduleActiveUpdate() {
        if (scrollUpdatePending) return;

        scrollUpdatePending = true;
        window.requestAnimationFrame(() => {
            updateActiveFromScroll();
            scrollUpdatePending = false;
        });
    }

    window.addEventListener("scroll", scheduleActiveUpdate, { passive: true });
    window.addEventListener("resize", scheduleActiveUpdate);
    updateActiveFromScroll();

    if (document.fonts?.ready) {
        document.fonts.ready.then(scheduleActiveUpdate);
    }
});
