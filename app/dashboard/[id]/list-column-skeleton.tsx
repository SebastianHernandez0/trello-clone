"use client";

export default function ListColumnSkeleton() {
  return (
    <div className="w-72 flex-shrink-0 bg-gray-200 rounded-lg p-2">
      <div className="flex justify-between items-center mb-2 px-2">
        <div className="w-24 h-5 bg-gray-300 rounded animate-pulse" />
        <div className="w-4 h-4 bg-gray-300 rounded animate-pulse" />
      </div>

      <div className="space-y-2 mb-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white p-2 rounded shadow-sm">
            <div className="w-full h-4 bg-gray-200 rounded animate-pulse mb-2" />
            <div className="w-2/3 h-3 bg-gray-100 rounded animate-pulse" />
          </div>
        ))}
      </div>

      <div className="w-full h-8 bg-gray-300 rounded animate-pulse" />
    </div>
  );
}
