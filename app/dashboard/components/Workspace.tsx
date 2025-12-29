"use client";
import { useState } from "react";
import RequestPanel from "./RequestPanel";
import ResponsePanel from "./ResponsePanel";
import HistoryPanel from "./HistoryPanel";
import { useApi } from "@/hooks/useApi";

export default function Workspace() {
  const {
    url, setUrl,
    method, setMethod,
    body, setBody,
    sendRequest,
    response, status, time, size,
    history,
    headers, setHeaders,
    loading
  } = useApi();


  const [view, setView] = useState("api");

  return (
    <main className="flex-1 p-4">

      <div className="flex gap-3 mb-4">
        <button onClick={() => setView("api")}
          className={`px-3 py-1 border rounded ${view === "api" ? "bg-accent text-black" : ""}`}>
          API Tester
        </button>

        <button onClick={() => setView("history")}
          className={`px-3 py-1 border rounded ${view === "history" ? "bg-accent text-black" : ""}`}>
          History
        </button>
      </div>

      {view === "api" && (
        <div className="grid grid-cols-2 gap-4">
          <RequestPanel
            url={url} setUrl={setUrl}
            method={method} setMethod={setMethod}
            body={body} setBody={setBody}
            sendRequest={sendRequest}
            loading={loading}
            headers={headers} setHeaders={setHeaders}
          />


          <ResponsePanel
            response={response}
            status={status}
            time={time}
            size={size}
          />
        </div>
      )}

      {view === "history" && (
        <HistoryPanel
          history={history}
          onSelect={(item: any) => {
            setUrl(item.url);
            setMethod(item.method);
            setView("api");
          }}
        />
      )}
    </main>
  );
}
