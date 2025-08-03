import React, { useState, useEffect } from 'react';
import { questionAPI } from '../api';

const QuestionPhase = ({ productId, onComplete }) => {
  const [questions, setQuestions] = useState([]);
  const [currentPhase, setCurrentPhase] = useState(1);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const questionsPerPhase = 3; // 3 questions per phase, 4 phases total

  useEffect(() => {
    fetchQuestions();
  }, [productId]);

  const fetchQuestions = async () => {
    try {
      console.log('🔍 QuestionPhase - Fetching questions for productId:', productId);
      const response = await questionAPI.getQuestionsByProduct();
      console.log('📋 QuestionPhase - Questions loaded:', response.data);
      setQuestions(response.data);
    } catch (error) {
      console.error('❌ QuestionPhase - Error loading questions:', error);
      setError('Failed to load questions. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (questionId, answer) => {
    console.log('✏️ QuestionPhase - Answer changed:', { questionId, answer });
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const getCurrentPhaseQuestions = () => {
    const startIndex = (currentPhase - 1) * questionsPerPhase;
    const endIndex = startIndex + questionsPerPhase;
    return questions.slice(startIndex, endIndex);
  };

  const isPhaseComplete = () => {
    const currentQuestions = getCurrentPhaseQuestions();
    return currentQuestions.every(q => answers[q._id]);
  };

  const handleNext = () => {
    if (currentPhase < 4) {
      setCurrentPhase(prev => prev + 1);
    } else {
      // All phases complete, prepare final data
      const finalAnswers = questions.map(q => ({
        questionId: q._id,
        questionText: q.text,
        answer: answers[q._id] || ''
      }));
      
      console.log('📋 QuestionPhase - Final answers prepared:', finalAnswers);
      onComplete(finalAnswers);
    }
  };

  const handlePrevious = () => {
    if (currentPhase > 1) {
      setCurrentPhase(prev => prev - 1);
    }
  };

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-dark">Loading questions...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
          <button 
            className="btn btn-primary" 
            onClick={fetchQuestions}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const currentQuestions = getCurrentPhaseQuestions();
  const progress = (currentPhase / 4) * 100;
  
  console.log('📊 QuestionPhase - Current state:', {
    totalQuestions: questions.length,
    currentPhase,
    currentQuestionsCount: currentQuestions.length,
    currentQuestions: currentQuestions.map(q => ({ id: q._id, text: q.text, type: q.type }))
  });

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          {/* Enhanced Progress Bar */}
          <div className="mb-5 fade-in-up">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="fw-bold text-white mb-0">
                <i className="fas fa-tasks me-2 text-warning"></i>
                Phase {currentPhase} of 4
              </h4>
              <span className="text-white fw-semibold">{Math.round(progress)}% Complete</span>
            </div>
            <div className="progress shadow-custom" style={{ height: '12px' }}>
              <div 
                className="progress-bar bg-gradient-primary" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Enhanced Questions Card */}
          <div className="card shadow-custom-lg border-0 bg-white bg-opacity-95 backdrop-blur">
            <div className="card-body p-5">
              <div className="d-flex align-items-center mb-4">
                <i className="fas fa-question-circle fa-2x text-primary me-3"></i>
                <h3 className="fw-bold text-dark mb-0">Please answer the following questions:</h3>
              </div>
              
              {currentQuestions.map((question, index) => (
                <div key={question._id} className="mb-5 fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <label className="form-label fw-semibold text-dark mb-3 fs-5">
                    <span className="badge bg-gradient-primary text-white me-2">{index + 1}</span>
                    {question.text}
                  </label>
                  
                  {/* Render different input types based on question type */}
                  {question.type === 'text' && (
                    <textarea
                      className="form-control"
                      rows="3"
                      placeholder="Type your answer here..."
                      value={answers[question._id] || ''}
                      onChange={(e) => handleAnswerChange(question._id, e.target.value)}
                    />
                  )}
                  
                  {question.type === 'radio' && (
                    <div>
                      {question.options.map((option, optionIndex) => (
                        <div key={optionIndex} className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name={question._id}
                            id={`${question._id}-${optionIndex}`}
                            value={option}
                            checked={answers[question._id] === option}
                            onChange={(e) => handleAnswerChange(question._id, e.target.value)}
                          />
                          <label className="form-check-label" htmlFor={`${question._id}-${optionIndex}`}>
                            {option}
                          </label>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {question.type === 'checkbox' && (
                    <div>
                      {question.options.map((option, optionIndex) => (
                        <div key={optionIndex} className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id={`${question._id}-${optionIndex}`}
                            value={option}
                            checked={(answers[question._id] || '').includes(option)}
                            onChange={(e) => {
                              const currentAnswers = (answers[question._id] || '').split(', ').filter(ans => ans);
                              const newAnswers = e.target.checked
                                ? [...currentAnswers, option]
                                : currentAnswers.filter(ans => ans !== option);
                              // Convert array to comma-separated string for API
                              handleAnswerChange(question._id, newAnswers.join(', '));
                            }}
                          />
                          <label className="form-check-label" htmlFor={`${question._id}-${optionIndex}`}>
                            {option}
                          </label>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {question.type === 'dropdown' && (
                    <select
                      className="form-select"
                      value={answers[question._id] || ''}
                      onChange={(e) => handleAnswerChange(question._id, e.target.value)}
                    >
                      <option value="">Select an option...</option>
                      {question.options.map((option, optionIndex) => (
                        <option key={optionIndex} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              ))}

              {/* Enhanced Navigation Buttons */}
              <div className="d-flex justify-content-between mt-5 pt-4 border-top">
                <button
                  className="btn btn-outline-light shadow-custom"
                  onClick={handlePrevious}
                  disabled={currentPhase === 1}
                >
                  <i className="fas fa-arrow-left me-2"></i>
                  Previous
                </button>

                <div className="text-center">
                  <span className="text-white fw-semibold">
                    {currentPhase === 4 ? 'Final Step' : `Step ${currentPhase} of 4`}
                  </span>
                </div>

                <button
                  className="btn btn-success shadow-custom text-white"
                  onClick={handleNext}
                  disabled={!isPhaseComplete()}
                >
                  {currentPhase === 4 ? (
                    <>
                      <i className="fas fa-paper-plane me-2"></i>
                      Submit
                    </>
                  ) : (
                    <>
                      Next
                      <i className="fas fa-arrow-right ms-2"></i>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionPhase; 