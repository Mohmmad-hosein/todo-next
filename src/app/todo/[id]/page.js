"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Layout from "../../components/Layout";

export default function TodoDetail() {
  const { id } = useParams();
  const [todo, setTodo] = useState(null);

  useEffect(() => {
    const fetchTodo = async () => {
      try {
        const res = await fetch(`http://localhost:4000/api/todos/${id}`);
        if (!res.ok) throw new Error("Not found");
        const data = await res.json();
        setTodo(data);
      } catch (err) {
        console.error(err);
      }
    };
    if (id) fetchTodo();
  }, [id]);

  if (!todo) return <Layout><p className="text-white">Loading...</p></Layout>;

  return (
    <Layout>
      <div className="max-w-md mx-auto space-y-4">
        <Link href="/" className="text-blue-400">⬅ Back</Link>
        <h1 className="text-3xl font-bold">{todo.title}</h1>
        <p>Status: {todo.completed ? "✅ Done" : "❌ Not done"}</p>
        {todo.dueTime && (
          <p>Due Time: {new Date(todo.dueTime).toLocaleString()}</p>
        )}
      </div>
    </Layout>
  );
}
