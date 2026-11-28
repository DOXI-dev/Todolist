const todolist = document.getElementById("todolist");

function save() {
    const tasks = [];
    todolist.querySelectorAll("div").forEach((line) => {
        tasks.push({
            text: line.querySelector('input[type="text"]').value,
            checked: line.querySelector('input[type="checkbox"]').checked
        });
    });
    localStorage.setItem("todolist", JSON.stringify(tasks));
}

function createLine(text = "", checked = false) {
    const line = document.createElement("div");

    const newInput = document.createElement("input");
    newInput.type = "checkbox";
    newInput.checked = checked;
    newInput.addEventListener("change", save);

    newInput.style.opacity = "1";
    newInput.style.width = "20px";
    newInput.style.height = "20px";
    newInput.style.position = "static";

    const label = document.createElement("label");
    label.append(newInput, " ");

    const textInput = document.createElement("input");
    textInput.type = "text";
    textInput.placeholder = "New task...";
    textInput.value = text;
    textInput.addEventListener("input", save);
    textInput.style.width = "auto";

    const remove = document.createElement("button");
    remove.textContent = "-";
    remove.style.marginLeft = "5px";
    remove.onclick = () => {
        line.remove();
        save();
    };

    line.append(label, textInput, remove);
    todolist.append(line);

    todolist.scrollTop = todolist.scrollHeight;
}

const savedTasks = JSON.parse(localStorage.getItem("todolist") || "[]");
savedTasks.forEach((task) => createLine(task.text, task.checked));

document.getElementById("add").addEventListener("click", () => {
    createLine();
    save();
});