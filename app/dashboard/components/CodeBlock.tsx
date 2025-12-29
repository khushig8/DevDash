"use client";

import { useEffect, useRef } from "react";
import Prism from "prismjs";
import "prismjs/themes/prism-tomorrow.min.css"; // dark theme

export default function CodeBlock({ code }: { code: string }) {
  const ref = useRef<any>(null);

  useEffect(() => {
    Prism.highlightAll();
  }, [code]);

  return (
    <pre className="rounded border border-border p-3 overflow-auto bg-background text-sm">
      <code ref={ref} className="language-json whitespace-pre">
        {code}
      </code>
    </pre>
  );
}
