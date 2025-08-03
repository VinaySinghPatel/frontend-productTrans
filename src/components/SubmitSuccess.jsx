import React, { useState } from 'react';
import { downloadPDF } from '../utils/pdfDownloader';
import { useNavigate } from 'react-router-dom';
import { localStorageUtils } from '../utils/localStorage';

const SubmitSuccess = ({ userId, userName, productName }) => {
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState('');
  const navigate = useNavigate();

  const handleDownloadPDF = async () => {
    setDownloading(true);
    setDownloadError('');

    try {
      const result = await downloadPDF(userId);
      if (!result.success) {
        setDownloadError(result.error || 'Download failed. Please try again.');
      }
    } catch (error) {
      setDownloadError('Download failed. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  const handleLogout = () => {
    // Clear all localStorage data
    localStorageUtils.clearAll();
    console.log('User logged out successfully. All data cleared from localStorage.');
    navigate('/login');
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow-lg border-0">
              <div className="card-body p-5 text-center">
                {/* Success Icon */}
                <div className="mb-4">
                  <div className="bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center" 
                       style={{ width: '80px', height: '80px' }}>
                    <i className="fas fa-check fa-2x"></i>
                  </div>
                </div>

                {/* Success Message */}
                <h2 className="fw-bold text-dark mb-3">Thank You!</h2>
                <p className="text-muted mb-4">
                  Your application for <strong>{productName}</strong> has been successfully submitted.
                </p>

                {/* User Info */}
                <div className="bg-light rounded p-3 mb-4">
                  <p className="mb-1 text-muted small">Submitted by:</p>
                  <p className="fw-semibold text-dark mb-0">{userName}</p>
                </div>

                {/* Download Section */}
                <div className="mb-4">
                  <h5 className="fw-semibold text-dark mb-3">Download Your Response</h5>
                  <p className="text-muted mb-3">
                    Get a PDF copy of your complete application and responses.
                  </p>
                  
                  {downloadError && (
                    <div className="alert alert-danger" role="alert">
                      {downloadError}
                    </div>
                  )}

                  <button
                    className="btn btn-dark btn-lg px-4"
                    onClick={handleDownloadPDF}
                    disabled={downloading}
                  >
                    {downloading ? (
                      <span>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Downloading...
                      </span>
                    ) : (
                      <span>
                        <i className="fas fa-download me-2"></i>
                        Download PDF
                      </span>
                    )}
                  </button>
                </div>

                {/* Action Buttons */}
                <div className="d-flex flex-column gap-3">
                  <button
                    className="btn btn-outline-dark"
                    onClick={() => navigate('/home')}
                  >
                    Apply for Another Company
                  </button>
                  
                  <button
                    className="btn btn-outline-secondary"
                    onClick={handleLogout}
                  >
                    Sign Out
                  </button>
                </div>

                {/* Additional Info */}
                <div className="mt-4 pt-4 border-top">
                  <p className="text-muted small mb-0">
                    Your application has been saved and will be reviewed by our team.
                    <br />
                    We'll contact you if there are any updates regarding your application.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmitSuccess; 