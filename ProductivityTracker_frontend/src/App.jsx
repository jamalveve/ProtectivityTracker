import { useState ,useEffect ,useRef} from "react";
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

    const [reminder, setReminder] = useState(null);
 // Remember reminders already displayed during this session.
  const remindedEvents = useRef(new Set());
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

  // Check activities and show reminders 15 minutes beforehand.
  useEffect(() => {
    function checkReminders() {
      const now = new Date();

      for (const event of events) {
        if (!event.id || !event.date || event.startMinutes == null) {
          continue;
        }

        const reminderKey = `${event.id}`;

        if (remindedEvents.current.has(reminderKey)) {
          continue;
        }

        const [year, month, day] = event.date.split("-").map(Number);

        const activityTime = new Date(
          year,
          month - 1,
          day,
          Math.floor(event.startMinutes / 60),
          event.startMinutes % 60
        );

        const minutesUntilActivity =
          (activityTime.getTime() - now.getTime()) / 60000;

        if (
          minutesUntilActivity <= 15 &&
          minutesUntilActivity > 14
        ) {
          remindedEvents.current.add(reminderKey);
          setReminder(event);
          break;
        }
      }
    }

    checkReminders();

    const interval = setInterval(checkReminders, 10000);

    return () => clearInterval(interval);
  }, [events]);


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
      {/* Activity reminder popup */}
      {reminder && (
        <div className="reminder-overlay">
          <div className="reminder-popup">
            <h2>⏰ Upcoming Activity!</h2>

            <h3>{reminder.title}</h3>

            <p>
              Your activity starts in 15 minutes.
            </p>

            <p>
              Scheduled time: {reminder.hours}
            </p>

            <button onClick={() => setReminder(null)}>
              Dismiss
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
