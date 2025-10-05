import React, { useState } from "react";
import FileUpload from "../components/FileUpload";
import ReportView from "../components/ReportView";

const Home = () => {
  const [reportData, setReportData] = useState(null);

  return (
    <div>
      <h1>AI Report Generator</h1>
      <FileUpload setReportData={setReportData} />
      <ReportView reportData={reportData} />
    </div>
  );
};

export default Home;
