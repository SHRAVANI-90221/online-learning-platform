"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";

const chapters = [
  {
    title: "Introduction to the Course",
    lessons: [
      { title: "Course Overview", duration: "08:25", description: "Understand the course structure, objectives and learning outcomes." },
      { title: "Getting Started", duration: "10:40", description: "Learn how to get started and understand the basic requirements." },
      { title: "Tools and Setup", duration: "12:30", description: "Explore the important tools and setup required for this course." },
    ],
  },
  {
    title: "Fundamentals",
    lessons: [
      { title: "Basic Concepts", duration: "12:40", description: "Learn the basic concepts and important fundamentals." },
      { title: "Important Fundamentals", duration: "14:20", description: "Understand essential fundamentals with simple explanations." },
      { title: "Practical Examples", duration: "15:30", description: "Explore important concepts through practical examples." },
    ],
  },
  {
    title: "Intermediate Concepts",
    lessons: [
      { title: "Core Concepts", duration: "16:15", description: "Explore the main concepts and understand how they work." },
      { title: "Working with Examples", duration: "18:25", description: "Learn important concepts through examples." },
      { title: "Hands-on Practice", duration: "17:40", description: "Practice the concepts and improve your skills." },
    ],
  },
  {
    title: "Advanced Learning",
    lessons: [
      { title: "Advanced Topics", duration: "18:45", description: "Understand advanced concepts and techniques." },
      { title: "Real World Applications", duration: "20:15", description: "Learn how concepts are used in real-world situations." },
      { title: "Best Practices", duration: "22:30", description: "Explore useful practices and improve your knowledge." },
    ],
  },
  {
    title: "Final Project",
    lessons: [
      { title: "Project Introduction", duration: "20:15", description: "Understand the final project and its objectives." },
      { title: "Project Development", duration: "18:50", description: "Apply your knowledge while developing the project." },
      { title: "Final Assessment", duration: "10:00", description: "Review your learning and complete the final assessment." },
    ],
  },
];

const lessons = chapters.flatMap((chapter) =>
  chapter.lessons.map((lesson) => ({
    ...lesson,
    chapter: chapter.title,
  }))
);

export default function LearnPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const [currentLesson, setCurrentLesson] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);
  const [loaded, setLoaded] = useState(false);

  const storageKey = `learnhub_progress_${id}`;

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setCompleted(
            [...new Set(
              parsed.filter(
                (item) =>
                  Number.isInteger(item) &&
                  item >= 0 &&
                  item < lessons.length
              )
            )]
          );
        }
      }
    } catch (error) {
      console.error("Unable to load progress:", error);
    }

    setLoaded(true);
  }, [storageKey]);

  useEffect(() => {
    if (!loaded) return;

    localStorage.setItem(storageKey, JSON.stringify(completed));
    window.dispatchEvent(new Event("learnhub-progress-updated"));
  }, [completed, loaded, storageKey]);

  const progress = Math.round(
    (completed.length / lessons.length) * 100
  );

  const markCompleted = () => {
    setCompleted((previous) =>
      previous.includes(currentLesson)
        ? previous
        : [...previous, currentLesson]
    );
  };

  const nextLesson = () => {
    if (currentLesson < lessons.length - 1) {
      setCurrentLesson((previous) => previous + 1);
    }
  };

  const previousLesson = () => {
    if (currentLesson > 0) {
      setCurrentLesson((previous) => previous - 1);
    }
  };

  return (
    <main className="min-h-screen bg-[#070817] text-white">
      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-12">
        <Link href="/" className="text-2xl font-extrabold">
          Learn<span className="text-purple-500">Hub.</span>
        </Link>

        <Link
          href={`/course/${id}`}
          className="rounded-full border border-white/20 px-5 py-2 text-sm hover:border-purple-500"
        >
          ← Course Details
        </Link>
      </nav>

      <div className="mx-auto grid max-w-[1500px] gap-8 px-5 py-8 lg:grid-cols-3 lg:px-10">
        <section className="lg:col-span-2">
          <p className="text-sm text-purple-400">
            COURSE #{id} / LEARNING PORTAL
          </p>

          <h1 className="mt-3 text-3xl font-extrabold md:text-4xl">
            {lessons[currentLesson].title}
          </h1>

          <p className="mt-3 text-gray-400">
            {lessons[currentLesson].description}
          </p>

          <p className="mt-3 text-xs font-semibold text-purple-400">
            {lessons[currentLesson].chapter}
          </p>

          <div className="relative mt-6 flex aspect-video items-center justify-center overflow-hidden rounded-3xl border border-purple-500/20 bg-gradient-to-br from-[#171333] to-[#101c3c]">
            <div className="text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-purple-400/40 bg-purple-500/20 text-3xl">
                ▶
              </div>

              <h2 className="mt-6 text-xl font-bold">Video Lecture</h2>

              <p className="mt-2 text-sm text-gray-400">
                Video integration coming soon.
              </p>

              <span className="mt-4 inline-block text-xs text-purple-300">
                Lesson {currentLesson + 1} of 15 • {lessons[currentLesson].duration}
              </span>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-xl font-bold">Lesson Information</h2>

            <p className="mt-4 leading-7 text-gray-400">
              {lessons[currentLesson].description} Complete this lesson
              to increase your course progress. Your progress is
              automatically saved in your browser.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={previousLesson}
                disabled={currentLesson === 0}
                className="rounded-xl border border-white/10 px-5 py-3 text-sm disabled:opacity-30"
              >
                ← Previous
              </button>

              <button
                onClick={markCompleted}
                className="rounded-xl bg-green-500/10 px-5 py-3 text-sm font-semibold text-green-400"
              >
                {completed.includes(currentLesson)
                  ? "✓ Completed"
                  : "✓ Mark as Completed"}
              </button>

              <button
                onClick={nextLesson}
                disabled={currentLesson === lessons.length - 1}
                className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 text-sm font-semibold disabled:opacity-30"
              >
                Next Lesson →
              </button>
            </div>

            {progress === 100 && (
              <div className="mt-6 rounded-xl border border-green-500/20 bg-green-500/10 p-5">
                <h3 className="font-bold text-green-400">
                  🎉 Congratulations! Course Completed!
                </h3>

                <p className="mt-2 text-sm text-gray-400">
                  You have successfully completed all 15 lessons.
                </p>

                <Link
                  href="/dashboard"
                  className="mt-4 inline-block rounded-xl bg-green-500 px-5 py-3 text-sm font-bold"
                >
                  Go to Dashboard →
                </Link>
              </div>
            )}
          </div>
        </section>

        <aside>
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-xl font-bold">Course Content</h2>

            <div className="mt-7">
              <div className="mb-3 flex justify-between text-sm">
                <span className="text-gray-400">Your Progress</span>
                <span className="font-bold text-purple-400">
                  {progress}%
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p className="mt-3 text-xs text-gray-500">
                {completed.length} of 15 lessons completed
              </p>
            </div>

            <div className="mt-8 space-y-6">
              {chapters.map((chapter, chapterIndex) => (
                <div key={chapter.title}>
                  <h3 className="mb-3 text-sm font-bold text-purple-400">
                    CHAPTER {chapterIndex + 1}: {chapter.title}
                  </h3>

                  <div className="space-y-3">
                    {chapter.lessons.map((lesson, lessonIndex) => {
                      const index = chapterIndex * 3 + lessonIndex;

                      return (
                        <button
                          key={lesson.title}
                          onClick={() => setCurrentLesson(index)}
                          className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                            currentLesson === index
                              ? "border-purple-500/50 bg-purple-500/10"
                              : "border-white/5 bg-white/[0.02] hover:border-white/20"
                          }`}
                        >
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm ${
                              completed.includes(index)
                                ? "bg-green-500/20 text-green-400"
                                : "bg-white/5 text-gray-400"
                            }`}
                          >
                            {completed.includes(index) ? "✓" : index + 1}
                          </div>

                          <div className="min-w-0 flex-1">
                            <h4 className="text-sm font-semibold">
                              {lesson.title}
                            </h4>
                            <p className="mt-1 text-xs text-gray-500">
                              {lesson.duration}
                            </p>
                          </div>

                          {currentLesson === index && (
                            <span className="text-purple-400">▶</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-purple-500/20 bg-purple-500/5 p-6">
            <div className="text-3xl">💡</div>
            <h3 className="mt-3 font-bold">Keep Learning!</h3>
            <p className="mt-2 text-sm leading-6 text-gray-400">
              Stay consistent, complete your lessons and achieve your
              learning goals.
            </p>
          </div>
        </aside>
      </div>

      <footer className="border-t border-white/10 px-6 py-7 text-center text-sm text-gray-500">
        © 2026 LearnHub. Learn. Grow. Succeed.
      </footer>
    </main>
  );
}