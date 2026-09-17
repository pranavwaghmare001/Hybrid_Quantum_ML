import { useEffect, useState } from "react";

function Patients() {
  const [showForm, setShowForm] = useState(false);
  const [editingPatientId, setEditingPatientId] = useState(null);
  const [viewingPatient, setViewingPatient] = useState(null);

  /* =========================
     LOAD PATIENTS
  ========================= */

  const [patients, setPatients] = useState(() => {
    const savedPatients = localStorage.getItem("patients");

    if (savedPatients) {
      try {
        const parsedPatients = JSON.parse(savedPatients);

        if (Array.isArray(parsedPatients)) {
          return parsedPatients;
        }
      } catch {
        console.error("Unable to load patients.");
      }
    }

    return [
      {
        id: "P001",
        name: "Rahul Sharma",
        age: "45",
        gender: "Male",
        scanType: "X-Ray",
        status: "Pending",
      },
    ];
  });


  /* =========================
     LOAD MEDICAL SCANS
  ========================= */

  const [medicalScans, setMedicalScans] = useState(() => {
    const savedScans = localStorage.getItem("medicalScans");

    if (savedScans) {
      try {
        const parsedScans = JSON.parse(savedScans);

        if (Array.isArray(parsedScans)) {
          return parsedScans;
        }
      } catch {
        console.error("Unable to load medical scans.");
      }
    }

    return [];
  });


  /* =========================
     FORM STATES
  ========================= */

  const [patientName, setPatientName] = useState("");
  const [patientId, setPatientId] = useState("");
  const [patientAge, setPatientAge] = useState("");
  const [patientGender, setPatientGender] = useState("");
  const [patientScan, setPatientScan] = useState("");


  /* =========================
     SYNCHRONIZE PATIENT STATUS
  ========================= */

  useEffect(() => {
    const updatedPatients = patients.map((patient) => {

      const hasAnalyzedScan = medicalScans.some(
        (scan) =>
          scan.patientId === patient.id &&
          scan.status === "Analyzed"
      );

      return {
        ...patient,
        status: hasAnalyzedScan
          ? "Analyzed"
          : "Pending",
      };
    });


    const changed =
      JSON.stringify(updatedPatients) !==
      JSON.stringify(patients);


    if (changed) {
      setPatients(updatedPatients);

      localStorage.setItem(
        "patients",
        JSON.stringify(updatedPatients)
      );
    }

  }, [medicalScans]);


  /* =========================
     RESET FORM
  ========================= */

  const resetForm = () => {
    setPatientName("");
    setPatientId("");
    setPatientAge("");
    setPatientGender("");
    setPatientScan("");
    setEditingPatientId(null);
    setShowForm(false);
  };


  /* =========================
     ADD / UPDATE PATIENT
  ========================= */

  const savePatient = (e) => {
    e.preventDefault();


    /* EDIT EXISTING PATIENT */

    if (editingPatientId) {

      const updatedPatients = patients.map(
        (patient) => {

          if (patient.id === editingPatientId) {

            return {
              ...patient,
              id: patientId,
              name: patientName,
              age: patientAge,
              gender: patientGender,
              scanType: patientScan,
            };
          }

          return patient;
        }
      );


      /* Update scan records if
         Patient ID or name changed */

      if (editingPatientId !== patientId) {

        const updatedScans = medicalScans.map(
          (scan) => {

            if (scan.patientId === editingPatientId) {

              return {
                ...scan,
                patientId: patientId,
                patient: patientName,
                patientAge: patientAge,
                patientGender: patientGender,
              };
            }

            return scan;
          }
        );


        setMedicalScans(updatedScans);

        localStorage.setItem(
          "medicalScans",
          JSON.stringify(updatedScans)
        );
      }


      setPatients(updatedPatients);

      localStorage.setItem(
        "patients",
        JSON.stringify(updatedPatients)
      );

      resetForm();

      return;
    }


    /* =========================
       CHECK DUPLICATE ID
    ========================= */

    const duplicatePatient = patients.find(
      (patient) => patient.id === patientId
    );


    if (duplicatePatient) {

      alert(
        "A patient with this Patient ID already exists."
      );

      return;
    }


    /* =========================
       ADD NEW PATIENT
    ========================= */

    const newPatient = {
      id: patientId,
      name: patientName,
      age: patientAge,
      gender: patientGender,
      scanType: patientScan,
      status: "Pending",
    };


    const updatedPatients = [
      ...patients,
      newPatient,
    ];


    setPatients(updatedPatients);

    localStorage.setItem(
      "patients",
      JSON.stringify(updatedPatients)
    );


    resetForm();
  };


  /* =========================
     EDIT PATIENT
  ========================= */

  const handleEdit = (patient) => {

    setEditingPatientId(patient.id);

    setPatientName(patient.name || "");
    setPatientId(patient.id || "");
    setPatientAge(patient.age || "");
    setPatientGender(patient.gender || "");
    setPatientScan(patient.scanType || "");

    setShowForm(true);
    setViewingPatient(null);
  };


  /* =========================
     DELETE PATIENT
  ========================= */

  const handleDelete = (patientIdToDelete) => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this patient?"
    );


    if (!confirmed) {
      return;
    }


    const updatedPatients = patients.filter(
      (patient) =>
        patient.id !== patientIdToDelete
    );


    setPatients(updatedPatients);

    localStorage.setItem(
      "patients",
      JSON.stringify(updatedPatients)
    );


    if (
      viewingPatient &&
      viewingPatient.id === patientIdToDelete
    ) {

      setViewingPatient(null);
    }
  };


  /* =========================
     VIEW PATIENT
  ========================= */

  const handleView = (patient) => {

    /* Get latest status */

    const hasAnalyzedScan = medicalScans.some(
      (scan) =>
        scan.patientId === patient.id &&
        scan.status === "Analyzed"
    );


    const updatedPatient = {
      ...patient,
      status: hasAnalyzedScan
        ? "Analyzed"
        : "Pending",
    };


    setViewingPatient(updatedPatient);
    setShowForm(false);
  };


  return (
    <div className="patients-page">


      {/* =========================
          HEADER
      ========================= */}

      <div className="patients-header">

        <div>

          <span>
            PATIENT MANAGEMENT
          </span>


          <h1>
            Patients
          </h1>


          <p>
            View and manage patient records.
          </p>

        </div>


        <button
          className="add-patient-btn"
          onClick={() => {

            resetForm();

            setShowForm(true);

          }}
        >
          + Add Patient
        </button>

      </div>


      {/* =========================
          ADD / EDIT FORM
      ========================= */}

      {showForm && (

        <div className="add-patient-card">


          <div className="add-patient-title">

            <span>

              {editingPatientId
                ? "UPDATE PATIENT"
                : "NEW PATIENT"}

            </span>


            <h2>

              {editingPatientId
                ? "Edit Patient"
                : "Add Patient"}

            </h2>

          </div>


          <form onSubmit={savePatient}>

            <div className="patient-form-grid">


              {/* Patient Name */}

              <div className="patient-field">

                <label>
                  Patient Name
                </label>


                <input
                  type="text"
                  placeholder="Enter patient name"
                  value={patientName}
                  onChange={(e) =>
                    setPatientName(
                      e.target.value
                    )
                  }
                  required
                />

              </div>


              {/* Patient ID */}

              <div className="patient-field">

                <label>
                  Patient ID
                </label>


                <input
                  type="text"
                  placeholder="Enter patient ID"
                  value={patientId}
                  onChange={(e) =>
                    setPatientId(
                      e.target.value
                    )
                  }
                  required
                />

              </div>


              {/* Age */}

              <div className="patient-field">

                <label>
                  Age
                </label>


                <input
                  type="number"
                  placeholder="Enter age"
                  value={patientAge}
                  onChange={(e) =>
                    setPatientAge(
                      e.target.value
                    )
                  }
                  required
                />

              </div>


              {/* Gender */}

              <div className="patient-field">

                <label>
                  Gender
                </label>


                <select
                  value={patientGender}
                  onChange={(e) =>
                    setPatientGender(
                      e.target.value
                    )
                  }
                  required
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


              {/* Scan Type */}

              <div className="patient-field">

                <label>
                  Scan Type
                </label>


                <select
                  value={patientScan}
                  onChange={(e) =>
                    setPatientScan(
                      e.target.value
                    )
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

            </div>


            {/* Buttons */}

            <div className="patient-form-actions">

              <button
                type="button"
                className="cancel-patient-btn"
                onClick={resetForm}
              >
                Cancel
              </button>


              <button
                type="submit"
                className="save-patient-btn"
              >
                {editingPatientId
                  ? "Update Patient"
                  : "Save Patient"}
              </button>

            </div>

          </form>

        </div>
      )}


      {/* =========================
          VIEW PATIENT DETAILS
      ========================= */}

      {viewingPatient && (

        <div className="patient-details-card">


          <div className="patient-details-header">

            <div>

              <span>
                PATIENT DETAILS
              </span>


              <h2>
                {viewingPatient.name}
              </h2>

            </div>


            <button
              className="close-details-btn"
              onClick={() =>
                setViewingPatient(null)
              }
            >
              ×
            </button>

          </div>


          <div className="patient-details-grid">


            <div>

              <span>
                Patient ID
              </span>

              <strong>
                {viewingPatient.id}
              </strong>

            </div>


            <div>

              <span>
                Age
              </span>

              <strong>
                {viewingPatient.age}
              </strong>

            </div>


            <div>

              <span>
                Gender
              </span>

              <strong>
                {viewingPatient.gender}
              </strong>

            </div>


            <div>

              <span>
                Scan Type
              </span>

              <strong>
                {viewingPatient.scanType}
              </strong>

            </div>


            <div>

              <span>
                Status
              </span>

              <strong>
                {viewingPatient.status}
              </strong>

            </div>

          </div>

        </div>
      )}


      {/* =========================
          PATIENT TABLE
      ========================= */}

      <div className="patients-card">


        <div className="patient-table-header">

          <span>
            Patient ID
          </span>


          <span>
            Patient Name
          </span>


          <span>
            Age
          </span>


          <span>
            Gender
          </span>


          <span>
            Scan Type
          </span>


          <span>
            Status
          </span>


          <span>
            Actions
          </span>

        </div>


        {patients.length > 0 ? (

          patients.map((patient) => {


            const hasAnalyzedScan =
              medicalScans.some(
                (scan) =>
                  scan.patientId === patient.id &&
                  scan.status === "Analyzed"
              );


            const patientStatus =
              hasAnalyzedScan
                ? "Analyzed"
                : "Pending";


            return (

              <div
                className="patient-row"
                key={patient.id}
              >


                <span>
                  {patient.id}
                </span>


                <span>
                  {patient.name}
                </span>


                <span>
                  {patient.age}
                </span>


                <span>
                  {patient.gender}
                </span>


                <span>
                  {patient.scanType || "--"}
                </span>


                <span className="status-badge">

                  {patientStatus}

                </span>


                {/* Actions */}

                <span className="patient-actions">


                  <button
                    className="patient-view-btn"
                    onClick={() =>
                      handleView(patient)
                    }
                  >
                    View
                  </button>


                  <button
                    className="patient-edit-btn"
                    onClick={() =>
                      handleEdit(patient)
                    }
                  >
                    Edit
                  </button>


                  <button
                    className="patient-delete-btn"
                    onClick={() =>
                      handleDelete(patient.id)
                    }
                  >
                    Delete
                  </button>


                </span>


              </div>

            );

          })

        ) : (

          <div className="patients-empty">

            No patient records available.

          </div>

        )}

      </div>


    </div>
  );
}

export default Patients;