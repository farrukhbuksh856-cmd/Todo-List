const todoInput = document.querySelector("#todo-input");
const addBtn = document.querySelector("#add-btn");
const todoList = document.querySelector("#todo-list");

// Add Todo
const addTodo = () => {
    const todoText = todoInput.value.trim();

    // Empty input check
    if (todoText === "") {
        alert("Please enter a todo!");
        return;
    }

    // Create li
    const li = document.createElement("li");

    // Create checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create span
    const span = document.createElement("span");
    span.textContent = todoText;

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    // Add elements inside li
    li.append(checkbox, span, deleteBtn);

    // Add li to ul
    todoList.appendChild(li);

    // Clear input
    todoInput.value = "";

    // Focus input
    todoInput.focus();

    // Delete Todo
    deleteBtn.addEventListener("click", () => {
        li.remove();
    });

    // Double click to edit
    span.addEventListener("dblclick", () => {
        const newText = prompt("Edit your todo:", span.textContent);

        if (newText !== null && newText.trim() !== "") {
            span.textContent = newText.trim();
        }
    });
};

// Add Todo when button is clicked
addBtn.addEventListener("click", addTodo);

// Add Todo when Enter key is pressed
todoInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTodo();
    }
});