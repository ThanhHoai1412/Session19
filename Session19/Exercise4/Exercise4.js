let todoInput = document.getElementById("todoInput");
let addBtn = document.getElementById("addBtn");
let todoList = document.getElementById("todoList");
let count = document.getElementById("count");
let clearBtn = document.getElementById("clearBtn");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

let editIndex = -1;

function saveToLocalStorage() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {
    todoList.innerHTML = "";

    for (let i = 0; i < todos.length; i++) {
        let li = document.createElement("li");

        li.innerHTML = `
            <span>${todos[i]}</span>
            <div class="actions">
                <button class="editBtn" onclick="editTodo(${i})">Sửa</button>
                <button class="deleteBtn" onclick="deleteTodo(${i})">🗑</button>
            </div>
        `;

        todoList.appendChild(li);
    }

    count.textContent = todos.length;
}

addBtn.onclick = function () {
    let value = todoInput.value.trim();

    if (value === "") {
        alert("Vui lòng nhập công việc");
        return;
    }

    if (editIndex === -1) {
        todos.push(value);
    } else {
        todos[editIndex] = value;
        editIndex = -1;
        addBtn.textContent = "+";
    }

    todoInput.value = "";
    saveToLocalStorage();
    renderTodos();
};

function deleteTodo(index) {
    todos.splice(index, 1);
    saveToLocalStorage();
    renderTodos();
}

function editTodo(index) {
    todoInput.value = todos[index];
    editIndex = index;
    addBtn.textContent = "✓";
}

clearBtn.onclick = function () {
    todos = [];
    saveToLocalStorage();
    renderTodos();
};

renderTodos();