import axios from "axios";

export default function DownloadButton({ fileId }) {
  const handleDownload = async () => {
    try {
      const res = await axios.get(`http://localhost:7000/api/download/${fileId}`, { responseType: "blob" });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "edited_statement.pdf");
      document.body.appendChild(link);
      link.click();
    } catch (error) {
      alert("Download failed");
    }
  };

  return <button className="px-4 py-2 bg-green-600 text-white rounded" onClick={handleDownload}>Download</button>;
}
