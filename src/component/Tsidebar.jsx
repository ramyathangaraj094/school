function Tsidebar({ setActivePage, logout }) {
  return (
    <div className="w-64 bg-indigo-700 text-white p-4">
      <h2 className="text-xl font-bold mb-6">EduSmart</h2>

      <button
        className="block p-2 hover:bg-indigo-600 rounded"
        onClick={() => setActivePage("tdashboard")}
      >
        Dashboard
      </button>

      <button
        className="block p-2 hover:bg-indigo-600 rounded"
        onClick={() => setActivePage("myclass")}
      >
        myclass
      </button>
      <button
        className="block p-2 hover:bg-indigo-600 rounded"
        onClick={() => setActivePage("attendance")}
      >
        Attendance
      </button>

      

<button
        className="block p-2 hover:bg-indigo-600 rounded"
        onClick={() => setActivePage("assignment")}
      >
        Assignment
      </button>
      <button
        className="block p-2 hover:bg-indigo-600 rounded"
        onClick={() => setActivePage("exam")}
      >
       Exam & Mark
      </button>
      <button
        className="block p-2 hover:bg-indigo-600 rounded"
        onClick={() => setActivePage("message")}
      >
        Message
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

export default Tsidebar;