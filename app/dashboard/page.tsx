"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Board } from "@/types/kanban";
import CreateBoardForm from "./create-board-form";
import BoardGrid from "./board-grid";
import ThemeToggle from "@/components/theme-toggle";

export default function DashboardPage() {
  const [boards, setBoards] = useState<Board[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const loadBoards = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
        return;
      }

      const { data } = await supabase
        .from("boards")
        .select("*")
        .eq("owner_id", user.id)
        .order("created_at", { ascending: false });

      setBoards((data as Board[]) || []);
      setLoading(false);
    };

    loadBoards();
  }, []);

  const handleBoardCreated = (board: Board) => {
    setBoards([board, ...boards]);
  };

  const handleBoardDeleted = (id: string) => {
    setBoards(boards.filter((b) => b.id !== id));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-gray-500 dark:text-gray-400">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Mis Tableros</h1>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <form action="/auth/signout" method="post">
              <button
                type="submit"
                className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
              >
                Cerrar Sesión
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <CreateBoardForm onBoardCreated={handleBoardCreated} />
        <BoardGrid boards={boards} onBoardDeleted={handleBoardDeleted} />
      </main>
    </div>
  );
}
