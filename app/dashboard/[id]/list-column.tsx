"use client";

import { useState } from "react";
import { ListWithCards, Card } from "@/types/kanban";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import CardItem from "./card-item";
import CreateCardForm from "./create-card-form";

interface ListColumnProps {
  list: ListWithCards;
  onCardCreated: (card: Card) => void;
  onCardUpdated: (card: Card) => void;
  onCardDeleted: (cardId: string) => void;
  onListDeleted: () => void;
}

export default function ListColumn({
  list,
  onCardCreated,
  onCardUpdated,
  onCardDeleted,
  onListDeleted,
}: ListColumnProps) {
  const router = useRouter();
  const supabase = createClient();
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDeleteList = async () => {
    setDeleting(true);
    const { error } = await supabase.from("lists").delete().eq("id", list.id);
    if (error) {
      toast.error("Error al eliminar la lista");
      console.error(error);
    } else {
      onListDeleted();
    }
    setDeleting(false);
    setShowDeleteConfirm(false);
  };

  return (
    <div className="w-72 flex-shrink-0 bg-gray-200 dark:bg-gray-700 rounded-lg p-2">
      <div className="flex justify-between items-center mb-2 px-2">
        <h3 className="font-semibold text-gray-700 dark:text-gray-200">{list.name}</h3>
        <button
          onClick={() => setShowDeleteConfirm(true)}
          className="text-gray-500 dark:text-gray-400 hover:text-red-600 text-sm"
          disabled={deleting}
        >
          ✕
        </button>
      </div>

      {showDeleteConfirm && (
        <div className="mb-2 p-2 bg-red-100 dark:bg-red-900 rounded text-sm">
          <p className="mb-2 text-gray-800 dark:text-gray-200">¿Eliminar esta lista?</p>
          <div className="flex gap-2">
            <button
              onClick={handleDeleteList}
              disabled={deleting}
              className="px-2 py-1 bg-red-600 text-white rounded text-xs hover:bg-red-700 disabled:opacity-50"
            >
              {deleting ? "Eliminando..." : "Eliminar"}
            </button>
            <button
              onClick={() => setShowDeleteConfirm(false)}
              className="px-2 py-1 bg-gray-300 dark:bg-gray-600 rounded text-xs hover:bg-gray-400 dark:hover:bg-gray-500"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      <div className="space-y-2 mb-2 max-h-[60vh] overflow-y-auto">
        {list.cards.map((card) => (
          <CardItem
            key={card.id}
            card={card}
            onUpdated={onCardUpdated}
            onDeleted={() => onCardDeleted(card.id)}
          />
        ))}
      </div>

      {isAddingCard ? (
        <CreateCardForm
          listId={list.id}
          onCardCreated={onCardCreated}
          onCancel={() => setIsAddingCard(false)}
        />
      ) : (
        <button
          onClick={() => setIsAddingCard(true)}
          className="w-full text-left px-2 py-1 text-gray-600 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-600 rounded text-sm"
        >
          + Agregar tarjeta
        </button>
      )}
    </div>
  );
}
