export function load_new_todo() {
    const todo_form = document.createElement("form");
    todo_form.classList.add("todo-form");

    todo_form.innerHTML = `

        <div class="project-details">
            <div class="project-info">
                <label for="project-title">
                    Project Title
                    <input type="text" placeholder="Project title" name="title" id="project-title">
                </label>

                <label for="project-desc">
                    Description
                    <textarea placeholder="Project description" name="description" id="project-desc" rows="4" cols="50"></textarea>
                </label>
                <button type="submit" class="form-btn">Create Project</button>
            </div>
        </div>

    `;

    return todo_form;
}