export default function Footer() {
  return (
    <footer className="mt-auto border-t border-purple-500/20 bg-[#070817]">
      <div className="mx-auto max-w-7xl px-6 py-8 text-center">
        <h2 className="text-xl font-bold text-white">
          Learn<span className="text-purple-400">Hub</span>
        </h2>

        <p className="mt-2 text-sm text-gray-400">
          Learn new skills. Build your future.
        </p>

        <p className="mt-4 text-xs text-gray-500">
          © {new Date().getFullYear()} LearnHub. All rights reserved.
        </p>
      </div>
    </footer>
  );
}








