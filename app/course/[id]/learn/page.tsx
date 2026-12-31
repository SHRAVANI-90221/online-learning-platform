"use client";

import { Suspense, use, useEffect, useRef, useState } from "react";
import Link from "next/link";

const chapters = [
  {
    title: "Introduction",
    lessons: ["Course Overview", "Getting Started", "Tools Setup"],
  },
  {
    title: "Fundamentals",
    lessons: ["Basic Concepts", "Core Principles", "Practical Examples"],
  },
  {
    title: "Intermediate",
    lessons: ["Intermediate Concepts", "Working with Projects", "Best Practices"],
  },
  {
    title: "Advanced",
    lessons: ["Advanced Concepts", "Real World Applications", "Optimization"],
  },
  {
    title: "Final Project",
    lessons: ["Project Planning", "Project Development", "Final Submission"],
  },
];

const courses: Record<string, { title: string; category: string }> = {
  "1": { title: "Web Development Masterclass", category: "Development" },
  "2": { title: "Python Programming", category: "Programming" },
  "3": { title: "UI/UX Design", category: "Design" },
};

const allLessons = chapters.flatMap((chapter, chapterIndex) =>
  chapter.lessons.map((lesson, lessonIndex) => ({
    title: lesson,
    chapter: chapter.title,
    number: chapterIndex * 3 + lessonIndex + 1,
  }))
);

function LearnContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const course = courses[id] || courses["1"];

  const videoRef = useRef<HTMLVideoElement>(null);
  const [completed, setCompleted] = useState<number[]>([]);
  const [currentLesson, setCurrentLesson] = useState(1);
  const [savedTime, setSavedTime] = useState(0);
  const [ready, setReady] = useState(false);

  const storageKey = `learnhub_progress_${id}`;
  const videoKey = `learnhub_video_${id}`;

  useEffect(() => {
    const savedProgress = localStorage.getItem(storageKey);
    if (savedProgress) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setCompleted(JSON.parse(savedProgress));
      } catch {
       
        setCompleted([]);
      }
    }

    const savedVideo = localStorage.getItem(videoKey);
    if (savedVideo) setSavedTime(Number(savedVideo));

    setReady(true);
  }, [storageKey, videoKey]);

  const progress = Math.round(
    (completed.length / allLessons.length) * 100
  );

  function markComplete() {
    const updated = completed.includes(currentLesson)
      ? completed
      : [...completed, currentLesson];

    setCompleted(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
  }

  function changeLesson(number: number) {
    setCurrentLesson(number);
    setSavedTime(0);
    localStorage.setItem(videoKey, "0");

    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
  }

  function savePosition() {
    if (videoRef.current) {
      localStorage.setItem(
        videoKey,
        String(videoRef.current.currentTime)
      );
    }
  }

  function changeSpeed(speed: number) {
    if (videoRef.current) videoRef.current.playbackRate = speed;
  }

  function resumeVideo() {
    if (videoRef.current && savedTime > 0) {
      videoRef.current.currentTime = savedTime;
    }
  }

  const lesson = allLessons[currentLesson - 1];

  return (
    <main className="min-h-screen bg-[#070817] text-white">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-5">
        <div>
          <Link href="/dashboard" className="text-sm text-purple-400 hover:text-purple-300">
            ← Back to Dashboard
          </Link>
          <h1 className="mt-2 text-xl font-bold">{course.title}</h1>
        </div>

        <div className="text-sm text-gray-400">
          Course Progress: <span className="font-bold text-purple-400">{progress}%</span>
          <div className="mt-2 h-2 w-40 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </header>

      <div className="grid gap-6 p-5 lg:grid-cols-[1fr_330px] lg:p-8">
        <section>
          <div className="rounded-2xl border border-purple-500/20 bg-[#101126] p-4">
            <div className="mb-4">
              <p className="text-sm text-purple-400">
                Lesson {currentLesson} of {allLessons.length}
              </p>
              <h2 className="mt-1 text-xl font-bold">{lesson.title}</h2>
              <p className="mt-1 text-sm text-gray-400">{lesson.chapter}</p>
            </div>

            <div className="overflow-hidden rounded-xl bg-black">
              <video
                ref={videoRef}
                key={currentLesson}
                className="aspect-video w-full"
                controls
                playsInline
                onLoadedMetadata={resumeVideo}
                onTimeUpdate={savePosition}
                onEnded={markComplete}
              >
                <source
                  src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
                  type="video/mp4"
                />
                Your browser does not support video playback.
              </video>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span>Playback speed:</span>
                <select
                  onChange={(e) => changeSpeed(Number(e.target.value))}
                  className="rounded-lg border border-white/10 bg-[#191a35] px-3 py-2 text-white"
                  defaultValue="1"
                >
                  <option value="0.5">0.5x</option>
                  <option value="0.75">0.75x</option>
                  <option value="1">1x</option>
                  <option value="1.25">1.25x</option>
                  <option value="1.5">1.5x</option>
                  <option value="2">2x</option>
                </select>
              </div>

              <button
                onClick={markComplete}
                className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold hover:bg-purple-500"
              >
                {completed.includes(currentLesson)
                  ? "✓ Completed"
                  : "Mark as Complete"}
              </button>
            </div>

            <p className="mt-3 text-xs text-gray-500">
              Demo video is currently connected. Replace it with your actual
              course video URL when available.
            </p>
          </div>

          <div className="mt-5 flex justify-between gap-3">
            <button
              disabled={currentLesson === 1}
              onClick={() => changeLesson(currentLesson - 1)}
              className="rounded-lg border border-white/10 px-5 py-3 text-sm disabled:opacity-30"
            >
              ← Previous Lesson
            </button>

            <button
              disabled={currentLesson === allLessons.length}
              onClick={() => changeLesson(currentLesson + 1)}
              className="rounded-lg bg-purple-600 px-5 py-3 text-sm font-semibold disabled:opacity-30"
            >
              Next Lesson →
            </button>
          </div>
        </section>

        <aside className="h-fit rounded-2xl border border-white/10 bg-[#101126] p-4">
          <h2 className="mb-4 text-lg font-bold">Course Content</h2>

          <div className="space-y-5">
            {chapters.map((chapter, chapterIndex) => (
              <div key={chapter.title}>
                <h3 className="mb-2 text-sm font-semibold text-purple-400">
                  Chapter {chapterIndex + 1}: {chapter.title}
                </h3>

                <div className="space-y-2">
                  {chapter.lessons.map((item, lessonIndex) => {
                    const number = chapterIndex * 3 + lessonIndex + 1;
                    const isDone = completed.includes(number);

                    return (
                      <button
                        key={item}
                        onClick={() => changeLesson(number)}
                        className={`flex w-full items-center justify-between rounded-lg p-3 text-left text-sm transition ${
                          currentLesson === number
                            ? "border border-purple-500/40 bg-purple-600/20 text-white"
                            : "bg-white/5 text-gray-300 hover:bg-white/10"
                        }`}
                      >
                        <span>
                          <span className="mr-2 text-gray-500">{number}.</span>
                          {item}
                        </span>
                        <span className={isDone ? "text-green-400" : "text-gray-500"}>
                          {isDone ? "✓" : "○"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 border-t border-white/10 pt-4">
            <p className="text-sm text-gray-400">
              Completed Lessons: {ready ? completed.length : 0}/{allLessons.length}
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default function LearnPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#070817] p-10 text-white">
          Loading course...
        </div>
      }
    >
      <LearnContent params={params} />
    </Suspense>
  );
}