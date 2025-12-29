export default function Sidebar() {
  return (
    <aside className="w-52 border-r border-border p-4 space-y-3">
      <h1 className="text-xl font-bold">DevDash</h1>

      <div className="space-y-2 mt-4">
        {["API Tester", "JSON Formatter", "Headers Editor", "History"].map(i => (
          <p key={i} className="hover:text-accent cursor-pointer text-sm">{i}</p>
        ))}
      </div>
    </aside>
  );
}
