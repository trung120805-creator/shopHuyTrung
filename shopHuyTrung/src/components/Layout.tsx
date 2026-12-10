import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
import OceanBackground from "./OceanBackground";

export default function Layout() {
  return (
    <div className="app-shell">
      <OceanBackground />
      <Header />
      <main className="app-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
