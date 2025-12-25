import { updateTask } from "../../data/task.js";
export function renderPopup() {
  const board = document.getElementById("Kanban-board");

  board.addEventListener("click", (e) => {
    const btn = e.target.closest(".status-menu-btn");
    if (!btn) return;

    const taskId = btn.dataset.taskId;

    let menu = document.getElementById("status-context-menu");
    if (!menu) {
      menu = document.createElement("div");
      menu.id = "status-context-menu";
      menu.className =
        "absolute bg-white shadow-xl border border-slate-100 rounded-xl p-2 z-50 flex flex-col gap-1 w-40";
      document.body.appendChild(menu);
    }

    const rect = btn.getBoundingClientRect();
    menu.style.top = `${rect.bottom + window.scrollY + 5}px`;
    menu.style.left = `${rect.left + window.scrollX - 120}px`;

    // 1. Store the taskId on the menu so the buttons can use it
    menu.dataset.activeTaskId = taskId;

    menu.innerHTML = `
      <p class="text-[10px] font-bold text-slate-400 px-2 py-1 uppercase">Move to:</p>
      <button data-status="1" class="status-opt text-left px-3 py-2 text-xs font-semibold hover:bg-slate-50 rounded-lg text-slate-600">To Do</button>
      <button data-status="2" class="status-opt text-left px-3 py-2 text-xs font-semibold hover:bg-slate-50 rounded-lg text-indigo-600">In Progress</button>
      <button data-status="3" class="status-opt text-left px-3 py-2 text-xs font-semibold hover:bg-slate-50 rounded-lg text-rose-600">In Review</button>
      <button data-status="4" class="status-opt text-left px-3 py-2 text-xs font-semibold hover:bg-slate-50 rounded-lg text-emerald-600">Done</button>
    `;
  });

  document.addEventListener("click", async (e) => {
    const option = e.target.closest(".status-opt");
    if (option) {
      const userData = JSON.parse(localStorage.getItem("userData"));
      const menu = document.getElementById("status-context-menu");
      const taskId = menu.dataset.activeTaskId;
      const newStatus = option.dataset.status;
      const response = await updateTask(
        userData?.data?.token,
        taskId,
        null,
        newStatus
      );
      location.reload();
      menu.remove();
      return;
    }
    if (!e.target.closest(".status-menu-btn")) {
      document.getElementById("status-context-menu")?.remove();
    }
  });
}
