"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { List } from "@/types/kanban";

interface CreateListFormProps {
  boardId: string;
  onListCreated: (list: List) => void;
}

export default function CreateListForm({ boardId, onListCreated }: CreateListFormProps) {
  const [name, setName] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);

    // Get current max position
    const { data: lists } = await supabase
      .from("lists")
      .select("position")
      .eq("board_id", boardId)
      .order("position", { ascending: false })
      .limit(1);

    const position = lists && lists.length > 0 ? lists[0].position + 1 : 0;

    const { data, error } = await supabase
      .from("lists")
      .insert({ name: name.trim(), board_id: boardId, position })
      .select()
      .single();

    if (error) {
      toast.error("Error al crear la lista");
      console.error(error);
    } else if (data) {
      onListCreated(data);
      setName("");
      setIsAdding(false);
    }
    setLoading(false);
  };

  if (!isAdding) {
    return (
      <button
        onClick={() => setIsAdding(true)}
        className="w-72 flex-shrink-0 p-3 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 text-left"
      >
        + Agregar otra lista
      </button>
    );
  }

  return (
    <div className="w-72 flex-shrink-0 bg-gray-200 dark:bg-gray-700 rounded-lg p-2">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nombre de la lista..."
          className="w-full px-2 py-1 mb-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          autoFocus
        />
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={loading || !name.trim()}
            className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Agregando..." : "Agregar lista"}
          </button>
          <button
            type="button"
            onClick={() => { setIsAdding(false); setName(""); }}
            className="px-3 py-1 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white"
          >
            ✕
          </button>
        </div>
      </form>
    </div>
  );
}
