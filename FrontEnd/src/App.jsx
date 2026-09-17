import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import DoctorLogin from "./pages/DoctorLogin";
import DoctorDashboard from "./pages/DoctorDashboard";
import AIAnalysis from "./pages/AIAnalysis";
import MedicalReport from "./pages/MedicalReport";
import Patients from "./pages/Patients";
import MedicalScans from "./pages/MedicalScans";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import DashboardLayout from "./pages/DashboardLayout";
import "./App.css";

function HomePage() {
  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">✦</span>
          <span>Q-MED</span>
          <span className="logo-ai">AI</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#technology">Technology</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About</a>
        </div>

        <Link to="/login" className="login-btn">
          Doctor Login
        </Link>
      </nav>


      {/* Hero Section */}
      <section className="hero" id="home">

        <div className="hero-content">

          <div className="badge">
            ✦ HYBRID AI + QUANTUM TECHNOLOGY
          </div>

          <h1>
            Intelligent Healthcare
            <br />
            <span>Powered by AI + Quantum ML</span>
          </h1>

          <p>
            A next-generation medical imaging platform designed to
            assist doctors with early disease risk assessment using
            Classical AI and Quantum Machine Learning.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Get Started →
            </button>

            <button className="secondary-btn">
              Explore Technology
            </button>
          </div>

          <div className="trust-row">
            <div>
              <strong>AI</strong>
              <span>Deep Learning</span>
            </div>

            <div>
              <strong>QML</strong>
              <span>Quantum Analysis</span>
            </div>

            <div>
              <strong>24/7</strong>
              <span>Cloud Processing</span>
            </div>
          </div>

        </div>


        {/* Quantum Visualization */}
        <div className="hero-visual">

          <div className="quantum-card">

            <div className="orbital orbital-one"></div>
            <div className="orbital orbital-two"></div>
            <div className="orbital orbital-three"></div>

            <div className="quantum-core">
              <div className="core-symbol">Q</div>
              <div className="core-text">QML</div>
            </div>

            <div className="node node-one"></div>
            <div className="node node-two"></div>
            <div className="node node-three"></div>
            <div className="node node-four"></div>

          </div>

          <div className="floating-card scan-card">
            <span className="card-icon">◉</span>
            <div>
              <strong>Medical Imaging</strong>
              <small>X-Ray • CT • MRI</small>
            </div>
          </div>

          <div className="floating-card ai-card">
            <span className="card-icon">✦</span>
            <div>
              <strong>Hybrid Analysis</strong>
              <small>CNN + Quantum ML</small>
            </div>
          </div>

        </div>

      </section>


      {/* Technology Section */}
      <section className="technology" id="technology">

        <div className="section-heading">
          <span>OUR TECHNOLOGY</span>

          <h2>
            Combining Classical AI
            <br />
            with <span>Quantum Intelligence</span>
          </h2>

          <p>
            Our hybrid approach combines powerful deep learning
            with Quantum Machine Learning to analyze medical images
            and provide an early risk assessment for doctors.
          </p>
        </div>


        <div className="tech-grid">

          <div className="tech-card">
            <div className="tech-icon">◎</div>
            <h3>Medical Imaging</h3>
            <p>
              Upload X-Ray, CT or MRI scans for automated analysis.
            </p>
          </div>

          <div className="tech-card">
            <div className="tech-icon">AI</div>
            <h3>Classical AI</h3>
            <p>
              CNN models extract meaningful features from medical
              images.
            </p>
          </div>

          <div className="tech-card quantum-tech">
            <div className="tech-icon">Q</div>
            <h3>Quantum ML</h3>
            <p>
              Selected features are processed using Quantum Machine
              Learning.
            </p>
          </div>

          <div className="tech-card">
            <div className="tech-icon">✓</div>
            <h3>Risk Assessment</h3>
            <p>
              Generate an easy-to-understand risk assessment to
              support doctors.
            </p>
          </div>

        </div>

      </section>


      {/* How it works */}
      <section className="workflow" id="how-it-works">

        <div className="section-heading">
          <span>HOW IT WORKS</span>

          <h2>
            From Medical Scan to
            <br />
            <span>Intelligent Risk Assessment</span>
          </h2>
        </div>

        <div className="steps">

          <div className="step">
            <div className="step-number">01</div>
            <h3>Upload Scan</h3>
            <p>
              Doctor uploads an X-Ray, CT or MRI scan.
            </p>
          </div>

          <div className="step-line"></div>

          <div className="step">
            <div className="step-number">02</div>
            <h3>AI Processing</h3>
            <p>
              Image preprocessing and CNN feature extraction.
            </p>
          </div>

          <div className="step-line"></div>

          <div className="step">
            <div className="step-number">03</div>
            <h3>Quantum Analysis</h3>
            <p>
              Selected features are analyzed using Quantum ML.
            </p>
          </div>

          <div className="step-line"></div>

          <div className="step">
            <div className="step-number">04</div>
            <h3>Risk Result</h3>
            <p>
              Generate an early risk assessment for doctor review.
            </p>
          </div>

        </div>

      </section>


      {/* Disclaimer */}
      <section className="disclaimer" id="about">
        <div className="disclaimer-icon">!</div>

        <div>
          <strong>Clinical Decision Support</strong>

          <p>
            Q-MED AI is designed to assist healthcare professionals
            and does not replace professional medical diagnosis or
            clinical decision-making.
          </p>
        </div>
      </section>


      {/* Footer */}
      <footer>
        <div className="logo">
          <span className="logo-icon">✦</span>
          <span>Q-MED</span>
          <span className="logo-ai">AI</span>
        </div>

        <p>
          Hybrid Quantum Machine Learning Platform for Early Disease Detection
        </p>

        <span>
          SIH 2026 • Team Hello World
        </span>
      </footer>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

  {/* Home */}
  <Route
    path="/"
    element={<HomePage />}
  />

  {/* Login */}
  <Route
    path="/login"
    element={<DoctorLogin />}
  />


  {/* Shared Dashboard Layout */}
  <Route element={<DashboardLayout />}>

    <Route
      path="/dashboard"
      element={<DoctorDashboard />}
    />

    <Route
      path="/patients"
      element={<Patients />}
    />

    <Route
      path="/medical-scans"
      element={<MedicalScans />}
    />

    <Route
      path="/ai-analysis"
      element={<AIAnalysis />}
    />

    <Route
      path="/reports"
      element={<Reports />}
    />

    <Route
      path="/settings"
      element={<Settings />}
    />

  </Route>


  {/* Standalone Medical Report */}
  <Route
    path="/medical-report"
    element={<MedicalReport />}
  />

</Routes>
    </BrowserRouter>
  );
}

export default App;