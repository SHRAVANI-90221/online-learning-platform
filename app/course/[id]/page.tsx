"use client";

import { Suspense } from "react";
import { use } from "react";
import Link from "next/link";

const courseData: Record<
  string,
  {
    title: string;
    category: string;
    description: string;
    icon: string;
  }
> = {
  "1": {
    title: "Web Development Masterclass",
    category: "Development",
    description:
      "Learn HTML, CSS, JavaScript and modern web development through practical lessons.",
    icon: "💻",
  },
  "2": {
    title: "Python Programming",
    category: "Programming",
    description:
      "Learn Python programming, important concepts and practical coding skills.",
    icon: "🐍",
  },
  "3": {
    title: "UI/UX Design",
    category: "Design",
    description:
      "Explore UI/UX principles, design tools and user-friendly interface creation.",
    icon: "🎨",
  },
};

function CourseDetailsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const course = courseData[id];

  if (!course) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#070817] text-white">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Course Not Found</h1>
          <Link href="/dashboard" className="mt-5 inline-block text-purple-400">
            Back to Dashboard →
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#070817] text-white">
      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-12">
        <Link href="/" className="text-2xl font-extrabold">
          Learn<span className="text-purple-500">Hub.</span>
        </Link>

        <Link
          href="/dashboard"
          className="rounded-full border border-white/20 px-5 py-2 text-sm"
        >
          ← Dashboard
        </Link>
      </nav>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="rounded-3xl border border-purple-500/20 bg-gradient-to-br from-[#19113c] to-[#102044] p-8 md:p-14">
          <div className="text-7xl">{course.icon}</div>

          <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-purple-400">
            {course.category}
          </p>

          <h1 className="mt-4 text-3xl font-extrabold md:text-5xl">
            {course.title}
          </h1>

          <p className="mt-5 max-w-2xl leading-8 text-gray-400">
            {course.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <span className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm">
              📚 5 Chapters
            </span>
            <span className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm">
              🎯 15 Lessons
            </span>
            <span className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm">
              🏆 Certificate
            </span>
          </div>

          <Link
            href={`/course/${id}/learn`}
            className="mt-10 inline-block rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-4 font-bold transition hover:scale-105"
          >
            Start Learning →
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/10 py-7 text-center text-sm text-gray-500">
        © 2026 LearnHub. Learn. Grow. Succeed.
      </footer>
    </main>
  );
}

export default function CourseDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#070817] text-white">
          Loading course...
        </div>
      }
    >
      <CourseDetailsContent params={params} />
    </Suspense>
  );
}
