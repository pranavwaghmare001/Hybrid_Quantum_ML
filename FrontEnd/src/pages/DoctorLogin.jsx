import { Link, useNavigate } from "react-router-dom";

function DoctorLogin() {
  const navigate = useNavigate();
  return (
    <div className="login-page">

      {/* Left Section */}
      <div className="login-info">

        <div className="login-logo">
          <span>✦</span> Q-MED <b>AI</b>
        </div>

        <div className="login-message">
          <div className="small-label">
            HYBRID AI + QUANTUM TECHNOLOGY
          </div>

          <h1>
            Smarter Insights.
            <br />
            <span>Better Decisions.</span>
          </h1>

          <p>
            Securely access the Q-MED AI platform and use
            intelligent medical image analysis to support
            clinical decision-making.
          </p>
        </div>

        <div className="login-features">
          <div>
            <span>✓</span>
            AI-powered image analysis
          </div>

          <div>
            <span>✓</span>
            Hybrid Quantum ML processing
          </div>

          <div>
            <span>✓</span>
            Secure medical data management
          </div>
        </div>

      </div>


      {/* Right Section */}
      <div className="login-form-section">

        <div className="login-card">

          <Link to="/" className="back-home">
            ← Back to Home
          </Link>

          <div className="form-heading">
            <h2>Doctor Login</h2>

            <p>
              Sign in to access your medical AI dashboard.
            </p>
          </div>


          <form
  onSubmit={(e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const doctorName = formData.get("doctorName");
    const doctorEmail = formData.get("doctorEmail");
    const doctorDepartment = formData.get("department");
    const password = formData.get("password");

    if (!doctorName || !doctorEmail || !doctorDepartment || !password) {
      alert("Please fill in all login details.");
      return;
    }

    if (password.length < 6) {
      alert("Password must contain at least 6 characters.");
      return;
    }

    localStorage.setItem(
      "doctor",
      JSON.stringify({
        name: doctorName,
        email: doctorEmail,
        department: doctorDepartment,
      })
    );

    navigate("/dashboard", {
      state: {
        doctorName: doctorName,
        doctorEmail: doctorEmail,
        doctorDepartment: doctorDepartment,
      },
    });
  }}
>
            <div className="input-group">
              <label>Doctor Name</label>
              <input
                type="text"
                name="doctorName"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="input-group">
              <label>Doctor Email</label>
              <input
                type="email"
                name="doctorEmail"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="input-group">
              <label>Department</label>

              <select name="department" required>
                <option value="">Select Department</option>
                <option value="Radiology">Radiology</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Neurology">Neurology</option>
                <option value="Oncology">Oncology</option>
                <option value="General Medicine">General Medicine</option>
              </select>
            </div>


            <div className="input-group">
              <div className="password-label">
                <label>Password</label>

                <a href="#forgot">
                  Forgot password?
                </a>
              </div>

              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                required
              />
            </div>


            <div className="remember">
              <label>
                <input type="checkbox" />
                Remember me
              </label>
            </div>


            <button
              type="submit"
              className="login-submit"
            >
              Sign In →
            </button>

          </form>


          <div className="security-note">
            <span>🔒</span>

            <p>
              Your medical information is protected with
              secure access controls.
            </p>
          </div>

          <p className="demo-note">
            SIH 2026 Prototype • Doctor Access
          </p>

        </div>

      </div>

    </div>
  );
}

export default DoctorLogin;