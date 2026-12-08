
const API_URL = `${import.meta.env.VITE_API_URL}/api/sheets`;

// Get all saved sheets
export async function getSheets() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch sheets");
  }

  return response.json();
}

// Save a new sheet
export async function createSheet(sheet) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(sheet),
  });

  if (!response.ok) {
    throw new Error("Failed to create sheet");
  }

  return response.json();
}

// Update an existing sheet
export async function updateSheet(id, sheet) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(sheet),
  });

  if (!response.ok) {
    throw new Error("Failed to update sheet");
  }

  return response.json();
}

// Delete a sheet
export async function deleteSheet(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete sheet");
  }
}
