import { useState ,useEffect} from "react";
import "./App.css";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import DailyView from "./components/daily/DailyView";
import EmptyPeriodView from "./components/common/EmptyPeriodView"
import { getTasks } from "./services/taskService";
import {
  initialEvents,
  initialMyTasks,
  initialOtherTasks,
} from "./data/initialData";

function App() {
  // Application navigation state
  const [period, setPeriod] = useState("Daily");

  // Application theme state
  const [theme, setTheme] = useState("Light");

  // Daily dashboard data
  const [events, setEvents] = useState(initialEvents);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [myTasks, setMyTasks] = useState(initialMyTasks);
  const [otherTasks, setOtherTasks] = useState(initialOtherTasks);

    // Load saved events from MySQL when the app opens
  useEffect(() => {
    async function loadTasks() {
      try {
        const savedTasks = await getTasks();
        setEvents(
  savedTasks.map((task) => ({
    ...task,
    date: task.activityDate,
  }))
);
      } catch (error) {
        console.error("Error loading tasks:", error);
      }
    }

    loadTasks();
  }, []);

  return (
    <div className={`page ${theme === "Dark" ? "dark" : ""}`}>
      <main className="dashboard">

        {/* Sidebar */}
        <Sidebar />

        <section className="main-area">

          {/* Top Navigation */}
          <Topbar
            period={period}
            setPeriod={setPeriod}
            theme={theme}
            setTheme={setTheme}
          />

          {/* Daily Page */}
          {period === "Daily" && (
            <DailyView
              events={events}
              setEvents={setEvents}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              myTasks={myTasks}
              setMyTasks={setMyTasks}
              otherTasks={otherTasks}
              setOtherTasks={setOtherTasks}
            />
          )}

          {/* Weekly Page */}
          {period === "Weekly" && (
            <EmptyPeriodView period="Weekly" />
          )}

          {/* Monthly Page */}
          {period === "Monthly" && (
            <EmptyPeriodView period="Monthly" />
          )}

        </section>
      </main>
    </div>
  );
}

export default App;
