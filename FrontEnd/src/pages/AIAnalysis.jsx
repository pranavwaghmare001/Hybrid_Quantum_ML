import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function AIAnalysis() {
  const location = useLocation();
  const navigate = useNavigate();
  const scanId = location.state?.scanId;
  const scanUrl = location.state?.scanUrl;
  const scanType = location.state?.scanType || "X-Ray";
  if (!scanUrl) {
  return (
    <div className="analysis-page">

      <div className="analysis-header">
        <span>Q-MED AI</span>

        <h1>AI + Quantum ML Analysis</h1>

        <p>
          Select a medical scan before starting the AI analysis.
        </p>
      </div>

      <div className="no-scan-card">

        <div className="no-scan-icon">
          ◉
        </div>

        <h2>No Medical Scan Selected</h2>

        <p>
          Please upload a medical scan from the Medical Scans section
          before starting the analysis.
        </p>

        <button
          className="result-btn"
          onClick={() => navigate("/medical-scans")}
        >
          Go to Medical Scans
        </button>

      </div>

    </div>
  );
}
  const patientName = location.state?.patientName || "";
  const patientId = location.state?.patientId || "";
  const patientAge = location.state?.patientAge || "";
  const patientGender = location.state?.patientGender || "";
  const [currentStep, setCurrentStep] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [completed, setCompleted] = useState(false);
  const riskScore = 64;
  const cnnScore = 61;
  const quantumScore = 67;
  const imageFeatureScore = 72;
  const modelAgreement = 64;
  const saveAnalysisResult = () => {
  if (!scanId) {
    return;
  }

  try {
    const savedScans = JSON.parse(
      localStorage.getItem("medicalScans") || "[]"
    );

    const updatedScans = savedScans.map((scan) => {
      if (scan.id !== scanId) {
        return scan;
      }

      return {
        ...scan,
        status: "Analyzed",
        risk: `${riskScore}%`,
        cnnScore: `${cnnScore}%`,
        quantumScore: `${quantumScore}%`,
      };
    });

    localStorage.setItem(
      "medicalScans",
      JSON.stringify(updatedScans)
    );
  } catch (error) {
    console.error(
      "Unable to save analysis result:",
      error
    );
  }
};
  console.log("Scan URL:", scanUrl);
  console.log("Scan Type:", scanType);

  const steps = [
    {
      title: "Image Preparation",
      description: "Medical scan preprocessing completed.",
    },
    {
      title: "CNN Feature Extraction",
      description: "Important image features are being extracted.",
    },
    {
      title: "Quantum ML Analysis",
      description:
        "Quantum machine learning model is analyzing the extracted features.",
    },
    {
      title: "Risk Prediction",
      description: "Generating AI-assisted risk assessment.",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep((previousStep) => {
        if (previousStep < steps.length - 1) {
          return previousStep + 1;
        }

        setCompleted(true);
        saveAnalysisResult();
        clearInterval(timer);
        return previousStep;
      });
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="analysis-page">

      <div className="analysis-header">
        <span>Q-MED AI</span>

        <h1>AI + Quantum ML Analysis</h1>

        <p>
          Analyzing the uploaded medical scan using the hybrid AI workflow.
        </p>
      </div>

      {scanUrl && (
        <div className="analysis-scan-preview">

          <div>
            <span>UPLOADED MEDICAL SCAN</span>
            <h3>{scanType}</h3>
          </div>

          <img
            src={scanUrl}
            alt={`${scanType} Medical Scan`}
          />
        </div>
      )}
      <div className="analysis-card">

        {steps.map((step, index) => {

          const isCompleted = completed || index < currentStep;
          const isActive = !completed && index === currentStep;

          return (
            <div
              className={`analysis-step ${
                isCompleted ? "completed" : ""
              } ${isActive ? "active" : ""}`}
              key={step.title}
            >

              <div className="step-icon">
                {isCompleted ? "✓" : isActive ? "◉" : "○"}
              </div>

              <div>
                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </div>

            </div>
          );
        })}

      </div>

      {!completed ? (
        <div className="analysis-loading">

          <div className="loader"></div>

          <h2>Analysis in Progress...</h2>

          <p>
            Q-MED AI is processing the medical scan.
          </p>

          <div className="progress-text">
            Step {currentStep + 1} of {steps.length}
          </div>

        </div>
      ) : (
        <div className="analysis-complete">

          <div className="success-icon">
            ✓
          </div>

          <h2>Analysis Process Completed</h2>

          <p>
            The hybrid AI + Quantum ML workflow has completed successfully.
          </p>

          <button
            className="result-btn"
            onClick={() => setShowResult(true)}
          >
            View Risk Assessment
          </button>

        </div>
      )}

      <div className="medical-disclaimer">

        {showResult && (
          <div className="risk-result-card">
                <div className="result-header">
                    <span>AI-ASSISTED RISK ASSESSMENT</span>
                    <h2>Medical Scan Analysis Result</h2>
                    <p>
                         Hybrid CNN + Quantum ML analysis summary
                    </p>
                </div>

                <div className="risk-level">
                  <div className="risk-circle">
                    <div className="risk-ring">
                      <div className="risk-ring-inner">
                        <strong>{riskScore}%</strong>
                        <span>Risk Score</span>
                      </div>
                    </div>
                    <div className="risk-level-text">
                      <strong>MODERATE RISK</strong>
                      <span>AI-assisted assessment</span>
                    </div>
                  </div>
                  <div className="risk-score">
                    <h3>Risk Assessment</h3>
                    <div className="risk-score-row">
                      <span>Overall Risk</span>
                      <strong>{riskScore}%</strong>
                    </div>
                    <div className="risk-score-row">
                      <span>CNN Contribution</span>
                      <strong>{cnnScore}%</strong>
                    </div>
                    <div className="risk-score-row">
                      <span>Quantum ML Contribution</span>
                      <strong>{quantumScore}%</strong>
                    </div>
                    <p>
                      Combined hybrid model assessment
                    </p>
                  </div>
                </div>

                <div className="model-results">
                  <div className="model-box">
                    <span>CNN Analysis</span>
                    <strong>{cnnScore}%</strong>
                  <div className="model-progress">
                    <div
                      className="model-progress-fill cnn-progress"
                      style={{ width: `${cnnScore}%` }}
                    ></div>
                  </div>
                  <p>Feature-based assessment</p>
                </div>
  
                <div className="model-box">
                  <span>Quantum ML Analysis</span>
                  <strong>{quantumScore}%</strong>
                  <div className="model-progress">
                    <div
                      className="model-progress-fill quantum-progress"
                      style={{ width: `${quantumScore}%` }}
                    ></div>
                  </div>
                  <p>Quantum-enhanced assessment</p>
                </div>
  
                <div className="model-box">
                  <span>Combined Assessment</span>
                  <strong>{riskScore}%</strong>
                  <div className="model-progress">
                    <div
                      className="model-progress-fill combined-progress"
                      style={{ width: `${riskScore}%` }}
                    ></div>
                  </div>
                  <p>Hybrid model output</p>
                </div>
          </div>

                <div className="xai-section">

  <div className="xai-header">
    <div>
      <span>EXPLAINABLE AI</span>
      <h3>Why This Result?</h3>
    </div>

    <div className="xai-badge">
      AI INSIGHT
    </div>
  </div>

  <p className="xai-description">
    The following factors contributed to the hybrid AI + Quantum ML
    risk assessment.
  </p>

  <div className="xai-factors">

    <div className="xai-factor">

      <div className="xai-factor-top">
        <span>Image Feature Pattern</span>
        <strong>{imageFeatureScore}%</strong>
      </div>

      <div className="xai-progress">
        <div
          className="xai-progress-fill"
          style={{ width: `${imageFeatureScore}%` }}
        ></div>
      </div>

    </div>


    <div className="xai-factor">

      <div className="xai-factor-top">
        <span>CNN Feature Confidence</span>
        <strong>{cnnScore}%</strong>
      </div>

      <div className="xai-progress">
        <div
          className="xai-progress-fill"
          style={{ width: `${cnnScore}%` }}
        ></div>
      </div>

    </div>


    <div className="xai-factor">

      <div className="xai-factor-top">
        <span>Quantum ML Signal</span>
        <strong>{quantumScore}%</strong>
      </div>

      <div className="xai-progress">
        <div
          className="xai-progress-fill"
          style={{ width: `${quantumScore}%` }}
        ></div>
      </div>

    </div>


    <div className="xai-factor">

      <div className="xai-factor-top">
        <span>Model Agreement</span>
        <strong>{modelAgreement}%</strong>
      </div>

      <div className="xai-progress">
        <div
          className="xai-progress-fill"
          style={{ width: `${modelAgreement}%` }}
        ></div>
      </div>

    </div>

  </div>


  <div className="xai-interpretation">

    <div className="interpretation-icon">
      i
    </div>

    <div>
      <strong>AI Interpretation</strong>

      <p>
        The hybrid model identified patterns in the uploaded scan
        that contributed to a moderate-risk assessment. These
        insights are provided to assist the doctor during clinical
        review.
      </p>
    </div>

  </div>

</div>

                <div className="recommendation-box">

                    <h3>Doctor Support Recommendation</h3>

                    <p>
                        The system has identified a moderate-risk pattern in this
                        prototype analysis. Further clinical evaluation and review
                        by a qualified medical professional is recommended.
                    </p>

                </div>

                <div className="result-actions">

                    <button
                      className="report-btn"
                      onClick={() =>
                        navigate("/medical-report", {
                          state: {
                            scanUrl: scanUrl,
                            scanType: scanType,
                            patientName: patientName,
                            patientId: patientId,
                            patientAge: patientAge,
                            patientGender: patientGender,
                            riskScore: riskScore,
                            cnnScore: cnnScore,
                            quantumScore: quantumScore,
                          },
                        })
                      }
                    >
                      Generate Report
                    </button>

                    <button
                        className="back-btn"
                        onClick={() => setShowResult(false)}
                    >
                        Back to Analysis
                    </button>

                </div>

            </div>
        )}

        <strong>Clinical Decision Support</strong>

        <p>
          This prototype demonstrates an AI-assisted workflow intended to
          support medical professionals. It is not a medical diagnosis or a
          replacement for professional clinical judgment.
        </p>

      </div>

    </div>
  );
}

export default AIAnalysis;