export async function signUp(name, email, password, password_confirmation) {
  try {
    const response = await fetch("http://127.0.0.1:8000/api/v1/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, password, password_confirmation }),
    });

    const data = await response.json();

    if (!response.ok) {
      // API returned an error (status 4xx or 5xx)
      console.error("Sign-up failed:", data);
      return { success: false, data };
    }

    console.log("Sign-up successful:", data.message);
    return { success: true, data };
  } catch (error) {
    console.error("Network or other error:", error);
    return { success: false, error };
  }
}

export async function signIn(email, password) {
  try {
    const response = await fetch("http://127.0.0.1:8000/api/v1/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    if (!response.ok) {
      console.error("Sign-in failed:", data);
      return { success: false, data };
    }
    console.log("Sign-in successful:", data);
    return { success: true, data };
  } catch (error) {
    console.error("Network or other error:", error);
    return { success: false, error };
  }
}

export async function fetchUserData(token) {
  try {
    const response = await fetch("http://127.0.0.1:8000/api/user", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();
    if (!response.ok) {
      console.error("Fetch user data failed:", data);
      return { success: false, data };
    }
    console.log("User data fetched successfully:", data);
    return { success: true, data };
  } catch (error) {
    console.error("Network or other error:", error);
    return { success: false, error };
  }
}

