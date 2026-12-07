
// import WelcomeSection from "./WelcomeSection";
// import MiniCalendar from "./MiniCalendar";
// import TaskChecklist from "./TaskChecklist";
// import ScheduleCalendar from "./ScheduleCalendar";

// import { createTask } from "../../services/taskService";

// function DailyView({
//   events,
//   setEvents,
//   selectedDate,
//   setSelectedDate,
//   myTasks,
//   setMyTasks,
//   otherTasks,
//   setOtherTasks,
// }) {

//   async function addSport() {
//     const title = window.prompt("Enter activity name:");

//     if (!title?.trim()) return;

//     const activityTime = window.prompt(
//       "Enter start time (24-hour format, 08:00 to 19:59):"
//     );

//     if (!activityTime) return;

//     const timeMatch = activityTime.match(
//       /^([01]\d|2[0-3]):([0-5]\d)$/
//     );

//     if (!timeMatch) {
//       alert("Enter time in HH:MM format, for example 08:30 or 17:45.");
//       return;
//     }

//     const [hours, minutes] = activityTime.split(":").map(Number);
//     const startMinutes = hours * 60 + minutes;

//     if (startMinutes < 8 * 60 || startMinutes >= 20 * 60) {
//       alert("Activities can only be scheduled between 8:00 AM and 8:00 PM.");
//       return;
//     }

//     const formattedTime = new Date(2000, 0, 1, hours, minutes)
//       .toLocaleTimeString("en-US", {
//         hour: "numeric",
//         minute: "2-digit",
//         hour12: true,
//       });

//     const year = selectedDate.getFullYear();
//     const month = String(selectedDate.getMonth() + 1).padStart(2, "0");
//     const day = String(selectedDate.getDate()).padStart(2, "0");

//     const dateKey = `${year}-${month}-${day}`;

//     try {
//       const savedTask = await createTask({
//         title: title.trim(),
//         activityDate: dateKey,
//         startMinutes: startMinutes,
//         hours: formattedTime,
//         color: "purple",
//       });

//       setEvents((previous) => [
//         ...previous,
//         {
//           ...savedTask,
//           date: savedTask.activityDate,
//         },
//       ]);

//       alert("Activity saved successfully!");

//     } catch (error) {
//       console.error("Error saving activity:", error);
//       alert("Could not save activity. Please check your backend.");
//     }
//   }

//   function addTask() {
//     const title = window.prompt("Enter a new task:");

//     if (!title?.trim()) return;

//     setMyTasks((previous) => [
//       ...previous,
//       { id: Date.now(), title: title.trim(), done: false },
//     ]);
//   }

//   return (
//     <>
//       <WelcomeSection onAddSport={addSport} />

//       <div className="content-grid">
//         <aside className="left-panel">
//           <MiniCalendar
//             selectedDate={selectedDate}
//             setSelectedDate={setSelectedDate}
//           />

//           <TaskChecklist
//             title="My Calendar"
//             tasks={myTasks}
//             setTasks={setMyTasks}
//           />

//           <TaskChecklist
//             title="Other Calendar"
//             tasks={otherTasks}
//             setTasks={setOtherTasks}
//             showAddButton
//             onAddTask={addTask}
//           />
//         </aside>

//         <ScheduleCalendar
//           events={events}
//           selectedDate={selectedDate}
//           setSelectedDate={setSelectedDate}
//         />
//       </div>
//     </>
//   );
// }

// export default DailyView;


import { useState } from "react";

import WelcomeSection from "./WelcomeSection";
import MiniCalendar from "./MiniCalendar";
import TaskChecklist from "./TaskChecklist";
import ScheduleCalendar from "./ScheduleCalendar";

import { createTask } from "../../services/taskService";

function DailyView({
  events,
  setEvents,
  selectedDate,
  setSelectedDate,
  myTasks,
  setMyTasks,
  otherTasks,
  setOtherTasks,
}) {
  const [showSportForm, setShowSportForm] = useState(false);

  const [sportForm, setSportForm] = useState({
    title: "",
    activityTime: "",
    priority: "Medium",
  });

  async function addSport(e) {
    e.preventDefault();

    const { title, activityTime, priority } = sportForm;

    if (!title.trim() || !activityTime) {
      alert("Please fill in all fields.");
      return;
    }

    const timeMatch = activityTime.match(
      /^([01]\d|2[0-3]):([0-5]\d)$/
    );

    if (!timeMatch) {
      alert("Enter time in HH:MM format.");
      return;
    }

    const [hours, minutes] = activityTime.split(":").map(Number);
    const startMinutes = hours * 60 + minutes;

    if (startMinutes < 8 * 60 || startMinutes >= 20 * 60) {
      alert("Activities can only be scheduled between 8:00 AM and 8:00 PM.");
      return;
    }

    const formattedTime = new Date(2000, 0, 1, hours, minutes)
      .toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });

    const year = selectedDate.getFullYear();
    const month = String(selectedDate.getMonth() + 1).padStart(2, "0");
    const day = String(selectedDate.getDate()).padStart(2, "0");

    const dateKey = `${year}-${month}-${day}`;

    try {
      const savedTask = await createTask({
        title: title.trim(),
        activityDate: dateKey,
        startMinutes,
        hours: formattedTime,
        color: "purple",
        priority,
      });

      setEvents((previous) => [
        ...previous,
        {
          ...savedTask,
          date: savedTask.activityDate,
        },
      ]);

      setSportForm({
        title: "",
        activityTime: "",
        priority: "Medium",
      });

      setShowSportForm(false);

      alert("Activity saved successfully!");

    } catch (error) {
      console.error("Error saving activity:", error);
      alert("Could not save activity. Please check your backend.");
    }
  }

  function addTask() {
    const title = window.prompt("Enter a new task:");

    if (!title?.trim()) return;

    setMyTasks((previous) => [
      ...previous,
      { id: Date.now(), title: title.trim(), done: false },
    ]);
  }

  return (
    <>
      <WelcomeSection
        onAddSport={() => setShowSportForm((previous) => !previous)}
      />

      {showSportForm && (
        <div className="sport-form-container">
          <form className="sport-form" onSubmit={addSport}>
            <h3>Add New Activity</h3>

            <div className="form-group">
              <label>Activity Name</label>
              <input
                type="text"
                placeholder="Enter activity name"
                value={sportForm.title}
                onChange={(e) =>
                  setSportForm({
                    ...sportForm,
                    title: e.target.value,
                  })
                }
                required
              />
            </div>

            <div className="form-group">
              <label>Activity Date</label>
              <input
                type="date"
                value={`${selectedDate.getFullYear()}-${String(
                  selectedDate.getMonth() + 1
                ).padStart(2, "0")}-${String(
                  selectedDate.getDate()
                ).padStart(2, "0")}`}
                readOnly
              />
            </div>

            <div className="form-group">
              <label>Start Time</label>
              <input
                type="time"
                min="08:00"
                max="19:59"
                value={sportForm.activityTime}
                onChange={(e) =>
                  setSportForm({
                    ...sportForm,
                    activityTime: e.target.value,
                  })
                }
                required
              />
              <small>Available time: 8:00 AM - 8:00 PM</small>
            </div>

            <div className="form-group">
              <label>Priority</label>

              <div className="priority-options">
                {["Low", "Medium", "High"].map((priority) => (
                  <button
                    key={priority}
                    type="button"
                    className={`priority-btn ${priority.toLowerCase()} ${
                      sportForm.priority === priority ? "active" : ""
                    }`}
                    onClick={() =>
                      setSportForm({
                        ...sportForm,
                        priority,
                      })
                    }
                  >
                    {priority}
                  </button>
                ))}
              </div>
            </div>

            <div className="sport-form-actions">
              <button type="submit" className="save-sport-btn">
                Save Activity
              </button>

              <button
                type="button"
                className="cancel-sport-btn"
                onClick={() => setShowSportForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="content-grid">
        <aside className="left-panel">
          <MiniCalendar
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
          />

          <TaskChecklist
            title="My Calendar"
            tasks={myTasks}
            setTasks={setMyTasks}
          />

          <TaskChecklist
            title="Other Calendar"
            tasks={otherTasks}
            setTasks={setOtherTasks}
            showAddButton
            onAddTask={addTask}
          />
        </aside>

        <ScheduleCalendar
          events={events}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
        />
      </div>
    </>
  );
}

export default DailyView;
