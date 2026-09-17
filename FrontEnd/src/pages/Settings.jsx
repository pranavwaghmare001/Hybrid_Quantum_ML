import { useState } from "react";

function Settings() {
  const savedDoctor = JSON.parse(
    localStorage.getItem("doctor") || "{}"
  );

  const savedPreferences = JSON.parse(
    localStorage.getItem("qmedSettings") || "{}"
  );

  const [doctorName, setDoctorName] = useState(
    savedDoctor.name || ""
  );

  const [doctorEmail, setDoctorEmail] = useState(
    savedDoctor.email || ""
  );

  const [doctorDepartment, setDoctorDepartment] = useState(
    savedDoctor.department || ""
  );

  const [notifications, setNotifications] = useState(
    savedPreferences.notifications ?? true
  );

  const [autoSave, setAutoSave] = useState(
    savedPreferences.autoSave ?? true
  );

  const [message, setMessage] = useState("");

  const saveSettings = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "doctor",
      JSON.stringify({
        name: doctorName,
        email: doctorEmail,
        department: doctorDepartment,
      })
    );

    localStorage.setItem(
      "qmedSettings",
      JSON.stringify({
        notifications: notifications,
        autoSave: autoSave,
      })
    );

    setMessage("Settings saved successfully.");

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  return (
    <div className="settings-page">

      {/* Header */}

      <div className="settings-header">

        <span>ACCOUNT SETTINGS</span>

        <h1>Settings</h1>

        <p>
          Manage your doctor profile and application preferences.
        </p>

      </div>


      <form
        className="settings-container"
        onSubmit={saveSettings}
      >

        {/* Profile */}

        <div className="settings-card">

          <div className="settings-card-header">

            <span>PROFILE</span>

            <h2>
              Doctor Information
            </h2>

          </div>


          <div className="settings-grid">

            <div className="settings-field">

              <label>
                Doctor Name
              </label>

              <input
                type="text"
                value={doctorName}
                onChange={(e) =>
                  setDoctorName(e.target.value)
                }
                required
              />

            </div>


            <div className="settings-field">

              <label>
                Doctor Email
              </label>

              <input
                type="email"
                value={doctorEmail}
                onChange={(e) =>
                  setDoctorEmail(e.target.value)
                }
                required
              />

            </div>


            <div className="settings-field">

              <label>
                Department
              </label>

              <select
                value={doctorDepartment}
                onChange={(e) =>
                  setDoctorDepartment(e.target.value)
                }
                required
              >

                <option value="">
                  Select Department
                </option>

                <option value="Radiology">
                  Radiology
                </option>

                <option value="Cardiology">
                  Cardiology
                </option>

                <option value="Neurology">
                  Neurology
                </option>

                <option value="Oncology">
                  Oncology
                </option>

                <option value="General Medicine">
                  General Medicine
                </option>

              </select>

            </div>

          </div>

        </div>


        {/* Application Preferences */}

        <div className="settings-card">

          <div className="settings-card-header">

            <span>APPLICATION</span>

            <h2>
              Preferences
            </h2>

          </div>


          <div className="setting-option">

            <div>

              <strong>
                Notifications
              </strong>

              <p>
                Receive notifications about analysis results.
              </p>

            </div>


            <label className="switch">

              <input
                type="checkbox"
                checked={notifications}
                onChange={() =>
                  setNotifications(!notifications)
                }
              />

              <span className="slider"></span>

            </label>

          </div>


          <div className="setting-option">

            <div>

              <strong>
                Auto-save Reports
              </strong>

              <p>
                Automatically save generated medical reports.
              </p>

            </div>


            <label className="switch">

              <input
                type="checkbox"
                checked={autoSave}
                onChange={() =>
                  setAutoSave(!autoSave)
                }
              />

              <span className="slider"></span>

            </label>

          </div>

        </div>


        {/* Save */}

        <div className="settings-save-area">

          {message && (
            <div className="settings-success-message">
              ✓ {message}
            </div>
          )}

          <button
            type="submit"
            className="save-settings-btn"
          >
            Save Changes
          </button>

        </div>

      </form>

    </div>
  );
}

export default Settings;