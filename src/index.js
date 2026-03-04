import "./styles.css";
import { load_new_todo } from "./content_pages/new_todo_form.js";
import { addProject } from "./project_handlers/project_list.js";
import { loadProjectList } from "./project_handlers/project_list.js";

const newProjectBtn = document.querySelector(".new-project-btn");
const content = document.querySelector(".content");
const projectsList = document.querySelector(".projects");

document.addEventListener("DOMContentLoaded", () => {
    loadProjectList(projectsList);
});

newProjectBtn.addEventListener("click", () => {
    content.innerHTML = "";
    const form = load_new_todo();
    content.appendChild(form);

    const submitBtn = document.querySelector(".form-btn");

    submitBtn.addEventListener("click", (e) => {
        e.preventDefault();
        addProject(projectsList, form);
        form.reset();
    });
});