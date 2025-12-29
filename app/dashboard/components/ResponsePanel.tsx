"use client";
import CodeBlock from "./CodeBlock";

export default function ResponsePanel({ response, status, time, size }: any) {
  const formatted = response
    ? (typeof response === "string" ? response : JSON.stringify(response, null, 2))
    : "Response will appear here...";

  return (
    <section className="bg-card border border-border rounded-lg p-4 flex flex-col">
      <h2 className="font-semibold text-lg mb-2">Response</h2>

      <div className="flex gap-6 text-sm mb-3">
        <p><b>Status:</b> {status}</p>
        <p><b>Time:</b> {time}</p>
        <p><b>Size:</b> {size}</p>
      </div>

      <div className="flex-1 overflow-auto border border-border rounded">
        <CodeBlock code={formatted} />
      </div>
    </section>
  );
}
