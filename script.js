// DOM Elements
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage
document.addEventListener("DOMContentLoaded", loadTasks);

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    // Create new task element
    const li = document.createElement("li");
    li.innerHTML = `
        <span>${taskText}</span>
        <button onclick="removeTask(this)">حذف</button>
    `;

    taskList.appendChild(li);
    saveTask(taskText);
    taskInput.value = "";
}

function removeTask(button) {
    const li = button.parentElement;
    const taskText = li.querySelector("span").textContent;

    taskList.removeChild(li);
    removeTaskFromStorage(taskText);
}

function saveTask(task) {
    let tasks = getTasksFromStorage();
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function removeTaskFromStorage(task) {
    let tasks = getTasksFromStorage();
    tasks = tasks.filter(t => t !== task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getTasksFromStorage() {
    let tasks;
    if (localStorage.getItem("tasks") === null) {
        tasks = [];
    } else {
        tasks = JSON.parse(localStorage.getItem("tasks"));
    }
    return tasks;
}

function loadTasks() {
    let tasks = getTasksFromStorage();
    tasks.forEach(task => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span>${task}</span>
            <button onclick="removeTask(this)">حذف</button>
        `;
        taskList.appendChild(li);
    });
}