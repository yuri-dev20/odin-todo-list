import { load_todos_page } from "./project_todos.js";

export function add_project(projectsList, form, content) {
    const title = form.title.value;
    const description = form.description.value;

    const newProject = {
        title,
        description,
        todos: [],
    };

    const projects = JSON.parse(localStorage.getItem("projects")) || [];
    projects.push(newProject);
    localStorage.setItem("projects", JSON.stringify(projects));

    load_project_list(projectsList, content);
}

export function load_project_list(projectList, content) {
    const projects = JSON.parse(localStorage.getItem("projects")) || [];

    projectList.innerHTML = "";

    projects.forEach(project => {
        const listItem = document.createElement("li");
        listItem.classList.add("project");
        listItem.textContent = project.title;

        listItem.addEventListener("click", () => {

            content.innerHTML = "";
            const todosPage = load_todos_page(project.title);
            content.appendChild(todosPage);
        });

        projectList.appendChild(listItem);
    });
}