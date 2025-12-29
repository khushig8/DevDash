export default function Topbar() {
  return (
    <div className="h-14 bg-[--card] border-b border-[--border] flex items-center justify-between px-4">
      <div className="text-[--text] font-medium">Workspace</div>
      <div className="flex items-center gap-4">
        <button className="px-3 py-1 bg-[--accent] rounded hover:bg-[--accent-hover]">
          Run
        </button>
        <div className="w-8 h-8 rounded-full bg-[--border]"></div>
      </div>
    </div>
  );
}
