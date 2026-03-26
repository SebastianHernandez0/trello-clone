"use client";

import { BoardWithLists } from "@/types/kanban";
import ListColumnSkeleton from "./list-column-skeleton";
import CreateListFormSkeleton from "./create-list-form-skeleton";

interface KanbanBoardSkeletonProps {
  board: { id: string; name: string; color: string };
}

export default function KanbanBoardSkeleton({ board }: KanbanBoardSkeletonProps) {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-full mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-5 bg-gray-200 rounded animate-pulse" />
            <div
              className="w-6 h-6 rounded"
              style={{ backgroundColor: board.color }}
            />
            <div className="w-48 h-8 bg-gray-200 rounded animate-pulse" />
          </div>
        </div>
      </header>

      <main className="p-4 overflow-x-auto">
        <div className="flex gap-4 items-start min-h-[calc(100vh-120px)]">
          {[1, 2, 3].map((i) => (
            <ListColumnSkeleton key={i} />
          ))}
          <CreateListFormSkeleton />
        </div>
      </main>
    </div>
  );
}
