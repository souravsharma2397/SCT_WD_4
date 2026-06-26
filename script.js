let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveData() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    const taskList = document.getElementById("taskList");
    const completedList = document.getElementById("completedList");

    taskList.innerHTML = "";
    completedList.innerHTML = "";

    tasks.forEach((task, index) => {

        let li = document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML = `

        <div class="taskInfo">

        <strong>${task.name}</strong>

        <small>${task.date} ${task.time}</small>

        </div>

        <div class="actions">

        ${
            !task.completed
            ?
            `<button class="done" onclick="completeTask(${index})">
            <i class="fa-solid fa-check"></i>
            </button>`
            :
            ""
        }

        <button class="edit" onclick="editTask(${index})">
        <i class="fa-solid fa-pen"></i>
        </button>

        <button class="delete" onclick="deleteTask(${index})">
        <i class="fa-solid fa-trash"></i>
        </button>

        </div>

        `;

        if(task.completed){
            completedList.appendChild(li);
        }else{
            taskList.appendChild(li);
        }

    });

}

function addTask(){

    let task=document.getElementById("task").value.trim();

    let date=document.getElementById("date").value;

    let time=document.getElementById("time").value;

    if(task===""){

        alert("Enter Task");

        return;

    }

    tasks.push({

        name:task,

        date:date,

        time:time,

        completed:false

    });

    document.getElementById("task").value="";
    document.getElementById("date").value="";
    document.getElementById("time").value="";

    saveData();

    renderTasks();

}

function completeTask(index){

    tasks[index].completed=true;

    saveData();

    renderTasks();

}

function deleteTask(index){

    if(confirm("Delete Task?")){

        tasks.splice(index,1);

        saveData();

        renderTasks();

    }

}

function editTask(index){

    let newTask=prompt("Edit Task",tasks[index].name);

    if(newTask!==null && newTask.trim()!==""){

        tasks[index].name=newTask;

        saveData();

        renderTasks();

    }

}

renderTasks();