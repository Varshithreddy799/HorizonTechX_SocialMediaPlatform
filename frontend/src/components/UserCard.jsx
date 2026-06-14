export default function UserCard({ user }) {
  return (
    <div className="flex items-center gap-3 bg-white rounded-xl border p-3">
      <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
        {user.name?.charAt(0).toUpperCase() || '?'}
      </div>
      <div>
        <p className="text-sm font-semibold">{user.name}</p>
        <p className="text-xs text-gray-400">{user.email}</p>
      </div>
    </div>
  );
}
