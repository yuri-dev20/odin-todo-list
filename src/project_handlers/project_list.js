export function addProject(projectsList, projectTitle) {
    const listItem = document.createElement("li");
    listItem.classList.add("project");

    const title = projectTitle;
    listItem.textContent = title

    projectsList.appendChild(listItem);
}