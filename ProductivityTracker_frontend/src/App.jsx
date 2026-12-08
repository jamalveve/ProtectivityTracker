//   import { useState ,useEffect ,useRef} from "react";
//   import "./App.css";

//   import Sidebar from "./components/Sidebar";
//   import Topbar from "./components/Topbar";
//   import Sheets from "./components/Sheets";

//   import DailyView from "./components/daily/DailyView";
//   import EmptyPeriodView from "./components/common/EmptyPeriodView"
//   import { getTasks } from "./services/taskService";
//   import {
//     initialEvents,
//     initialMyTasks,
//     initialOtherTasks,
//   } from "./data/initialData";

//   function App() {
//     // Application navigation state
//     const [period, setPeriod] = useState("Daily");

//     // Application theme state
//     const [theme, setTheme] = useState("Light");

//     // Daily dashboard data
//     const [events, setEvents] = useState(initialEvents);
//     const [selectedDate, setSelectedDate] = useState(new Date());
//     const [myTasks, setMyTasks] = useState(initialMyTasks);
//     const [otherTasks, setOtherTasks] = useState(initialOtherTasks);

//       const [reminder, setReminder] = useState(null);
//   // Remember reminders already displayed during this session.
//     const remindedEvents = useRef(new Set());

//   // Check activities and show reminders 15 minutes beforehand
//   const [notificationPermission, setNotificationPermission] = useState(
//     "Notification" in window ? Notification.permission : "unsupported"
//   );

//   const [activePage, setActivePage] = useState("Calendar");
//   useEffect(() => {
//     function checkReminders() {
//       const now = new Date();

//       for (const event of events) {
//         if (!event.id || !event.date || event.startMinutes == null) {
//           continue;
//         }

//         const reminderKey = String(event.id);

//         if (remindedEvents.current.has(reminderKey)) {
//           continue;
//         }

//         const [year, month, day] = event.date.split("-").map(Number);

//         const activityTime = new Date(
//           year,
//           month - 1,
//           day,
//           Math.floor(event.startMinutes / 60),
//           event.startMinutes % 60
//         );

//         const minutesUntilActivity =
//           (activityTime.getTime() - now.getTime()) / 60000;

        
//   if (minutesUntilActivity > 0 && minutesUntilActivity <= 15) {
//     remindedEvents.current.add(reminderKey);
//     setReminder(event);

//     // Show desktop browser notification
//     if (
//       "Notification" in window &&
//       Notification.permission === "granted"
//     ) {
//       const notification = new Notification("⏰ Upcoming Activity!", {
//         body: `${event.title} starts in 15 minutes.\nScheduled time: ${event.hours}`,
//         icon: "/favicon.ico",
//       });

//       notification.onclick = () => {
//         window.focus();
//         notification.close();
//       };
//     }

//     // Play a short notification sound
//     const audio = new Audio(
//       "https://actions.google.com/sounds/v1/alarms/beep_short.ogg"
//     );

//     audio.play().catch((error) => {
//       console.log("Notification sound could not play:", error);
//     });

//     break;
//   }

//       }
//     }

//     checkReminders();

//     const interval = setInterval(checkReminders, 10000);

//     return () => clearInterval(interval);
//   }, [events]);

//       // Load saved events from MySQL when the app opens
//     useEffect(() => {
//       async function loadTasks() {
//         try {
//           const savedTasks = await getTasks();
//           setEvents(
//     savedTasks.map((task) => ({
//       ...task,
//       date: task.activityDate,
//     }))
//   );
//         } catch (error) {
//           console.error("Error loading tasks:", error);
//         }
//       }

//       loadTasks();
//     }, []);
//   //enabled notification on browser other tabs
//     async function enableNotifications() {
//     if (!("Notification" in window)) {
//       alert("Your browser does not support desktop notifications.");
//       return;
//     }

//     const permission = await Notification.requestPermission();

//     setNotificationPermission(permission);

//     if (permission === "granted") {
//       alert("Desktop notifications enabled successfully!");
//     } else {
//       alert("Notification permission was not granted.");
//     }
//   }
//     return (
//       <div className={`page ${theme === "Dark" ? "dark" : ""}`}>
//         <main className="dashboard">

//           {/* Sidebar */}
//         {/* Sidebar */}
// <Sidebar
//   activePage={activePage}
//   setActivePage={setActivePage}
// />

//           <section className="main-area">

//             {/* Top Navigation */}
//             <Topbar
//               period={period}
//               setPeriod={setPeriod}
//               theme={theme}
//               setTheme={setTheme}
//             />

//   {/* Desktop Notification Settings */}
//   <div style={{ padding: "10px 20px" }}>
//     {notificationPermission === "granted" ? (
//       <p style={{ color: "green" }}>
//         ✓ Desktop notifications enabled
//       </p>
//     ) : notificationPermission === "unsupported" ? (
//       <p>Your browser does not support desktop notifications.</p>
//     ) : (
//       <button onClick={enableNotifications}>
//         🔔 Enable Desktop Notifications
//       </button>
//     )}
//   </div>

//             {/* Sheets Page */}
// {activePage === "Sheets" && <Sheets />}

// {/* Calendar Pages */}
// {activePage === "Calendar" && (
//   <>
//     {period === "Daily" && (
//       <DailyView
//         events={events}
//         setEvents={setEvents}
//         selectedDate={selectedDate}
//         setSelectedDate={setSelectedDate}
//         myTasks={myTasks}
//         setMyTasks={setMyTasks}
//         otherTasks={otherTasks}
//         setOtherTasks={setOtherTasks}
//       />
//     )}

//     {period === "Weekly" && (
//       <EmptyPeriodView period="Weekly" />
//     )}

//     {period === "Monthly" && (
//       <EmptyPeriodView period="Monthly" />
//     )}
//   </>
// )}

// {/* Other Pages */}
// {activePage === "Home" && <h2>Home</h2>}
// {activePage === "Dashboard" && <h2>Dashboard</h2>}
// {activePage === "Messages" && <h2>Messages</h2>}
// {activePage === "Settings" && <h2>Settings</h2>};'


//           </section>
//         </main>
      

//   {/* Activity reminder popup */}
//   {reminder && (
//     <div className="reminder-overlay">
//       <div className="reminder-popup">
//         <h2>⏰ Upcoming Activity!</h2>

//         <h3>{reminder.title}</h3>

//         <p>Your activity starts in 15 minutes.</p>

//         <p>Scheduled time: {reminder.hours}</p>

//         <button onClick={() => setReminder(null)}>
//           Dismiss
//         </button>
//       </div>
//     </div>
//   )}

//   </div>

    
//     );
//   }

//   export default App;



import { useState, useEffect, useRef } from "react";
import "./App.css";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Sheets from "./components/Sheets";

import DailyView from "./components/daily/DailyView";
import EmptyPeriodView from "./components/common/EmptyPeriodView";
import Documents from "./components/Documents";

import { getTasks } from "./services/taskService";

import {
  initialEvents,
  initialMyTasks,
  initialOtherTasks,
} from "./data/initialData";

function App() {
  // Application navigation state
  const [period, setPeriod] = useState("Daily");
  const [activePage, setActivePage] = useState("Calendar");

  // Application theme state
  const [theme, setTheme] = useState("Light");

  // Daily dashboard data
  const [events, setEvents] = useState(initialEvents);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [myTasks, setMyTasks] = useState(initialMyTasks);
  const [otherTasks, setOtherTasks] = useState(initialOtherTasks);

  // Activity reminder state
  const [reminder, setReminder] = useState(null);

  // Remember reminders already displayed during this session
  const remindedEvents = useRef(new Set());

  // Desktop notification permission
  const [notificationPermission, setNotificationPermission] =
    useState(
      "Notification" in window
        ? Notification.permission
        : "unsupported"
    );

  // Check activities and show reminders 15 minutes beforehand
  useEffect(() => {
    function checkReminders() {
      const now = new Date();

      for (const event of events) {
        if (
          !event.id ||
          !event.date ||
          event.startMinutes == null
        ) {
          continue;
        }

        const reminderKey = String(event.id);

        if (remindedEvents.current.has(reminderKey)) {
          continue;
        }

        const [year, month, day] = event.date
          .split("-")
          .map(Number);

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
          minutesUntilActivity > 0 &&
          minutesUntilActivity <= 15
        ) {
          remindedEvents.current.add(reminderKey);

          setReminder(event);

          // Show desktop browser notification
          if (
            "Notification" in window &&
            Notification.permission === "granted"
          ) {
            const notification = new Notification(
              "⏰ Upcoming Activity!",
              {
                body: `${event.title} starts in 15 minutes.\nScheduled time: ${event.hours}`,
                icon: "/favicon.ico",
              }
            );

            notification.onclick = () => {
              window.focus();
              notification.close();
            };
          }

          // Play notification sound
          const audio = new Audio(
            "https://actions.google.com/sounds/v1/alarms/beep_short.ogg"
          );

          audio.play().catch((error) => {
            console.log(
              "Notification sound could not play:",
              error
            );
          });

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

  // Enable desktop notifications
  async function enableNotifications() {
    if (!("Notification" in window)) {
      alert(
        "Your browser does not support desktop notifications."
      );
      return;
    }

    const permission = await Notification.requestPermission();

    setNotificationPermission(permission);

    if (permission === "granted") {
      alert("Desktop notifications enabled successfully!");
    } else {
      alert("Notification permission was not granted.");
    }
  }

  return (
    <div className={`page ${theme === "Dark" ? "dark" : ""}`}>
      <main className="dashboard">

        {/* Sidebar */}
        <Sidebar
          activePage={activePage}
          setActivePage={setActivePage}
        />

        <section className="main-area">

          {/* Topbar and Notifications - Calendar only */}
          {activePage === "Calendar" && (
            <>
              <Topbar
                period={period}
                setPeriod={setPeriod}
                theme={theme}
                setTheme={setTheme}
              />

              {/* Desktop Notification Settings */}
              <div style={{ padding: "10px 20px" }}>
                {notificationPermission === "granted" ? (
                  <p style={{ color: "green" }}>
                    ✓ Desktop notifications enabled
                  </p>
                ) : notificationPermission === "unsupported" ? (
                  <p>
                    Your browser does not support desktop
                    notifications.
                  </p>
                ) : (
                  <button onClick={enableNotifications}>
                    🔔 Enable Desktop Notifications
                  </button>
                )}
              </div>
            </>
          )}

          {/* Sheets Page */}
          {activePage === "Sheets" && <Sheets />}

          {/* Calendar Pages */}
          {activePage === "Calendar" && (
            <>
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
            </>
          )}

          {/* Other Pages */}
          {activePage === "Home" && (
            <h2>Home</h2>
          )}

          {activePage === "Dashboard" && (
            <h2>Dashboard</h2>
          )}

          {activePage === "Messages" && (
            <h2>Messages</h2>
          )}

          {activePage === "Settings" && (
            <h2>Settings</h2>
          )}

          {activePage === "Documents" && <Documents />}

        </section>
      </main>

      {/* Activity Reminder Popup */}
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
