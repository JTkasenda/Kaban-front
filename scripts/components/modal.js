import { createTaskLogic } from "../task.js";

export function renderModal() {
  // console.log(renderUserSelect());
  document.querySelector("#task-modal").innerHTML = `
    <div
        class="modal-content w-full max-w-lg bg-white rounded-[2rem] shadow-2xl overflow-hidden"
      >
        <div
          class="p-8 border-b border-slate-100 flex items-center justify-between"
        >
          <div>
            <h2 class="text-2xl font-extrabold text-slate-800 tracking-tight">
              Create New Task
            </h2>
            <p class="text-sm font-medium text-slate-500">
              Add details for your upcoming task
            </p>
          </div>
          <button
            id="close-modal"
            class="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-slate-100 transition-all"
          >
            <i data-lucide="x" class="w-6 h-6"></i>
          </button>
        </div>

        <form id="task-form" class="p-8 space-y-6">
          <div class="space-y-2">
            <label class="block text-sm font-bold text-slate-700"
              >Description</label
            >
            <textarea
              id="task-desc"
              rows="3"
              placeholder="What needs to be done?"
              class="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-medium text-slate-800 resize-none"
            ></textarea>
          </div>
          <div class="grid grid-cols-1 gap-6">
            <div class="space-y-2" id="assign-user-select">
              <label class="block text-sm font-bold text-slate-700"
                >Assign User</label
              >
              <select
                id="task-priority"
                class="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-bold text-sm text-slate-700 appearance-none"
              >
            </select>
            </div>
          </div>

          <div class="flex gap-4 pt-4">
            <button
              type="button"
              id="cancel-modal"
              class="flex-1 py-4 text-slate-600 font-bold hover:bg-slate-50 rounded-2xl transition-all"
            >
              Cancel
            </button>
            <button
              type="submit" id="create-task-btn"
              class="flex-1 py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all"
            >
              Create Task
            </button>
          </div>
        </form>
      </div>`;

  createTaskLogic();
}
