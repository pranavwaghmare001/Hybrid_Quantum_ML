import { useState } from "react";
import { useNavigate } from "react-router-dom";

function MedicalScans() {
  const navigate = useNavigate();

  const [showForm, setShowForm] = useState(false);

  const [patients] = useState(() => {
    try {
      const savedPatients = JSON.parse(
        localStorage.getItem("patients") || "[]"
      );

      return Array.isArray(savedPatients)
        ? savedPatients
        : [];
    } catch {
      return [];
    }
  });

  const [scans, setScans] = useState(() => {
    try {
      const savedScans = JSON.parse(
        localStorage.getItem("medicalScans") || "[]"
      );

      return Array.isArray(savedScans)
        ? savedScans
        : [];
    } catch {
      return [];
    }
  });

  const [selectedPatientId, setSelectedPatientId] = useState("");
  const [scanType, setScanType] = useState("");
  const [scanFile, setScanFile] = useState(null);

  const selectedPatient = patients.find(
    (patient) => patient.id === selectedPatientId
  );


  /* =========================
     READ FILE AS DATA URL
  ========================= */

  const readFileAsDataURL = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);

      reader.readAsDataURL(file);
    });
  };


  /* =========================
     UPLOAD SCAN
  ========================= */

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!selectedPatient || !scanType || !scanFile) {
      alert(
        "Please select a patient, scan type and scan file."
      );
      return;
    }

    try {
      const scanDataUrl =
        await readFileAsDataURL(scanFile);

      const newScan = {
        id: `S${String(scans.length + 1).padStart(3, "0")}`,

        patient: selectedPatient.name,

        patientId: selectedPatient.id,

        patientAge: selectedPatient.age,

        patientGender: selectedPatient.gender,

        type: scanType,

        date: new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),

        status: "Uploaded",

        risk: "--",

        cnnScore: "--",

        quantumScore: "--",

        fileName: scanFile.name,

        scanUrl: scanDataUrl,
      };

      const updatedScans = [
        ...scans,
        newScan,
      ];

      setScans(updatedScans);

      localStorage.setItem(
        "medicalScans",
        JSON.stringify(updatedScans)
      );

      setSelectedPatientId("");
      setScanType("");
      setScanFile(null);
      setShowForm(false);

    } catch (error) {
      console.error("Scan upload failed:", error);

      alert(
        "Unable to read the selected scan."
      );
    }
  };


  /* =========================
     START ANALYSIS
  ========================= */

  const handleAnalyze = (scan) => {
    navigate("/ai-analysis", {
      state: {
        scanId: scan.id,
        scanUrl: scan.scanUrl,
        scanType: scan.type,
        patientName: scan.patient,
        patientId: scan.patientId,
        patientAge: scan.patientAge,
        patientGender: scan.patientGender,
      },
    });
  };


  return (
    <div className="scans-page">

      {/* Header */}

      <div className="scans-header">

        <div>

          <span>MEDICAL IMAGING</span>

          <h1>
            Medical Scans
          </h1>

          <p>
            View uploaded medical scans and their analysis status.
          </p>

        </div>


        <button
          className="upload-scan-btn"
          onClick={() => setShowForm(true)}
        >
          + Upload Scan
        </button>

      </div>


      {/* Upload Form */}

      {showForm && (

        <div className="upload-scan-card">

          <div className="upload-scan-title">

            <span>
              NEW MEDICAL SCAN
            </span>

            <h2>
              Upload Scan
            </h2>

          </div>


          <form onSubmit={handleUpload}>

            <div className="scan-form-grid">

              {/* Patient */}

              <div className="scan-field">

                <label>
                  Patient
                </label>

                <select
                  value={selectedPatientId}
                  onChange={(e) =>
                    setSelectedPatientId(
                      e.target.value
                    )
                  }
                  required
                >

                  <option value="">
                    Select Patient
                  </option>

                  {patients.map((patient) => (

                    <option
                      key={patient.id}
                      value={patient.id}
                    >
                      {patient.id} - {patient.name}
                    </option>

                  ))}

                </select>

                {patients.length === 0 && (

                  <span className="selected-file">
                    No patients available. Add a patient first.
                  </span>

                )}

              </div>


              {/* Scan Type */}

              <div className="scan-field">

                <label>
                  Scan Type
                </label>

                <select
                  value={scanType}
                  onChange={(e) =>
                    setScanType(e.target.value)
                  }
                  required
                >

                  <option value="">
                    Select Scan Type
                  </option>

                  <option value="X-Ray">
                    X-Ray
                  </option>

                  <option value="CT">
                    CT
                  </option>

                  <option value="MRI">
                    MRI
                  </option>

                </select>

              </div>


              {/* File */}

              <div className="scan-field scan-file-field">

                <label>
                  Medical Scan File
                </label>

                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.dcm"
                  onChange={(e) =>
                    setScanFile(
                      e.target.files[0]
                    )
                  }
                  required
                />

                {scanFile && (

                  <span className="selected-file">
                    Selected: {scanFile.name}
                  </span>

                )}

              </div>

            </div>


            <div className="scan-form-actions">

              <button
                type="button"
                className="cancel-scan-btn"
                onClick={() =>
                  setShowForm(false)
                }
              >
                Cancel
              </button>


              <button
                type="submit"
                className="save-scan-btn"
                disabled={patients.length === 0}
              >
                Upload Scan
              </button>

            </div>

          </form>

        </div>

      )}


      {/* Scan Table */}

      <div className="scans-card">

        <div className="scan-table-header">

          <span>
            Scan ID
          </span>

          <span>
            Patient
          </span>

          <span>
            Scan Type
          </span>

          <span>
            Date
          </span>

          <span>
            Status
          </span>

          <span>
            Risk Score
          </span>

          <span>
            Action
          </span>

        </div>


        {scans.length > 0 ? (

          scans.map((scan) => (

            <div
              className="scan-row"
              key={scan.id}
            >

              <span>
                {scan.id}
              </span>

              <span>
                {scan.patient}
              </span>

              <span>
                {scan.type}
              </span>

              <span>
                {scan.date}
              </span>

              <span className="scan-status">
                {scan.status}
              </span>

              <span className="scan-risk">
                {scan.risk || "--"}
              </span>


              <span>

                {scan.status === "Uploaded" ? (

                  <button
                    className="analyze-scan-btn"
                    onClick={() =>
                      handleAnalyze(scan)
                    }
                  >
                    Analyze
                  </button>

                ) : (

                  <span className="scan-completed-text">
                    Completed
                  </span>

                )}

              </span>

            </div>

          ))

        ) : (

          <div
            style={{
              padding: "40px",
              textAlign: "center",
              color: "#718096",
            }}
          >
            No medical scans available.
          </div>

        )}

      </div>

    </div>
  );
}

export default MedicalScans;