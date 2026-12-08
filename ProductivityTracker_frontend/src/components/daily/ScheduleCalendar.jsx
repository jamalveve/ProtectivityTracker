
// function ScheduleCalendar({ events, selectedDate, setSelectedDate,onDeleteTask }) {
//   // Find Monday of the selected date's week
//   const monday = new Date(selectedDate);
//   const dayOfWeek = monday.getDay();
//   const difference = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;

//   monday.setDate(monday.getDate() + difference);

//   // Generate Monday to Saturday
//   const days = Array.from({ length: 6 }, (_, index) => {
//     const date = new Date(monday);
//     date.setDate(monday.getDate() + index);

//     return {
//       date,
//       day: date.toLocaleDateString("en-US", { weekday: "short" }),
//       dateNumber: date.getDate(),
//     };
//   });

// const hours = Array.from({ length: 24 }, (_, index) => index);
//   function formatHour(hour) {
//     const suffix = hour < 12 ? "AM" : "PM";
//     const displayHour = hour % 12 || 12;
//     return `${displayHour} ${suffix}`;
//   }

//   function getDateKey(date) {
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, "0");
//     const day = String(date.getDate()).padStart(2, "0");

//     return `${year}-${month}-${day}`;
//   }

//   return (
//     <section className="schedule-card">
//       <div className="section-heading">
//         <strong>My Schedule</strong>
//         <span>
//           Week of {monday.toLocaleDateString("en-US", {
//             month: "short",
//             day: "numeric",
//             year: "numeric",
//           })}
//         </span>
//       </div>

//       <div className="schedule-grid">
//         <div className="time-column">
//           <div className="day-heading">Time</div>

//           {hours.map((hour) => (
//             <div className="time-slot" key={hour}>
//               {formatHour(hour)}
//             </div>
//           ))}
//         </div>

//         {days.map((day) => {
//           const dateKey = getDateKey(day.date);

//           return (
//             <div className="schedule-day" key={dateKey}>
//               <button
//                 className={
//                   selectedDate.toDateString() === day.date.toDateString()
//                     ? "day-heading selected-day"
//                     : "day-heading"
//                 }
//                 onClick={() => setSelectedDate(day.date)}
//               >
//                 <strong>{day.day}</strong>
//                 <span>{day.dateNumber}</span>
//               </button>

//               {hours.map((hour) => (
//                 <div className="schedule-cell" key={hour}>
//                   {events
//                     .filter(
//                       (event) =>
//                         (event.activityDate || event.date) === dateKey &&
// Math.floor(event.startMinutes / 60) === hour
//                     )
//                     .map((event) => (
//                       <div
//                         className={`event-card ${event.color}`}
//                         key={event.id}
//                       >
//                         <strong>{event.title}</strong>
//                         <small>{event.hours}</small>
//                         <button
//     className="delete-event-btn"
//     onClick={() => onDeleteTask(event.id)}
//     title="Delete activity"
//   >
//     🗑
//   </button>
//                       </div>
//                     ))}
//                 </div>
//               ))}
//             </div>
//           );
//         })}
//       </div>
//     </section>
//   );
// }

// export default ScheduleCalendar;


import { useState } from "react";
import { updateTaskCompletion } from "../../services/taskService";

function ScheduleCalendar({
  events,
  selectedDate,
  setSelectedDate,
  onDeleteTask,
  setEvents,
}) {
  const [contextMenu, setContextMenu] = useState(null);

  // Find Monday of the selected date's week
  const monday = new Date(selectedDate);
  const dayOfWeek = monday.getDay();
  const difference = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;

  monday.setDate(monday.getDate() + difference);

  // Generate Monday to Saturday
  const days = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);

    return {
      date,
      day: date.toLocaleDateString("en-US", { weekday: "short" }),
      dateNumber: date.getDate(),
    };
  });

  const hours = Array.from(
  { length: 16 },
  (_, index) => index + 8
);

  function formatHour(hour) {
    const suffix = hour < 12 ? "AM" : "PM";
    const displayHour = hour % 12 || 12;
    return `${displayHour} ${suffix}`;
  }

  function getDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  function handleRightClick(e, event) {
    e.preventDefault();

    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      eventId: event.id,
      done: Boolean(event.done),
    });
  }

  async function toggleCompleted() {
  const taskId = contextMenu.eventId;
  const newDoneStatus = !contextMenu.done;

  try {
    // Save completion status to the backend first
    await updateTaskCompletion(taskId, newDoneStatus);

    // Update the screen after the backend succeeds
    setEvents((previousEvents) =>
      previousEvents.map((event) =>
        event.id === taskId
          ? { ...event, done: newDoneStatus }
          : event
      )
    );

    setContextMenu(null);
  } catch (error) {
    console.error("Error updating completion:", error);
    alert("Could not update completion status. Please try again.");
  }
}

  return (
    <section
      className="schedule-card"
      onClick={() => setContextMenu(null)}
    >
      <div className="section-heading">
        <strong>My Schedule</strong>
        <span>
          Week of {monday.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </span>
      </div>

      <div className="schedule-grid">
        <div className="time-column">
          <div className="day-heading">Time</div>

          {hours.map((hour) => (
            <div className="time-slot" key={hour}>
              {formatHour(hour)}
            </div>
          ))}
        </div>

        {days.map((day) => {
          const dateKey = getDateKey(day.date);

          return (
            <div className="schedule-day" key={dateKey}>
              <button
                className={
                  selectedDate.toDateString() === day.date.toDateString()
                    ? "day-heading selected-day"
                    : "day-heading"
                }
                onClick={() => setSelectedDate(day.date)}
              >
                <strong>{day.day}</strong>
                <span>{day.dateNumber}</span>
              </button>

              {hours.map((hour) => (
                <div className="schedule-cell" key={hour}>
                  {events
                    .filter(
                      (event) =>
                        (event.activityDate || event.date) === dateKey &&
                        Math.floor(event.startMinutes / 60) === hour
                    )
                    .map((event) => (
                      <div
                        className={`event-card ${event.color}`}
                        key={event.id}
                        onContextMenu={(e) =>
                          handleRightClick(e, event)
                        }
                      >
                        <strong
                          style={{
                            textDecoration: event.done
                              ? "line-through"
                              : "none",
                            opacity: event.done ? 0.6 : 1,
                          }}
                        >
                          {event.title}
                        </strong>

                       {event.priority && (
  <span
    style={{
      display: "inline-block",
      padding: "2px 7px",
      marginTop: "4px",
      borderRadius: "10px",
      fontSize: "11px",
      fontWeight: "bold",
      backgroundColor:
        event.priority.toLowerCase() === "high"
          ? "#ffe0e0"
          : event.priority.toLowerCase() === "medium"
          ? "#fff0cc"
          : "#dcfce7",
      color:
        event.priority.toLowerCase() === "high"
          ? "#dc2626"
          : event.priority.toLowerCase() === "medium"
          ? "#b7791f"
          : "#15803d",
    }}
  >
    {event.priority.toUpperCase()}
  </span>
)}

<small>{event.hours}</small>

                        <button
                          className="delete-event-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteTask(event.id);
                          }}
                          title="Delete activity"
                        >
                          🗑
                        </button>
                      </div>
                    ))}
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {contextMenu && (
        <div
          style={{
            position: "fixed",
            left: contextMenu.x,
            top: contextMenu.y,
            zIndex: 9999,
            background: "white",
            color: "#222",
            padding: "10px 15px",
            borderRadius: "8px",
            boxShadow: "0 3px 12px rgba(0,0,0,0.2)",
            cursor: "pointer",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            style={{
              border: "none",
              background: "transparent",
              cursor: "pointer",
              fontSize: "14px",
            }}
            onClick={toggleCompleted}
          >
            {contextMenu.done
              ? "↩ Mark as Incomplete"
              : "✓ Mark as Completed"}
          </button>
        </div>
      )}
    </section>
  );
}

export default ScheduleCalendar;
