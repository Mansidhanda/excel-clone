let taskList = [];
function renderTasks() {
    const taskListElement = document.getElementById('task-list');
    taskListElement.innerHTML = '';

   
    taskList.forEach((task, index) => {
        const li = document.createElement('li');
        li.classList.toggle('completed', task.completed);

        
        const taskText = document.createElement('span');
        taskText.textContent = task.name;
        li.appendChild(taskText);

        const completeBtn = document.createElement('button');
        completeBtn.textContent = task.completed ? 'Undo' : 'Complete';
        completeBtn.onclick = () => toggleTaskCompletion(index);
        li.appendChild(completeBtn);

        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.classList.add('remove-btn');
        removeBtn.onclick = () => removeTask(index);
        li.appendChild(removeBtn);

        taskListElement.appendChild(li);
    });
}


function addTask() {
    const taskInput = document.getElementById('task-input');
    const taskName = taskInput.value.trim();

    if (taskName) {
        taskList.push({ name: taskName, completed: false });
        taskInput.value = ''; 
        renderTasks();
    }
}

function removeTask(index) {
    taskList.splice(index, 1);
    renderTasks();
}

function toggleTaskCompletion(index) {
    taskList[index].completed = !taskList[index].completed;
    renderTasks();
}


renderTasks();
