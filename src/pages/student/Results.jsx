// src/pages/student/Results.jsx
import React from "react";
import { Link } from "react-router-dom";
import StudentNav from "../../components/student/StudentNav";
import { useAssessment } from "../../context/AssessmentContext";
import { assessments } from "../../data/mockData";

export default function Results() {
  const { results } = useAssessment();

  if (results.length === 0) {
    return (
      <div className="page-wrapper">
        <StudentNav />
        <main className="main-content">
          <div className="page-header">
            <h1>My Results</h1>
          </div>
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No Results Yet</h3>
            <p>Complete an assessment to see your personalized career recommendations.</p>
            <Link to="/assessments" className="btn-primary">
              Take an Assessment
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <StudentNav />
      <main className="main-content">
        <div className="page-header">
          <h1>My Results</h1>
          <p>Your personalized career recommendations based on your assessments</p>
        </div>

        {results.map((result) => {
          const assessment = assessments.find((a) => a.id === result.assessmentId);
          return (
            <div key={result.assessmentId} className="result-block">
              <div className="result-header">
                <span className="result-icon">{assessment?.icon}</span>
                <div>
                  <h2>{assessment?.title}</h2>
                  <span className="result-date">Completed on {result.date}</span>
                </div>
              </div>

              <div className="traits-section">
                <h3>Your Top Traits</h3>
                <div className="trait-chips">
                  {result.traits.map((t) => (
                    <span key={t} className="chip chip-accent chip-lg">{t}</span>
                  ))}
                </div>
              </div>

              <div className="recommendations-section">
                <h3>Recommended Careers</h3>
                {result.recommendedCareers.length === 0 ? (
                  <p>No specific matches found. Explore the career library!</p>
                ) : (
                  <div className="rec-grid">
                    {result.recommendedCareers.map((c) => (
                      <Link
                        key={c.id}
                        to={`/careers/${c.id}`}
                        className="rec-card"
                      >
                        <span className="rec-icon">{c.icon}</span>
                        <div>
                          <strong>{c.title}</strong>
                          <span className="rec-cat">{c.category}</span>
                        </div>
                        <span className="rec-arrow">→</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        <div className="results-cta">
          <Link to="/careers" className="btn-secondary">
            Explore Career Library
          </Link>
          <Link to="/assessments" className="btn-primary">
            Take More Assessments
          </Link>
        </div>
      </main>
    </div>
  );
}
