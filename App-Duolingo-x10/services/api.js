import AsyncStorage from "@react-native-async-storage/async-storage";

// ─── URL base de la API ──────────────────────────────────────────────────────
const API_URL = process.env.EXPO_PUBLIC_API_URL || "https://agua.x10.mx/api";

// ─── Helper: obtener token guardado ─────────────────────────────────────────
const TOKEN_KEY = "@matecamba_token";

async function getToken() {
  try {
    return await AsyncStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

// ─── Helper: headers con JWT opcional ────────────────────────────────────────
async function authHeaders() {
  const token = await getToken();
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return headers;
}

// ─── Cursos ──────────────────────────────────────────────────────────────────
export async function getCourses() {
  const response = await fetch(`${API_URL}/courses`);
  if (!response.ok) throw new Error("No se pudieron obtener los cursos");
  return await response.json();
}

export async function getCourseDetail(id) {
  const response = await fetch(`${API_URL}/courses/${id}`);
  if (!response.ok) throw new Error("No se pudo obtener el detalle del curso");
  return await response.json();
}

// ─── Lecciones ───────────────────────────────────────────────────────────────
export async function getLessonDetail(lessonId) {
  const response = await fetch(`${API_URL}/lessons/${lessonId}`);
  if (!response.ok) throw new Error("No se pudo obtener la leccion");
  return await response.json();
}

// ─── Progreso ────────────────────────────────────────────────────────────────
export async function saveProgress(progress) {
  const response = await fetch(`${API_URL}/progress`, {
    method: "POST",
    headers: await authHeaders(),
    body: JSON.stringify(progress),
  });
  if (!response.ok) throw new Error("No se pudo guardar el progreso");
  return await response.json();
}

export async function getUserProgress(userId) {
  const response = await fetch(`${API_URL}/progress/${userId}`, {
    headers: await authHeaders(),
  });
  if (!response.ok) throw new Error("No se pudo obtener el progreso del usuario");
  return await response.json();
}

// ─── Usuarios ────────────────────────────────────────────────────────────────
export async function register(user) {
  const response = await fetch(`${API_URL}/users/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "No se pudo registrar");
  }
  return await response.json();
}

export async function loginUser(email, password) {
  const response = await fetch(`${API_URL}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "No se pudo iniciar sesion");
  }
  return await response.json();
}

export async function getUserProfile(userId) {
  const response = await fetch(`${API_URL}/users/${userId}`, {
    headers: await authHeaders(),
  });
  if (!response.ok) throw new Error("No se pudo obtener el perfil");
  return await response.json();
}
