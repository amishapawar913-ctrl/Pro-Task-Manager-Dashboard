let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let streak = 0;

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const text = document.getElementById("taskInput").value;
  const priority = document.getElementById("priority").value;
  const category = document.getElementById("category").value;
  const due = document.getElementById("dueDate").value;

  if (text.trim() === "") return;

  tasks.push({
    text,
    priority,
    category,
    due,
    completed: false
  });

  document.getElementById("taskInput").value = "";
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  const search = document.getElementById("searchInput").value.toLowerCase();

  tasks
    .filter(task => task.text.toLowerCase().includes(search))
    .forEach((task, index) => {

      const li = document.createElement("li");
      li.classList.add(task.priority.toLowerCase());

      if (task.completed) li.classList.add("completed");

      li.innerHTML = `
        <span>
          ${task.text} 
          <small>(${task.category})</small>
          ${task.due ? `<small>Due: ${task.due}</small>` : ""}
        </span>
        <div>
          <button onclick="toggleTask(${index})">✔</button>
          <button onclick="deleteTask(${index})">🗑</button>
        </div>
      `;

      list.appendChild(li);
    });

  updateStats();
  updateCalendar();
  saveTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;

  if (tasks[index].completed) streak++;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function updateCalendar() {
  const calendarDiv = document.getElementById("calendarTasks");
  calendarDiv.innerHTML = "";

  tasks.forEach(task => {
    if (task.due) {
      const div = document.createElement("div");
      div.innerText = `${task.due} - ${task.text}`;
      calendarDiv.appendChild(div);
    }
  });
}

function updateStats() {
  const completed = tasks.filter(t => t.completed).length;
  const pending = tasks.length - completed;

  document.getElementById("streak").innerText = `🔥 Streak: ${streak} tasks completed`;

  const ctx = document.getElementById("taskChart");

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Completed', 'Pending'],
      datasets: [{
        data: [completed, pending]
      }]
    }
  });
}

function showSection(id) {
  document.querySelectorAll(".section").forEach(sec => {
    sec.classList.remove("active");
  });
  document.getElementById(id).classList.add("active");
}

document.getElementById("searchInput").addEventListener("input", renderTasks);

renderTasks();