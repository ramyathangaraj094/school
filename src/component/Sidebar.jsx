function Sidebar({ setActivePage, logout }) {
  return (
    <div className="w-64 bg-indigo-700 text-white p-4">
      <h2 className="text-xl font-bold mb-6">EduSmart</h2>

      <button onClick={() => setActivePage("dashboard")} className="block p-2 hover:bg-indigo-600 rounded">
        Dashboard
      </button>

      <button onClick={() => setActivePage("users")} className="block p-2 hover:bg-indigo-600 rounded">
        Users Management
      </button>

      <button onClick={() => setActivePage("academic")} className="block p-2 hover:bg-indigo-600 rounded">
        Academic
      </button>

      <button onClick={() => setActivePage("attendance")} className="block p-2 hover:bg-indigo-600 rounded">
        Attendance
      </button>

      <button onClick={() => setActivePage("fees")} className="block p-2 hover:bg-indigo-600 rounded">
        Fees
      </button>

      <button onClick={() => setActivePage("communication")} className="block p-2 hover:bg-indigo-600 rounded">
        Communication
      </button>

      <button onClick={() => setActivePage("reports")} className="block p-2 hover:bg-indigo-600 rounded">
        Reports
      </button>

      <button onClick={() => setActivePage("documents")} className="block p-2 hover:bg-indigo-600 rounded">
        Documents
      </button>

      <button onClick={() => setActivePage("settings")} className="block p-2 hover:bg-indigo-600 rounded">
        Settings
      </button>

      <button onClick={() => setActivePage("approvals")} className="block p-2 hover:bg-indigo-600 rounded">
        Approvals
      </button>

      {/* 🔥 LOGOUT BUTTON */}
      <button
        onClick={logout}
        className="block p-2 hover:bg-indigo-600 rounded"
      >
        Logout
      </button>
    </div>
  );
}

export default Sidebar;