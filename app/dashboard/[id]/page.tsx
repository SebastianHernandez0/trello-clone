import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { BoardWithLists, ListWithCards } from "@/types/kanban";
import KanbanBoard from "./kanban-board";
import KanbanBoardSkeleton from "./kanban-board-skeleton";

async function getBoard(boardId: string) {
  const cookieStore = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll() {},
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Get board
  const { data: board } = await supabase
    .from("boards")
    .select("*")
    .eq("id", boardId)
    .eq("owner_id", user.id)
    .single();

  if (!board) redirect("/dashboard");

  // Get lists with cards
  const { data: lists } = await supabase
    .from("lists")
    .select("*")
    .eq("board_id", boardId)
    .order("position");

  const listsWithCards: ListWithCards[] = await Promise.all(
    (lists || []).map(async (list) => {
      const { data: cards } = await supabase
        .from("cards")
        .select("*")
        .eq("list_id", list.id)
        .order("position");
      return { ...list, cards: cards || [] };
    })
  );

  return { ...board, lists: listsWithCards } as BoardWithLists;
}

export default async function BoardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const board = await getBoard(id);

  return (
    <Suspense fallback={<KanbanBoardSkeleton board={board} />}>
      <KanbanBoard board={board} />
    </Suspense>
  );
}
