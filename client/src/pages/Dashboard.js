import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import '../styles/Dashboard.css';

/**
 * Dashboard Page
 * Main page with category sidebar, question list, and ability to
 * ask questions and post answers.
 */
const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [expandedQuestion, setExpandedQuestion] = useState(null);
  const [loadingQuestions, setLoadingQuestions] = useState(false);

  // New question form
  const [showNewQuestion, setShowNewQuestion] = useState(false);
  const [newQuestion, setNewQuestion] = useState({ title: '', body: '' });

  // New answer form
  const [answerText, setAnswerText] = useState('');
  const [answeringId, setAnsweringId] = useState(null);

  const authHeader = { headers: { Authorization: `Bearer ${user?.token}` } };

  // Fetch categories on mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get('/api/categories', authHeader);
        setCategories(res.data);
      } catch (err) {
        console.error('Failed to fetch categories:', err);
        if (err.response?.status === 401) {
          handleLogout();
        }
      }
    };
    fetchCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fetch questions when category changes
  const fetchQuestions = useCallback(
    async (categoryId) => {
      setLoadingQuestions(true);
      try {
        const res = await axios.get(
          `/api/questions/category/${categoryId}`,
          authHeader
        );
        setQuestions(res.data);
      } catch (err) {
        console.error('Failed to fetch questions:', err);
      } finally {
        setLoadingQuestions(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [user?.token]
  );

  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat);
    setExpandedQuestion(null);
    setShowNewQuestion(false);
    fetchQuestions(cat._id);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Submit a new question
  const handleSubmitQuestion = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        '/api/questions',
        {
          title: newQuestion.title,
          body: newQuestion.body,
          category: selectedCategory._id,
        },
        authHeader
      );
      setNewQuestion({ title: '', body: '' });
      setShowNewQuestion(false);
      fetchQuestions(selectedCategory._id);
    } catch (err) {
      console.error('Failed to create question:', err);
    }
  };

  // Submit an answer
  const handleSubmitAnswer = async (e, questionId) => {
    e.preventDefault();
    try {
      await axios.post(
        `/api/questions/${questionId}/answers`,
        { body: answerText },
        authHeader
      );
      setAnswerText('');
      setAnsweringId(null);
      fetchQuestions(selectedCategory._id);
    } catch (err) {
      console.error('Failed to submit answer:', err);
    }
  };

  // Format date nicely
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <h1 className="app-title">🐾 PetLand</h1>
        <div className="header-right">
          <span className="welcome-text">
            Welcome, <strong>{user?.username}</strong>
          </span>
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </header>

      <div className="dashboard-body">
        {/* Sidebar - Categories */}
        <aside className="sidebar">
          <h3 className="sidebar-title">Categories</h3>
          <ul className="category-list">
            {categories.map((cat) => (
              <li
                key={cat._id}
                className={`category-item ${
                  selectedCategory?._id === cat._id ? 'active' : ''
                }`}
                onClick={() => handleCategoryClick(cat)}
              >
                <span className="category-icon">{cat.icon}</span>
                <span className="category-name">{cat.name}</span>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          {!selectedCategory ? (
            <div className="placeholder">
              <p>Select a Category to view its questions.</p>
            </div>
          ) : (
            <>
              <div className="content-header">
                <h2>
                  {selectedCategory.icon} {selectedCategory.name}
                </h2>
                <button
                  className="btn-new-question"
                  onClick={() => setShowNewQuestion(!showNewQuestion)}
                >
                  {showNewQuestion ? 'Cancel' : '+ Ask a Question'}
                </button>
              </div>

              {/* New Question Form */}
              {showNewQuestion && (
                <form
                  className="new-question-form"
                  onSubmit={handleSubmitQuestion}
                >
                  <input
                    type="text"
                    placeholder="Question title..."
                    value={newQuestion.title}
                    onChange={(e) =>
                      setNewQuestion({ ...newQuestion, title: e.target.value })
                    }
                    required
                    minLength={5}
                    maxLength={200}
                  />
                  <textarea
                    placeholder="Describe your question in detail..."
                    value={newQuestion.body}
                    onChange={(e) =>
                      setNewQuestion({ ...newQuestion, body: e.target.value })
                    }
                    required
                    minLength={10}
                    rows={4}
                  />
                  <button type="submit" className="btn-primary">
                    Post Question
                  </button>
                </form>
              )}

              {/* Questions List */}
              {loadingQuestions ? (
                <div className="placeholder">
                  <p>Loading questions...</p>
                </div>
              ) : questions.length === 0 ? (
                <div className="placeholder">
                  <p>
                    No questions yet in this category. Be the first to ask!
                  </p>
                </div>
              ) : (
                <div className="questions-list">
                  {questions.map((q) => (
                    <div key={q._id} className="question-card">
                      <div
                        className="question-header"
                        onClick={() =>
                          setExpandedQuestion(
                            expandedQuestion === q._id ? null : q._id
                          )
                        }
                      >
                        <h3 className="question-title">{q.title}</h3>
                        <div className="question-meta">
                          <span className="meta-author">
                            by {q.author?.username}
                          </span>
                          <span className="meta-date">
                            {formatDate(q.createdAt)}
                          </span>
                          <span className="meta-answers">
                            {q.answers.length} answer
                            {q.answers.length !== 1 ? 's' : ''}
                          </span>
                        </div>
                      </div>

                      {expandedQuestion === q._id && (
                        <div className="question-details">
                          <p className="question-body">{q.body}</p>

                          {/* Answers */}
                          <div className="answers-section">
                            <h4>
                              Answers ({q.answers.length})
                            </h4>
                            {q.answers.length === 0 ? (
                              <p className="no-answers">
                                No answers yet. Be the first to help!
                              </p>
                            ) : (
                              q.answers.map((a) => (
                                <div key={a._id} className="answer-card">
                                  <p className="answer-body">{a.body}</p>
                                  <div className="answer-meta">
                                    <span>by {a.author?.username}</span>
                                    <span>{formatDate(a.createdAt)}</span>
                                  </div>
                                </div>
                              ))
                            )}
                          </div>

                          {/* Answer Form */}
                          {answeringId === q._id ? (
                            <form
                              className="answer-form"
                              onSubmit={(e) => handleSubmitAnswer(e, q._id)}
                            >
                              <textarea
                                placeholder="Write your answer..."
                                value={answerText}
                                onChange={(e) => setAnswerText(e.target.value)}
                                required
                                minLength={2}
                                rows={3}
                              />
                              <div className="answer-form-actions">
                                <button type="submit" className="btn-primary btn-sm">
                                  Submit Answer
                                </button>
                                <button
                                  type="button"
                                  className="btn-secondary btn-sm"
                                  onClick={() => {
                                    setAnsweringId(null);
                                    setAnswerText('');
                                  }}
                                >
                                  Cancel
                                </button>
                              </div>
                            </form>
                          ) : (
                            <button
                              className="btn-answer"
                              onClick={() => setAnsweringId(q._id)}
                            >
                              Write an Answer
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
