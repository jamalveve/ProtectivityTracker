
const API_URL = `${import.meta.env.VITE_API_URL}/api/documents`;

export async function getDocuments() {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error("Failed to fetch documents");
  return response.json();
}

export async function createTextDocument(document) {
  const response = await fetch(`${API_URL}/text`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(document),
  });

  if (!response.ok) throw new Error("Failed to create document");
  return response.json();
}

export async function uploadDocument(file, name) {
  const formData = new FormData();
  formData.append("file", file);
  if (name) formData.append("name", name);

  const response = await fetch(`${API_URL}/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) throw new Error("Failed to upload document");
  return response.json();
}

export async function updateDocument(id, document) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(document),
  });

  if (!response.ok) throw new Error("Failed to update document");
  return response.json();
}

export async function getDocumentContent(id) {
  const response = await fetch(`${API_URL}/${id}/content`);
  if (!response.ok) throw new Error("Failed to get document content");
  return response.text();
}


export async function downloadDocument(id, name) {
  const response = await fetch(`${API_URL}/${id}/download`);

  if (!response.ok) {
    throw new Error("Failed to download document");
  }

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = name || "document";
  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}


export async function deleteDocument(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) throw new Error("Failed to delete document");
}
