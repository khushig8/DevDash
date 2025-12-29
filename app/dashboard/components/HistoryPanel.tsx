"use client";

export default function HistoryPanel({ history, onSelect }: any) {
  return (
    <div className="px-4 py-3 text-sm">
      <h2 className="text-lg font-semibold mb-3">History</h2>

      {history.length === 0 && (
        <p className="opacity-60">No requests made yet...</p>
      )}

      <div className="space-y-2">
        {history.map((item: any) => (
          <div 
            key={item.id}
            className="p-2 border border-border rounded hover:bg-[#1e1e1e] cursor-pointer flex justify-between"
            onClick={() => onSelect(item)}
          >
            <span className="font-mono text-accent">{item.method}</span>
            <span className="flex-1 ml-3 truncate">{item.url}</span>
            <span className="opacity-70">{item.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
