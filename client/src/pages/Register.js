import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import '../styles/Auth.css';

/**
 * Register Page
 * Provides registration form with inline validation error messages.
 * Error messages appear on the right side and disappear when the field changes.
 */
const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    agreedToTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  // Clear the error for a specific field when its value changes
  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      const updated = { ...prev };
      delete updated[field];
      return updated;
    });
  };

  // Client-side validation
  const validate = () => {
    const newErrors = {};

    if (!formData.username || formData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters.';
    }

    if (!formData.password || formData.password.length < 8) {
      newErrors.password =
        'Invalid password. Enter a password that is at least 8 characters long and contains a number.';
    } else if (!/\d/.test(formData.password)) {
      newErrors.password =
        'Invalid password. Enter a password that is at least 8 characters long and contains a number.';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'The two passwords do not match.';
    }

    if (!formData.agreedToTerms) {
      newErrors.agreedToTerms =
        'You must agree to the Terms and Conditions.';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);

    try {
      const res = await axios.post('/api/auth/register', {
        username: formData.username,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        agreedToTerms: String(formData.agreedToTerms),
      });
      login(res.data);
      navigate('/dashboard');
    } catch (err) {
      if (err.response?.data?.errors) {
        const serverErrors = {};
        err.response.data.errors.forEach((e) => {
          serverErrors[e.path] = e.msg;
        });
        setErrors(serverErrors);
      } else {
        setErrors({ general: 'Registration failed. Please try again.' });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card register-card">
        <div className="auth-header">
          <h1 className="auth-logo">🐾 PetLand</h1>
          <h2>Register user</h2>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {errors.general && (
            <div className="error-banner">{errors.general}</div>
          )}

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                placeholder="Username"
                value={formData.username}
                onChange={(e) => handleChange('username', e.target.value)}
                className={errors.username ? 'input-error' : ''}
                autoFocus
              />
            </div>
            {errors.username && (
              <span className="field-error">{errors.username}</span>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                className={errors.password ? 'input-error' : ''}
              />
            </div>
            {errors.password && (
              <span className="field-error">{errors.password}</span>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="confirmPassword">Repeat Password</label>
              <input
                id="confirmPassword"
                type="password"
                placeholder="Repeat Password"
                value={formData.confirmPassword}
                onChange={(e) =>
                  handleChange('confirmPassword', e.target.value)
                }
                className={errors.confirmPassword ? 'input-error' : ''}
              />
            </div>
            {errors.confirmPassword && (
              <span className="field-error">{errors.confirmPassword}</span>
            )}
          </div>

          <div className="form-row checkbox-row">
            <div className="form-group-checkbox">
              <input
                id="terms"
                type="checkbox"
                checked={formData.agreedToTerms}
                onChange={(e) =>
                  handleChange('agreedToTerms', e.target.checked)
                }
                className={errors.agreedToTerms ? 'input-error' : ''}
              />
              <label
                htmlFor="terms"
                className={errors.agreedToTerms ? 'label-error' : ''}
              >
                I agree to the Terms and Conditions and Privacy Policy
              </label>
            </div>
            {errors.agreedToTerms && (
              <span className="field-error">{errors.agreedToTerms}</span>
            )}
          </div>

          <button type="submit" className="btn-primary" disabled={isLoading}>
            {isLoading ? 'Registering...' : 'Register'}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
