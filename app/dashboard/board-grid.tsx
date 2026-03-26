"use client";

import { Board } from "@/types/kanban";
import BoardCard from "./board-card";

interface BoardGridProps {
  boards: Board[];
  onBoardDeleted: (id: string) => void;
}

export default function BoardGrid({ boards, onBoardDeleted }: BoardGridProps) {
  if (boards.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 dark:text-gray-400">
        <p className="text-lg">No tienes tableros todavía.</p>
        <p className="text-sm">Crea tu primer tablero arriba para comenzar.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {boards.map((board) => (
        <BoardCard
          key={board.id}
          board={board}
          onDeleted={onBoardDeleted}
        />
      ))}
    </div>
  );
}
