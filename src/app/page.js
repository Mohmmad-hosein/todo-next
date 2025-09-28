"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Layout from "./components/Layout";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [dueTime, setDueTime] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [error, setError] = useState(""); // برای پیغام خطا
  const todosPerPage = 5;

  const fetchTodos = async () => {
    const res = await fetch("http://localhost:4000/api/todos");
    const data = await res.json();
    setTodos(data);
  };

  const addTodo = async () => {
    // ولیدیشن
    if (!title.trim()) {
      setError("❌ لطفاً عنوان تسک را وارد کنید");
      return;
    }
    if (!dueTime) {
      setError("❌ لطفاً زمان تسک را انتخاب کنید");
      return;
    }
    setError(""); // پاک کردن ارور

    await fetch("http://localhost:4000/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, dueTime }),
    });
    setTitle("");
    setDueTime("");
    fetchTodos();
  };

  const toggleTodo = async (id, completed) => {
    await fetch(`http://localhost:4000/api/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: completed ? 0 : 1 }),
    });
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await fetch(`http://localhost:4000/api/todos/${id}`, { method: "DELETE" });
    fetchTodos();
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // چک زمان
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      todos.forEach((todo) => {
        if (todo.dueTime && !todo.completed) {
          const due = new Date(todo.dueTime);
          if (now >= due) {
            const confirmed = window.confirm(
              `⏰ زمان تسک "${todo.title}" رسید! آیا انجامش دادی؟`
            );
            if (confirmed) toggleTodo(todo.id, 0);
          }
        }
      });
    }, 60000);
    return () => clearInterval(interval);
  }, [todos]);

  // پیجینیشن
  const indexOfLast = currentPage * todosPerPage;
  const indexOfFirst = indexOfLast - todosPerPage;
  const currentTodos = todos.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(todos.length / todosPerPage);

  return (
    <Layout>
      <div className="max-w-xl mx-auto px-4 sm:px-6 md:px-8">
        {/* فرم اضافه کردن تسک */}
        <div className="flex flex-col sm:flex-row gap-2 mb-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="New todo..."
            className="px-3 py-2 rounded-lg text-black flex-1 w-full sm:w-auto"
          />
          <input
            type="datetime-local"
            value={dueTime}
            onChange={(e) => setDueTime(e.target.value)}
            className="px-3 py-2 rounded-lg text-black w-full sm:w-auto"
          />
          <button
            onClick={addTodo}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg w-full sm:w-auto"
          >
            Add
          </button>
        </div>

        {/* پیام خطا */}
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        {/* لیست تسک‌ها */}
        <ul className="space-y-3">
          {currentTodos.map((todo) => (
            <li
              key={todo.id}
              className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-gray-900 rounded-lg shadow-lg"
            >
              <Link href={`/todo/${todo.id}`} className="flex-1 w-full sm:w-auto mb-2 sm:mb-0">
                <span
                  className={`cursor-pointer text-lg ${
                    todo.completed ? "line-through text-gray-500" : ""
                  }`}
                >
                  {todo.title}
                </span>
                {todo.dueTime && (
                  <span className="block text-sm text-gray-400 mt-1">
                    Due: {new Date(todo.dueTime).toLocaleString()}
                  </span>
                )}
              </Link>
              <div className="flex gap-3">
                <button
                  onClick={() => toggleTodo(todo.id, todo.completed)}
                  className="text-green-400 hover:text-green-600"
                >
                  ✅
                </button>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="text-red-400 hover:text-red-600"
                >
                  ❌
                </button>
              </div>
            </li>
          ))}
        </ul>

        {/* Pagination */}
        <div className="flex flex-wrap justify-center mt-6 gap-2">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 rounded ${
                currentPage === i + 1
                  ? "bg-blue-600 text-white"
                  : "bg-gray-700 text-gray-200"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        {/* افکت‌های پس‌زمینه */}
        <div className="w-34 h-34 rounded-full absolute bg-blue-400 blur top-32 right-5 sm:right-20"></div>
        <div className="w-36 h-36 rounded-full absolute bg-blue-400 blur bottom-32 left-5 sm:left-20"></div>
      </div>
    </Layout>
  );
}
