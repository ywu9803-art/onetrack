import { AdminSubmissionsTable } from "@/components/AdminSubmissionsTable";

export const dynamic = "force-dynamic";

export default function AdminPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <AdminSubmissionsTable />
    </main>
  );
}
