const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function requestJson(path, options = {}) {
  const { token, ...fetchOptions } = options;
  const response = await fetch(`${API_BASE_URL}${path}`, {
    cache: "no-store",
    ...fetchOptions,
    headers: {
      ...(fetchOptions.body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(fetchOptions.headers || {}),
    },
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const error = new Error(body.error || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }

  return response.json();
}

export function fetchSystems() {
  return requestJson("/api/systems");
}

export function fetchSystemBySlug(slug) {
  return requestJson(`/api/systems/${encodeURIComponent(slug)}`);
}

export function fetchStructures({ q = "", system = "", region = "", type = "" } = {}) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (system) params.set("system", system);
  if (region) params.set("region", region);
  if (type) params.set("type", type);
  const queryString = params.toString();
  return requestJson(`/api/structures${queryString ? `?${queryString}` : ""}`);
}

export function fetchStructureById(structureId) {
  return requestJson(`/api/structures/${encodeURIComponent(structureId)}`);
}

export function sendAiChatMessage(payload) {
  return requestJson("/api/ai/chat", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function fetchAiConversation(sessionId) {
  return requestJson(`/api/ai/conversations/${encodeURIComponent(sessionId)}`);
}

export function fetchAiUsage(sessionId) {
  return requestJson(`/api/ai/usage/${encodeURIComponent(sessionId)}`);
}

export function fetchStudyNotes({ q = "", system = "", difficulty = "" } = {}) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (system) params.set("system", system);
  if (difficulty) params.set("difficulty", difficulty);
  const qs = params.toString();
  return requestJson(`/api/study/notes${qs ? `?${qs}` : ""}`);
}

export function fetchFlashcards({ q = "", system = "", difficulty = "" } = {}) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (system) params.set("system", system);
  if (difficulty) params.set("difficulty", difficulty);
  const qs = params.toString();
  return requestJson(`/api/study/flashcards${qs ? `?${qs}` : ""}`);
}

export function fetchStudyState(sessionId) {
  return requestJson(`/api/study/state/${encodeURIComponent(sessionId)}`);
}

export function toggleStudyBookmark(payload) {
  return requestJson("/api/study/bookmarks/toggle", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function reviewFlashcard(cardId, payload) {
  return requestJson(`/api/study/flashcards/${encodeURIComponent(cardId)}/review`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function fetchQuizQuestions({ category = "", difficulty = "", type = "" } = {}) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (difficulty) params.set("difficulty", difficulty);
  if (type) params.set("type", type);
  const qs = params.toString();
  return requestJson(`/api/study/quiz/questions${qs ? `?${qs}` : ""}`);
}

export function submitQuizAnswers(payload) {
  return requestJson("/api/study/quiz/submit", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function fetchQuizHistory(sessionId) {
  return requestJson(`/api/study/quiz/history/${encodeURIComponent(sessionId)}`);
}

export function registerStudent(payload) {
  return requestJson("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function loginStudent(payload) {
  return requestJson("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function fetchCurrentUser(token) {
  return requestJson("/api/auth/me", { token });
}

export function updateUserProfile(token, payload) {
  return requestJson("/api/auth/profile", {
    method: "PATCH",
    token,
    body: JSON.stringify(payload),
  });
}

export function fetchDashboardOverview(token) {
  return requestJson("/api/dashboard/overview", { token });
}

export function trackStructureView(token, payload) {
  return requestJson("/api/dashboard/activity/view", {
    method: "POST",
    token,
    body: JSON.stringify(payload),
  });
}

export function toggleSavedStructure(token, payload) {
  return requestJson("/api/dashboard/structures/bookmark", {
    method: "POST",
    token,
    body: JSON.stringify(payload),
  });
}

export function toggleCompletedTopic(token, payload) {
  return requestJson("/api/dashboard/topics/complete", {
    method: "POST",
    token,
    body: JSON.stringify(payload),
  });
}

export function fetchAdminOverview(token) {
  return requestJson("/api/admin/overview", { token });
}

export function fetchAdminStudents(token) {
  return requestJson("/api/admin/students", { token });
}

export function updateAdminStudentStatus(token, userId, active) {
  return requestJson(`/api/admin/students/${encodeURIComponent(userId)}`, {
    method: "PATCH",
    token,
    body: JSON.stringify({ active }),
  });
}

export function fetchAdminSystems(token) {
  return requestJson("/api/admin/systems", { token });
}

export function updateAdminSystemPublish(token, slug, published) {
  return requestJson(`/api/admin/systems/${encodeURIComponent(slug)}`, {
    method: "PATCH",
    token,
    body: JSON.stringify({ published }),
  });
}

export function fetchAdminStructures(token) {
  return requestJson("/api/admin/structures", { token });
}

export function createAdminStructure(token, payload) {
  return requestJson("/api/admin/structures", {
    method: "POST",
    token,
    body: JSON.stringify(payload),
  });
}

export function updateAdminStructure(token, structureId, payload) {
  return requestJson(`/api/admin/structures/${encodeURIComponent(structureId)}`, {
    method: "PATCH",
    token,
    body: JSON.stringify(payload),
  });
}

export function fetchAdminContent(token) {
  return requestJson("/api/admin/content", { token });
}

export function createAdminQuizQuestion(token, payload) {
  return requestJson("/api/admin/quizzes", {
    method: "POST",
    token,
    body: JSON.stringify(payload),
  });
}

export function createAdminFlashcard(token, payload) {
  return requestJson("/api/admin/flashcards", {
    method: "POST",
    token,
    body: JSON.stringify(payload),
  });
}

export function uploadAdminResource(token, payload) {
  return requestJson("/api/admin/resources/upload", {
    method: "POST",
    token,
    body: JSON.stringify(payload),
  });
}
