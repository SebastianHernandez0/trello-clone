"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Board } from "@/types/kanban";

interface BoardCardProps {
  board: Board;
  onDeleted: (id: string) => void;
}

export default function BoardCard({ board, onDeleted }: BoardCardProps) {
  const supabase = createClient();
  const router = useRouter();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDeleting(true);

    const { error } = await supabase.from("boards").delete().eq("id", board.id);

    if (error) {
      toast.error("Error al eliminar el tablero");
      console.error(error);
    } else {
      toast.success("Tablero eliminado");
      onDeleted(board.id);
    }
    setDeleting(false);
    setShowDeleteConfirm(false);
  };

  return (
    <div className="relative group">
      <Link
        href={`/dashboard/${board.id}`}
        className="block p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer"
        style={{ backgroundColor: board.color }}
      >
        <h2 className="text-xl font-semibold text-white mb-2">{board.name}</h2>
        <p className="text-white/80 text-sm">
          Creado el {new Date(board.created_at).toLocaleDateString("es-AR")}
        </p>
      </Link>
      
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setShowDeleteConfirm(true);
        }}
        className="absolute top-2 right-2 p-1.5 rounded bg-white/20 hover:bg-white/40 text-white opacity-0 group-hover:opacity-100 transition-opacity"
        title="Eliminar tablero"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>

      {showDeleteConfirm && (
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center rounded-lg" onClick={() => setShowDeleteConfirm(false)}>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-xl" onClick={(e) => e.stopPropagation()}>
            <p className="text-gray-800 dark:text-white mb-3 font-medium">¿Eliminar "{board.name}"?</p>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">Se eliminarán todas las listas y tarjetas.</p>
            <div className="flex gap-2">
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="px-3 py-1.5 bg-red-600 text-white rounded text-sm hover:bg-red-700 disabled:opacity-50"
              >
                {deleting ? "Eliminando..." : "Eliminar"}
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-3 py-1.5 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-white rounded text-sm hover:bg-gray-400 dark:hover:bg-gray-500"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
