// import { useEffect, useState } from "react";
// import axios from "axios";
// import { Eye, Pencil } from "lucide-react";

// const API_URL = "http://localhost:7000/api/files"; // API route

// export default function FileList({ refresh }) {
//   const [files, setFiles] = useState([]);

//   // Fetch files function
//   const fetchFiles = async () => {
//     try {
//       const res = await axios.get(API_URL);
//       if (Array.isArray(res.data.files) && res.data.files.length > 0) {
//         setFiles(res.data.files);
//         localStorage.setItem("uploadedFiles", JSON.stringify(res.data.files)); // ✅ Store in localStorage
//       } else {
//         setFiles([]);
//       }
//     } catch (error) {
//       console.error("Error fetching files:", error.message);
//       setFiles([]);
//     }
//   };

//   useEffect(() => {
//     // Load from localStorage first
//     const storedFiles = JSON.parse(localStorage.getItem("uploadedFiles")) || [];
//     setFiles(storedFiles);

//     fetchFiles();
//   }, [refresh]); // ✅ Re-fetch files whenever "refresh" changes

//   return (
//     <div className="p-4 max-w-4xl mx-auto">
//       <h2 className="text-xl font-bold mb-4">📂 Uploaded Files</h2>

//       {files.length === 0 ? (
//         <p className="text-gray-500">No files uploaded yet.</p>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="min-w-full bg-white border border-gray-300 rounded-lg">
//             <thead>
//               <tr className="bg-gray-200 text-left">
//                 <th className="p-3 border">File Name</th>
//                 <th className="p-3 border text-center">View</th>
//                 <th className="p-3 border text-center">Edit</th>
//               </tr>
//             </thead>
//             <tbody>
//               {files.map((file) => (
//                 <tr key={file._id} className="border-b hover:bg-gray-100">
//                   <td className="p-3 border">{file.fileName}</td>
                  
//                   <td className="p-3 border text-center">
//                     <button
//                       className="text-blue-600 hover:text-blue-800"
//                       onClick={() => window.open(`http://localhost:7000/uploads/${file.fileName}`, "_blank")}
//                     >
//                       <Eye size={20} />
//                     </button>
//                   </td>

//                   <td className="p-3 border text-center">
//                     <button
//                       className="text-green-600 hover:text-green-800"
//                       onClick={() => console.log(`Edit ${file.fileName}`)}
//                     >
//                       <Pencil size={20} />
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import axios from "axios";
import { Eye, Pencil } from "lucide-react";

const API_URL = "http://localhost:7000/api/files"; // API route

export default function FileList() {
  const [files, setFiles] = useState([]);

  useEffect(() => {
    const fetchFiles = async () => {
      try {
        const res = await axios.get(API_URL);

        if (Array.isArray(res.data.files) && res.data.files.length > 0) {
          setFiles(res.data.files);
          localStorage.setItem("uploadedFiles", JSON.stringify(res.data.files)); // ✅ Store in localStorage
        } else {
          setFiles([]);
        }
      } catch (error) {
        console.error("Error fetching files:", error.message);
        setFiles([]);
      }
    };

    // Load from localStorage first
    const storedFiles = JSON.parse(localStorage.getItem("uploadedFiles")) || [];
    setFiles(storedFiles);

    fetchFiles();
  }, []);

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h2 className="text-xl font-bold mb-4">📂 Uploaded Files</h2>

      {files.length === 0 ? (
        <p className="text-gray-500">No files uploaded yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-300 rounded-lg">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="p-3 border">File Name</th>
                <th className="p-3 border text-center">View</th>
                <th className="p-3 border text-center">Edit</th>
              </tr>
            </thead>
            <tbody>
              {files.map((file) => (
                <tr key={file._id} className="border-b hover:bg-gray-100">
                  <td className="p-3 border">{file.fileName}</td>
                  
                  <td className="p-3 border text-center">
                    <button
                      className="text-blue-600 hover:text-blue-800"
                      onClick={() => window.open(`http://localhost:7000/uploads/${file.fileName}`, "_blank")}
                    >
                      <Eye size={20} />
                    </button>
                  </td>

                  <td className="p-3 border text-center">
                    <button
                      className="text-green-600 hover:text-green-800"
                      onClick={() => console.log(`Edit ${file.fileName}`)}
                    >
                      <Pencil size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
