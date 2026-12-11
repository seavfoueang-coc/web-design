const tasks = [];
const taskForm = document.getElementById("taskForm");
const descriptionInput = document.getElementById("description");
const prioritySelect = document.getElementById("priority");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

function renderTasks() {
  taskList.replaceChildren();

  tasks.forEach((task) => {
    const listItem = document.createElement("li");
    const description = document.createElement("span");
    const priority = document.createElement("span");

    listItem.className = `task task--${task.priority.toLowerCase()}`;
    description.className = "task__description";
    description.textContent = task.description;
    priority.className = "task__priority";
    priority.textContent = task.priority;

    listItem.append(description, priority);
    taskList.append(listItem);
  });

  emptyMessage.hidden = tasks.length > 0;
}

function addTask(event) {
  event.preventDefault();
  const description = descriptionInput.value.trim();

  if (!description) {
    descriptionInput.focus();
    return;
  }

  tasks.push({
    description,
    priority: prioritySelect.value,
  });

  renderTasks();
  taskForm.reset();
  descriptionInput.focus();
}

taskForm.addEventListener("submit", addTask);
renderTasks();
