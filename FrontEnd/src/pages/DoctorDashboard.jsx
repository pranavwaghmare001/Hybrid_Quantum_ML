import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function getStoredArray(key) {
  try {
    const savedData = JSON.parse(localStorage.getItem(key) || "[]");

    return Array.isArray(savedData) ? savedData : [];
  } catch {
    return [];
  }
}

function DoctorDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const [selectedScan, setSelectedScan] = useState(null);
  const [scanType, setScanType] = useState("X-Ray");

  const [patientName, setPatientName] = useState("");
  const [patientId, setPatientId] = useState("");
  const [patientAge, setPatientAge] = useState("");
  const [patientGender, setPatientGender] = useState("");

  const [validationMessage, setValidationMessage] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  /* =========================
     DOCTOR LOGIN DATA
  ========================= */

  useEffect(() => {
    const savedDoctor = localStorage.getItem("doctor");

    if (!savedDoctor) {
      navigate("/login");
    }
  }, [navigate]);

  const savedDoctor = JSON.parse(
    localStorage.getItem("doctor") || "null"
  );

  const doctorName =
    location.state?.doctorName ||
    savedDoctor?.name ||
    "Dr. Rahul Sharma";

  const doctorEmail =
    location.state?.doctorEmail ||
    savedDoctor?.email ||
    "";

  const doctorDepartment =
    location.state?.doctorDepartment ||
    savedDoctor?.department ||
    "Radiology";


  /* =========================
     LOCAL STORAGE DATA
  ========================= */

  const [patients, setPatients] = useState(() =>
    getStoredArray("patients")
  );

  const [medicalScans, setMedicalScans] = useState(() =>
    getStoredArray("medicalScans")
  );


  /* Refresh data when Dashboard loads */
  useEffect(() => {
    setPatients(getStoredArray("patients"));
    setMedicalScans(getStoredArray("medicalScans"));
  }, []);


  /* =========================
     DASHBOARD STATISTICS
  ========================= */

  const totalPatients = patients.length;

  const totalScans = medicalScans.length;

  const completedAnalysis = medicalScans.filter(
    (scan) => scan.status === "Analyzed"
  ).length;

  const highRiskCases = medicalScans.filter((scan) => {
    const risk = parseInt(
      String(scan.risk || "").replace("%", ""),
      10
    );

    return !isNaN(risk) && risk >= 70;
  }).length;

  const completionPercentage =
    totalScans > 0
      ? Math.round((completedAnalysis / totalScans) * 100)
      : 0;


  /* =========================
     RISK OVERVIEW DATA
  ========================= */

  const analyzedScans = medicalScans.filter(
    (scan) => scan.status === "Analyzed"
  );

  const lowRiskCount = analyzedScans.filter((scan) => {
    const risk = parseInt(
      String(scan.risk || "").replace("%", ""),
      10
    );

    return !isNaN(risk) && risk < 40;
  }).length;

  const moderateRiskCount = analyzedScans.filter((scan) => {
    const risk = parseInt(
      String(scan.risk || "").replace("%", ""),
      10
    );

    return !isNaN(risk) && risk >= 40 && risk < 70;
  }).length;

  const highRiskCount = analyzedScans.filter((scan) => {
    const risk = parseInt(
      String(scan.risk || "").replace("%", ""),
      10
    );

    return !isNaN(risk) && risk >= 70;
  }).length;

  const analyzedTotal =
    lowRiskCount +
    moderateRiskCount +
    highRiskCount;

  const lowRiskPercentage =
    analyzedTotal > 0
      ? Math.round((lowRiskCount / analyzedTotal) * 100)
      : 0;

  const moderateRiskPercentage =
    analyzedTotal > 0
      ? Math.round((moderateRiskCount / analyzedTotal) * 100)
      : 0;

  const highRiskPercentage =
    analyzedTotal > 0
      ? Math.round((highRiskCount / analyzedTotal) * 100)
      : 0;


  /* =========================
     RECENT DATA
  ========================= */

  const recentScans = [...medicalScans]
    .slice(-5)
    .reverse();


  return (
    <div className="dashboard-content-page">

      {/* ============
          <a
            href="/login"
            className="logout"
            onClick={(e) => {
              e.pre=============
          MAIN DASHBOARD
      ========================= */}

      <main className="dashboard-main">


        {/* Doctor Profile Header */}

        <div className="doctor-profile-header">

          <div className="doctor-brand">

            <span>Q-MED AI</span>

            <p>
              AI-Powered Medical Analysis Platform
            </p>

          </div>


          <div className="doctor-profile">

            <div className="doctor-avatar">
              Dr
            </div>

            <div>
              <strong>{doctorName}</strong>
              <span>{doctorDepartment}</span>
            </div>

          </div>

        </div>


        {/* Header */}

        <header className="dashboard-header">

  <div>
    <p className="dashboard-label">
      DOCTOR DASHBOARD
    </p>

    <h1>
      Good morning, {doctorName}
    </h1>

    <p className="dashboard-subtitle">
      Here's an overview of your medical imaging analysis.
    </p>
  </div>


  <div className="notification-wrapper">

    <button
      type="button"
      className="notification-btn"
      onClick={() =>
        setShowNotifications(!showNotifications)
      }
    >
      ♢

      {medicalScans.length > 0 && (
        <span className="notification-count">
          {medicalScans.length > 9
            ? "9+"
            : medicalScans.length}
        </span>
      )}
    </button>


    {showNotifications && (
      <div className="notification-panel">

        <div className="notification-panel-header">
          <div>
            <span>Q-MED AI</span>
            <h3>Notifications</h3>
          </div>

          <button
            type="button"
            className="notification-close"
            onClick={() =>
              setShowNotifications(false)
            }
          >
            ×
          </button>
        </div>


        <div className="notification-list">

          {medicalScans.length > 0 ? (

            [...medicalScans]
              .slice(-5)
              .reverse()
              .map((scan) => (

                <div
                  className="notification-item"
                  key={scan.id}
                >

                  <div className="notification-item-icon">
                    {scan.status === "Analyzed"
                      ? "✓"
                      : "◉"}
                  </div>


                  <div className="notification-item-content">

                    <strong>
                      {scan.status === "Analyzed"
                        ? "AI analysis completed"
                        : "New medical scan uploaded"}
                    </strong>

                    <p>
                      {scan.patient || "Unknown Patient"}
                      {" • "}
                      {scan.type || "Medical Scan"}
                    </p>

                    <small>
                      {scan.date || "Recently"}
                    </small>

                  </div>

                </div>

              ))

          ) : (

            <div className="empty-notifications">

              <div className="empty-notification-icon">
                ♢
              </div>

              <strong>
                No notifications
              </strong>

              <p>
                New scan and analysis updates will appear here.
              </p>

            </div>

          )}

        </div>

      </div>
    )}

  </div>

</header>


        {/* =========================
            STATISTICS
        ========================= */}

        <section className="stats-grid">


          {/* Total Patients */}

          <div className="stat-card">

            <div className="stat-icon blue">
              ♙
            </div>

            <div>

              <span>
                Total Patients
              </span>

              <strong>
                {totalPatients}
              </strong>

              <small>
                Stored patient records
              </small>

            </div>

          </div>


          {/* Total Scans */}

          <div className="stat-card">

            <div className="stat-icon purple">
              ◉
            </div>

            <div>

              <span>
                Total Scans
              </span>

              <strong>
                {totalScans}
              </strong>

              <small>
                Uploaded medical scans
              </small>

            </div>

          </div>


          {/* High Risk Cases */}

          <div className="stat-card">

            <div className="stat-icon red">
              !
            </div>

            <div>

              <span>
                High Risk Cases
              </span>

              <strong>
                {highRiskCases}
              </strong>

              <small>
                Stored risk score ≥ 70%
              </small>

            </div>

          </div>


          {/* Completed Analysis */}

          <div className="stat-card">

            <div className="stat-icon green">
              ✓
            </div>

            <div>

              <span>
                Completed Analysis
              </span>

              <strong>
                {completedAnalysis}
              </strong>

              <small>
                {completionPercentage}% of scans analyzed
              </small>

            </div>

          </div>

        </section>


        {/* =========================
            MAIN CONTENT GRID
        ========================= */}

        <section className="dashboard-grid">


          {/* Patient Information */}

          <div className="patient-form">

            <h3>
              Patient Information
            </h3>


            <div className="patient-input-grid">


              {/* Patient Name */}

              <div className="input-group">

                <label>
                  Patient Name
                </label>

                <input
                  type="text"
                  placeholder="Enter patient name"
                  value={patientName}
                  onChange={(e) => {
                    setPatientName(e.target.value);
                    setValidationMessage("");
                  }}
                />

              </div>


              {/* Patient ID */}

              <div className="input-group">

                <label>
                  Patient ID
                </label>

                <input
                  type="text"
                  placeholder="Enter patient ID"
                  value={patientId}
                  onChange={(e) => {
                    setPatientId(e.target.value);
                    setValidationMessage("");
                  }}
                />

              </div>


              {/* Age */}

              <div className="input-group">

                <label>
                  Age
                </label>

                <input
                  type="number"
                  placeholder="Enter age"
                  value={patientAge}
                  onChange={(e) => {
                    setPatientAge(e.target.value);
                    setValidationMessage("");
                  }}
                />

              </div>


              {/* Gender */}

              <div className="input-group">

                <label>
                  Gender
                </label>

                <select
                  value={patientGender}
                  onChange={(e) => {
                    setPatientGender(e.target.value);
                    setValidationMessage("");
                  }}
                >

                  <option value="">
                    Select Gender
                  </option>

                  <option value="Male">
                    Male
                  </option>

                  <option value="Female">
                    Female
                  </option>

                  <option value="Other">
                    Other
                  </option>

                </select>

              </div>

            </div>

          </div>


          {/* =========================
              UPLOAD CARD
          ========================= */}

          <div className="upload-dashboard-card">

            <div className="card-heading">

              <div>

                <span className="section-tag">
                  NEW ANALYSIS
                </span>

                <h2>
                  Analyze a Medical Scan
                </h2>

                <p>
                  Upload an X-Ray, CT or MRI scan to begin
                  AI + Quantum ML analysis.
                </p>

              </div>


              <div className="upload-symbol">
                ↑
              </div>

            </div>


            {/* Scan Types */}

            <div className="scan-types">


              <button
                type="button"
                className={`scan-type ${
                  scanType === "X-Ray"
                    ? "active"
                    : ""
                }`}
                onClick={() => {
                  setScanType("X-Ray");
                  setValidationMessage("");
                }}
              >
                <strong>X-Ray</strong>
                <small>Medical X-Ray</small>
              </button>


              <button
                type="button"
                className={`scan-type ${
                  scanType === "CT"
                    ? "active"
                    : ""
                }`}
                onClick={() => {
                  setScanType("CT");
                  setValidationMessage("");
                }}
              >
                <strong>CT</strong>
                <small>CT Scan</small>
              </button>


              <button
                type="button"
                className={`scan-type ${
                  scanType === "MRI"
                    ? "active"
                    : ""
                }`}
                onClick={() => {
                  setScanType("MRI");
                  setValidationMessage("");
                }}
              >
                <strong>MRI</strong>
                <small>MRI Scan</small>
              </button>

            </div>


            {/* Upload Area */}

            <div className="upload-area">


              <input
                type="file"
                id="scan-upload"
                accept=".jpg,.jpeg,.png,.dcm"
                style={{ display: "none" }}
                onChange={(e) => {

                  const file =
                    e.target.files[0];

                  if (file) {

                    setSelectedScan(
                      URL.createObjectURL(file)
                    );

                    setValidationMessage("");

                  }

                }}
              />


              <div className="upload-icon">
                ↑
              </div>


              <h3>
                Upload Medical Scan
              </h3>


              <p>
                Drag & drop your scan here or browse your computer
              </p>


              <label
                htmlFor="scan-upload"
                className="browse-btn"
              >
                Browse Scan
              </label>


              <small>
                Supported formats: JPG, PNG, DICOM
              </small>


              {selectedScan && (

                <div className="scan-preview">

                  <h4>
                    Selected Scan
                  </h4>


                  <img
                    src={selectedScan}
                    alt="Medical Scan Preview"
                  />


                  {/* Validation Message */}

                  {validationMessage && (
                    <div className="validation-message">
                      ⚠ {validationMessage}
                    </div>
                  )}


                  {/* Analyze Button */}

                  <button
                    type="button"
                    className="analyze-btn"
                    onClick={() => {

                      if (
                        !patientName ||
                        !patientId ||
                        !patientAge ||
                        !patientGender ||
                        !selectedScan
                      ) {

                        setValidationMessage(
                          "Please complete patient information before starting the analysis."
                        );

                        return;
                      }


                      navigate(
                        "/ai-analysis",
                        {
                          state: {
                            scanUrl:
                              selectedScan,

                            scanType:
                              scanType,

                            patientName:
                              patientName,

                            patientId:
                              patientId,

                            patientAge:
                              patientAge,

                            patientGender:
                              patientGender,
                          },
                        }
                      );

                    }}
                  >
                    Start Analysis
                  </button>

                </div>

              )}

            </div>

          </div>


          {/* =========================
              RISK OVERVIEW
          ========================= */}

          <div className="risk-card">

            <div className="card-title-row">

              <div>

                <span className="section-tag">
                  ANALYTICS
                </span>

                <h2>
                  Risk Overview
                </h2>

              </div>


              <select>

                <option>
                  All Analyzed
                </option>

                <option>
                  This Week
                </option>

                <option>
                  This Month
                </option>

              </select>

            </div>


            <div className="risk-chart">


              <div className="chart-bar low">

                <span>
                  Low
                </span>

                <div
                  style={{
                    height: `${lowRiskPercentage}%`,
                  }}
                ></div>

                <strong>
                  {lowRiskPercentage}%
                </strong>

              </div>


              <div className="chart-bar medium">

                <span>
                  Moderate
                </span>

                <div
                  style={{
                    height: `${moderateRiskPercentage}%`,
                  }}
                ></div>

                <strong>
                  {moderateRiskPercentage}%
                </strong>

              </div>


              <div className="chart-bar high">

                <span>
                  High
                </span>

                <div
                  style={{
                    height: `${highRiskPercentage}%`,
                  }}
                ></div>

                <strong>
                  {highRiskPercentage}%
                </strong>

              </div>

            </div>


            <div className="risk-legend">

              <span>
                <i className="dot low-dot"></i>
                Low Risk
              </span>


              <span>
                <i className="dot medium-dot"></i>
                Moderate
              </span>


              <span>
                <i className="dot high-dot"></i>
                High Risk
              </span>

            </div>

          </div>

        </section>


        {/* =========================
            RECENT ANALYSIS
        ========================= */}

        <section className="recent-section">


          <div className="recent-heading">

            <div>

              <span className="section-tag">
                RECENT ACTIVITY
              </span>

              <h2>
                Recent Scan Analysis
              </h2>

            </div>


            <button
              className="view-all"
              onClick={() =>
                navigate("/medical-scans")
              }
            >
              View All →
            </button>

          </div>


          <div className="table-wrapper">

            <table>

              <thead>

                <tr>

                  <th>
                    Patient
                  </th>

                  <th>
                    Scan Type
                  </th>

                  <th>
                    AI Risk
                  </th>

                  <th>
                    QML Risk
                  </th>

                  <th>
                    Status
                  </th>

                  <th>
                    Date
                  </th>

                </tr>

              </thead>


              <tbody>

                {recentScans.length > 0 ? (

                  recentScans.map((scan) => {

                    const patient =
                      patients.find(
                        (p) =>
                          p.name === scan.patient
                      );

                    const riskValue =
                      parseInt(
                        String(
                          scan.risk || ""
                        ).replace("%", ""),
                        10
                      );

                    let riskClass =
                      "low-status";

                    let riskLabel =
                      "Low Risk";

                    if (
                      !isNaN(riskValue) &&
                      riskValue >= 70
                    ) {
                      riskClass =
                        "high-status";

                      riskLabel =
                        "High Risk";
                    } else if (
                      !isNaN(riskValue) &&
                      riskValue >= 40
                    ) {
                      riskClass =
                        "medium-status";

                      riskLabel =
                        "Moderate";
                    }

                    return (

                      <tr
                        key={scan.id}
                      >

                        <td>

                          <strong>
                            Patient{" "}
                            {patient?.id ||
                              "--"}
                          </strong>

                          <small>
                            {scan.patient ||
                              "Unknown Patient"}
                          </small>

                        </td>


                        <td>

                          <span className="scan-badge">
                            {scan.type ||
                              "--"}
                          </span>

                        </td>


                        <td>

                          <strong>
                            {scan.cnnScore ||
                              scan.risk ||
                              "--"}
                          </strong>

                        </td>


                        <td>

                          <strong>
                            {scan.quantumScore ||
                              "--"}
                          </strong>

                        </td>


                        <td>

                          <span
                            className={`status ${
                              scan.status ===
                              "Analyzed"
                                ? riskClass
                                : "medium-status"
                            }`}
                          >
                            {scan.status ===
                            "Analyzed"
                              ? riskLabel
                              : "Pending"}
                          </span>

                        </td>


                        <td>
                          {scan.date || "--"}
                        </td>

                      </tr>

                    );

                  })

                ) : (

                  <tr>

                    <td
                      colSpan="6"
                      style={{
                        textAlign: "center",
                        padding: "35px",
                        color: "#718096",
                      }}
                    >
                      No medical scan analysis
                      records available yet.
                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </section>


        {/* =========================
            CLINICAL DISCLAIMER
        ========================= */}

        <div className="dashboard-disclaimer">

          <span>
            !
          </span>

          <p>

            <strong>
              Clinical Decision Support:
            </strong>{" "}

            Q-MED AI provides AI-assisted risk assessment
            and does not replace professional medical diagnosis
            or clinical decision-making.

          </p>

        </div>

      </main>

    </div>
  );
}

export default DoctorDashboard;