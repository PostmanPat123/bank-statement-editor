import { useState } from "react";
import FileUpload from "../components/FileUpload";
import FileList from "../components/FileList";

export default function Dashboard() {
  const [refresh, setRefresh] = useState(false);

  const handleUploadSuccess = () => {
    console.log("File uploaded! Refreshing file list...");
    setRefresh((prev) => !prev); // Toggle state to re-fetch file list
  };

  return (
    <div>
      <h1 className="text-2xl font-bold">Bank Statement Editor</h1>
      <FileUpload onUploadSuccess={handleUploadSuccess} />
      <FileList refresh={refresh} />
    </div>
  );
}
