export async function fetchStatuses(token) {
  try {
    const response = await fetch("http://127.0.0.1:8000/api/v1/statuses", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await response.json();
    if (!response.ok) {
      console.error("Get statuses failed:", data);
      return { success: false, data };
    }
    console.log("Statuses fetched successfully:", data);
    return { success: true, data };
  } catch (error) {
    console.error("Network or other error:", error);
    return { success: false, error };
  }
}
