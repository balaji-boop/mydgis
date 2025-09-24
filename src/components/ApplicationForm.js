import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_ENDPOINTS } from '../config';
import './ApplicationForm.css';

const ApplicationForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    phoneNumber: '',
    email: '',
    curriculum: '',
    admissionType: '',
    admissionGrade: '',
    locality: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(API_ENDPOINTS.ADMISSIONS, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        alert('Enquiry form submitted successfully! We will contact you soon.');
        setFormData({
          studentName: '',
          parentName: '',
          phoneNumber: '',
          email: '',
          curriculum: '',
          admissionType: '',
          admissionGrade: '',
          locality: ''
        }); // Reset form
      } else {
        alert('Error submitting form. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error submitting form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  return (
    <div className="application-form-container">
      <div className="form-header">
        <div className="header-actions">
          <button className="back-btn" onClick={handleBackToHome}>
            ← Back to Home
          </button>
        </div>
        <h1>ENQUIRY FORM</h1>
        <p>Registrations open for the academic year 2025 - 2026</p>
        <p>Divine Grace International School, Cheeryala</p>
      </div>
      
      <form onSubmit={handleSubmit} className="admission-form">
        <div className="form-section">
          <div className="form-row">
            <div className="form-group">
              <label>Student Name</label>
              <input
                type="text"
                name="studentName"
                value={formData.studentName}
                onChange={handleInputChange}
                placeholder="Please enter details"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Parent Name</label>
              <input
                type="text"
                name="parentName"
                value={formData.parentName}
                onChange={handleInputChange}
                placeholder="Please enter details"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Phone Number</label>
              <div className="phone-input-group">
                <span className="country-code">+91</span>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  placeholder=""
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Please enter details"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Curriculum</label>
              <select
                name="curriculum"
                value={formData.curriculum}
                onChange={handleInputChange}
                required
              >
                <option value="">Select</option>
                <option value="CBSE">CBSE</option>
                <option value="ICSE">ICSE</option>
                <option value="State Board">State Board</option>
                <option value="International">International</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Admission Type</label>
              <select
                name="admissionType"
                value={formData.admissionType}
                onChange={handleInputChange}
                required
              >
                <option value="">Select</option>
                <option value="New Admission">New Admission</option>
                <option value="Transfer">Transfer</option>
                <option value="Re-admission">Re-admission</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Admission for (Grade)</label>
              <select
                name="admissionGrade"
                value={formData.admissionGrade}
                onChange={handleInputChange}
                required
              >
                <option value="">Select</option>
                <option value="LKG">LKG</option>
                <option value="UKG">UKG</option>
                <option value="1">Class 1</option>
                <option value="2">Class 2</option>
                <option value="3">Class 3</option>
                <option value="4">Class 4</option>
                <option value="5">Class 5</option>
                <option value="6">Class 6</option>
                <option value="7">Class 7</option>
                <option value="8">Class 8</option>
                <option value="9">Class 9</option>
                <option value="10">Class 10</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Locality</label>
              <input
                type="text"
                name="locality"
                value={formData.locality}
                onChange={handleInputChange}
                placeholder="Please enter details"
                required
              />
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button 
            type="submit" 
            className={`submit-btn btn-loading ${isSubmitting ? 'loading' : ''}`} 
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="loading-spinner"></span>
                Submitting...
              </>
            ) : (
              'Submit'
            )}
          </button>
          <button type="button" className="reset-btn" onClick={() => setFormData({
            studentName: '',
            parentName: '',
            phoneNumber: '',
            email: '',
            curriculum: '',
            admissionType: '',
            admissionGrade: '',
            locality: ''
          })}>
            Reset Form
          </button>
        </div>
      </form>
    </div>
  );
};

export default ApplicationForm;
