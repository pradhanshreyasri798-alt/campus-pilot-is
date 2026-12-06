"use client";

import { useEffect, useMemo, useState } from "react";

type Course = {
  id: string;
  name: string;
  code: string;
  color: string;
};

type Assignment = {
  id: string;
  title: string;
  courseId: string;
  dueDate: string;
  priority: "Low" | "Medium" | "High";
  completed: boolean;
};

const COLORS = ["#22d3ee", "#a78bfa", "#fb7185", "#fbbf24", "#34d399"];

export default function Home() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [courseName, setCourseName] = useState("");
  const [courseCode, setCourseCode] = useState("");
  const [title, setTitle] = useState("");
  const [courseId, setCourseId] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState<Assignment["priority"]>("Medium");
  const [filter, setFilter] = useState<"All" | "Active" | "Completed">("All");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const savedCourses = localStorage.getItem("campuspilot-courses");
    const savedAssignments = localStorage.getItem("campuspilot-assignments");
    if (savedCourses) setCourses(JSON.parse(savedCourses));
    if (savedAssignments) setAssignments(JSON.parse(savedAssignments));
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem("campuspilot-courses", JSON.stringify(courses));
  }, [courses, loaded]);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem("campuspilot-assignments", JSON.stringify(assignments));
  }, [assignments, loaded]);

  useEffect(() => {
    if (!courseId && courses.length) setCourseId(courses[0].id);
  }, [courses, courseId]);

  const sortedAssignments = useMemo(() => {
    return [...assignments]
      .filter((item) => {
        if (filter === "Active") return !item.completed;
        if (filter === "Completed") return item.completed;
        return true;
      })
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  }, [assignments, filter]);

  function addCourse(event: React.FormEvent) {
    event.preventDefault();
    if (!courseName.trim()) return;

    const course: Course = {
      id: crypto.randomUUID(),
      name: courseName.trim(),
      code: courseCode.trim().toUpperCase(),
      color: COLORS[courses.length % COLORS.length]
    };

    setCourses((items) => [...items, course]);
    setCourseName("");
    setCourseCode("");
  }

  function removeCourse(id: string) {
    setCourses((items) => items.filter((course) => course.id !== id));
    setAssignments((items) => items.filter((assignment) => assignment.courseId !== id));
  }

  function addAssignment(event: React.FormEvent) {
    event.preventDefault();
    if (!title.trim() || !courseId || !dueDate) return;

    setAssignments((items) => [
      ...items,
      {
        id: crypto.randomUUID(),
        title: title.trim(),
        courseId,
        dueDate,
        priority,
        completed: false
      }
    ]);
    setTitle("");
  }

  function toggleAssignment(id: string) {
    setAssignments((items) =>
      items.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  }

  function removeAssignment(id: string) {
    setAssignments((items) => items.filter((item) => item.id !== id));
  }

  const activeCount = assignments.filter((item) => !item.completed).length;
  const completedCount = assignments.filter((item) => item.completed).length;

  return (
    <main className="min-h-screen bg-[#090d18] px-4 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
              CampusPilot AI
            </p>
            <h1 class="mt-2 text-3xl font-bold sm:text-4xl">Course Dashboard</h1>
          </div>
          <p className="text-sm text-slate-400">
            {courses.length} courses · {activeCount} active assignments
          </p>
        </header>

        <section className="mb-6 grid gap-4 sm:grid-cols-3">
          <Stat label="Courses" value={courses.length} />
          <Stat label="Active" value={activeCount} />
          <Stat label="Completed" value={completedCount} />
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-6">
            <Panel title="Add a course">
              <form onSubmit={addCourse} className="grid gap-3 sm:grid-cols-[1fr_140px_auto] lg:grid-cols-1">
                <Field
                  label="Course name"
                  placeholder="Calculus II"
                  value={courseName}
                  onChange={setCourseName}
                />
                <Field
                  label="Course code"
                  placeholder="MATH 102"
                  value={courseCode}
                  onChange={setCourseCode}
                />
                <button className="mt-6 h-11 rounded-xl bg-cyan-400 px-5 font-semibold text-slate-950 lg:mt-0" type="submit">
                  Add course
                </button>
              </form>
            </Panel>

            <Panel title="Your courses">
              {courses.length === 0 ? (
                <Empty text="Add your first course above." />
              ) : (
                <div className="space-y-3">
                  {courses.map((course) => (
                    <article key={course.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="flex items-center gap-3">
                        <span className="h-10 w-1 rounded-full" style={{ background: course.color }} />
                        <div>
                          <h3 className="font-semibold">{course.name}</h3>
                          {course.code && <p className="text-sm text-slate-400">{course.code}</p>}
                        </div>
                      </div>
                      <button
                        className="text-sm text-slate-400 hover:text-red-300"
                        onClick={() => removeCourse(course.id)}
                        type="button"
                      >
                        Remove
                      </button>
                    </article>
                  ))}
                </div>
              )}
            </Panel>
          </div>

          <div className="space-y-6">
            <Panel title="Add an assignment">
              {courses.length === 0 ? (
                <Empty text="Create a course before adding assignments." />
              ) : (
                <form onSubmit={addAssignment} className="grid gap-3 sm:grid-cols-2">
                  <Field label="Assignment" placeholder="Problem set 4" value={title} onChange={setTitle} />
                  <label className="block">
                    <span className="mb-2 block text-sm text-slate-300">Course</span>
                    <select className="h-11 w-full rounded-xl border border-white/10 bg-slate-950 px-3 outline-none" value={courseId} onChange={(event) => setCourseId(event.target.value)}>
                      {courses.map((course) => (
                        <option key={course.id} value={course.id}>{course.code ? `${course.code} — ` : ""}{course.name}</option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-slate-300">Due date</span>
                    <input className="h-11 w-full rounded-xl border border-white/10 bg-slate-950 px-3 outline-none" type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-slate-300">Priority</span>
                    <select className="h-11 w-full rounded-xl border border-white/10 bg-slate-950 px-3 outline-none" value={priority} onChange={(event) => setPriority(event.target.value as Assignment["priority"])}>
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                    </select>
                  </label>
                  <button className="h-11 rounded-xl bg-cyan-400 px-5 font-semibold text-slate-950 sm:col-span-2" type="submit">
                    Add assignment
                  </button>
                </form>
              )}
            </Panel>

            <Panel title="Assignments">
              <div className="mb-4 flex gap-2">
                {(["All", "Active", "Completed"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFilter(option)}
                    className={`rounded-lg px-3 py-2 text-sm ${filter === option ? "bg-cyan-400 text-slate-950" : "bg-white/5 text-slate-300"}`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              {sortedAssignments.length === 0 ? (
                <Empty text="No assignments match this view." />
              ) : (
                <div className="space-y-3">
                  {sortedAssignments.map((assignment) => {
                    const course = courses.find((item) => item.id === assignment.courseId);
                    return (
                      <article key={assignment.id} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                        <button
                          type="button"
                          aria-label={assignment.completed ? "Mark active" : "Mark completed"}
                          onClick={() => toggleAssignment(assignment.id)}
                          className={`mt-0.5 h-5 w-5 shrink-0 rounded-md border ${assignment.completed ? "border-cyan-300 bg-cyan-300" : "border-slate-500"}`}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className={`font-semibold ${assignment.completed ? "text-slate-500 line-through" : ""}`}>{assignment.title}</h3>
                              <p className="mt-1 text-sm text-slate-400">
                                {course?.code || course?.name || "Unknown course"} · Due {formatDate(assignment.dueDate)}
                              </p>
                            </div>
                            <button type="button" onClick={() => removeAssignment(assignment.id)} className="text-xs text-slate-500 hover:text-red-300">Delete</button>
                          </div>
                          <span className={`mt-3 inline-block rounded-full px-2 py-1 text-xs ${priorityStyle(assignment.priority)}`}>
                            {assignment.priority}
                          </span>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </Panel>
          </div>
        </section>
      </div>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-1 text-3xl font-bold">{value}</p>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-slate-900/70 p-5 shadow-xl">
      <h2 className="mb-4 text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function Field({ label, placeholder, value, onChange }: { label: string; placeholder: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-slate-300">{label}</span>
      <input
        className="h-11 w-full rounded-xl border border-white/10 bg-slate-950 px-3 outline-none focus:border-cyan-400"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function Empty({ text }: { text: string }) {
  return <p className="rounded-xl border border-dashed border-white/10 px-4 py-8 text-center text-sm text-slate-400">{text}</p>;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(`${value}T12:00:00`));
}

function priorityStyle(priority: Assignment["priority"]) {
  if (priority === "High") return "bg-red-400/15 text-red-300";
  if (priority === "Low") return "bg-emerald-400/15 text-emerald-300";
  return "bg-amber-400/15 text-amber-300";
}
