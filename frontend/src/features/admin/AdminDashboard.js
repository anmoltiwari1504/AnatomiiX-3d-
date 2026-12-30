"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/layout";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  LoadingState,
} from "@/components/ui";
import {
  createAdminFlashcard,
  createAdminQuizQuestion,
  createAdminStructure,
  fetchAdminContent,
  fetchAdminOverview,
  fetchAdminStructures,
  fetchAdminStudents,
  fetchAdminSystems,
  updateAdminStructure,
  updateAdminStudentStatus,
  updateAdminSystemPublish,
  uploadAdminResource,
} from "@/lib/apiClient";
import { useAuthStore } from "@/stores/useAuthStore";

const TABS = [
  { id: "overview", label: "Overview & Audit Logs" },
  { id: "structures", label: "Structures & 3D Mapping" },
  { id: "systems", label: "Systems & Resources" },
  { id: "quizzes", label: "Quizzes & Flashcards" },
  { id: "students", label: "Students" },
];

export function AdminDashboard() {
  const user = useAuthStore((s) => s.user);
  const token = useAuthStore((s) => s.token);
  const hydrated = useAuthStore((s) => s.hydrated);
  const hydrate = useAuthStore((s) => s.hydrate);
  const login = useAuthStore((s) => s.login);
  const logout = useAuthStore((s) => s.logout);

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [activeTab, setActiveTab] = useState("overview");
  const [overview, setOverview] = useState(null);
  const [structures, setStructures] = useState([]);
  const [systems, setSystems] = useState([]);
  const [students, setStudents] = useState([]);
  const [content, setContent] = useState({
    notes: [],
    flashcards: [],
    quizzes: [],
    resources: [],
  });
  const [statusMessage, setStatusMessage] = useState("");
  const [error, setError] = useState("");

  // Create structure form
  const [newStruct, setNewStruct] = useState({
    structureId: "",
    name: "",
    systemSlug: "skeletal",
    region: "Upper Limb",
    structureType: "bone",
    summary: "",
    meshName: "",
    modelPath: "/models/skeleton/skeleton.glb",
  });

  // Create quiz form
  const [newQuiz, setNewQuiz] = useState({
    category: "skeletal",
    topic: "Upper Limb",
    difficulty: "medium",
    prompt: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctOptionIndex: 0,
    explanation: "",
  });

  // Create flashcard form
  const [newCard, setNewCard] = useState({
    systemSlug: "skeletal",
    topic: "Osteology",
    difficulty: "medium",
    question: "",
    answer: "",
    hint: "",
  });

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const refreshAdminData = async (authToken) => {
    if (!authToken) return;
    try {
      const [ov, st, sys, stu, cnt] = await Promise.all([
        fetchAdminOverview(authToken),
        fetchAdminStructures(authToken),
        fetchAdminSystems(authToken),
        fetchAdminStudents(authToken),
        fetchAdminContent(authToken),
      ]);
      setOverview(ov);
      setStructures(st.items || []);
      setSystems(sys.items || []);
      setStudents(stu.items || []);
      setContent(cnt);
      setError("");
    } catch (err) {
      setError(err.message || "Unable to load admin resources.");
    }
  };

  useEffect(() => {
    if (!token || user?.role !== "admin") return undefined;
    let active = true;
    Promise.all([
      fetchAdminOverview(token),
      fetchAdminStructures(token),
      fetchAdminSystems(token),
      fetchAdminStudents(token),
      fetchAdminContent(token),
    ])
      .then(([ov, st, sys, stu, cnt]) => {
        if (!active) return;
        setOverview(ov);
        setStructures(st.items || []);
        setSystems(sys.items || []);
        setStudents(stu.items || []);
        setContent(cnt);
        setError("");
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load admin resources.");
      });
    return () => {
      active = false;
    };
  }, [token, user?.role]);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setAuthError("");
    try {
      await login({ email: loginEmail, password: loginPassword });
    } catch (err) {
      setAuthError(err.message || "Sign-in failed.");
    }
  };

  const handleCreateStructure = async (e) => {
    e.preventDefault();
    setStatusMessage("");
    setError("");
    try {
      await createAdminStructure(token, newStruct);
      setStatusMessage(`Created structure ${newStruct.structureId}`);
      setNewStruct({
        structureId: "",
        name: "",
        systemSlug: "skeletal",
        region: "Upper Limb",
        structureType: "bone",
        summary: "",
        meshName: "",
        modelPath: "/models/skeleton/skeleton.glb",
      });
      await refreshAdminData(token);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCreateQuiz = async (e) => {
    e.preventDefault();
    setStatusMessage("");
    setError("");
    try {
      const options = [newQuiz.optionA, newQuiz.optionB, newQuiz.optionC, newQuiz.optionD].filter(
        Boolean
      );
      await createAdminQuizQuestion(token, {
        category: newQuiz.category,
        topic: newQuiz.topic,
        difficulty: newQuiz.difficulty,
        prompt: newQuiz.prompt,
        options,
        correctOptionIndex: Number(newQuiz.correctOptionIndex),
        explanation: newQuiz.explanation,
      });
      setStatusMessage("Added new MCQ quiz question.");
      setNewQuiz({
        ...newQuiz,
        prompt: "",
        optionA: "",
        optionB: "",
        optionC: "",
        optionD: "",
        explanation: "",
      });
      await refreshAdminData(token);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCreateFlashcard = async (e) => {
    e.preventDefault();
    setStatusMessage("");
    setError("");
    try {
      await createAdminFlashcard(token, newCard);
      setStatusMessage("Added new flashcard.");
      setNewCard({ ...newCard, question: "", answer: "", hint: "" });
      await refreshAdminData(token);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleResourceUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatusMessage("");
    setError("");
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const resultStr = String(reader.result || "");
        const base64 = resultStr.includes(",") ? resultStr.split(",")[1] : "";
        await uploadAdminResource(token, {
          title: file.name,
          systemSlug: "skeletal",
          fileName: file.name,
          mimeType: file.type || "text/plain",
          contentBase64: base64,
        });
        setStatusMessage(`Uploaded resource ${file.name}`);
        await refreshAdminData(token);
      } catch (err) {
        setError(err.message);
      }
    };
    reader.readAsDataURL(file);
  };

  if (!hydrated) {
    return (
      <Container className="py-12">
        <LoadingState title="Verifying admin session" />
      </Container>
    );
  }

  if (!user || !token || user.role !== "admin") {
    return (
      <Container className="py-14">
        <div className="mx-auto max-w-md">
          <Card>
            <CardHeader>
              <Badge variant="warning">Admin Authorization Required</Badge>
              <CardTitle className="mt-3">AnatomiX 3D Admin Console</CardTitle>
              <CardDescription>
                {user && user.role !== "admin"
                  ? `Signed in as ${user.email} (${user.role}). Administrator privileges are required and enforced by the backend.`
                  : "Sign in with a configured administrator account (ADMIN_EMAIL / ADMIN_PASSWORD)."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAdminLogin} className="space-y-4">
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="Admin email"
                  className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm text-text-primary"
                />
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Admin password"
                  className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm text-text-primary"
                />
                {authError && (
                  <p className="rounded-xl border border-danger/30 bg-danger/10 px-3 py-2 text-xs text-danger">
                    {authError}
                  </p>
                )}
                <Button type="submit" className="w-full">
                  Sign In as Admin
                </Button>
              </form>
              {user && (
                <div className="mt-4 text-center">
                  <Button size="sm" variant="ghost" onClick={logout}>
                    Sign Out Current Account
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </Container>
    );
  }

  return (
    <div className="py-10 sm:py-14">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <Badge variant="warning">Phase 8 · Role-Based Admin Console</Badge>
            <h1 className="mt-3 font-display text-3xl font-semibold text-text-primary">
              Content &amp; Platform Management
            </h1>
            <p className="mt-1 text-sm text-text-secondary">
              Signed in as {user.email} · All actions are validated server-side and
              recorded in audit logs.
            </p>
          </div>
          <Button size="sm" variant="ghost" onClick={logout}>
            Sign Out
          </Button>
        </div>

        <div className="mt-8 flex flex-wrap gap-2 border-b border-border-subtle pb-4">
          {TABS.map((t) => (
            <Button
              key={t.id}
              size="sm"
              variant={activeTab === t.id ? "primary" : "secondary"}
              onClick={() => setActiveTab(t.id)}
            >
              {t.label}
            </Button>
          ))}
        </div>

        {statusMessage && (
          <div className="mt-4 rounded-xl border border-success/30 bg-success/10 px-4 py-2.5 text-sm text-success">
            {statusMessage}
          </div>
        )}
        {error && (
          <div className="mt-4 rounded-xl border border-danger/30 bg-danger/10 px-4 py-2.5 text-sm text-danger">
            {error}
          </div>
        )}

        {/* TAB 1: Overview & Audit Logs */}
        {activeTab === "overview" && overview && (
          <div className="mt-6 space-y-6">
            <div className="grid gap-4 sm:grid-cols-4">
              {Object.entries(overview.counts).map(([key, val]) => (
                <Card key={key}>
                  <CardHeader className="pb-2">
                    <p className="font-mono text-xs uppercase text-text-secondary">{key}</p>
                    <CardTitle className="mt-1 text-2xl text-accent">{val}</CardTitle>
                  </CardHeader>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Audit Log</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs">
                {overview.auditLogs.length === 0 ? (
                  <p className="text-sm text-text-secondary">No admin mutations recorded yet.</p>
                ) : (
                  overview.auditLogs.map((log, i) => (
                    <div
                      key={`${log.resourceId}-${i}`}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-bg-primary/70 px-3.5 py-2.5"
                    >
                      <span className="text-text-primary">{log.summary}</span>
                      <span className="font-mono text-text-secondary">
                        {log.action} · {log.actorEmail}
                      </span>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* TAB 2: Structures & 3D Mapping */}
        {activeTab === "structures" && (
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <Card className="lg:col-span-5">
              <CardHeader>
                <CardTitle>Create Anatomy Structure</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateStructure} className="space-y-3 text-sm">
                  <input
                    required
                    placeholder="structureId (e.g., skel-clavicle)"
                    value={newStruct.structureId}
                    onChange={(e) =>
                      setNewStruct({ ...newStruct, structureId: e.target.value })
                    }
                    className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3"
                  />
                  <input
                    required
                    placeholder="Display Name"
                    value={newStruct.name}
                    onChange={(e) => setNewStruct({ ...newStruct, name: e.target.value })}
                    className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={newStruct.systemSlug}
                      onChange={(e) =>
                        setNewStruct({ ...newStruct, systemSlug: e.target.value })
                      }
                      className="h-10 rounded-xl border border-border-subtle bg-bg-primary px-2.5"
                    >
                      {systems.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                    <select
                      value={newStruct.structureType}
                      onChange={(e) =>
                        setNewStruct({ ...newStruct, structureType: e.target.value })
                      }
                      className="h-10 rounded-xl border border-border-subtle bg-bg-primary px-2.5"
                    >
                      <option value="bone">Bone</option>
                      <option value="muscle">Muscle</option>
                      <option value="nerve">Nerve</option>
                      <option value="organ">Organ</option>
                      <option value="vessel">Vessel</option>
                    </select>
                  </div>
                  <input
                    placeholder="Region (e.g., Upper Limb)"
                    value={newStruct.region}
                    onChange={(e) => setNewStruct({ ...newStruct, region: e.target.value })}
                    className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3"
                  />
                  <textarea
                    required
                    rows={3}
                    placeholder="Educational summary..."
                    value={newStruct.summary}
                    onChange={(e) => setNewStruct({ ...newStruct, summary: e.target.value })}
                    className="w-full rounded-xl border border-border-subtle bg-bg-primary p-3"
                  />
                  <input
                    placeholder="3D meshName (optional, e.g., right-clavicle)"
                    value={newStruct.meshName}
                    onChange={(e) => setNewStruct({ ...newStruct, meshName: e.target.value })}
                    className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3"
                  />
                  <Button type="submit" className="w-full">
                    Create Structure
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card className="lg:col-span-7">
              <CardHeader>
                <CardTitle>Review &amp; Publish Structures ({structures.length})</CardTitle>
              </CardHeader>
              <CardContent className="max-h-[540px] space-y-2.5 overflow-y-auto text-sm">
                {structures.map((s) => (
                  <div
                    key={s.structureId}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border-subtle bg-bg-primary/70 px-4 py-3"
                  >
                    <div>
                      <p className="font-medium text-text-primary">{s.name}</p>
                      <p className="font-mono text-xs text-text-secondary">
                        {s.structureId} · {s.systemSlug} ·{" "}
                        {s.assetMapping?.meshName || "no mesh"}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        size="sm"
                        variant={s.verificationStatus === "reviewed" ? "secondary" : "outline"}
                        onClick={async () => {
                          await updateAdminStructure(token, s.structureId, {
                            verificationStatus:
                              s.verificationStatus === "reviewed" ? "needs_review" : "reviewed",
                          });
                          await refreshAdminData(token);
                        }}
                      >
                        {s.verificationStatus === "reviewed" ? "Reviewed" : "Mark Reviewed"}
                      </Button>
                      <Button
                        size="sm"
                        variant={s.published !== false ? "primary" : "danger"}
                        onClick={async () => {
                          await updateAdminStructure(token, s.structureId, {
                            published: s.published === false,
                          });
                          await refreshAdminData(token);
                        }}
                      >
                        {s.published !== false ? "Published" : "Unpublished"}
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {/* TAB 3: Systems & Resources */}
        {activeTab === "systems" && (
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Body Systems Publishing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5 text-sm">
                {systems.map((sys) => (
                  <div
                    key={sys.slug}
                    className="flex items-center justify-between rounded-xl bg-bg-primary/70 px-4 py-2.5"
                  >
                    <span>{sys.name}</span>
                    <Button
                      size="sm"
                      variant={sys.published !== false ? "primary" : "danger"}
                      onClick={async () => {
                        await updateAdminSystemPublish(
                          token,
                          sys.slug,
                          sys.published === false
                        );
                        await refreshAdminData(token);
                      }}
                    >
                      {sys.published !== false ? "Published" : "Unpublished"}
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Upload Learning Resource</CardTitle>
                <CardDescription>
                  Validated server-side (.pdf, .txt, .md, .json · max 2 MB).
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <input
                  type="file"
                  accept=".pdf,.txt,.md,.json"
                  onChange={handleResourceUpload}
                  className="block w-full text-sm text-text-secondary file:mr-3 file:rounded-lg file:border-0 file:bg-surface file:px-3 file:py-2 file:text-xs file:font-medium file:text-text-primary"
                />
                <div className="space-y-2 text-xs">
                  {content.resources.map((r) => (
                    <div
                      key={r.resourceId}
                      className="flex items-center justify-between rounded-lg bg-bg-primary/70 px-3 py-2"
                    >
                      <span className="text-text-primary">{r.fileName}</span>
                      <span className="font-mono text-text-secondary">
                        {Math.round(r.sizeBytes / 1024)} KB
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* TAB 4: Quizzes & Flashcards */}
        {activeTab === "quizzes" && (
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Add MCQ Quiz Question</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateQuiz} className="space-y-3 text-sm">
                  <input
                    required
                    placeholder="Question prompt"
                    value={newQuiz.prompt}
                    onChange={(e) => setNewQuiz({ ...newQuiz, prompt: e.target.value })}
                    className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      required
                      placeholder="Option A"
                      value={newQuiz.optionA}
                      onChange={(e) => setNewQuiz({ ...newQuiz, optionA: e.target.value })}
                      className="h-10 rounded-xl border border-border-subtle bg-bg-primary px-3"
                    />
                    <input
                      required
                      placeholder="Option B"
                      value={newQuiz.optionB}
                      onChange={(e) => setNewQuiz({ ...newQuiz, optionB: e.target.value })}
                      className="h-10 rounded-xl border border-border-subtle bg-bg-primary px-3"
                    />
                    <input
                      placeholder="Option C"
                      value={newQuiz.optionC}
                      onChange={(e) => setNewQuiz({ ...newQuiz, optionC: e.target.value })}
                      className="h-10 rounded-xl border border-border-subtle bg-bg-primary px-3"
                    />
                    <input
                      placeholder="Option D"
                      value={newQuiz.optionD}
                      onChange={(e) => setNewQuiz({ ...newQuiz, optionD: e.target.value })}
                      className="h-10 rounded-xl border border-border-subtle bg-bg-primary px-3"
                    />
                  </div>
                  <select
                    value={newQuiz.correctOptionIndex}
                    onChange={(e) =>
                      setNewQuiz({ ...newQuiz, correctOptionIndex: Number(e.target.value) })
                    }
                    className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3"
                  >
                    <option value={0}>Correct Answer: Option A</option>
                    <option value={1}>Correct Answer: Option B</option>
                    <option value={2}>Correct Answer: Option C</option>
                    <option value={3}>Correct Answer: Option D</option>
                  </select>
                  <textarea
                    required
                    rows={2}
                    placeholder="Explanation"
                    value={newQuiz.explanation}
                    onChange={(e) => setNewQuiz({ ...newQuiz, explanation: e.target.value })}
                    className="w-full rounded-xl border border-border-subtle bg-bg-primary p-3"
                  />
                  <Button type="submit" className="w-full">
                    Add Quiz Question ({content.quizzes.length} total)
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Add Flashcard</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateFlashcard} className="space-y-3 text-sm">
                  <input
                    required
                    placeholder="Topic"
                    value={newCard.topic}
                    onChange={(e) => setNewCard({ ...newCard, topic: e.target.value })}
                    className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3"
                  />
                  <textarea
                    required
                    rows={2}
                    placeholder="Question"
                    value={newCard.question}
                    onChange={(e) => setNewCard({ ...newCard, question: e.target.value })}
                    className="w-full rounded-xl border border-border-subtle bg-bg-primary p-3"
                  />
                  <textarea
                    required
                    rows={2}
                    placeholder="Answer"
                    value={newCard.answer}
                    onChange={(e) => setNewCard({ ...newCard, answer: e.target.value })}
                    className="w-full rounded-xl border border-border-subtle bg-bg-primary p-3"
                  />
                  <Button type="submit" className="w-full">
                    Add Flashcard ({content.flashcards.length} total)
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        )}

        {/* TAB 5: Students */}
        {activeTab === "students" && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Registered Students ({students.length})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5 text-sm">
              {students.length === 0 ? (
                <p className="text-text-secondary">No students registered yet.</p>
              ) : (
                students.map((st) => (
                  <div
                    key={st.userId}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-bg-primary/70 px-4 py-3"
                  >
                    <div>
                      <p className="font-medium text-text-primary">{st.name}</p>
                      <p className="text-xs text-text-secondary">
                        {st.email} · {st.program} ({st.yearOfStudy})
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant={st.active ? "secondary" : "danger"}
                      onClick={async () => {
                        await updateAdminStudentStatus(token, st.userId, !st.active);
                        await refreshAdminData(token);
                      }}
                    >
                      {st.active ? "Active" : "Deactivated"}
                    </Button>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        )}
      </Container>
    </div>
  );
}
