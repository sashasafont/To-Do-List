// Este archivo contiene la lógica de la aplicación To-Do List.

const taskInput = document.getElementById('task-input');
const addTaskButton = document.getElementById('add-task-button');
const taskListContainer = document.getElementById('task-list');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
    taskListContainer.innerHTML = '';
    if (tasks.length === 0) {
        taskListContainer.innerHTML = '<p style="text-align: center; color: #999;">No hay tareas. ¡Añade una!</p>';
        return;
    }
    
    tasks.forEach((task, index) => {
        const taskItem = document.createElement('div');
        taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
        taskItem.innerHTML = `
            <div class="task-content">
                <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${index})">
                <span>${task.text}</span>
            </div>
            <div class="task-actions">
                <button class="edit-btn" onclick="editTask(${index})">✏️ Editar</button>
                <button class="delete-btn" onclick="deleteTask(${index})">🗑️ Eliminar</button>
            </div>
        `;
        taskListContainer.appendChild(taskItem);
    });
}

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') {
        alert('Por favor, escribe una tarea');
        return;
    }
    tasks.push({ text: taskText, completed: false });
    taskInput.value = '';
    taskInput.focus();
    saveTasks();
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function editTask(index) {
    const newTaskText = prompt('Editar tarea:', tasks[index].text);
    if (newTaskText !== null && newTaskText.trim()) {
        tasks[index].text = newTaskText.trim();
        saveTasks();
        renderTasks();
    }
}

function deleteTask(index) {
    if (confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    }
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

addTaskButton.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Inicializar
renderTasks();