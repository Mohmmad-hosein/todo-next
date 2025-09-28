export default function Layout({ children }) {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      <header className="bg-gray-900 p-4 shadow-md">
        <h1 className="text-2xl font-bold text-center">📝 Todo App</h1>
      </header>

      <main className="flex-1 p-8">{children}</main>

      <footer className="bg-gray-900 p-4 text-center text-gray-400">
        © 2025 Todo App. All rights reserved.
      </footer>
    </div>
  );
}
