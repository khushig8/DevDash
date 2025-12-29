"use client";
import { Dispatch, SetStateAction } from "react";

interface Header {
  key: string;
  value: string;
}

export default function HeaderEditor({
  headers,
  setHeaders,
}: {
  headers: Header[];
  setHeaders: Dispatch<SetStateAction<Header[]>>;
}) {
  const update = (index: number, field: "key" | "value", value: string) => {
    const copy = [...headers];
    copy[index][field] = value;
    setHeaders(copy);
  };

  const addRow = () => setHeaders([...headers, { key: "", value: "" }]);
  const removeRow = (index: number) =>
    setHeaders(headers.filter((_, i) => i !== index));

  return (
    <div className="mb-3 space-y-2">
      <div className="flex justify-between items-center">
        <h3 className="font-medium text-sm">Headers</h3>
        <button
          onClick={addRow}
          className="text-xs px-2 py-1 bg-accent text-black rounded hover:opacity-80"
        >
          + Add
        </button>
      </div>

      {headers.map((h, i) => (
        <div key={i} className="flex gap-2">
          <input
            placeholder="Header Key"
            value={h.key}
            onChange={(e) => update(i, "key", e.target.value)}
            className="flex-1 bg-background border border-border rounded p-1 text-xs"
          />
          <input
            placeholder="Header Value"
            value={h.value}
            onChange={(e) => update(i, "value", e.target.value)}
            className="flex-1 bg-background border border-border rounded p-1 text-xs"
          />
          <button
            onClick={() => removeRow(i)}
            className="text-red-400 text-xs hover:text-red-500"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
