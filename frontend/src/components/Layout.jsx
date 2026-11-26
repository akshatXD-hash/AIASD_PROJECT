import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Navbar } from "./Navbar";
export function Layout() {
  return (
    <div className="shell">
      <Sidebar />
      <div className="workspace">
        <Navbar />
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
