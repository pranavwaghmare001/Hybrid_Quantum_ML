import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Reports() {
  const navigate = useNavigate();

  const [reports, setReports] = useState([]);

  useEffect(() => {
    try {
      const savedScans = JSON.parse(
        localStorage.getItem("medicalScans") || "[]"
      );

      const analyzedReports = savedScans
        .filter((scan) => scan.status === "Analyzed")
        .map((scan, index) => ({
          id:
            scan.reportId ||
            `R${String(index + 1).padStart(3, "0")}`,

          patient: scan.patient || "Unknown Patient",

          patientId: scan.patientId || "--",

          patientAge: scan.patientAge || "--",

          patientGender: scan.patientGender || "--",

          scanType: scan.type || "--",

          riskScore: scan.risk || "--",

          cnnScore: scan.cnnScore || "--",

          quantumScore: scan.quantumScore || "--",

          date: scan.date || "--",

          status: "Generated",

          // IMPORTANT:
          // Use the actual uploaded scan
          scanUrl: scan.scanUrl || null,
        }));

      setReports(analyzedReports);

    } catch (error) {
      console.error("Unable to load reports:", error);
      setReports([]);
    }
  }, []);

  const handleViewReport = (report) => {
    navigate("/medical-report", {
      state: {
        scanUrl: report.scanUrl,
        scanType: report.scanType,

        patientName: report.patient,
        patientId: report.patientId,
        patientAge: report.patientAge,
        patientGender: report.patientGender,

        riskScore:
          parseInt(
            String(report.riskScore).replace("%", ""),
            10
          ) || 0,

        cnnScore:
          parseInt(
            String(report.cnnScore).replace("%", ""),
            10
          ) || 0,

        quantumScore:
          parseInt(
            String(report.quantumScore).replace("%", ""),
            10
          ) || 0,
      },
    });
  };

  return (
    <div className="reports-page">

      {/* Header */}

      <div className="reports-header">

        <div>
          <span>MEDICAL REPORTS</span>

          <h1>Reports</h1>

          <p>
            View and manage generated medical analysis reports.
          </p>
        </div>

      </div>


      {/* Reports Table */}

      <div className="reports-card">

        <div className="report-table-header">
          <span>Report ID</span>
          <span>Patient</span>
          <span>Scan Type</span>
          <span>Risk Score</span>
          <span>Date</span>
          <span>Status</span>
          <span>Action</span>
        </div>


        {reports.length > 0 ? (

          reports.map((report) => (

            <div
              className="report-row"
              key={report.id}
            >

              <span>
                {report.id}
              </span>

              <span>
                {report.patient}
              </span>

              <span>
                {report.scanType}
              </span>

              <span className="report-risk">
                {report.riskScore}
              </span>

              <span>
                {report.date}
              </span>

              <span className="report-status">
                {report.status}
              </span>

              <button
                className="view-report-btn"
                onClick={() =>
                  handleViewReport(report)
                }
              >
                View Report
              </button>

            </div>

          ))

        ) : (

          <div className="reports-empty">

            <div className="reports-empty-icon">
              ▤
            </div>

            <h3>
              No Reports Available
            </h3>

            <p>
              Complete an AI analysis and generate a
              report to see it here.
            </p>

            <button
              className="go-analysis-btn"
              onClick={() =>
                navigate("/medical-scans")
              }
            >
              Go to Medical Scans
            </button>

          </div>

        )}

      </div>

    </div>
  );
}

export default Reports;