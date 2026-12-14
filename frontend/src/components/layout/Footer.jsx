export default function Footer() {
  return (
    <footer className="hidden md:block bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-3 text-center text-xs text-gray-500 dark:text-gray-400">
      © {new Date().getFullYear()} MERN Fitness Tracker — Aptech eProject
    </footer>
  );
}