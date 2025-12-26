export function renderAside(page) {
  if (page === "dashboard") {
    document.getElementById(
      "aside"
    ).innerHTML = `<div class="p-6 flex items-center gap-3">
        <!-- Custom ProTasks Logo: Centered lines, middle is longest, thickened -->
        <div
          class="w-9 h-9 bg-indigo-600 rounded-xl flex flex-col items-center justify-center gap-1 shadow-lg shadow-indigo-200"
        >
          <div class="w-3 h-1 bg-white rounded-full"></div>
          <div class="w-5 h-1 bg-white rounded-full"></div>
          <div class="w-3 h-1 bg-white rounded-full"></div>
        </div>
        <span class="text-xl font-extrabold tracking-tight text-indigo-600"
          >ProTasks</span
        >
      </div>
      <hr class="border-slate-100 mx-6" />
      <nav class="flex-1 px-4 space-y-8 mt-6">
        <div>
          <p
            class="ml-3 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4"
          >
            Menu
          </p>
          <div class="space-y-1">
            <a
              href="../../dashboard.html"
              class="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-indigo-600 bg-indigo-50 rounded-xl transition-all"
            >
              <i data-lucide="layout-grid" class="w-5 h-5"></i> Dashboard
            </a>
            
            <a
              href="../../my-tasks.html"
              class="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
            >
              <i data-lucide="square-check" class="w-5 h-5"></i> My Tasks
            </a>
          </div>
        </div>
        <div>
          <p
            class="ml-3 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4"
          >
            Messages
          </p>
          <div class="space-y-1">
            <a
              href="#"
              class="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
            >
              <i data-lucide="slack" class="w-5 h-5"></i> Slack
            </a>
            <a
              href="#"
              class="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
            >
              <i data-lucide="github" class="w-5 h-5"></i> GitHub
            </a>
            <a
              href="#"
              class="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
            >
              <i data-lucide="mail" class="w-5 h-5"></i> Gmail
            </a>
          </div>
        </div>
      </nav>`;
  }
  else if (page === "my-tasks") {
    document.getElementById(
      "aside"
    ).innerHTML = `<div class="p-6 flex items-center gap-3">
        <!-- Custom ProTasks Logo: Centered lines, middle is longest, thickened -->
        <div
          class="w-9 h-9 bg-indigo-600 rounded-xl flex flex-col items-center justify-center gap-1 shadow-lg shadow-indigo-200"
        >
          <div class="w-3 h-1 bg-white rounded-full"></div>
          <div class="w-5 h-1 bg-white rounded-full"></div>
          <div class="w-3 h-1 bg-white rounded-full"></div>
        </div>
        <span class="text-xl font-extrabold tracking-tight text-indigo-600"
          >ProTasks</span
        >
      </div>
      <hr class="border-slate-100 mx-6" />
      <nav class="flex-1 px-4 space-y-8 mt-6">
        <div>
          <p
            class="ml-3 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4"
          >
            Menu
          </p>
          <div class="space-y-1">
            <a
              href="../../dashboard.html"
              class="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
            >
              <i data-lucide="layout-grid" class="w-5 h-5"></i> Dashboard
            </a>
            
            <a
              href="../../my-tasks.html"
              class="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-indigo-600 bg-indigo-50 rounded-xl transition-all"
            >
              <i data-lucide="square-check" class="w-5 h-5"></i> My Tasks
            </a>
          </div>
        </div>
        <div>
          <p
            class="ml-3 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4"
          >
            Messages
          </p>
          <div class="space-y-1">
            <a
              href="#"
              class="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
            >
              <i data-lucide="slack" class="w-5 h-5"></i> Slack
            </a>
            <a
              href="#"
              class="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
            >
              <i data-lucide="github" class="w-5 h-5"></i> GitHub
            </a>
            <a
              href="#"
              class="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
            >
              <i data-lucide="mail" class="w-5 h-5"></i> Gmail
            </a>
          </div>
        </div>
      </nav>`;
  }
}
