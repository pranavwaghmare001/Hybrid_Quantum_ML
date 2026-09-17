import { useLocation, useNavigate, Outlet } from "react-router-dom";

function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const savedDoctor = JSON.parse(
    localStorage.getItem("doctor") || "null"
  );

  const doctorName =
    savedDoctor?.name || "Dr. Rahul Sharma";

  const doctorDepartment =
    savedDoctor?.department || "Radiology";

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  const handleLogout = (e) => {
    e.preventDefault();

    localStorage.removeItem("doctor");

    navigate("/login");
  };

  return (
    <div className="dashboard-layout">

      {/* =========================
          SIDEBAR
      ========================= */}

      <aside className="sidebar">

        <div className="dashboard-logo">
          <span>✦</span> Q-MED <b>AI</b>
        </div>


        <div className="doctor-profile">

          <div className="doctor-avatar">
            DR
          </div>

          <div>
            <strong>{doctorName}</strong>
            <span>{doctorDepartment}</span>
          </div>

        </div>


        <nav className="sidebar-nav">

          <a
            href="/dashboard"
            className={isActive("/dashboard")}
          >
            <span>▦</span>
            Dashboard
          </a>


          <a
            href="/patients"
            className={isActive("/patients")}
          >
            <span>♙</span>
            Patients
          </a>


          <a
            href="/medical-scans"
            className={isActive("/medical-scans")}
          >
            <span>◉</span>
            Medical Scans
          </a>


          <a
            href="/ai-analysis"
            className={isActive("/ai-analysis")}
          >
            <span>✦</span>
            AI Analysis
          </a>


          <a
            href="/reports"
            className={isActive("/reports")}
          >
            <span>▤</span>
            Reports
          </a>

        </nav>


        <div className="sidebar-bottom">

          <a
            href="/settings"
            className={isActive("/settings")}
          >
            <span>⚙</span>
            Settings
          </a>


          <a
            href="/login"
            className="logout"
            onClick={handleLogout}
          >
            <span>↪</span>
            Logout
          </a>

        </div>

      </aside>


      {/* =========================
          PAGE CONTENT
      ========================= */}

      <main className="dashboard-content">
        <Outlet />
      </main>

    </div>
  );
}

export default DashboardLayout;