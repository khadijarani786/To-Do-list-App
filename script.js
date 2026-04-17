let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");

function saveTasks(){
localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(){

taskList.innerHTML="";

let completed = 0;

tasks.forEach((task,index)=>{

let li = document.createElement("li");

li.innerHTML=`
<span class="${task.completed ? 'completed':''}" onclick="toggleTask(${index})">
${task.text}
</span>

<div>
<button class="edit" onclick="editTask(${index})">Edit</button>
<button class="delete" onclick="deleteTask(${index})">Delete</button>
</div>
`;

taskList.appendChild(li);

if(task.completed) completed++;

});

totalTasks.innerText = tasks.length;
completedTasks.innerText = completed;

saveTasks();
}

addBtn.onclick=function(){

if(taskInput.value==="") return;

tasks.push({
text:taskInput.value,
completed:false
});

taskInput.value="";
renderTasks();

}

function deleteTask(index){

tasks.splice(index,1);
renderTasks();

}

function toggleTask(index){

tasks[index].completed=!tasks[index].completed;
renderTasks();

}

function editTask(index){

let newTask = prompt("Edit Task:",tasks[index].text);

if(newTask){
tasks[index].text=newTask;
renderTasks();
}

}

searchInput.addEventListener("keyup",function(){

let search = searchInput.value.toLowerCase();

document.querySelectorAll("li").forEach(li=>{

if(li.innerText.toLowerCase().includes(search)){
li.style.display="flex";
}
else{
li.style.display="none";
}

});

});

document.getElementById("toggleMode").onclick=function(){

document.body.classList.toggle("dark");

}

renderTasks();