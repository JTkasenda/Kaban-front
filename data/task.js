export async function getTasks(token) {
  try {
    const response = await fetch("http://127.0.0.1:8000/api/v1/tasks", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();
    if (!response.ok) {
      console.error("Get tasks failed:", data);
      return { success: false, data };
    }
    console.log("Tasks fetched successfully:", data);
    return { success: true, data };
  } catch (error) {
    console.error("Network or other error:", error);
    return { success: false, error };
  }
}
export async function getMyTasks(token) {
  try {
    const response = await fetch("http://127.0.0.1:8000/api/v1/tasks/my-tasks", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();
    if (!response.ok) {
      console.error("Get tasks failed:", data);
      return { success: false, data };
    }
    console.log("Tasks fetched successfully:", data);
    return { success: true, data };
  } catch (error) {
    console.error("Network or other error:", error);
    return { success: false, error };
  }
}

export async function createTask(token, assigned_user_id, description) {
  try {
    const response = await fetch("http://127.0.0.1:8000/api/v1/tasks", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ assigned_user_id, description }),
    });

    const data = await response.json();
    if (!response.ok) {
      console.error("Create task failed:", data);
      return { success: false, data };
    }
    console.log("Task created successfully:", data);
    return { success: true, data };
  } catch (error) {
    console.error("Network or other error:", error);
    return { success: false, error };
  }
}

export async function updateTask(
  token,
  task_id,
  description = null,
  status_id = null
) {
  try {
    const requestBody = { task_id };

    if (description !== null) requestBody.description = description;
    if (status_id !== null) requestBody.status_id = status_id;

    const response = await fetch(`http://127.0.0.1:8000/api/v1/tasks`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Update task failed:", data);
      return { success: false, data };
    }

    return { success: true, data };
  } catch (error) {
    console.error("Network or other error:", error);
    return { success: false, error };
  }
}

export async function deleteTask(token, task_id) {
  try {
    const response = await fetch(
      `http://127.0.0.1:8000/api/v1/tasks/${task_id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    const data = await response.json();
    if (!response.ok) {
      console.error("Delete task failed:", data);
      return { success: false, data };
    }
    console.log("Task deleted successfully:", data);
    return { success: true, data };
  } catch (error) {
    console.error("Network or other error:", error);
    return { success: false, error };
  }
}
