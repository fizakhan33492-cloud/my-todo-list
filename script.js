
let task = document.getElementById("task");
let list = document.getElementById("list");

function addTask() {
    let li = document.createElement("li");
    li.innerHTML = task.value;

    list.appendChild(li);
    task.value = "";
}

document.getElementById("add").addEventListener("click", addTask);

task.addEventListener("keypress", function(e) {
    if (e.key == "Enter") {
        addTask();
    }
});

document.getElementById("reset").addEventListener("click", function() {
    list.innerHTML = "";
});
