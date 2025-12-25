import { fetchUsers } from "../../data/users.js";

export async function renderUserSelect() {
  let html = `<option value="" disabled selected>Select a user</option>`; // Start with a default

  try {
    const userData = JSON.parse(localStorage.getItem("userData"));
    const token = userData?.data?.token;
    const response = await fetchUsers(token);

    if (response?.success) {
      const users = response.data.data;
      users.forEach((user) => {
        html += `<option value="${user.id}">${user.name}</option>`;
      });
      return html; // Success!
    }
  } catch (err) {
    console.error("Rendering error:", err);
  }

  return html || `<option>Error loading users</option>`;
}
export async function initApp() {
    const selectElement = document.getElementById('task-priority');
    
    const html = await renderUserSelect(); 
    
    selectElement.innerHTML = html;
}
