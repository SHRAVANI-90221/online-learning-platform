"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function CertificateContent() {
  const searchParams = useSearchParams();
  const course = searchParams.get("course") || "Learning Course";

  const date = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#070817] p-6">
      <div className="w-full max-w-5xl border-8 border-double border-purple-500 bg-white p-8 text-center text-gray-800 shadow-2xl md:p-16">

        <h2 className="text-4xl font-extrabold text-purple-700">
          LearnHub.
        </h2>

        <p className="mt-10 text-sm tracking-[5px] text-gray-500">
          CERTIFICATE OF COMPLETION
        </p>

        <h1 className="mt-8 text-4xl font-bold md:text-5xl">
          Congratulations!
        </h1>

        <p className="mt-8 text-lg text-gray-600">
          This certificate is proudly presented to
        </p>

        <h2 className="mt-5 border-b-2 border-purple-400 pb-3 text-4xl font-bold italic text-purple-700">
          Learner
        </h2>

        <p className="mt-8 text-lg text-gray-600">
          For successfully completing the course
        </p>

        <h2 className="mt-5 text-2xl font-bold">
          {course}
        </h2>

        <p className="mt-6 text-gray-600">
          Your dedication and commitment to learning are appreciated.
        </p>

        <div className="mt-16 flex justify-around gap-8">
          <div className="border-t-2 border-gray-400 px-8 pt-3">
            Date: {date}
          </div>

          <div className="border-t-2 border-gray-400 px-8 pt-3">
            LearnHub
          </div>
        </div>

        <button
          onClick={() => window.print()}
          className="mt-12 rounded-xl bg-purple-700 px-8 py-3 font-bold text-white hover:bg-purple-800 print:hidden"
        >
          Download Certificate
        </button>

        <button
          onClick={() => window.history.back()}
          className="ml-3 mt-12 rounded-xl border border-gray-400 px-8 py-3 font-bold print:hidden"
        >
          Back
        </button>
      </div>
    </main>
  );
}

export default function CertificatePage() {
  return (
    <Suspense fallback={<div className="p-10 text-white">Loading certificate...</div>}>
      <CertificateContent />
    </Suspense>
  );
}