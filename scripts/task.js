import { createTask, getTasks, getMyTasks } from "../data/task.js";
import { renderPopup } from "./components/popup.js";
import { initApp } from "./components/selects.js";
export function createTaskLogic() {
  initApp();
  // 2. Attach the listener to the NEWLY created form
  const form = document.getElementById("task-form");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    // Grab the values right when the button is clicked
    const assigned_user_id = document.getElementById("task-priority").value;
    const description = document.getElementById("task-desc").value;

    console.log("Values captured:", { assigned_user_id, description });

    const userData = JSON.parse(localStorage.getItem("userData"));
    const token = userData?.data?.token;

    const result = await createTask(token, assigned_user_id, description);
    if (result.success) {
      location.reload();
    } else {
      alert("Failed: " + result.message);
    }
  });
}

export async function getTasksLogic() {
  const userData = JSON.parse(localStorage.getItem("userData"));
  const token = userData?.data?.token;
  const result = await getTasks(token);

  if (result.success) {
    const tasks = result.data.data.task;

    const todoCol = document.getElementById("todo-column");
    const progressCol = document.getElementById("inprogress-column");
    const reviewCol = document.getElementById("inreview-column");
    const doneCol = document.getElementById("done-column");

    let todoCount = 0;
    let progressCount = 0;
    let reviewCount = 0;
    let doneCount = 0;

    tasks.forEach((task) => {
      const taskCard = `
        <div class="task-card bg-white p-5 rounded-2xl shadow-sm border border-slate-200/60">
          <div class="flex items-center justify-between mb-3">
            <span class="px-2 py-0.5 rounded-lg bg-orange-50 text-orange-600 text-[10px] font-bold uppercase tracking-wider">
               ${task.assigned_user.name}
            </span>        
         <button class="status-menu-btn p-1 hover:bg-slate-100 rounded-lg transition-colors" 
            data-task-id="${task.id}" 
            data-current-status="${task.status_id}">
          <i data-lucide="more-vertical" class="w-4 h-4 text-slate-300 pointer-events-none"></i>
        </button>
          </div>
          <h4 class="font-bold text-slate-800 text-sm mb-2 leading-relaxed tracking-tight">
            ${task.description}
          </h4>
          <div class="flex items-center justify-between mt-4">
            <div class="flex -space-x-2">
               <img src="https://i.pravatar.cc/100?u=${
                 task.user_id
               }" class="w-6 h-6 rounded-full border-2 border-white" />
            </div>
            <span class="text-[10px] text-slate-400 font-medium">${new Date(
              task.created_at
            ).toLocaleDateString()}</span>
          </div>
        </div>`;

      if (task.status_id === 1) {
        todoCol.innerHTML += taskCard;
        todoCount++;
      } else if (task.status_id === 2) {
        progressCol.innerHTML += taskCard;
        progressCount++;
      } else if (task.status_id === 3) {
        reviewCol.innerHTML += taskCard;
        reviewCount++;
      } else if (task.status_id === 4) {
        doneCol.innerHTML += taskCard;
        doneCount++;
      }
    });

    document.getElementById("todo-count").innerText = todoCount;
    document.getElementById("inprogress-count").innerText = progressCount;
    document.getElementById("inreview-count").innerText = reviewCount;
    document.getElementById("done-count").innerText = doneCount;

    if (window.lucide) lucide.createIcons();
  } else {
    alert("Error loading tasks.");
  }
  renderPopup();
}
export async function getMyTasksLogic() {
  const userData = JSON.parse(localStorage.getItem("userData"));
  const token = userData?.data?.token;
  const result = await getMyTasks(token);

  if (result.success) {
    const tasks = result.data.data.tasks;

    const todoCol = document.getElementById("todo-column");
    const progressCol = document.getElementById("inprogress-column");
    const reviewCol = document.getElementById("inreview-column");
    const doneCol = document.getElementById("done-column");

    let todoCount = 0;
    let progressCount = 0;
    let reviewCount = 0;
    let doneCount = 0;
    console.log(tasks);
    tasks.forEach((task) => {
      const taskCard = `
        <div class="task-card bg-white p-5 rounded-2xl shadow-sm border border-slate-200/60">
          <div class="flex items-center justify-between mb-3">
            <span class="px-2 py-0.5 rounded-lg bg-orange-50 text-orange-600 text-[10px] font-bold uppercase tracking-wider">
               ${task.assigned_user.name}
            </span>        
         <button class="status-menu-btn p-1 hover:bg-slate-100 rounded-lg transition-colors" 
            data-task-id="${task.id}" 
            data-current-status="${task.status_id}">
          <i data-lucide="more-vertical" class="w-4 h-4 text-slate-300 pointer-events-none"></i>
        </button>
          </div>
          <h4 class="font-bold text-slate-800 text-sm mb-2 leading-relaxed tracking-tight">
            ${task.description}
          </h4>
          <div class="flex items-center justify-between mt-4">
            <div class="flex -space-x-2">
               <img src="https://i.pravatar.cc/100?u=${
                 task.user_id
               }" class="w-6 h-6 rounded-full border-2 border-white" />
            </div>
            <span class="text-[10px] text-slate-400 font-medium">${new Date(
              task.created_at
            ).toLocaleDateString()}</span>
          </div>
        </div>`;

      if (task.status_id === 1) {
        todoCol.innerHTML += taskCard;
        todoCount++;
      } else if (task.status_id === 2) {
        progressCol.innerHTML += taskCard;
        progressCount++;
      } else if (task.status_id === 3) {
        reviewCol.innerHTML += taskCard;
        reviewCount++;
      } else if (task.status_id === 4) {
        doneCol.innerHTML += taskCard;
        doneCount++;
      }
    });

    document.getElementById("todo-count").innerText = todoCount;
    document.getElementById("inprogress-count").innerText = progressCount;
    document.getElementById("inreview-count").innerText = reviewCount;
    document.getElementById("done-count").innerText = doneCount;

    if (window.lucide) lucide.createIcons();
  } else {
    alert("Error loading tasks.");
  }
  renderPopup();
}