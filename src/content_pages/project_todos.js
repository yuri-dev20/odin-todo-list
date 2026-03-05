import { parseISO, isBefore } from 'date-fns';
import { add_todo_to_project, render_todo } from "./todo_handlers.js";
import { load_project_list } from './project_list.js';

export function load_todo_form_page() {
    const form = document.createElement("form");
    form.classList.add("todo-input-form");

    form.innerHTML = `
        <input type="text" name="text" placeholder="New task" required/>
        <input type="text" name="description" placeholder="Write a short description" maxlength="100"/>
        <p>Date format: MM / DD / YYYY</p>
        <input type="date" name="dueDate"/>
        <select name="priority">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
        </select>
        
        <button type="submit" class="form-todo-btn">Add Todo</button>
        <button type="button" class="cancel-btn">Cancel</button>
        
    `;

    return form;
}

export function load_todos_page(projectTitle) {
    const projectContainer = document.createElement("div");
    projectContainer.classList.add("project-container");

    const projects = JSON.parse(localStorage.getItem("projects")) || [];
    const project = projects.find(p => p.title === projectTitle);

    const projectSummary = document.createElement("div");
    projectSummary.classList.add("project-summary");

    const title = document.createElement("h2");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const addTodoBtn = document.createElement("button");
    addTodoBtn.classList.add("add-todo-btn");
    addTodoBtn.textContent = "Add new todo";

    const deleteProjectBtn = document.createElement("button");
    deleteProjectBtn.classList.add("delete-project-btn");
    deleteProjectBtn.textContent = "Delele project";

    const table = document.createElement("table");

    table.classList.add("todos-table");
    table.innerHTML = `
        <thead>
            <tr>
                <th>Task</th>
                <th>Description</th>
                <th>Due Date</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody class="todos-body"></tbody>
    `;

    projectSummary.append(title, description, addTodoBtn, deleteProjectBtn);
    projectContainer.append(projectSummary, table);

    project.todos.forEach(todo => {
        render_todo(todo, table.querySelector(".todos-body"));
    });

    addTodoBtn.addEventListener("click", () => {
        if (!projectContainer.querySelector(".todo-input-form")) {
            const form = load_todo_form_page();
            table.classList.add("hidden");

            projectContainer.appendChild(form);

            form.addEventListener("submit", (e) => {
                e.preventDefault();

                const text = form.text.value;
                const description = form.description.value || "-";
                const priority = form.priority.value;
                const dueDateInput = form.dueDate.value;
                let dueDate = dueDateInput ? parseISO(dueDateInput) : null;

                if (dueDate && isBefore(dueDate, new Date())) {
                    alert("Due date cannot be in the past!");
                    return;
                }

                if (text && priority) {
                    const newTodo = add_todo_to_project(project.title, text, description, priority, dueDate);
                    const tbody = table.querySelector(".todos-body");
                    render_todo(newTodo, tbody);

                    form.reset();
                    form.remove();
                    table.classList.remove("hidden");
                } else {
                    alert("Please fill in all required fields.");
                }
            });

            const cancelBtn = form.querySelector(".cancel-btn");
            cancelBtn.addEventListener("click", () => {
                form.remove();
                table.classList.remove("hidden");
            });
        }
    });

    deleteProjectBtn.addEventListener("click", () => {    
        if (!confirm("Do you really want to delete this project?")) return;

        const projects = JSON.parse(localStorage.getItem("projects")) || [];    
        const updatedProjects = projects.filter(p => p.title !== projectTitle);

        localStorage.setItem("projects", JSON.stringify(updatedProjects));
    
        const projectList = document.querySelector(".projects");
        const content = document.querySelector(".content");
        content.innerHTML = "";

    
        load_project_list(projectList, content);
    });

    return projectContainer;
}