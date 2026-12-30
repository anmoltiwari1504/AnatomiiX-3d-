"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/layout";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  LoadingState,
} from "@/components/ui";
import {
  fetchFlashcards,
  fetchQuizHistory,
  fetchQuizQuestions,
  fetchStudyNotes,
  fetchStudyState,
  reviewFlashcard,
  submitQuizAnswers,
  toggleStudyBookmark,
} from "@/lib/apiClient";
import { useAuthStore } from "@/stores/useAuthStore";

const TABS = [
  { id: "notes", label: "Study Notes" },
  { id: "flashcards", label: "Flashcards" },
  { id: "quiz", label: "Quizzes & Exam Prep" },
];

function getStudySessionId() {
  if (typeof window === "undefined") return "default-session";
  const key = "anatomix_study_session_id";
  let id = window.localStorage.getItem(key);
  if (!id) {
    id = `study-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    window.localStorage.setItem(key, id);
  }
  return id;
}

export function StudyLibrary() {
  const user = useAuthStore((s) => s.user);
  const hydrate = useAuthStore((s) => s.hydrate);
  const [localSessionId] = useState(getStudySessionId);
  const sessionId = user?.userId || localSessionId;

  useEffect(() => {
    hydrate();
  }, [hydrate]);
  const [activeTab, setActiveTab] = useState("notes");

  // Search & filters
  const [searchQuery, setSearchQuery] = useState("");
  const [systemFilter, setSystemFilter] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("");

  // Study notes & flashcards
  const [notes, setNotes] = useState([]);
  const [flashcards, setFlashcards] = useState([]);
  const [studyState, setStudyState] = useState({
    bookmarkedNotes: [],
    bookmarkedFlashcards: [],
    flashcardDifficulty: {},
    reviewedFlashcards: {},
  });
  const [flippedCardIds, setFlippedCardIds] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Quiz state
  const [quizCategory, setQuizCategory] = useState("all");
  const [quizDifficulty, setQuizDifficulty] = useState("all");
  const [quizType, setQuizType] = useState("all");
  const [examMode, setExamMode] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [quizStarted, setQuizStarted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(180);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [quizResult, setQuizResult] = useState(null);
  const [quizHistory, setQuizHistory] = useState({ attempts: [], topicPerformance: [] });

  useEffect(() => {
    let active = true;
    fetchStudyState(sessionId)
      .then((res) => {
        if (active) setStudyState(res);
      })
      .catch(() => {});
    fetchQuizHistory(sessionId)
      .then((res) => {
        if (active) setQuizHistory(res);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [sessionId]);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      Promise.all([
        fetchStudyNotes({ q: searchQuery, system: systemFilter, difficulty: difficultyFilter }),
        fetchFlashcards({ q: searchQuery, system: systemFilter, difficulty: difficultyFilter }),
      ])
        .then(([notesRes, cardsRes]) => {
          if (!active) return;
          setNotes(notesRes.items || []);
          setFlashcards(cardsRes.items || []);
          setError("");
        })
        .catch((err) => {
          if (active) setError(err.message || "Unable to load study materials.");
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 150);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [searchQuery, systemFilter, difficultyFilter]);

  useEffect(() => {
    if (!quizStarted || quizResult) return undefined;
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      if (examMode) {
        setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [quizStarted, quizResult, examMode]);

  const handleBookmarkToggle = async (itemType, itemId) => {
    try {
      const updated = await toggleStudyBookmark({ sessionId, itemType, itemId });
      setStudyState(updated);
    } catch {
      // Ignore transient errors
    }
  };

  const handleFlashcardDifficulty = async (cardId, markedDifficulty) => {
    try {
      const updated = await reviewFlashcard(cardId, {
        sessionId,
        markedDifficulty,
        reviewed: true,
      });
      setStudyState(updated);
    } catch {
      // Ignore transient errors
    }
  };

  const startQuiz = async () => {
    setError("");
    setQuizResult(null);
    setAnswers({});
    setElapsedSeconds(0);
    setSecondsLeft(180);
    try {
      const res = await fetchQuizQuestions({
        category: quizCategory,
        difficulty: quizDifficulty,
        type: quizType,
      });
      setQuestions(res.questions || []);
      setQuizStarted(true);
    } catch (err) {
      setError(err.message || "Unable to load quiz questions.");
    }
  };

  const handleSubmitQuiz = async () => {
    if (questions.length === 0) return;
    setError("");
    try {
      const payloadAnswers = {};
      for (const q of questions) {
        payloadAnswers[q.questionId] = answers[q.questionId] ?? "";
      }
      const res = await submitQuizAnswers({
        sessionId,
        answers: payloadAnswers,
        category: quizCategory,
        difficulty: quizDifficulty,
        mode: examMode ? "exam" : "practice",
        durationSeconds: elapsedSeconds,
      });
      setQuizResult(res);
      setQuizStarted(false);
      const historyRes = await fetchQuizHistory(sessionId);
      setQuizHistory(historyRes);
    } catch (err) {
      setError(err.message || "Failed to submit quiz.");
    }
  };

  const totalReviews = Object.values(studyState.reviewedFlashcards || {}).reduce(
    (sum, n) => sum + n,
    0
  );

  return (
    <div className="py-10 sm:py-14">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Badge variant="accent">Phase 6 · Study Library &amp; Exam Prep</Badge>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
              Study Library, Flashcards &amp; Quizzes
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
              Search topic-wise notes, revise with active-recall flashcards, and test
              exam readiness with backend-validated MCQ and short-answer quizzes.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-mono">
            <Badge variant="neutral">
              Bookmarks: {studyState.bookmarkedNotes.length + studyState.bookmarkedFlashcards.length}
            </Badge>
            <Badge variant="success">Card Reviews: {totalReviews}</Badge>
          </div>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Study library sections"
          className="mt-8 flex flex-wrap gap-2 border-b border-border-subtle pb-4"
        >
          {TABS.map((tab) => (
            <Button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              size="sm"
              variant={activeTab === tab.id ? "primary" : "secondary"}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </Button>
          ))}
        </div>

        {/* Search & Filter Bar for Notes and Flashcards */}
        {activeTab !== "quiz" && (
          <div className="mt-6 grid gap-3 rounded-2xl border border-border-subtle bg-bg-secondary/90 p-4 sm:grid-cols-4">
            <input
              type="search"
              aria-label="Search learning resources"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notes & flashcards..."
              className="h-10 rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm text-text-primary placeholder:text-text-secondary/70 focus:border-accent focus:outline-none sm:col-span-2"
            />
            <select
              aria-label="Filter by body system"
              value={systemFilter}
              onChange={(e) => setSystemFilter(e.target.value)}
              className="h-10 rounded-xl border border-border-subtle bg-bg-primary px-3 text-sm text-text-primary focus:border-accent focus:outline-none"
            >
              <option value="">All Systems</option>
              <option value="skeletal">Skeletal</option>
              <option value="muscular">Muscular</option>
              <option value="nervous">Nervous</option>
              <option value="cardiovascular">Cardiovascular</option>
              <option value="respiratory">Respiratory</option>
            </select>
            <select
              aria-label="Filter by difficulty"
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="h-10 rounded-xl border border-border-subtle bg-bg-primary px-3 text-sm text-text-primary focus:border-accent focus:outline-none"
            >
              <option value="">All Difficulties</option>
              <option value="beginner">Beginner / Easy</option>
              <option value="intermediate">Intermediate / Medium</option>
              <option value="advanced">Advanced / Hard</option>
            </select>
          </div>
        )}

        {error && (
          <Card className="mt-6 border-danger/30 p-5 text-sm text-danger">{error}</Card>
        )}

        {/* TAB 1: Study Notes */}
        {activeTab === "notes" && (
          <div className="mt-6">
            {loading ? (
              <LoadingState title="Loading study notes" />
            ) : (
              <div className="grid gap-5 md:grid-cols-2">
                {notes.map((note) => {
                  const isBookmarked = studyState.bookmarkedNotes.includes(note.noteId);
                  return (
                    <Card key={note.noteId} className="flex flex-col">
                      <CardHeader>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex flex-wrap gap-2">
                            <Badge variant="accent">{note.systemSlug}</Badge>
                            <Badge variant="neutral">{note.topic}</Badge>
                          </div>
                          <Button
                            size="sm"
                            variant={isBookmarked ? "primary" : "ghost"}
                            onClick={() => handleBookmarkToggle("note", note.noteId)}
                          >
                            {isBookmarked ? "Bookmarked" : "Bookmark"}
                          </Button>
                        </div>
                        <CardTitle className="mt-3">{note.title}</CardTitle>
                        <CardDescription>{note.summary}</CardDescription>
                      </CardHeader>
                      <CardContent className="flex-1 space-y-3 text-sm">
                        <ul className="space-y-1.5">
                          {note.keyPoints.map((pt) => (
                            <li key={pt} className="flex items-start gap-2 text-text-secondary">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                        {note.clinicalPearl && (
                          <div className="rounded-xl border border-success/25 bg-success/5 p-3 text-xs text-text-primary">
                            <strong className="text-success">Clinical Pearl: </strong>
                            {note.clinicalPearl}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Flashcards */}
        {activeTab === "flashcards" && (
          <div className="mt-6">
            {loading ? (
              <LoadingState title="Loading flashcards" />
            ) : (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {flashcards.map((card) => {
                  const flipped = Boolean(flippedCardIds[card.cardId]);
                  const isBookmarked = studyState.bookmarkedFlashcards.includes(card.cardId);
                  const markedDiff = studyState.flashcardDifficulty[card.cardId];
                  const reviewCount = studyState.reviewedFlashcards[card.cardId] || 0;

                  return (
                    <Card key={card.cardId} className="flex flex-col">
                      <CardHeader>
                        <div className="flex items-center justify-between gap-2">
                          <Badge variant="secondary">{card.topic}</Badge>
                          <Button
                            size="sm"
                            variant={isBookmarked ? "primary" : "ghost"}
                            onClick={() => handleBookmarkToggle("flashcard", card.cardId)}
                          >
                            {isBookmarked ? "Saved" : "Save"}
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent className="flex-1">
                        <button
                          type="button"
                          onClick={() =>
                            setFlippedCardIds((prev) => ({
                              ...prev,
                              [card.cardId]: !prev[card.cardId],
                            }))
                          }
                          className="w-full rounded-xl border border-border-subtle bg-bg-primary/70 p-4 text-left transition-colors hover:border-accent/50 cursor-pointer"
                        >
                          <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                            {flipped ? "Answer (Click to flip)" : "Question (Click to flip)"}
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-text-primary">
                            {flipped ? card.answer : card.question}
                          </p>
                          {!flipped && card.hint && (
                            <p className="mt-3 text-xs text-text-secondary">
                              Hint: {card.hint}
                            </p>
                          )}
                        </button>
                      </CardContent>
                      <CardFooter className="flex-wrap gap-2">
                        <div className="flex gap-1.5">
                          {["easy", "medium", "hard"].map((diff) => (
                            <button
                              key={diff}
                              type="button"
                              onClick={() => handleFlashcardDifficulty(card.cardId, diff)}
                              className={`rounded-lg border px-2.5 py-1 text-xs capitalize cursor-pointer ${
                                markedDiff === diff
                                  ? "border-accent bg-accent/15 text-accent"
                                  : "border-border-subtle text-text-secondary hover:text-text-primary"
                              }`}
                            >
                              {diff}
                            </button>
                          ))}
                        </div>
                        <span className="font-mono text-[11px] text-text-secondary">
                          Reviewed {reviewCount}×
                        </span>
                      </CardFooter>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: Quizzes & Exam Prep */}
        {activeTab === "quiz" && (
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              {/* Quiz Configurator */}
              <Card>
                <CardHeader>
                  <CardTitle>Configure Practice or Exam Quiz</CardTitle>
                  <CardDescription>
                    Answers are validated on the backend; correct answers are never
                    exposed before submission.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-3 sm:grid-cols-4">
                  <select
                    aria-label="Quiz category"
                    value={quizCategory}
                    onChange={(e) => setQuizCategory(e.target.value)}
                    className="h-10 rounded-xl border border-border-subtle bg-bg-primary px-3 text-sm text-text-primary"
                  >
                    <option value="all">All Categories</option>
                    <option value="skeletal">Skeletal</option>
                    <option value="muscular">Muscular</option>
                    <option value="nervous">Nervous</option>
                    <option value="respiratory">Respiratory</option>
                  </select>
                  <select
                    aria-label="Quiz difficulty"
                    value={quizDifficulty}
                    onChange={(e) => setQuizDifficulty(e.target.value)}
                    className="h-10 rounded-xl border border-border-subtle bg-bg-primary px-3 text-sm text-text-primary"
                  >
                    <option value="all">All Difficulties</option>
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                  <select
                    aria-label="Question type"
                    value={quizType}
                    onChange={(e) => setQuizType(e.target.value)}
                    className="h-10 rounded-xl border border-border-subtle bg-bg-primary px-3 text-sm text-text-primary"
                  >
                    <option value="all">MCQ + Short Answer</option>
                    <option value="mcq">MCQ Only</option>
                    <option value="short_answer">Short Answer Only</option>
                  </select>
                  <label className="flex items-center gap-2 rounded-xl border border-border-subtle bg-bg-primary px-3 text-xs text-text-primary cursor-pointer">
                    <input
                      type="checkbox"
                      checked={examMode}
                      onChange={(e) => setExamMode(e.target.checked)}
                    />
                    Timed Exam Mode
                  </label>
                </CardContent>
                <CardFooter>
                  <div className="font-mono text-xs text-text-secondary">
                    {quizStarted
                      ? examMode
                        ? `Time Left: ${Math.floor(secondsLeft / 60)}:${String(
                            secondsLeft % 60
                          ).padStart(2, "0")}`
                        : `Elapsed: ${elapsedSeconds}s`
                      : "Ready to start"}
                  </div>
                  <Button onClick={startQuiz} size="sm">
                    {quizStarted ? "Restart Quiz" : "Start Quiz"}
                  </Button>
                </CardFooter>
              </Card>

              {/* Active Questions */}
              {quizStarted && questions.length > 0 && (
                <div className="space-y-4">
                  {questions.map((q, index) => (
                    <Card key={q.questionId}>
                      <CardHeader>
                        <div className="flex items-center justify-between gap-2">
                          <Badge variant="accent">
                            Q{index + 1} · {q.questionType === "mcq" ? "MCQ" : "Short Answer"}
                          </Badge>
                          <Badge variant="neutral">
                            {q.topic} ({q.difficulty})
                          </Badge>
                        </div>
                        <CardTitle className="mt-3 text-base">{q.prompt}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        {q.questionType === "mcq" ? (
                          <div className="space-y-2">
                            {q.options.map((opt, optIdx) => {
                              const picked = answers[q.questionId] === optIdx;
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() =>
                                    setAnswers((prev) => ({
                                      ...prev,
                                      [q.questionId]: optIdx,
                                    }))
                                  }
                                  className={`w-full rounded-xl border px-4 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                                    picked
                                      ? "border-accent bg-accent/15 text-text-primary"
                                      : "border-border-subtle bg-bg-primary/70 text-text-secondary hover:border-accent/40"
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <input
                            type="text"
                            value={answers[q.questionId] || ""}
                            onChange={(e) =>
                              setAnswers((prev) => ({
                                ...prev,
                                [q.questionId]: e.target.value,
                              }))
                            }
                            placeholder="Type your concise anatomical answer..."
                            className="h-11 w-full rounded-xl border border-border-subtle bg-bg-primary px-4 text-sm text-text-primary focus:border-accent focus:outline-none"
                          />
                        )}
                      </CardContent>
                    </Card>
                  ))}

                  <Button size="lg" onClick={handleSubmitQuiz}>
                    Submit Quiz Answers
                  </Button>
                </div>
              )}

              {/* Quiz Results */}
              {quizResult && (
                <Card className="border-accent/40">
                  <CardHeader>
                    <Badge variant={quizResult.percentage >= 70 ? "success" : "warning"}>
                      Score: {quizResult.score} / {quizResult.totalQuestions} (
                      {quizResult.percentage}%)
                    </Badge>
                    <CardTitle className="mt-2">Assessment Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {quizResult.results.map((r) => (
                      <div
                        key={r.questionId}
                        className={`rounded-xl border p-4 text-sm ${
                          r.correct
                            ? "border-success/30 bg-success/5"
                            : "border-danger/30 bg-danger/5"
                        }`}
                      >
                        <p className="font-mono text-xs font-semibold uppercase">
                          {r.correct ? "Correct" : "Incorrect"} · {r.topic}
                        </p>
                        <p className="mt-1 text-text-primary">
                          <strong>Answer:</strong> {r.correctAnswer}
                        </p>
                        <p className="mt-1 text-xs text-text-secondary">{r.explanation}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Sidebar: Quiz History & Topic Performance */}
            <div className="space-y-6 lg:col-span-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Topic-Wise Performance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  {quizHistory.topicPerformance.length === 0 ? (
                    <p className="text-text-secondary">
                      Complete a quiz to view topic-wise accuracy.
                    </p>
                  ) : (
                    quizHistory.topicPerformance.map((tp) => (
                      <div
                        key={tp.topic}
                        className="flex items-center justify-between rounded-xl bg-bg-primary/70 px-3.5 py-2.5"
                      >
                        <span className="text-text-primary">{tp.topic}</span>
                        <Badge variant={tp.accuracy >= 70 ? "success" : "warning"}>
                          {tp.accuracy}% ({tp.correct}/{tp.total})
                        </Badge>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Recent Quiz History</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2.5 text-xs">
                  {quizHistory.attempts.length === 0 ? (
                    <p className="text-sm text-text-secondary">No attempts yet.</p>
                  ) : (
                    quizHistory.attempts.slice(0, 6).map((att, idx) => (
                      <div
                        key={`${att.createdAt}-${idx}`}
                        className="flex items-center justify-between rounded-xl bg-bg-primary/70 px-3.5 py-2.5"
                      >
                        <div>
                          <p className="font-medium capitalize text-text-primary">
                            {att.category} ({att.mode})
                          </p>
                          <p className="text-text-secondary">{att.durationSeconds}s</p>
                        </div>
                        <Badge variant="accent">
                          {att.score}/{att.totalQuestions}
                        </Badge>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
