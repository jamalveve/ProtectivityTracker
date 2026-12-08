
// const API_URL = "http://localhost:8080/api/tasks";
const API_URL = `${import.meta.env.VITE_API_URL}/api/tasks`;


// Get all tasks from Spring Boot
export async function getTasks() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }

  return response.json();
}

// Save a new task to MySQL
export async function createTask(task) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(task),
  });

  if (!response.ok) {
    throw new Error("Failed to create task");
  }

  return response.json();
}

// Delete a task from MySQL
export async function deleteTask(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete task");
  }
}


// Update task completion status in the backend
export async function updateTaskCompletion(id, done) {
  const response = await fetch(`${API_URL}/${id}/completion`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ done }),
  });

  if (!response.ok) {
    throw new Error("Failed to update task completion");
  }

  return response.json();
}