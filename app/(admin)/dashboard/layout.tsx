import Sidebar from "./sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-zinc-100 font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-zinc-200 px-8 py-4 flex justify-between items-center">
          <h1 className="text-sm font-medium text-zinc-500">Admin Dashboard</h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-zinc-700">Admin User</span>
            <div className="w-8 h-8 rounded-full bg-blue-700 text-white flex items-center justify-center text-xs font-bold">A</div>
          </div>
        </header>
        <main className="flex-1 p-8">{children}</main>
      </div>
    </div>
  );
}
