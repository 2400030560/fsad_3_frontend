// src/pages/student/AssessmentQuiz.jsx
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import StudentNav from "../../components/student/StudentNav";
import { assessments } from "../../data/mockData";
import { useAssessment } from "../../context/AssessmentContext";

export default function AssessmentQuiz() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { submitResult } = useAssessment();

  const assessment = assessments.find((a) => a.id === id);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  if (!assessment) {
    return (
      <div className="page-wrapper">
        <StudentNav />
        <main className="main-content">
          <div className="empty-state">
            <div className="empty-icon">❌</div>
            <p>Assessment not found.</p>
          </div>
        </main>
      </div>
    );
  }

  const questions = assessment.questions;
  const question = questions[current];
  const progress = ((current) / questions.length) * 100;

  const handleNext = () => {
    if (selected === null) return;
    const newAnswers = [...answers, selected];

    if (current < questions.length - 1) {
      setAnswers(newAnswers);
      setCurrent(current + 1);
      setSelected(null);
    } else {
      // Calculate trait counts
      const traitCounts = {};
      newAnswers.forEach((trait) => {
        traitCounts[trait] = (traitCounts[trait] || 0) + 1;
      });
      submitResult(assessment.id, traitCounts);
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="page-wrapper">
        <StudentNav />
        <main className="main-content">
          <div className="quiz-complete">
            <div className="complete-icon">🎉</div>
            <h2>Assessment Complete!</h2>
            <p>Your results have been saved. Check your personalized career recommendations.</p>
            <div className="complete-actions">
              <button className="btn-primary" onClick={() => navigate("/results")}>
                View My Results →
              </button>
              <button className="btn-secondary" onClick={() => navigate("/assessments")}>
                Back to Assessments
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <StudentNav />
      <main className="main-content">
        <div className="quiz-container">
          <div className="quiz-header">
            <h2>{assessment.title}</h2>
            <span className="question-count">
              Question {current + 1} of {questions.length}
            </span>
          </div>

          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>

          <div className="quiz-card">
            <h3 className="question-text">{question.text}</h3>
            <div className="options-list">
              {question.options.map((opt, idx) => (
                <button
                  key={idx}
                  className={`option-btn ${selected === opt.trait ? "selected" : ""}`}
                  onClick={() => setSelected(opt.trait)}
                >
                  <span className="option-letter">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {opt.label}
                </button>
              ))}
            </div>
            <button
              className={`btn-primary btn-full next-btn ${selected === null ? "disabled" : ""}`}
              onClick={handleNext}
              disabled={selected === null}
            >
              {current === questions.length - 1 ? "Submit Assessment ✓" : "Next Question →"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
