export async function fetchUsers(token) {
  try {
    const response = await fetch("http://127.0.0.1:8000/api/v1/users", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();
    if (!response.ok) {
      console.error("Fetch users failed:", data);
      return { success: false, data };
    }
    console.log("Users fetched successfully:", data);
    return { success: true, data };
  } catch (error) {
    console.error("Network or other error:", error);
    return { success: false, error };
  }
}

export async function fetchUserById(token, user_id) {
  try {
    const response = await fetch(
      `http://127.0.0.1:8000/api/v1/users/${user_id}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    const data = await response.json();
    if (!response.ok) {
      console.error("Fetch user by ID failed:", data);
      return { success: false, data };
    }
    console.log("User fetched successfully:", data);
    return { success: true, data };
  } catch (error) {
    console.error("Network or other error:", error);
    return { success: false, error };
  }
}
