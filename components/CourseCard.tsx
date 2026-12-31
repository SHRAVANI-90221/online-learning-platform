import Link from "next/link";
import type { Course } from "../data/courses";

interface CourseCardProps {
  course: Course;
  progress?: number;
}

export default function CourseCard({
  course,
  progress = 0,
}: CourseCardProps) {
  const safeProgress = Math.min(100, Math.max(0, progress));

  return (
    <div className="rounded-2xl border border-purple-500/20 bg-gradient-to-br from-[#14132d] to-[#0d1228] p-5 transition hover:border-purple-500/50">
      <div
        className={`mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${course.color} text-3xl`}
      >
        {course.icon}
      </div>

      <p className="mb-2 text-sm text-purple-300">
        {course.category}
      </p>

      <h2 className="mb-2 text-xl font-semibold text-white">
        {course.title}
      </h2>

      <p className="mb-5 text-sm leading-6 text-gray-400">
        {course.description}
      </p>

      <div className="mb-2 flex justify-between text-xs text-gray-400">
        <span>Course Progress</span>
        <span>{safeProgress}%</span>
      </div>

      <div className="mb-5 h-2 overflow-hidden rounded-full bg-gray-700">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${course.color}`}
          style={{ width: `${safeProgress}%` }}
        />
      </div>

      <Link
        href={`/course/${course.id}`}
        className="block rounded-xl bg-purple-600 px-4 py-3 text-center font-medium text-white transition hover:bg-purple-500"
      >
        Continue Learning
      </Link>
    </div>
  );
}