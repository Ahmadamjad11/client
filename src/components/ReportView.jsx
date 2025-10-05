import React from "react";

const ReportView = ({ reportData }) => {
  if (!reportData) return <p>No report generated yet.</p>;

  return (
    <div>
      <h2>Generated Report</h2>
      <p><strong>Prompt:</strong> {reportData.prompt}</p>
      <pre>{JSON.stringify(reportData.fileData, null, 2)}</pre>
    </div>
  );
};

export default ReportView;
