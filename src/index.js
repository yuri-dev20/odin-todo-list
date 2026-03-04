import "./styles.css";
import { load_new_project_page} from "./content_pages/new_project_form.js";
import { load_project_list, add_project } from "./content_pages/project_list.js";

const newProjectBtn = document.querySelector(".new-project-btn");
const content = document.querySelector(".content");
const projectsList = document.querySelector(".projects");

document.addEventListener("DOMContentLoaded", () => {
    load_project_list(projectsList, content);
});

newProjectBtn.addEventListener("click", () => {
    content.innerHTML = "";
    const form = load_new_project_page();
    content.appendChild(form);

    const submitBtn = document.querySelector(".form-btn");

    submitBtn.addEventListener("click", (e) => {
        e.preventDefault();
        add_project(projectsList, form, content);
        form.remove();
    });
});
