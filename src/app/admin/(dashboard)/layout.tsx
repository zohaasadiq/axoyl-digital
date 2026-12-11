import AdminNav from "./AdminNav";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col sm:flex-row bg-[#F4ECE3] text-[#140202]">
      <AdminNav />
      <main className="flex-1 min-w-0 p-5 sm:p-10">{children}</main>
    </div>
  );
}
