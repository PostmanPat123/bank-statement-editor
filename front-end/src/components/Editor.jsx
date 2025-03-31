import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";

const API_URL = "http://localhost:7000/api/edit"; // Backend API for PDF editing

export default function EditPDF() {
  const { id } = useParams(); // Get file ID from URL
  const [pdfUrl, setPdfUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [edits, setEdits] = useState([]); // Store text changes

  useEffect(() => {
    const fetchPdf = async () => {
      try {
        const res = await axios.get(`${API_URL}/${id}`, {
          responseType: "blob", // ✅ Get binary PDF file
        });

        const pdfBlob = new Blob([res.data], { type: "application/pdf" });
        setPdfUrl(URL.createObjectURL(pdfBlob));
      } catch (error) {
        toast.error("Failed to load PDF ❌");
      } finally {
        setLoading(false);
      }
    };

    fetchPdf();
  }, [id]);

  const handleEdit = async () => {
    if (!Array.isArray(edits) || edits.length === 0) {
      toast.error("❌ No edits provided!");
      return;
    }
  
    try {
      console.log("📡 Sending edit request:", { edits });
  
      const res = await axios.put(`${API_URL}/${id}`, { edits });
  
      toast.success("✅ PDF edited successfully");
      console.log("✅ Server response:", res.data);
    } catch (error) {
      console.error("❌ Edit failed:", error.response?.data || error.message);
      toast.error("❌ Failed to edit PDF");
    }
  };

  const handleTextChange = (index, field, value) => {
    const updatedEdits = [...edits];
    updatedEdits[index] = { ...updatedEdits[index], [field]: value };
    setEdits(updatedEdits);
  };

  if (loading) return <p>Loading PDF...</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Editing: {id}</h2>

      {/* ✅ Display PDF in Viewer */}
      {pdfUrl ? (
        <iframe src={pdfUrl} width="100%" height="500px" className="border rounded-lg"></iframe>
      ) : (
        <p className="text-red-500">Failed to load PDF.</p>
      )}

      {/* ✅ Edit Fields */}
      <div className="mt-4">
        {edits.map((edit, index) => (
          <div key={index} className="mb-2">
            <input
              type="number"
              placeholder="Page Number"
              value={edit.page || ""}
              onChange={(e) => handleTextChange(index, "page", e.target.value)}
              className="border px-2 py-1 mr-2"
            />
            <input
              type="text"
              placeholder="Old Text"
              value={edit.oldText || ""}
              onChange={(e) => handleTextChange(index, "oldText", e.target.value)}
              className="border px-2 py-1 mr-2"
            />
            <input
              type="text"
              placeholder="New Text"
              value={edit.newText || ""}
              onChange={(e) => handleTextChange(index, "newText", e.target.value)}
              className="border px-2 py-1"
            />
          </div>
        ))}
        <button
          onClick={() => setEdits([...edits, { page: "", oldText: "", newText: "" }])}
          className="bg-blue-500 text-white px-4 py-2 rounded mt-2"
        >
          + Add Edit
        </button>
      </div>

      {/* ✅ Save Edits */}
      <button
        onClick={handleEdit}
        className="mt-4 bg-yellow-500 text-white px-4 py-2 rounded"
      >
        Save Edits
      </button>
    </div>
  );
}
