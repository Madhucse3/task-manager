// --- 1. CORE LOGIN VALIDATOR ---
function handleLogin() {
    const role = document.getElementById("role-select").value;
    const usernameInput = document.getElementById("username").value;
    const passwordInput = document.getElementById("password").value;
    const errorMsg = document.getElementById("login-error");

    if (usernameInput === "admin" && passwordInput === "123") {
        errorMsg.innerText = "";
        
        const displayRole = role.charAt(0).toUpperCase() + role.slice(1);
        document.getElementById("user-role-display").innerText = displayRole + " Panel";

        document.getElementById("login-screen").classList.add("hidden");
        document.getElementById("main-dashboard").classList.remove("hidden");
        
        // Render system live timestamps upon opening access
        document.getElementById("live-date").innerText = new Date().toLocaleDateString('en-US', { 
            month: 'long', year: 'numeric', day: 'numeric' 
        });
        
        updateDashboardSummaryCount();
    } else {
        errorMsg.innerText = "Invalid username or password!";
    }
}

// --- 2. NAVIGATION SWITCHBOARD ---
function switchTab(targetTabId) {
    const allTabs = document.querySelectorAll(".tab-content");
    allTabs.forEach(tab => tab.classList.add("hidden"));

    document.getElementById(targetTabId).classList.remove("hidden");

    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach(item => item.classList.remove("active"));

    event.currentTarget.classList.add("active");
}

// --- 3. DYNAMIC CARD GENERATOR ENGINE ---
function addNewCustomTask() {
    const inputElement = document.getElementById("new-task-title");
    const priority = document.getElementById("task-priority").value;
    const taskText = inputElement.value.trim();

    if (taskText === "") {
        alert("Please specify a core task card title!");
        return;
    }

    const todoListContainer = document.getElementById("todo-list");
    const newCard = document.createElement("div");
    newCard.className = `task-card border-${priority}`;
    
    newCard.innerHTML = `
        <div class="task-card-header"><span class="priority-tag ${priority}">${priority}</span></div>
        <p>${taskText}</p>
        <div class="task-card-controls">
            <button onclick="moveTaskToDone(this)">✓ Mark Done</button>
        </div>
    `;

    todoListContainer.appendChild(newCard);
    logSystemActivity(`Custom task card created: "${taskText}"`);
    
    inputElement.value = "";
    updateDashboardSummaryCount();
}

// --- 4. STEP ACTION: PIPELINE TASK LIFTCYCLE ---
function moveTaskToDone(buttonElement) {
    const card = buttonElement.parentElement.parentElement;
    const taskTitle = card.querySelector("p").innerText;
    const priorityTag = card.querySelector(".priority-tag").outerHTML;
    
    const doneListContainer = document.getElementById("done-list");
    const archivedCard = document.createElement("div");
    archivedCard.className = "task-card completed-task";
    
    archivedCard.innerHTML = `
        <div class="task-card-header">${priorityTag}</div>
        <p>${taskTitle}</p>
        <div class="task-card-controls">
            <button onclick="this.parentElement.parentElement.remove(); updateDashboardSummaryCount();" class="delete-btn">✕ Delete</button>
        </div>
    `;
    
    card.remove();
    doneListContainer.appendChild(archivedCard);
    
    logSystemActivity(`Task completed and archived: "${taskTitle}"`);
    updateDashboardSummaryCount();
}

// --- 5. LOG SYSTEM ACTIVITY TIMELINE INJECTOR ---
function logSystemActivity(text) {
    const timeline = document.getElementById("activity-timeline");
    const newItem = document.createElement("div");
    newItem.className = "timeline-item";
    newItem.innerHTML = `
        <span class="time">Just Now</span>
        <p>${text}</p>
    `;
    timeline.insertBefore(newItem, timeline.firstChild);
}

// --- 6. REAL-TIME METRICS CALCULATION MATH ---
function updateDashboardSummaryCount() {
    const todoCount = document.getElementById("todo-list").children.length;
    const doneCount = document.getElementById("done-list").children.length;
    const total = todoCount + doneCount;
    
    document.getElementById("total-count").innerText = total;
    document.getElementById("pending-count").innerText = todoCount;
    document.getElementById("completed-count").innerText = doneCount;
    
    document.getElementById("todo-badge").innerText = todoCount;
    document.getElementById("done-badge").innerText = doneCount;
    
    // Dynamically re-calculate the percentage progress slider value bar
    const progressPercent = total > 0 ? Math.round((doneCount / total) * 100) : 0;
    const progressBar = document.getElementById("project-progress");
    progressBar.style.width = `${progressPercent}%`;
    progressBar.innerText = `${progressPercent}%`;
}

// Button Simulator Extra Action
function simulateReportExport() {
    alert("System Data Export: Core log summary sheet successfully generated and downloaded to background memory caches.");
}