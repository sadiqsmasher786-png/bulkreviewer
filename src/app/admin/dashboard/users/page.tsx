import { getAllUsersAdmin } from "@/lib/queries";

export default async function AdminUsersPage() {
  const users = await getAllUsersAdmin();
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-slate-950">Users</h1>
      <div className="card mt-8 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-slate-500"><tr><th className="px-5 py-3">Name</th><th className="px-5 py-3">Email</th><th className="px-5 py-3">Role</th><th className="px-5 py-3">Status</th></tr></thead>
          <tbody className="divide-y divide-slate-200">
            {users.map((user: any) => (
              <tr key={user.id}>
                <td className="px-5 py-4 font-semibold text-slate-950">{user.name}</td>
                <td className="px-5 py-4 text-slate-600">{user.email}</td>
                <td className="px-5 py-4"><span className={`badge ${user.role === "admin" ? "badge-blue" : "badge-gray"}`}>{user.role}</span></td>
                <td className="px-5 py-4"><span className={`badge ${user.isActive ? "badge-green" : "badge-red"}`}>{user.isActive ? "Active" : "Disabled"}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}