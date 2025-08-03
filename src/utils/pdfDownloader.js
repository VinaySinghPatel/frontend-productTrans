import { responseAPI } from '../api';

export const downloadPDF = async (userId) => {
  try {
    const response = await responseAPI.downloadPDF(userId);
    
    // Create blob URL
    const blob = new Blob([response.data], { type: 'application/pdf' });
    const url = window.URL.createObjectURL(blob);
    
    // Create download link
    const link = document.createElement('a');
    link.href = url;
    link.download = `response-${userId}.pdf`;
    document.body.appendChild(link);
    link.click();
    
    // Cleanup
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    return { success: true };
  } catch (error) {
    console.error('Error downloading PDF:', error);
    return { success: false, error: error.message };
  }
}; 