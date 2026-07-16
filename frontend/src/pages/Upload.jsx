import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import {
  FaCloudUploadAlt,
  FaFileCode,
  FaSearch,
} from "react-icons/fa";

import MainLayout from "../layouts/MainLayout";
import { uploadFile, getProjectFiles } from "../services/file";

function Upload() {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [selectedFile, setSelectedFile] = useState(null);
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadFiles();
  }, []);

  const loadFiles = async () => {
    try {
      const response = await getProjectFiles(projectId);
      setFiles(response.data.files || []);
    } catch (error) {
      console.error(error);
      toast.error("Unable to load uploaded files.");
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      toast.error("Please select a Python file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    setUploading(true);

    try {
      await uploadFile(projectId, formData);

      toast.success("File uploaded successfully!");

      setSelectedFile(null);

      loadFiles();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Upload failed."
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <MainLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}

        <div className="mb-8">
          <h1 className="text-4xl font-bold">
            Upload Python File
          </h1>

          <p className="text-gray-500 mt-2">
            Upload your Python source code and let AI analyze it.
          </p>
        </div>

        {/* Upload Card */}

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">

          <label
            className="border-2 border-dashed border-blue-400 rounded-2xl p-12 flex flex-col items-center justify-center cursor-pointer hover:bg-blue-50 transition duration-300"
          >

            <input
              type="file"
              accept=".py"
              hidden
              onChange={(e) =>
                setSelectedFile(e.target.files[0])
              }
            />

            <FaCloudUploadAlt
              size={70}
              className="text-blue-600 mb-5"
            />

            <h2 className="text-2xl font-semibold">
              Click to Choose Python File
            </h2>

            <p className="text-gray-500 mt-3">
              Drag & Drop your file here
            </p>

            <p className="text-gray-400 text-sm mt-2">
              Only .py files are supported
            </p>

          </label>

          {selectedFile && (

            <div className="mt-6 bg-green-50 border border-green-300 rounded-xl p-5">

              <div className="flex items-center gap-3">

                <FaFileCode
                  size={30}
                  className="text-green-600"
                />

                <div>

                  <p className="font-semibold text-green-700">
                    Selected File
                  </p>

                  <p className="text-gray-700">
                    {selectedFile.name}
                  </p>

                </div>

              </div>

            </div>

          )}

          <div className="mt-6">

            <button
              onClick={handleUpload}
              disabled={uploading}
              className={`px-8 py-3 rounded-lg text-white font-semibold transition shadow-lg ${
                uploading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {uploading ? "Uploading..." : "Upload File"}
            </button>

          </div>

        </div>

        {/* Uploaded Files */}

        <div className="bg-white rounded-2xl shadow-lg p-8">

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-2xl font-bold">
              Uploaded Files
            </h2>

            <FaSearch
              size={22}
              className="text-gray-500"
            />

          </div>

          {files.length === 0 ? (

            <div className="text-center py-10 text-gray-500">
              No files uploaded yet.
            </div>

          ) : (

            <table className="w-full border-collapse overflow-hidden rounded-xl">

              <thead>

                <tr className="bg-blue-600 text-white">

                  <th className="p-4 text-left">
                    ID
                  </th>

                  <th className="p-4 text-left">
                    Filename
                  </th>

                  <th className="p-4 text-left">
                    Uploaded At
                  </th>

                  <th className="p-4 text-center">
                    Action
                  </th>

                </tr>

              </thead>

              <tbody>

                {files.map((file) => (

                  <tr
                    key={file.id}
                    className="border-b hover:bg-gray-50 transition"
                  >

                    <td className="p-4">
                      {file.id}
                    </td>

                    <td className="p-4 font-medium">
                      {file.filename}
                    </td>

                    <td className="p-4">
                      {file.uploaded_at}
                    </td>

                    <td className="p-4 text-center">

                      <button
                        onClick={() =>
                          navigate(`/review/${file.id}`)
                        }
                        className="bg-green-600 hover:bg-green-700 transition text-white px-5 py-2 rounded-lg shadow"
                      >
                        Review
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          )}

        </div>

      </motion.div>
    </MainLayout>
  );
}

export default Upload;