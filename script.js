document.addEventListener("DOMContentLoaded", loadTasks);

function addTask() {
    let task = document.getElementById("taskInput").value;

    if (task.trim() === "") return;

    let formData = new FormData();
    formData.append("task", task);

    fetch("api.php?action=create", {
        method: "POST",
        body: formData
    }).then(() => {
        document.getElementById("taskInput").value = "";
        loadTasks();
    });
}

function loadTasks() {
    fetch("api.php?action=read")
        .then(res => res.json())
        .then(data => {
            let list = document.getElementById("taskList");
            list.innerHTML = "";

            const sortedTasks = [...data].sort((a, b) => {
                if (a.status === b.status) {
                    return a.id - b.id;
                }
                return a.status - b.status;
            });

            sortedTasks.forEach(task => {
                let li = document.createElement("li");
                li.setAttribute("data-id", task.id);

                if (task.status == 1) {
                    li.classList.add("completed");
                }

                li.innerHTML = `
                    <div class="task-left">
                        <input type="checkbox" 
                            ${task.status == 1 ? "checked" : ""} 
                            onchange="toggleTask(${task.id}, this.checked)">
                        
                        <span class="task-text" ondblclick="enableEdit(${task.id}, this)">${escapeHtml(task.task_name)}</span>
                    </div>

                    <div class="task-actions">
                        <button class="edit" onclick="editTask(${task.id})">✏️</button>
                        <button class="delete" onclick="deleteTask(${task.id})">✕</button>
                    </div>
                `;

                list.appendChild(li);
            });
        });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function enableEdit(id, spanElement) {
    const currentText = spanElement.textContent;
    const input = document.createElement('input');
    input.type = 'text';
    input.value = currentText;
    input.className = 'edit-input';
    
    spanElement.style.display = 'none';
    spanElement.parentNode.insertBefore(input, spanElement);
    input.focus();
    
    input.addEventListener('blur', function() {
        const newText = input.value.trim();
        if (newText !== '' && newText !== currentText) {
            updateTaskText(id, newText, spanElement);
        } else {
            spanElement.style.display = 'inline';
        }
        input.remove();
    });
    
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            input.blur();
        }
    });
}

function editTask(id) {
    const li = document.querySelector(`li[data-id="${id}"]`);
    const span = li.querySelector('.task-text');
    enableEdit(id, span);
}

function updateTaskText(id, newText, spanElement) {
    let formData = new FormData();
    formData.append("id", id);
    formData.append("task_name", newText);

    fetch("api.php?action=edit", {
        method: "POST",
        body: formData
    }).then(response => response.text())
      .then(() => {
          spanElement.textContent = newText;
          spanElement.style.display = 'inline';
          loadTasks();
      })
      .catch(() => {
          spanElement.style.display = 'inline';
          alert('Failed to update task');
      });
}

function toggleTask(id, checked) {
    let formData = new FormData();
    formData.append("id", id);
    formData.append("status", checked ? 1 : 0);

    fetch("api.php?action=update", {
        method: "POST",
        body: formData
    }).then(loadTasks);
}

function deleteTask(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        let formData = new FormData();
        formData.append("id", id);

        fetch("api.php?action=delete", {
            method: "POST",
            body: formData
        }).then(loadTasks);
    }
}