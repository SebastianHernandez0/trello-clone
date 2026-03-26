"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Card } from "@/types/kanban";

interface CreateCardFormProps {
  listId: string;
  onCardCreated: (card: Card) => void;
  onCancel: () => void;
}

export default function CreateCardForm({ listId, onCardCreated, onCancel }: CreateCardFormProps) {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);

    // Get current max position
    const { data: cards } = await supabase
      .from("cards")
      .select("position")
      .eq("list_id", listId)
      .order("position", { ascending: false })
      .limit(1);

    const position = cards && cards.length > 0 ? cards[0].position + 1 : 0;

    const { data, error } = await supabase
      .from("cards")
      .insert({ title: title.trim(), list_id: listId, position })
      .select()
      .single();

    if (error) {
      toast.error("Error al crear la tarjeta");
      console.error(error);
    } else if (data) {
      onCardCreated(data);
      setTitle("");
      onCancel();
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-2 rounded shadow-sm">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Título de la tarjeta..."
        className="w-full px-2 py-1 mb-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        autoFocus
      />
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={loading || !title.trim()}
          className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Agregando..." : "Agregar"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-3 py-1 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white"
        >
          ✕
        </button>
      </div>
    </form>
  );
}
