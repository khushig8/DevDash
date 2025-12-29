"use client";
import { useState } from "react";

export function useApi() {
  const [response, setResponse] = useState<any>(null);
  const [status, setStatus] = useState("-");
  const [time, setTime] = useState("-");
  const [size, setSize] = useState("-");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [method, setMethod] = useState("GET");
  const [url, setUrl] = useState("");
  const [body, setBody] = useState("");
  const [headers, setHeaders] = useState([{ key: "", value: "" }]);

  const [history, setHistory] = useState<any[]>([]);

  const sendRequest = async () => {
    if (!url.trim()) return alert("Enter a valid URL!");

    console.log("Sending request to:", url); // Debug

    setLoading(true);
    const start = performance.now();

    try {
      let customHeaders: any = {};
      headers.forEach(h => h.key && h.value && (customHeaders[h.key] = h.value));

      const res = await fetch(url, {
        method,
        mode: "cors",
        headers: method === "GET"
          ? { ...customHeaders }
          : { "Content-Type": "application/json", ...customHeaders },
        body: method !== "GET" && body.trim() ? body : undefined,
      });

      const rawText = await res.text();
      let data;

      try { data = JSON.parse(rawText); }
      catch { data = rawText; } // fallback if non JSON

      const end = performance.now();

      setStatus(res.status.toString());
      setTime(`${(end - start).toFixed(2)} ms`);
      setSize(`${rawText.length} bytes`);
      setResponse(data);

      setHistory(prev => [{
        id: Date.now(),
        method,
        url,
        status: res.status,
        time: new Date().toLocaleTimeString()
      }, ...prev]);

    } catch (err: any) {
      setError(err.message);
      setResponse({ error: err.message });
    }

    setLoading(false);
  };

  return {
    method, setMethod,
    url, setUrl,
    body, setBody,
    headers, setHeaders,
    sendRequest,
    response, status, time, size, loading, error,
    history,
  };
}
