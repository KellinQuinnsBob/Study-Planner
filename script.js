let tasks = [];

const input = document.getElementById("taskInput");
const date = document.getElementById("dueDate");
const time = document.getElementById("dueTime");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");

// Function to add a task to the list visually
function addTaskToList(text, dateValue, timeValue) {
  const li = document.createElement("li");
  li.textContent = `${text} — ${dateValue} ${timeValue}`;

  const delBtn = document.createElement("button");
  delBtn.textContent = "❌";
  delBtn.style.marginLeft = "10px";

  delBtn.addEventListener("click", () => {
    li.remove();

    // Remove from tasks array
    tasks = tasks.filter(t => !(t.text === text && t.date === dateValue && t.time === timeValue));

    // Update localStorage
    localStorage.setItem("tasks", JSON.stringify(tasks));
  });

  li.appendChild(delBtn);
  list.appendChild(li);
}

// Load saved tasks on startup
window.onload = () => {
  const saved = JSON.parse(localStorage.getItem("tasks"));
  if (saved) {
    tasks = saved;
    saved.forEach(task => {
      addTaskToList(task.text, task.date, task.time);
    });
  }
};

// Add new task
button.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") return;

  addTaskToList(text, date.value, time.value);

  tasks.push({
    text: text,
    date: date.value,
    time: time.value
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));

  input.value = "";
  date.value = "";
  time.value = "";
});
