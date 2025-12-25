import { renderModal } from "./components/modal.js";

export function initializeModalLogic() {
  renderModal();

  const taskModal = document.getElementById("task-modal");
  const openModalBtn = document.getElementById("add-task-btn");
  const closeModalBtn = document.getElementById("close-modal");
  const cancelModalBtn = document.getElementById("cancel-modal");
  const taskForm = document.getElementById("task-form");
  const todoColumn = document.getElementById("todo-column");
  const todoCount = document.getElementById("todo-count");

  const toggleModal = () => {
    taskModal.classList.toggle("modal-hidden");
  };

  openModalBtn.addEventListener("click", toggleModal);
  closeModalBtn.addEventListener("click", toggleModal);
  cancelModalBtn.addEventListener("click", toggleModal);

  // Close modal on outside click
  taskModal.addEventListener("click", (e) => {
    if (e.target === taskModal) toggleModal();
  });

  // Form Submission Logic
  taskForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const desc = document.getElementById("task-desc").value;
    const priority = document.getElementById("task-priority").value;

    // Priority Styles
    const priorityClass =
      priority === "High"
        ? "bg-orange-50 text-orange-600"
        : priority === "Medium"
        ? "bg-blue-50 text-blue-600"
        : "bg-slate-50 text-slate-600";

    // Reset form and close
    taskForm.reset();
    toggleModal();
    lucide.createIcons();
  });
}
