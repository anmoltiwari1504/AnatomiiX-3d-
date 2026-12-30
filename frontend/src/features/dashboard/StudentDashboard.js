"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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
  fetchDashboardOverview,
  toggleCompletedTopic,
  toggleSavedStructure,
} from "@/lib/apiClient";
import { useAuthStore } from "@/stores/useAuthStore";

function AuthPanel() {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [program, setProgram] = useState("BPT / Physiotherapy");
  const [yearOfStudy, setYearOfStudy] = useState("1st Year");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const login = useAuthStore((s) => s.login);
  const register = useAuthStore((s) => s.register);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      if (mode === "login") {
        await login({ email, password });
      } else {
        await register({ name, email, password, program, yearOfStudy });
      }
    } catch (err) {
      setError(err.message || "Authentication failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-md py-12">
      <Card>
        <CardHeader>
          <Badge variant="accent">Student Account</Badge>
          <CardTitle className="mt-3">
            {mode === "login"
              ? "Sign in to your Student Dashboard"
              : "Create your AnatomiX 3D Account"}
          </CardTitle>
          <CardDescription>
            Track real structure views, saved bookmarks, quiz accuracy, and study streaks.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <>
                <div>
                  <label htmlFor="auth-name" className="block text-xs font-medium text-text-secondary">
                    Full Name
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Dr. Ananya Sharma"
                    className="mt-1 h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm text-text-primary focus:border-accent focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="auth-program" className="block text-xs font-medium text-text-secondary">
                      Program
                    </label>
                    <select
                      id="auth-program"
                      value={program}
                      onChange={(e) => setProgram(e.target.value)}
                      className="mt-1 h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-2.5 text-sm text-text-primary"
                    >
                      <option>BPT / Physiotherapy</option>
                      <option>MBBS / Medical</option>
                      <option>BSc Nursing</option>
                      <option>Allied Health</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="auth-year" className="block text-xs font-medium text-text-secondary">
                      Year
                    </label>
                    <select
                      id="auth-year"
                      value={yearOfStudy}
                      onChange={(e) => setYearOfStudy(e.target.value)}
                      className="mt-1 h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-2.5 text-sm text-text-primary"
                    >
                      <option>1st Year</option>
                      <option>2nd Year</option>
                      <option>3rd Year</option>
                      <option>4th Year / Intern</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            <div>
              <label htmlFor="auth-email" className="block text-xs font-medium text-text-secondary">
                Email Address
              </label>
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@anatomix.edu"
                className="mt-1 h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm text-text-primary focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="auth-password" className="block text-xs font-medium text-text-secondary">
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="mt-1 h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm text-text-primary focus:border-accent focus:outline-none"
              />
            </div>

            {error && (
              <p className="rounded-xl border border-danger/30 bg-danger/10 px-3 py-2 text-xs text-danger">
                {error}
              </p>
            )}

            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting
                ? "Please wait..."
                : mode === "login"
                  ? "Sign In"
                  : "Create Account"}
            </Button>
          </form>

          <div className="mt-4 border-t border-border-subtle pt-4 text-center text-xs text-text-secondary">
            {mode === "login" ? (
              <>
                New to AnatomiX 3D?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setMode("register");
                    setError("");
                  }}
                  className="font-medium text-accent hover:underline cursor-pointer"
                >
                  Create a student account
                </button>
              </>
            ) : (
              <>
                Already registered?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setMode("login");
                    setError("");
                  }}
                  className="font-medium text-accent hover:underline cursor-pointer"
                >
                  Sign in instead
                </button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function StudentDashboard() {
  const user = useAuthStore((s) => s.user);
  const token = useAuthStore((s) => s.token);
  const hydrated = useAuthStore((s) => s.hydrated);
  const hydrate = useAuthStore((s) => s.hydrate);
  const logout = useAuthStore((s) => s.logout);

  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const loadOverview = async (authToken) => {
    if (!authToken) return;
    try {
      const res = await fetchDashboardOverview(authToken);
      setOverview(res);
      setError("");
    } catch (err) {
      setError(err.message || "Unable to load dashboard overview.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) return undefined;
    let active = true;
    fetchDashboardOverview(token)
      .then((res) => {
        if (active) {
          setOverview(res);
          setError("");
        }
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load dashboard overview.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [token]);

  const handleToggleTopic = async (topicId) => {
    if (!token) return;
    try {
      await toggleCompletedTopic(token, { topicId });
      await loadOverview(token);
    } catch {
      // Ignore transient errors
    }
  };

  const handleRemoveBookmark = async (item) => {
    if (!token) return;
    try {
      await toggleSavedStructure(token, {
        structureId: item.structureId,
        name: item.name,
        systemSlug: item.systemSlug,
      });
      await loadOverview(token);
    } catch {
      // Ignore transient errors
    }
  };

  if (!hydrated) {
    return (
      <Container className="py-12">
        <LoadingState title="Checking student session" />
      </Container>
    );
  }

  if (!user || !token) {
    return (
      <Container>
        <AuthPanel />
      </Container>
    );
  }

  const summary = overview?.summary;

  return (
    <div className="py-10 sm:py-14">
      <Container>
        {/* Profile Header */}
        <div className="flex flex-col gap-4 rounded-3xl border border-border-subtle bg-bg-secondary/90 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">{user.program}</Badge>
              <Badge variant="neutral">{user.yearOfStudy}</Badge>
              <Badge variant="secondary">{user.role}</Badge>
            </div>
            <h1 className="mt-3 font-display text-2xl font-semibold text-text-primary sm:text-3xl">
              Welcome back, {user.name}
            </h1>
            <p className="mt-1 text-sm text-text-secondary">{user.email}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button href="/viewer" size="sm">
              3D Viewer
            </Button>
            <Button href="/study" size="sm" variant="secondary">
              Study Library
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setOverview(null);
                logout();
              }}
            >
              Sign Out
            </Button>
          </div>
        </div>

        {error && (
          <Card className="mt-6 border-danger/30 p-5 text-sm text-danger">{error}</Card>
        )}

        {loading && !overview ? (
          <div className="mt-8">
            <LoadingState title="Loading your learning overview" />
          </div>
        ) : (
          overview && (
            <div className="mt-8 space-y-8">
              {/* Real Metrics Row */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Card>
                  <CardHeader className="pb-2">
                    <p className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                      Study Streak
                    </p>
                    <CardTitle className="mt-1 text-3xl text-accent">
                      {summary.studyStreakDays} day{summary.studyStreakDays === 1 ? "" : "s"}
                    </CardTitle>
                  </CardHeader>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <p className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                      Curriculum Progress
                    </p>
                    <CardTitle className="mt-1 text-3xl text-success">
                      {summary.completionPercentage}%
                    </CardTitle>
                    <p className="text-xs text-text-secondary">
                      {summary.completedTopicsCount} of {summary.totalTopicsCount} core topics
                    </p>
                  </CardHeader>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <p className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                      Structures Inspected
                    </p>
                    <CardTitle className="mt-1 text-3xl text-text-primary">
                      {summary.structuresViewedCount}
                    </CardTitle>
                    <p className="text-xs text-text-secondary">
                      {summary.savedStructuresCount} saved bookmarks
                    </p>
                  </CardHeader>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <p className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                      Quiz Accuracy
                    </p>
                    <CardTitle className="mt-1 text-3xl text-accent-secondary">
                      {summary.averageQuizScore !== null
                        ? `${summary.averageQuizScore}%`
                        : "—"}
                    </CardTitle>
                    <p className="text-xs text-text-secondary">
                      {summary.quizAttemptsCount} completed quiz
                      {summary.quizAttemptsCount === 1 ? "" : "zes"}
                    </p>
                  </CardHeader>
                </Card>
              </div>

              {/* Main Dashboard Grid */}
              <div className="grid gap-6 lg:grid-cols-12">
                {/* Left Column: Curriculum Topics & Recommended Revision */}
                <div className="space-y-6 lg:col-span-7">
                  <Card>
                    <CardHeader>
                      <CardTitle>Topic Completion Tracker</CardTitle>
                      <CardDescription>
                        Mark core anatomy &amp; biomechanics topics as completed.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2.5">
                      {overview.curriculumTopics.map((topic) => (
                        <button
                          key={topic.topicId}
                          type="button"
                          onClick={() => handleToggleTopic(topic.topicId)}
                          className="flex w-full items-center justify-between rounded-xl border border-border-subtle bg-bg-primary/70 px-4 py-3 text-left text-sm transition-colors hover:border-accent/40 cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`flex h-5 w-5 items-center justify-center rounded-md border text-xs ${
                                topic.completed
                                  ? "border-success bg-success/20 text-success"
                                  : "border-border-subtle text-transparent"
                              }`}
                            >
                              ✓
                            </span>
                            <span className="font-medium text-text-primary">
                              {topic.title}
                            </span>
                          </div>
                          <Badge variant={topic.completed ? "success" : "neutral"}>
                            {topic.systemSlug}
                          </Badge>
                        </button>
                      ))}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Recommended Revision</CardTitle>
                      <CardDescription>
                        Derived from your quiz accuracy and pending core topics.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2.5">
                      {overview.recommendedRevision.length === 0 ? (
                        <p className="text-sm text-text-secondary">
                          All core topics completed with strong quiz accuracy.
                        </p>
                      ) : (
                        overview.recommendedRevision.map((rec) => (
                          <Link
                            key={rec.title}
                            href={rec.href}
                            className="flex items-center justify-between rounded-xl border border-border-subtle bg-bg-primary/70 px-4 py-3 text-sm transition-colors hover:border-accent/50"
                          >
                            <div>
                              <p className="font-medium text-text-primary">{rec.title}</p>
                              <p className="text-xs text-text-secondary">{rec.reason}</p>
                            </div>
                            <Badge variant={rec.type === "quiz_review" ? "warning" : "accent"}>
                              {rec.type === "quiz_review" ? "Review" : "Study"}
                            </Badge>
                          </Link>
                        ))
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column: Recently Viewed, Saved Structures, Activity */}
                <div className="space-y-6 lg:col-span-5">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Recently Viewed Structures</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {overview.recentlyViewed.length === 0 ? (
                        <p className="text-sm text-text-secondary">
                          Inspect bones in the{" "}
                          <Link href="/viewer" className="text-accent hover:underline">
                            3D Viewer
                          </Link>{" "}
                          or browse{" "}
                          <Link href="/systems" className="text-accent hover:underline">
                            Body Systems
                          </Link>{" "}
                          to record activity.
                        </p>
                      ) : (
                        overview.recentlyViewed.slice(0, 6).map((item) => (
                          <Link
                            key={item.structureId}
                            href={`/structures/${item.structureId}`}
                            className="flex items-center justify-between rounded-xl bg-bg-primary/70 px-3.5 py-2.5 text-sm hover:bg-surface/60"
                          >
                            <span className="font-medium text-text-primary">{item.name}</span>
                            <Badge variant="neutral">{item.systemSlug}</Badge>
                          </Link>
                        ))
                      )}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Saved Anatomy Structures</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {overview.savedStructures.length === 0 ? (
                        <p className="text-sm text-text-secondary">
                          No saved structures yet. Save any bone or organ from its detail
                          panel.
                        </p>
                      ) : (
                        overview.savedStructures.map((item) => (
                          <div
                            key={item.structureId}
                            className="flex items-center justify-between rounded-xl bg-bg-primary/70 px-3.5 py-2.5 text-sm"
                          >
                            <Link
                              href={`/structures/${item.structureId}`}
                              className="font-medium text-text-primary hover:text-accent"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => handleRemoveBookmark(item)}
                              className="text-xs text-text-secondary hover:text-danger cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        ))
                      )}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Recent Learning Activity</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-xs">
                      {overview.activityLog.length === 0 ? (
                        <p className="text-sm text-text-secondary">
                          No recorded activity yet.
                        </p>
                      ) : (
                        overview.activityLog.slice(0, 6).map((act, idx) => (
                          <div
                            key={`${act.refId}-${idx}`}
                            className="flex items-center justify-between rounded-lg bg-bg-primary/60 px-3 py-2"
                          >
                            <span className="text-text-primary">{act.label}</span>
                            <span className="font-mono text-text-secondary">{act.type}</span>
                          </div>
                        ))
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )
        )}
      </Container>
    </div>
  );
}
