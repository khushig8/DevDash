"use client";
import { Dispatch, SetStateAction } from "react";

export default function RequestPanel({
  url, setUrl,
  method, setMethod,
  body, setBody,
  sendRequest,
  loading,
  headers, setHeaders,
}: any) {

  const addHeader = () => setHeaders([...headers, { key: "", value: "" }]);
  const removeHeader = (i: number) =>
    setHeaders(headers.filter((_: any, idx: number) => idx !== i));

  return (
    <section className="bg-card border border-border rounded-lg p-4 flex flex-col">
      <h2 className="font-semibold mb-2 text-lg">Request</h2>

      {/* Method + URL */}
      <div className="flex gap-2 mb-3">
        <select
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          className="bg-background border border-border rounded px-2 py-1"
        >
          {["GET", "POST", "PUT", "DELETE"].map(m => <option key={m}>{m}</option>)}
        </select>

        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://api.example.com"
          className="flex-1 bg-background border border-border rounded px-2"
        />

        <button
          onClick={sendRequest}
          disabled={loading}
          className="bg-accent text-black px-4 rounded font-semibold hover:opacity-80"
        >
          {loading ? "Sending..." : "Send"}
        </button>
      </div>

      {/* Headers UI */}
      <div className="mb-3 space-y-2">
        <div className="flex justify-between items-center">
          <h3 className="font-medium text-sm">Headers</h3>
          <button onClick={addHeader} className="text-xs px-2 py-1 bg-accent text-black rounded">
            + Add
          </button>
        </div>

        {headers.map((h: any, i: number) => (
          <div className="flex gap-2" key={i}>
            <input
              className="flex-1 bg-background border border-border rounded p-1 text-xs"
              placeholder="Key"
              value={h.key}
              onChange={(e) => {
                const copy = [...headers]; copy[i].key = e.target.value; setHeaders(copy);
              }}
            />
            <input
              className="flex-1 bg-background border border-border rounded p-1 text-xs"
              placeholder="Value"
              value={h.value}
              onChange={(e) => {
                const copy = [...headers]; copy[i].value = e.target.value; setHeaders(copy);
              }}
            />
            <button
              onClick={() => removeHeader(i)}
              className="text-xs text-red-400 hover:text-red-500"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* Body Input */}
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Request Body (JSON)"
        className="flex-1 bg-background border border-border rounded p-2 mt-2 font-mono text-sm"
      />
    </section>
  );
}
