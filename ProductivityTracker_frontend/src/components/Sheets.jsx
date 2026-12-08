//local storage saving 

// import { useEffect, useState } from "react";

// const STORAGE_KEY = "savedSheets";

// function getSavedSheets() {
//   try {
//     const saved = JSON.parse(
//       localStorage.getItem(STORAGE_KEY) || "[]"
//     );

//     return Array.isArray(saved) ? saved : [];
//   } catch {
//     return [];
//   }
// }

// function getSheetType(url) {
//   try {
//     const host = new URL(url).hostname;

//     if (
//       host === "docs.google.com" ||
//       host === "sheets.google.com"
//     ) {
//       return "Google Sheets";
//     }

//     return "Excel Online";
//   } catch {
//     return "Spreadsheet";
//   }
// }

// function isValidSheetUrl(value) {
//   try {
//     const parsed = new URL(value.trim());

//     if (parsed.protocol !== "https:") return false;

//     const host = parsed.hostname.toLowerCase();

//     return (
//       host === "docs.google.com" ||
//       host === "sheets.google.com" ||
//       host === "excel.office.com" ||
//       host === "office.live.com" ||
//       host === "onedrive.live.com" ||
//       host === "1drv.ms" ||
//       host.endsWith(".sharepoint.com")
//     );
//   } catch {
//     return false;
//   }
// }

// function Sheets() {
//   const [sheets, setSheets] = useState(getSavedSheets);

//   const [showForm, setShowForm] = useState(false);
//   const [editingId, setEditingId] = useState(null);

//   const [name, setName] = useState("");
//   const [url, setUrl] = useState("");

//   // Save sheets in browser localStorage
//   useEffect(() => {
//     try {
//       localStorage.setItem(
//         STORAGE_KEY,
//         JSON.stringify(sheets)
//       );
//     } catch (error) {
//       console.error("Could not save sheets:", error);
//       alert("Could not save sheets in browser storage.");
//     }
//   }, [sheets]);

//   // Open add form
//   function openAddForm() {
//     setEditingId(null);
//     setName("");
//     setUrl("");
//     setShowForm(true);
//   }

//   // Open edit form
//   function editSheet(sheet) {
//     setEditingId(sheet.id);
//     setName(sheet.name);
//     setUrl(sheet.url);
//     setShowForm(true);
//   }

//   // Save or update sheet
//   function handleSubmit(e) {
//     e.preventDefault();

//     if (!name.trim()) {
//       alert("Please enter a sheet name.");
//       return;
//     }

//     if (!isValidSheetUrl(url)) {
//       alert("Please enter a valid Google Sheets or Excel Online link.");
//       return;
//     }

//     const cleanUrl = new URL(url.trim()).href;

//     if (editingId !== null) {
//       setSheets((previous) =>
//         previous.map((sheet) =>
//           sheet.id === editingId
//             ? {
//                 ...sheet,
//                 name: name.trim(),
//                 url: cleanUrl,
//               }
//             : sheet
//         )
//       );

//       alert("Sheet updated successfully!");
//     } else {
//       const newSheet = {
//         id: Date.now(),
//         name: name.trim(),
//         url: cleanUrl,
//       };

//       setSheets((previous) => [...previous, newSheet]);

//       alert("Sheet added successfully!");
//     }

//     closeForm();
//   }

//   // Close form
//   function closeForm() {
//     setShowForm(false);
//     setEditingId(null);
//     setName("");
//     setUrl("");
//   }

//   // Delete sheet
//   function deleteSheet(id) {
//     const confirmed = window.confirm(
//       "Are you sure you want to delete this sheet?"
//     );

//     if (!confirmed) return;

//     setSheets((previous) =>
//       previous.filter((sheet) => sheet.id !== id)
//     );
//   }

//   // Open sheet in new browser tab
//   function viewSheet(sheetUrl) {
//     if (!isValidSheetUrl(sheetUrl)) {
//       alert("This spreadsheet link is invalid.");
//       return;
//     }

//     window.open(
//       sheetUrl,
//       "_blank",
//       "noopener,noreferrer"
//     );
//   }

//   return (
//     <div className="sheets-container">

//       {/* Header */}
//       <div className="sheets-header">
//         <div>
//           <h2>My Sheets</h2>
//           <p>
//             Manage your Google Sheets and Excel files
//           </p>
//         </div>

//         <button
//           className="add-sheet-btn"
//           onClick={openAddForm}
//         >
//           + Add Sheet
//         </button>
//       </div>

//       {/* Add / Edit Form */}
//       {showForm && (
//         <form
//           className="sheet-form"
//           onSubmit={handleSubmit}
//         >
//           <h3>
//             {editingId !== null
//               ? "Edit Sheet"
//               : "Add New Sheet"}
//           </h3>

//           <label>Sheet Name</label>

//           <input
//             type="text"
//             placeholder="Enter sheet name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             required
//           />

//           <label>Google Sheets / Excel Link</label>

//           <input
//             type="url"
//             placeholder="Paste your spreadsheet link"
//             value={url}
//             onChange={(e) => setUrl(e.target.value)}
//             required
//           />

//           <div className="form-actions">
//             <button type="submit">
//               {editingId !== null
//                 ? "Update Sheet"
//                 : "Save Sheet"}
//             </button>

//             <button
//               type="button"
//               onClick={closeForm}
//             >
//               Cancel
//             </button>
//           </div>
//         </form>
//       )}

//       {/* Saved Sheets */}
//       <div className="sheets-list">

//         {sheets.length === 0 ? (
//           <div className="empty-sheets">
//             <div className="empty-icon">▤</div>

//             <h3>No Sheets Added Yet</h3>

//             <p>
//               Click Add Sheet to save your first spreadsheet.
//             </p>
//           </div>
//         ) : (
//           sheets.map((sheet) => (
//             <div
//               className="sheet-card"
//               key={sheet.id}
//             >
//               <div className="sheet-icon">
//                 ▤
//               </div>

//               <div className="sheet-info">
//                 <h3>{sheet.name}</h3>

//                 <p>
//                   {getSheetType(sheet.url)}
//                 </p>
//               </div>

//               <div className="sheet-actions">

//                 <button
//                   className="view-sheet"
//                   title="Open Sheet"
//                   onClick={() => viewSheet(sheet.url)}
//                 >
//                   View ↗
//                 </button>

//                 <button
//                   className="edit-sheet"
//                   title="Edit Sheet"
//                   onClick={() => editSheet(sheet)}
//                 >
//                   ✎
//                 </button>

//                 <button
//                   className="delete-sheet"
//                   title="Delete Sheet"
//                   onClick={() => deleteSheet(sheet.id)}
//                 >
//                   🗑
//                 </button>

//               </div>
//             </div>
//           ))
//         )}

//       </div>
//     </div>
//   );
// }

// export default Sheets;



//DB backend saving


import { useEffect, useState } from "react";
import {
  getSheets,
  createSheet,
  updateSheet,
  deleteSheet as deleteSheetApi,
} from "../services/sheetService";

function getSheetType(url) {
  try {
    const host = new URL(url).hostname.toLowerCase();

    if (
      host === "docs.google.com" ||
      host === "sheets.google.com"
    ) {
      return "Google Sheets";
    }

    return "Excel Online";
  } catch {
    return "Spreadsheet";
  }
}

function isValidSheetUrl(value) {
  try {
    const parsed = new URL(value.trim());

    if (parsed.protocol !== "https:") return false;

    const host = parsed.hostname.toLowerCase();

    return (
      host === "docs.google.com" ||
      host === "sheets.google.com" ||
      host === "excel.office.com" ||
      host === "office.live.com" ||
      host === "onedrive.live.com" ||
      host === "1drv.ms" ||
      host.endsWith(".sharepoint.com")
    );
  } catch {
    return false;
  }
}

function Sheets() {
  const [sheets, setSheets] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadSheets();
  }, []);

  async function loadSheets() {
    try {
      setLoading(true);
      setError("");
      const data = await getSheets();
      setSheets(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load sheets:", err);
      setError("Could not load sheets. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function openAddForm() {
    setEditingId(null);
    setName("");
    setUrl("");
    setError("");
    setShowForm(true);
  }

  function editSheet(sheet) {
    setEditingId(sheet.id);
    setName(sheet.name || "");
    setUrl(sheet.url || "");
    setError("");
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingId(null);
    setName("");
    setUrl("");
    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim()) {
      setError("Please enter a sheet name.");
      return;
    }

    if (!isValidSheetUrl(url)) {
      setError("Please enter a valid Google Sheets or Excel Online link.");
      return;
    }

    const sheetData = {
      name: name.trim(),
      url: new URL(url.trim()).href,
      type: getSheetType(url),
    };

    try {
      setSaving(true);
      setError("");

      if (editingId !== null) {
        await updateSheet(editingId, sheetData);
      } else {
        await createSheet(sheetData);
      }

      await loadSheets();
      closeForm();
    } catch (err) {
      console.error("Failed to save sheet:", err);
      setError("Could not save the sheet. Please check the backend logs.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this sheet?")) {
      return;
    }

    try {
      setError("");
      await deleteSheetApi(id);
      await loadSheets();
    } catch (err) {
      console.error("Failed to delete sheet:", err);
      setError("Could not delete the sheet.");
    }
  }

  function viewSheet(sheetUrl) {
    if (!isValidSheetUrl(sheetUrl)) {
      setError("This spreadsheet link is invalid.");
      return;
    }

    window.open(sheetUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="sheets-container">
      <div className="sheets-header">
        <div>
          <h2>My Sheets</h2>
          <p>Manage your Google Sheets and Excel files</p>
        </div>

        <button
          className="add-sheet-btn"
          onClick={openAddForm}
          type="button"
        >
          + Add Sheet
        </button>
      </div>

      {error && (
        <div className="sheets-error">
          {error}
        </div>
      )}

      {showForm && (
        <form className="sheet-form" onSubmit={handleSubmit}>
          <h3>
            {editingId !== null ? "Edit Sheet" : "Add New Sheet"}
          </h3>

          <label>Sheet Name</label>
          <input
            type="text"
            placeholder="Enter sheet name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Google Sheets / Excel Link</label>
          <input
            type="url"
            placeholder="Paste your spreadsheet link"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
          />

          <div className="form-actions">
            <button type="submit" disabled={saving}>
              {saving
                ? "Saving..."
                : editingId !== null
                  ? "Update Sheet"
                  : "Save Sheet"}
            </button>

            <button type="button" onClick={closeForm}>
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="sheets-list">
        {loading ? (
          <p>Loading sheets...</p>
        ) : sheets.length === 0 ? (
          <div className="empty-sheets">
            <div className="empty-icon">▤</div>
            <h3>No Sheets Added Yet</h3>
            <p>Click Add Sheet to save your first spreadsheet.</p>
          </div>
        ) : (
          sheets.map((sheet) => (
            <div className="sheet-card" key={sheet.id}>
              <div className="sheet-icon">▤</div>

              <div className="sheet-info">
                <h3>{sheet.name}</h3>
                <p>{sheet.type || getSheetType(sheet.url)}</p>
              </div>

              <div className="sheet-actions">
                <button
                  className="view-sheet"
                  type="button"
                  onClick={() => viewSheet(sheet.url)}
                >
                  View ↗
                </button>

                <button
                  className="edit-sheet"
                  type="button"
                  onClick={() => editSheet(sheet)}
                >
                  ✎
                </button>

                <button
                  className="delete-sheet"
                  type="button"
                  onClick={() => handleDelete(sheet.id)}
                >
                  🗑
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Sheets;
