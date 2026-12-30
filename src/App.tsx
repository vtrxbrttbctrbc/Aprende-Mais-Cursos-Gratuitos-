import { useCallback, useEffect, useState } from "react";
import Landing from "./components/Landing";
import Auth from "./components/Auth";
import Dashboard from "./components/Dashboard";
import CoursePage from "./components/CoursePage";
import Reader from "./components/Reader";
import Quiz from "./components/Quiz";
import Certificate from "./components/Certificate";
import Library from "./components/Library";
import {
  getCurrentUser,
  getProgress,
  registerUser,
  loginUser,
  logoutUser,
  saveProgress,
  generateCertificateCode,
  emptyProgress,
  type User,
  type Progress,
} from "./lib/store";
import {
  COURSES,
  getCourseById,
  getCourseLessons,
  getPassingScore,
  getCourseActivities,
  getCourseProjects,
  getCourseCompletion,
  isLessonCompleted,
} from "./data/catalog";

type View = "landing" | "auth" | "dashboard" | "course" | "reader" | "quiz" | "certificate" | "library";

export default function App() {
  const [user, setUser] = useState<User | null>(() => getCurrentUser());
  const [view, setView] = useState<View>("landing");
  const [authMode, setAuthMode] = useState<"register" | "login">("register");
  const [activeCourseId, setActiveCourseId] = useState(COURSES[0].id);
  const [lessonId, setLessonId] = useState(() => getCourseLessons(COURSES[0])[0].lesson.id);
  const [progressByCourse, setProgressByCourse] = useState<Record<string, Progress>>(() =>
    user ? Object.fromEntries(COURSES.map((course) => [course.id, getProgress(user.id, course.id)])) : {},
  );

  const activeCourse = getCourseById(activeCourseId);
  const progress = progressByCourse[activeCourseId] ?? emptyProgress();

  useEffect(() => {
    document.title = "Aprende+ | Formação continuada e biblioteca acadêmica";
  }, []);

  useEffect(() => {
    if (!user) {
      setProgressByCourse({});
      return;
    }
    setProgressByCourse(Object.fromEntries(COURSES.map((course) => [course.id, getProgress(user.id, course.id)])));
  }, [user]);

  useEffect(() => {
    const lessons = getCourseLessons(activeCourse);
    if (!lessons.some((item) => item.lesson.id === lessonId)) setLessonId(lessons[0].lesson.id);
  }, [activeCourse, lessonId]);

  const refreshProgress = useCallback((next: Progress, courseId = activeCourseId) => {
    if (!user) return;
    saveProgress(user.id, courseId, next);
    setProgressByCourse((current) => ({ ...current, [courseId]: next }));
  }, [user, activeCourseId]);

  const handleAuthSubmit = useCallback((data: { name: string; email: string; password: string }) => {
    const result = authMode === "register" ? registerUser(data.name, data.email, data.password) : loginUser(data.email, data.password);
    if (result.user) {
      setUser(result.user);
      setProgressByCourse(Object.fromEntries(COURSES.map((course) => [course.id, getProgress(result.user!.id, course.id)])));
      setView("dashboard");
    }
    return result;
  }, [authMode]);

  const handleLogout = useCallback(() => {
    logoutUser();
    setUser(null);
    setProgressByCourse({});
    setView("landing");
  }, []);

  const openCourse = useCallback((courseId: string) => {
    if (!user) {
      setActiveCourseId(courseId);
      setAuthMode("register");
      setView("auth");
      return;
    }
    setActiveCourseId(courseId);
    setView("course");
  }, [user]);

  const openDashboard = useCallback((courseId?: string) => {
    if (courseId) setActiveCourseId(courseId);
    setView("dashboard");
  }, []);

  const openLesson = useCallback((id: string) => {
    if (!user) return;
    const course = COURSES.find((item) => getCourseLessons(item).some((entry) => entry.lesson.id === id));
    if (course) setActiveCourseId(course.id);
    setLessonId(id);
    setView("reader");
  }, [user]);

  const toggleComplete = useCallback((id: string) => {
    const entry = getCourseLessons(activeCourse).find((item) => item.lesson.id === id);
    if (!entry) return;
    const done = isLessonCompleted(entry.lesson, progress.completed);
    const completed = done
      ? progress.completed.filter((item) => item !== id && !(entry.lesson.legacyIds ?? []).includes(item))
      : Array.from(new Set([...progress.completed, id, ...(entry.lesson.legacyIds ?? [])]));
    refreshProgress({ ...progress, completed });
  }, [activeCourse, progress, refreshProgress]);

  const toggleActivity = useCallback((activityId: string) => {
    if (!getCourseActivities(activeCourse).some((activity) => activity.id === activityId)) return;
    const activities = progress.activities.includes(activityId)
      ? progress.activities.filter((item) => item !== activityId)
      : [...progress.activities, activityId];
    refreshProgress({ ...progress, activities });
  }, [activeCourse, progress, refreshProgress]);

  const toggleProject = useCallback((projectId: string) => {
    if (!getCourseProjects(activeCourse).some((project) => project.id === projectId)) return;
    const projects = progress.projects.includes(projectId)
      ? progress.projects.filter((item) => item !== projectId)
      : [...progress.projects, projectId];
    refreshProgress({ ...progress, projects });
  }, [activeCourse, progress, refreshProgress]);

  const handleQuizFinish = useCallback((score: number) => {
    const passed = score >= getPassingScore(activeCourse);
    const academicComplete = getCourseCompletion(activeCourse, progress).academicComplete;
    const quizPassed = academicComplete && (passed || progress.quizPassed);
    const canIssueCertificate = quizPassed && academicComplete;
    const next: Progress = {
      ...progress,
      quizPassed,
      quizScore: Math.max(score, progress.quizScore),
      attempts: progress.attempts + 1,
      certificateCode: canIssueCertificate && !progress.certificateCode ? generateCertificateCode(activeCourseId) : progress.certificateCode,
      certificateDate: canIssueCertificate && !progress.certificateDate ? new Date().toISOString() : progress.certificateDate,
    };
    refreshProgress(next);
  }, [activeCourse, activeCourseId, progress, refreshProgress]);

  const goRegister = useCallback((courseId?: string) => {
    if (courseId) setActiveCourseId(courseId);
    setAuthMode("register");
    setView("auth");
  }, []);

  const goLogin = useCallback(() => {
    setAuthMode("login");
    setView("auth");
  }, []);

  return (
    <div className="grain">
      {view === "landing" && <Landing user={user} onRegister={goRegister} onLogin={goLogin} onDashboard={openDashboard} onCourse={openCourse} onLibrary={() => setView("library")} />}
      {view === "auth" && <Auth mode={authMode} onSwitch={setAuthMode} onBack={() => setView("landing")} onSubmit={handleAuthSubmit} />}
      {view === "dashboard" && user && <Dashboard user={user} progressByCourse={progressByCourse} onOpenCourse={openCourse} onOpenLesson={openLesson} onOpenLibrary={() => setView("library")} onOpenCertificate={(courseId) => { setActiveCourseId(courseId); setView("certificate"); }} onLogout={handleLogout} onHome={() => setView("landing")} />}
      {view === "course" && user && <CoursePage course={activeCourse} progress={progress} onBack={() => setView("dashboard")} onOpenLesson={openLesson} onToggleActivity={toggleActivity} onToggleProject={toggleProject} onOpenQuiz={() => setView("quiz")} onOpenCertificate={() => setView("certificate")} onLibrary={() => setView("library")} />}
      {view === "reader" && user && <Reader course={activeCourse} lessonId={lessonId} progress={progress} onSelectLesson={setLessonId} onToggleComplete={toggleComplete} onToggleActivity={toggleActivity} onBack={() => setView("course")} onOpenLibrary={() => setView("library")} />}
      {view === "quiz" && user && <Quiz key={activeCourse.id} course={activeCourse} progress={progress} onFinish={handleQuizFinish} onBack={() => setView("dashboard")} onOpenCertificate={() => setView("certificate")} onReviewLesson={openLesson} />}
      {view === "certificate" && user && <Certificate course={activeCourse} user={user} progress={progress} onBack={() => setView("dashboard")} />}
      {view === "library" && <Library user={user} onBack={() => user ? setView("dashboard") : setView("landing")} onDashboard={() => setView("dashboard")} onCourse={openCourse} />}
    </div>
  );
}
