import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { Eye, Pencil } from "lucide-react"; // View & Edit icons
import { useNavigate } from "react-router-dom"; // Navigation

const API_URL = "http://localhost:7000/api/upload";
const FILES_API_URL = "http://localhost:7000/api/files"; // Fetch uploaded files

export default function FileUpload() {
  const [file, setFile] = useState(null);
  const [files, setFiles] = useState([]); // Store uploaded files
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // ✅ Fetch files from API and localStorage
  useEffect(() => {
    const storedFiles = JSON.parse(localStorage.getItem("uploadedFiles")) || [];
    setFiles(storedFiles);

    const fetchFiles = async () => {
      try {
        const res = await axios.get(FILES_API_URL);
        if (Array.isArray(res.data)) {
          setFiles(res.data);
          localStorage.setItem("uploadedFiles", JSON.stringify(res.data)); // ✅ Store in localStorage
        } else {
          setFiles([]);
        }
      } catch (error) {
        console.error("Error fetching files:", error);
      }
    };
    fetchFiles();
  }, []);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setError("");
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file to upload.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(API_URL, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("File uploaded successfully! ✅");

      const updatedFiles = [...files, res.data];
      setFiles(updatedFiles);
      localStorage.setItem("uploadedFiles", JSON.stringify(updatedFiles)); // ✅ Save to localStorage
      setFile(null); // Reset file input
    } catch (error) {
      setError("Upload failed ❌");
      toast.error("Upload failed ❌");
    }
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <div className="mb-4">
        <input type="file" onChange={handleFileChange} className="mb-2" />
        <button
          onClick={handleUpload}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Upload
        </button>
        {error && <p className="text-red-500 mt-2">{error}</p>}
      </div>

      {/* Uploaded Files Section */}
      <div className="mt-4">
        <h2 className="text-lg font-bold mb-2">Uploaded Files:</h2>

        {files.length === 0 ? (
          <p className="text-gray-500">No files uploaded yet.</p>
        ) : (
          <div className="border rounded-lg p-2 bg-gray-100">
            {files.map((file) => {
              const fileUrl = `http://localhost:7000/uploads/${file.fileName}`;
              return (
                <div
                  key={file._id || file.fileName || Math.random().toString(36).substr(2, 9)}
                  className="border p-3 rounded-lg shadow-md flex justify-between items-center"
                >
                  <span className="text-sm font-semibold">{file.fileName}</span>

                  <div className="flex gap-2">
                    {/* View PDF Button */}
                    <button
                      onClick={() => window.open(fileUrl, "_blank")}
                      className="bg-green-500 text-white px-2 py-1 rounded flex items-center gap-1"
                    >
                      <Eye size={16} /> View
                    </button>

                    {/* Edit PDF Button */}
                    <button
                      onClick={() => navigate(`/edit/${file.fileName}`)}
                      className="bg-yellow-500 text-white px-2 py-1 rounded flex items-center gap-1"
                    >
                      <Pencil size={16} /> Edit
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
