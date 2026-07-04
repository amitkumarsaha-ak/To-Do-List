let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentPage = "active";
let editId = null;

const list = document.getElementById("todoList");
const fab = document.getElementById("fab");
const modal = document.getElementById("modal");
const saveBtn = document.getElementById("saveTask");
const cancelBtn = document.getElementById("cancel");
const navBtns = document.querySelectorAll(".nav");
const title = document.getElementById("pageTitle");

const textInput = document.getElementById("taskText");
const dateInput = document.getElementById("taskDate");
const timeInput = document.getElementById("taskTime");

function save(){
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

fab.addEventListener("click",()=>{
  editId = null;
  textInput.value="";
  dateInput.value="";
  timeInput.value="";
  modal.classList.remove("hidden");
});

cancelBtn.addEventListener("click",()=>{
  modal.classList.add("hidden");
});

saveBtn.addEventListener("click",()=>{

  if(!textInput.value.trim()) return;

  if(editId){
    tasks = tasks.map(t=>{
      if(t.id===editId){
        t.text = textInput.value;
        t.date = dateInput.value;
        t.time = timeInput.value;
      }
      return t;
    });
  }else{
    tasks.push({
      id:Date.now(),
      text:textInput.value,
      date:dateInput.value,
      time:timeInput.value,
      completed:false
    });
  }

  editId=null;
  modal.classList.add("hidden");
  save();
  render();
});

navBtns.forEach(btn=>{
  btn.addEventListener("click",()=>{

    document.querySelector(".nav.active").classList.remove("active");
    btn.classList.add("active");

    currentPage = btn.dataset.page;
    title.textContent = currentPage.toUpperCase() + " TASKS";

    render();
  });
});

function render(){

  list.innerHTML="";

  const filteredTasks = tasks.filter(t =>
    currentPage === "active" ? !t.completed : t.completed
  );

  filteredTasks.forEach(task=>{

    const li=document.createElement("li");
    li.className="todo";
    li.dataset.id=task.id;

    let actionsHTML = "";

    if(currentPage === "active"){
      actionsHTML = `
        <button class="edit">✎</button>
        <button class="done">✓</button>
        <button class="delete">✕</button>
      `;
    }

    li.innerHTML=`
      <div class="indicator"></div>

      <div class="content">
        <div class="title">${task.text}</div>
        <div class="time">${task.date || ""} ${task.time || ""}</div>
      </div>

      <div class="actions">
        ${actionsHTML}
      </div>
    `;

    list.appendChild(li);
  });
}

list.addEventListener("click",(e)=>{

  const card = e.target.closest(".todo");
  if(!card) return;

  const id = Number(card.dataset.id);
  const task = tasks.find(t=>t.id===id);

  if(e.target.classList.contains("edit")){
    editId = id;
    textInput.value = task.text || "";
    dateInput.value = task.date || "";
    timeInput.value = task.time || "";
    modal.classList.remove("hidden");
    return;
  }

  if(e.target.classList.contains("done")){
    tasks = tasks.map(t=>{
      if(t.id===id) t.completed = !t.completed;
      return t;
    });
  }

  if(e.target.classList.contains("delete")){
    tasks = tasks.filter(t=>t.id!==id);
  }

  save();
  render();
});

render();







