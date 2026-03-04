import { format } from 'date-fns';

export function add_todo_to_project(projectTitle, text, description = "-", priority, dueDate) {
    const projects = JSON.parse(localStorage.getItem("projects")) || [];
    const project = projects.find(p => p.title === projectTitle);

    if (!description.trim()) {
        description = "-";
    }

    const newTodo = {
        text,
        description,
        priority,
        dueDate,
        completed: false
    };

    project.todos.push(newTodo);
    localStorage.setItem("projects", JSON.stringify(projects));

    return newTodo;
}

export function render_todo(todo, tbody) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
        <td>${todo.text}</td>
        <td>${todo.description}</td>
        <td>${todo.dueDate ? format(new Date(todo.dueDate), "MMM dd, yyyy") : "-"}</td>
        <td>${todo.priority}</td>
        <td><input type="checkbox" ${todo.completed ? "checked" : ""}></td>
        <td><button class="delete-btn">Delete</button></td>
    `;

    const checkbox = tr.querySelector("input[type='checkbox']");
    checkbox.addEventListener("change", () => {
        todo.completed = checkbox.checked;
        const projects = JSON.parse(localStorage.getItem("projects")) || [];
        const project = projects.find(p => p.todos.includes(todo));
        if (project) localStorage.setItem("projects", JSON.stringify(projects));
    });

    const deleteBtn = tr.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", () => {
        tr.remove();
        const projects = JSON.parse(localStorage.getItem("projects")) || [];
        const project = projects.find(p => p.todos.includes(todo));
        if (project) {
            project.todos = project.todos.filter(t => t !== todo);
            localStorage.setItem("projects", JSON.stringify(projects));
        }
    });

    tbody.appendChild(tr);
}