import { getMyTasksLogic, getTasksLogic } from "../task.js";
export function renderKabanBoard(type) {
  const boardContainer = document.getElementById("Kanban-board");
  boardContainer.innerHTML = `
    <div class="flex gap-6 min-h-full">
      <div class="w-80 flex flex-col gap-4">
        <div class="flex items-center justify-between px-2">
          <div class="flex items-center gap-2">
            <h3 class="font-bold text-slate-700">To do</h3>
            <span id="todo-count" class="bg-slate-200 text-slate-600 text-[10px] font-black px-2 py-0.5 rounded-full">0</span>
          </div>
        </div>
        <div id="todo-column" class="flex flex-col gap-4 min-h-[150px]"></div>
      </div>

      <div class="w-80 flex flex-col gap-4">
        <div class="flex items-center justify-between px-2">
          <div class="flex items-center gap-2">
            <h3 class="font-bold text-indigo-600">In Progress</h3>
            <span id="inprogress-count" class="bg-indigo-100 text-indigo-600 text-[10px] font-black px-2 py-0.5 rounded-full">0</span>
          </div>
        </div>
        <div id="inprogress-column" class="flex flex-col gap-4 min-h-[150px]"></div>
      </div>

      <div class="w-80 flex flex-col gap-4">
        <div class="flex items-center justify-between px-2">
          <div class="flex items-center gap-2">
            <h3 class="font-bold text-rose-500">In Review</h3>
            <span id="inreview-count" class="bg-rose-100 text-rose-600 text-[10px] font-black px-2 py-0.5 rounded-full">0</span>
          </div>
        </div>
        <div id="inreview-column" class="flex flex-col gap-4 min-h-[150px]"></div>
      </div>

    <div class="w-80 flex flex-col gap-4">
        <div class="flex items-center justify-between px-2">
          <div class="flex items-center gap-2">
            <h3 class="font-bold text-green-500">Done</h3>
            <span id="done-count" class="bg-green-100 text-green-600 text-[10px] font-black px-2 py-0.5 rounded-full">0</span>
          </div>
        </div>
        <div id="done-column" class="flex flex-col gap-4 min-h-[150px]"></div>
      </div>
      </div>`;

  // Kick off the data fetching
  if (type === "all") {
    getTasksLogic();
  } else {
    getMyTasksLogic();
  }
}
