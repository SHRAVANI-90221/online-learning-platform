"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const TOTAL_LESSONS = 15;

const courses = [
  {
    id: "1",
    title: "Web Development Masterclass",
    category: "Development",
    icon: "💻",
    color: "from-purple-600 to-blue-600",
  },
  {
    id: "2",
    title: "Python Programming",
    category: "Programming",
    icon: "🐍",
    color: "from-blue-600 to-cyan-500",
  },
  {
    id: "3",
    title: "UI/UX Design",
    category: "Design",
    icon: "🎨",
    color: "from-pink-600 to-purple-600",
  },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("All Courses");
  const [progressData, setProgressData] = useState<Record<string, number>>({});

  useEffect(() => {
    const updateProgress = () => {
      const savedProgress: Record<string, number> = {};

      courses.forEach((course) => {
        const saved = localStorage.getItem(
          `learnhub_progress_${course.id}`
        );

        if (saved) {
          try {
            const completed = JSON.parse(saved);

            if (Array.isArray(completed)) {
              const validLessons = [
                ...new Set(
                  completed.filter(
                    (item) =>
                      Number.isInteger(item) &&
                      item >= 0 &&
                      item < TOTAL_LESSONS
                  )
                ),
              ];

              savedProgress[course.id] = validLessons.length;
            } else {
              savedProgress[course.id] = 0;
            }
          } catch {
            savedProgress[course.id] = 0;
          }
        } else {
          savedProgress[course.id] = 0;
        }
      });

      setProgressData(savedProgress);
    };

    updateProgress();

    window.addEventListener("focus", updateProgress);
    window.addEventListener("learnhub-progress-updated", updateProgress);

    return () => {
      window.removeEventListener("focus", updateProgress);
      window.removeEventListener("learnhub-progress-updated", updateProgress);
    };
  }, []);

  const getCompletedLessons = (id: string) => progressData[id] || 0;

  const getProgress = (id: string) =>
    Math.round((getCompletedLessons(id) / TOTAL_LESSONS) * 100);

  const totalCompleted = Object.values(progressData).reduce(
    (total, value) => total + value,
    0
  );

  const averageProgress = Math.round(
    courses.reduce((total, course) => total + getProgress(course.id), 0) /
      courses.length
  );

  const filteredCourses = courses.filter((course) => {
    const progress = getProgress(course.id);

    if (activeTab === "Completed") return progress === 100;
    if (activeTab === "In Progress") return progress > 0 && progress < 100;

    return true;
  });

  // CERTIFICATE DOWNLOAD
  const downloadCertificate = (courseTitle: string) => {
    const certificateWindow = window.open("", "_blank");

    if (!certificateWindow) {
      alert("Please allow pop-ups to download your certificate.");
      return;
    }

    const date = new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    certificateWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>LearnHub Certificate</title>
        <style>
          * { box-sizing: border-box; }

          body {
            margin: 0;
            padding: 30px;
            font-family: Georgia, serif;
            background: #f1f1f1;
          }

          .certificate {
            max-width: 1000px;
            min-height: 680px;
            margin: 20px auto;
            padding: 65px 45px;
            text-align: center;
            background: white;
            border: 12px double #7445d8;
            outline: 3px solid #d4af37;
            outline-offset: -25px;
          }

          .logo {
            font-family: Arial, sans-serif;
            font-size: 34px;
            font-weight: bold;
            color: #7445d8;
          }

          .subtitle {
            margin-top: 35px;
            color: #777;
            font-size: 17px;
            letter-spacing: 4px;
          }

          h1 {
            margin: 20px 0;
            font-size: 48px;
            color: #222;
          }

          .name {
            margin: 35px 0;
            font-size: 38px;
            color: #7445d8;
            font-style: italic;
          }

          .description {
            font-size: 19px;
            line-height: 1.8;
            color: #555;
          }

          .course {
            margin: 25px auto;
            max-width: 750px;
            font-size: 27px;
            font-weight: bold;
            color: #222;
          }

          .bottom {
            display: flex;
            justify-content: space-around;
            margin-top: 65px;
            color: #555;
            font-size: 15px;
          }

          .line {
            border-top: 2px solid #777;
            padding-top: 10px;
            min-width: 180px;
          }

          @media print {
            body { background: white; padding: 0; }

            .certificate {
              margin: 0;
              min-height: 700px;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }

            @page {
              size: landscape;
              margin: 10mm;
            }
          }
        </style>
      </head>

      <body>
        <div class="certificate">
          <div class="logo">LearnHub.</div>
          <div class="subtitle">CERTIFICATE OF COMPLETION</div>
          <h1>Congratulations!</h1>
          <p class="description">This certificate is proudly presented to</p>
          <div class="name">Learner</div>
          <p class="description">For successfully completing the course</p>
          <div class="course">${courseTitle}</div>
          <p class="description">
            Your dedication and commitment to learning are appreciated.
          </p>
          <div class="bottom">
            <div class="line">Date: ${date}</div>
            <div class="line">LearnHub</div>
          </div>
        </div>

        <script>
          window.onload = function() {
            setTimeout(function() {
              window.print();
            }, 500);
          };
        </script>
      </body>
      </html>
    `);

    certificateWindow.document.close();
  };

  return (
    <main className="min-h-screen bg-[#070817] text-white">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-12">
        <Link href="/" className="text-2xl font-extrabold">
          Learn<span className="text-purple-500">Hub.</span>
        </Link>

        <Link
          href="/"
          className="rounded-full border border-white/20 px-5 py-2 text-sm hover:border-purple-500"
        >
          ← Home
        </Link>
      </nav>

      <div className="mx-auto max-w-7xl px-6 py-12 md:px-10">

        {/* WELCOME */}
        <section className="relative overflow-hidden rounded-3xl border border-purple-500/20 bg-gradient-to-r from-[#19113c] to-[#102044] p-8 md:p-12">
          <div className="absolute -right-10 -top-20 h-72 w-72 rounded-full bg-purple-500/20 blur-[100px]" />

          <div className="relative">
            <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
              STUDENT DASHBOARD
            </span>

            <h1 className="mt-7 text-3xl font-extrabold md:text-5xl">
              Welcome Back, <span className="text-purple-400">Learner!</span>
            </h1>

            <p className="mt-4 max-w-xl leading-7 text-gray-400">
              Continue your learning journey and track your real course progress.
            </p>

            <Link
              href="/"
              className="mt-7 inline-block rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-7 py-3 font-bold"
            >
              Explore Courses →
            </Link>
          </div>
        </section>

        {/* STATISTICS */}
        <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: "📚", title: "Enrolled Courses", value: "03" },
            { icon: "🎯", title: "Completed Lessons", value: totalCompleted },
            { icon: "📊", title: "Average Progress", value: `${averageProgress}%` },
            {
              icon: "🏆",
              title: "Completed Courses",
              value: courses.filter((c) => getProgress(c.id) === 100).length,
            },
          ].map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-purple-500/40"
            >
              <div className="text-3xl">{item.icon}</div>
              <p className="mt-5 text-sm text-gray-400">{item.title}</p>
              <h2 className="mt-2 text-3xl font-extrabold">{item.value}</h2>
            </div>
          ))}
        </section>

        {/* MY LEARNING */}
        <section className="mt-14">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <h2 className="text-3xl font-bold">
                My <span className="text-purple-400">Learning</span>
              </h2>

              <p className="mt-2 text-sm text-gray-400">
                Your courses and automatically updated progress.
              </p>
            </div>

            <Link
              href="/"
              className="rounded-xl border border-purple-500/30 px-5 py-3 text-sm text-purple-300 hover:bg-purple-500/10"
            >
              Browse All Courses →
            </Link>
          </div>

          {/* FILTERS */}
          <div className="mt-8 flex flex-wrap gap-3">
            {["All Courses", "In Progress", "Completed"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-5 py-2.5 text-sm ${
                  activeTab === tab
                    ? "bg-purple-600 text-white"
                    : "border border-white/10 bg-white/5 text-gray-400"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* COURSE CARDS */}
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => {
              const progress = getProgress(course.id);
              const completedLessons = getCompletedLessons(course.id);

              return (
                <div
                  key={course.id}
                  className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition hover:-translate-y-2 hover:border-purple-500/40"
                >
                  <div
                    className={`flex h-40 items-center justify-center bg-gradient-to-br ${course.color}`}
                  >
                    <span className="text-7xl">{course.icon}</span>
                  </div>

                  <div className="p-6">
                    <span className="text-xs font-semibold text-purple-400">
                      {course.category}
                    </span>

                    <h3 className="mt-3 text-xl font-bold">
                      {course.title}
                    </h3>

                    <div className="mt-6 flex justify-between text-sm">
                      <span className="text-gray-400">Your Progress</span>
                      <span className="font-bold text-purple-400">
                        {progress}%
                      </span>
                    </div>

                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>

                    <p className="mt-3 text-xs text-gray-500">
                      {completedLessons}/{TOTAL_LESSONS} Lessons Completed
                    </p>

                    <Link
                      href={`/course/${course.id}`}
                      className="mt-6 block rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 py-3 text-center text-sm font-bold"
                    >
                      {progress === 100
                        ? "Review Course →"
                        : progress > 0
                        ? "Continue Learning →"
                        : "Start Learning →"}
                    </Link>
                    <Link
  href={`/course/${course.id}/quiz`}
  className="inline-flex items-center justify-center px-6 py-3 mt-4 rounded-xl border border-purple-500 text-purple-300 hover:bg-purple-600 hover:text-white transition-all"
>
  Take Course Quiz →
</Link>

                    {progress === 100 && (
                      <button
                        onClick={() => downloadCertificate(course.title)}
                        className="mt-3 w-full rounded-xl border border-yellow-400/40 bg-yellow-400/10 py-3 text-sm font-bold text-yellow-300 transition hover:bg-yellow-400/20"
                      >
                        🎓 Get Certificate
                      </button>
                    )}
                  </div>
                </div>
              );
            })}

            {filteredCourses.length === 0 && (
              <div className="col-span-full rounded-2xl border border-white/10 p-10 text-center">
                <p className="text-3xl">📚</p>

                <h3 className="mt-4 text-xl font-bold">
                  No courses found
                </h3>

                <p className="mt-2 text-sm text-gray-400">
                  Complete some lessons to see your progress here.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-14 border-t border-white/10 py-8 text-center text-sm text-gray-500">
          © 2026 LearnHub. Learn. Grow. Succeed.
        </footer>
      </div>
    </main>
  );
}