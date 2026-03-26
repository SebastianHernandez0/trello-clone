"use client";

import { useState } from "react";
import { Card } from "@/types/kanban";
import CardModal from "./card-modal";

interface CardItemProps {
  card: Card;
  onUpdated: (card: Card) => void;
  onDeleted: () => void;
}

export default function CardItem({ card, onUpdated, onDeleted }: CardItemProps) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div
        onClick={() => setShowModal(true)}
        className="bg-white dark:bg-gray-800 p-3 rounded shadow-sm cursor-pointer hover:shadow-md transition-shadow"
      >
        <h4 className="font-medium text-gray-800 dark:text-white">{card.title}</h4>
        {card.description && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{card.description}</p>
        )}
      </div>
      {showModal && (
        <CardModal
          card={card}
          onClose={() => setShowModal(false)}
          onUpdated={onUpdated}
          onDeleted={onDeleted}
        />
      )}
    </>
  );
}