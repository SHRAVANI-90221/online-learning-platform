"use client";

import { useEffect, useState } from "react";

export default function StreakCalendar() {
  const [activeDays, setActiveDays] = useState<string[]>([]);
  const [today, setToday] = useState<Date | null>(null);

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    const saved = localStorage.getItem("learnhub_study_days");

    let days: string[] = [];

    try {
      days = saved ? JSON.parse(saved) : [];
      if (!Array.isArray(days)) days = [];
    } catch {
      days = [];
    }

    if (!days.includes(today)) {
      days = [...days, today];
      localStorage.setItem("learnhub_study_days", JSON.stringify(days));
    }

    const timer = window.setTimeout(() => {
      setActiveDays(days);
      setToday(new Date());
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  if (!today) return <div className="text-gray-400">Loading streak...</div>;

  const week = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (6 - index));

    return {
      date,
      key: date.toISOString().slice(0, 10),
      day: date.toLocaleDateString("en-US", { weekday: "short" }),
    };
  });

  const streak = (() => {
    let count = 0;
    const cursor = new Date(today);

    while (activeDays.includes(cursor.toISOString().slice(0, 10))) {
      count++;
      cursor.setDate(cursor.getDate() - 1);
    }

    return count;
  })();

  return (
    <section className="mt-8 rounded-2xl border border-purple-500/20 bg-gradient-to-br from-[#14132d] to-[#0d1228] p-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">
            Learning Streak 🔥
          </h2>
          <p className="mt-1 text-sm text-gray-400">
            Keep learning every day!
          </p>
        </div>

        <div className="text-right">
          <p className="text-3xl font-bold text-purple-400">
            {streak}
          </p>
          <p className="text-xs text-gray-400">Current days</p>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {week.map((item) => {
          const completed = activeDays.includes(item.key);

          return (
            <div key={item.key} className="text-center">
              <p className="mb-2 text-xs text-gray-400">
                {item.day}
              </p>

              <div
                className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold ${
                  completed
                    ? "bg-purple-600 text-white"
                    : "bg-white/5 text-gray-500"
                }`}
              >
                {item.date.getDate()}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}