import React, { useState } from "react";
import "./App.css";
import FileUpload from "./components/FileUpload";
import ReportView from "./components/ReportView";

function App() {
  const [reportData, setReportData] = useState(null);

  return (
    <div className="App">
      <header className="App-header">
        <h1>AI Report Generator</h1>
      </header>

      <main style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
        {/* Component لرفع الملفات وإدخال prompt */}
        <FileUpload setReportData={setReportData} />

        {/* Component لعرض التقرير الناتج */}
        <ReportView reportData={reportData} />
      </main>
    </div>
  );
}

export default App;
