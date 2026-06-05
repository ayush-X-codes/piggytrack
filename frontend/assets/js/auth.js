const BASE_URL = "http://localhost:3000";

async function checkAuth() {
  try {
    const res = await fetch(`${BASE_URL}/api/me`);

    if (!res.ok) {
      return null;
    }

    const data = await res.json();
    return data.user;
  } catch (err) {
    console.error("Authentication error: ", err);
  }
}

export { checkAuth };
