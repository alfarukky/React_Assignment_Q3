export default function AdminPanel({ role }) {
  if (role !== "admin") {
    return <p>Access Denied</p>;
  }

  return <p>Welcome, Admin</p>;
}
