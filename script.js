const input = document.getElementById("taskInput");
const addBtn = document.querySelector("button");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.innerText = taskText;

  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "X";

  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);
  input.value = "";
}

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});
