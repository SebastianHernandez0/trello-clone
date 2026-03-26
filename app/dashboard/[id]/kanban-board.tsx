"use client";

import { useState } from "react";
import Link from "next/link";
import { BoardWithLists, ListWithCards, Card, List } from "@/types/kanban";
import { createClient } from "@/lib/supabase/client";
import { useBoardRealtime } from "@/lib/hooks/use-board-realtime";
import ListColumn from "./list-column";
import CreateListForm from "./create-list-form";
import ThemeToggle from "@/components/theme-toggle";

interface KanbanBoardProps {
  board: BoardWithLists;
}

export default function KanbanBoard({ board }: KanbanBoardProps) {
  const supabase = createClient();
  const [lists, setLists] = useState<ListWithCards[]>(board.lists);

  // Enable real-time subscriptions
  useBoardRealtime(board.id, lists, setLists);

  const handleListCreated = (newList: List) => {
    setLists([...lists, { ...newList, cards: [] }]);
  };

  const handleListDeleted = (listId: string) => {
    setLists(lists.filter(l => l.id !== listId));
  };

  const handleCardCreated = (listId: string, newCard: Card) => {
    setLists(lists.map(list => {
      if (list.id === listId) {
        return { ...list, cards: [...list.cards, newCard] };
      }
      return list;
    }));
  };

  const handleCardUpdated = (listId: string, updatedCard: Card) => {
    setLists(lists.map(list => {
      if (list.id === listId) {
        return {
          ...list,
          cards: list.cards.map(c => c.id === updatedCard.id ? updatedCard : c)
        };
      }
      return list;
    }));
  };

  const handleCardDeleted = (listId: string, cardId: string) => {
    setLists(lists.map(list => {
      if (list.id === listId) {
        return { ...list, cards: list.cards.filter(c => c.id !== cardId) };
      }
      return list;
    }));
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-full mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-4 overflow-hidden">
            <Link
              href="/dashboard"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white text-sm sm:text-base whitespace-nowrap"
            >
              ← Volver
            </Link>
            <div
              className="w-5 h-5 sm:w-6 sm:h-6 rounded flex-shrink-0"
              style={{ backgroundColor: board.color }}
            />
            <h1 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white truncate">{board.name}</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="p-2 sm:p-4 overflow-x-auto">
        <div className="flex gap-2 sm:gap-4 items-start min-h-[calc(100vh-120px)]">
          {lists.map((list) => (
            <ListColumn
              key={list.id}
              list={list}
              onCardCreated={(card) => handleCardCreated(list.id, card)}
              onCardUpdated={(card) => handleCardUpdated(list.id, card)}
              onCardDeleted={(cardId) => handleCardDeleted(list.id, cardId)}
              onListDeleted={() => handleListDeleted(list.id)}
            />
          ))}
          <CreateListForm boardId={board.id} onListCreated={handleListCreated} />
        </div>
      </main>
    </div>
  );
}
