import ThemeToggle from "./theme/ThemeToggle";
import PageWithModal from "./modal/PageWithModal";
import Notifications from "./notifications/Notifications";
import { getUser } from "./auth/authService";
import AdminPanel from "./auth/AdminPanel";

export default function App() {
  const user = getUser();

  return (
    <>
      <h1>State Ownership & Responsibility Demo</h1>

      <ThemeToggle />
      <PageWithModal />
      <Notifications />
      <AdminPanel role={user.role} />
    </>
  );
}
