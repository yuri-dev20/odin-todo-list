export function addProject(projectsList, form) {
    const title = form.title.value;
    const description = form.description.value;
    const dueDate = form.dueDate.value;
    const priority = form.priority.value;

    const newProject = {
        title,
        description,
        dueDate,
        priority,
        todos: [],
    };

    // If theres a list get it if not returns a empty
    const projects = JSON.parse(localStorage.getItem("projects")) || [];

    projects.push(newProject);

    localStorage.setItem("projects", JSON.stringify(projects));

    loadProjectList(projectsList);
}

export function loadProjectList(projectList) {
    const projects = JSON.parse(localStorage.getItem("projects")) || [];

    projectList.innerHTML = "";

    projects.forEach(project => {
        const listItem = document.createElement("li");
        listItem.classList.add("project");
        listItem.textContent = project.title;

        projectList.appendChild(listItem);
    });
}