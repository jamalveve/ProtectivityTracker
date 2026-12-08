
import { useEffect, useState } from "react";

import {
  getDocuments,
  createTextDocument,
  uploadDocument,
  updateDocument,
  downloadDocument,
  deleteDocument,
  getDocumentContent,
} from "../services/documentService";

function Documents() {
  const [documents, setDocuments] = useState([]);
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [showEditor, setShowEditor] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function loadDocuments() {
    try {
      setError("");
      const data = await getDocuments();
      setDocuments(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDocuments();
  }, []);

  function openNewDocument() {
    setEditingId(null);
    setName("");
    setContent("");
    setShowEditor(true);
  }

  async function handleEdit(doc) {
    try {
      const text = await getDocumentContent(doc.id);
      setEditingId(doc.id);
      setName(doc.name);
      setContent(text);
      setShowEditor(true);
    } catch (err) {
      setError(err.message);
    }
  }


async function handleSave() {
  if (!name.trim()) {
    alert("Please enter a document name");
    return;
  }

  if (saving) return;

  try {
    setSaving(true);

    if (editingId) {
      await updateDocument(editingId, { name: name.trim(), content });
    } else {
      await createTextDocument({ name: name.trim(), content });
    }

    setShowEditor(false);
    setEditingId(null);
    setName("");
    setContent("");
    await loadDocuments();
  } catch (err) {
    setError(err.message);
  } finally {
    setSaving(false);
  }
}

  async function handleUpload(event) {
  
    const file = event.target.files[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
  alert("File size must be 10 MB or less.");
  event.target.value = "";
  return;
}

    try {
      await uploadDocument(file, file.name);
      await loadDocuments();
    } catch (err) {
      setError(err.message);
      alert(err.message);
    }

    event.target.value = "";
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this document?")) return;

    try {
      await deleteDocument(id);
      await loadDocuments();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDownload(doc) {
    try {
      await downloadDocument(doc.id, doc.name);
    } catch (err) {
      setError(err.message);
    }
  }

  function handleWhatsAppShare(id) {
    const downloadUrl =
      `${import.meta.env.VITE_API_URL}/api/documents/${id}/download`;

    const whatsappUrl =
      `https://wa.me/?text=${encodeURIComponent(
        `Here is my document: ${downloadUrl}`
      )}`;

    window.open(whatsappUrl, "_blank");
  }

  return (
    <div className="documents-page">
      <div className="documents-header">
        <div>
          <h2>My Documents</h2>
          <p>Create, upload and manage your documents</p>
        </div>

        <div className="document-actions">
          <button onClick={openNewDocument}>
            + Create Document
          </button>

          <label className="upload-document-btn">
            + Upload File
            <input
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              onChange={handleUpload}
              hidden
            />
          </label>
        </div>
      </div>

      {error && <p className="document-error">{error}</p>}

      {showEditor && (
        <div className="document-editor">
          <h3>
            {editingId ? "Edit Document" : "Create Document"}
          </h3>

          <input
            type="text"
            placeholder="Document name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <textarea
            placeholder="Write your document here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="12"
          />

         <button onClick={handleSave} disabled={saving}>
  {saving ? "Saving..." : "Save Document"}
</button>
          <button onClick={() => setShowEditor(false)}>
            Cancel
          </button>
        </div>
      )}

      <div className="documents-list">
        {loading ? (
          <p>Loading documents...</p>
        ) : documents.length === 0 ? (
          <p>No documents yet. Create or upload your first document.</p>
        ) : (
          documents.map((doc) => (
            <div className="document-card" key={doc.id}>
              <div className="document-info">
                <span className="document-icon">
                  {doc.type === "TEXT" ? "📝" : "📄"}
                </span>

                <div>
                  <h3>{doc.name}</h3>
                  <small>
                    {doc.type} • {doc.createdAt
                      ? new Date(doc.createdAt).toLocaleDateString()
                      : ""}
                  </small>
                </div>
              </div>

              <div className="document-card-actions">
                {doc.type === "TEXT" && (
                  <button onClick={() => handleEdit(doc)}>
                    Edit
                  </button>
                )}

                <button onClick={() => handleDownload(doc)}>
                  Download
                </button>

                <button onClick={() => handleWhatsAppShare(doc.id)}>
                  WhatsApp
                </button>

                <button onClick={() => handleDelete(doc.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Documents;
