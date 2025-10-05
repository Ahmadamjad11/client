import React, { useState } from "react";
import axios from "axios";

const FileUpload = ({ setReportData }) => {
  const [file, setFile] = useState(null);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !prompt) return alert("Please select a file and enter prompt");

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      const response = await axios.post("http://localhost:5000/api/files/upload", formData);
      const fileData = response.data.data;

      setReportData({ fileData, prompt });
      setLoading(false);
    } catch (error) {
      console.error(error);
      alert("Error uploading file");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="file"
        accept=".csv, .xls, .xlsx"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <input
        type="text"
        placeholder="Enter your prompt"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />
      <button type="submit">{loading ? "Uploading..." : "Upload & Generate"}</button>
    </form>
  );
};

export default FileUpload;
