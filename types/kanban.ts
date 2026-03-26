export interface List {
  id: string;
  board_id: string;
  name: string;
  position: number;
  created_at: string;
}

export interface Card {
  id: string;
  list_id: string;
  title: string;
  description: string | null;
  position: number;
  created_at: string;
}

export interface Board {
  id: string;
  name: string;
  color: string;
  owner_id: string;
  created_at: string;
}

export interface BoardWithLists extends Board {
  lists: ListWithCards[];
}

export interface ListWithCards extends List {
  cards: Card[];
}
