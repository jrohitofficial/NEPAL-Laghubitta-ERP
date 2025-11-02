import React from 'react';
import { FiPrinter, FiDownload, FiShare2, FiFile } from 'react-icons/fi';
import { SiMicrosoftexcel } from 'react-icons/si';
import { exportToPDF, exportToExcel, printElement, shareContent } from '../../utils/exportUtils';
import toast from 'react-hot-toast';
import './ExportButtons.css';

const ExportButtons = ({ 
  data, 
  columns, 
  filename = 'export', 
  title = 'Report',
  elementRef 
}) => {
  const handlePrint = () => {
    if (elementRef && elementRef.current) {
      printElement(elementRef.current);
      toast.success('Print dialog opened');
    } else {
      window.print();
    }
  };

  const handlePDF = () => {
    try {
      exportToPDF(data, columns, `${filename}.pdf`, title);
      toast.success('PDF downloaded successfully');
    } catch (error) {
      toast.error('Failed to generate PDF');
      console.error(error);
    }
  };

  const handleExcel = () => {
    try {
      exportToExcel(data, `${filename}.xlsx`);
      toast.success('Excel file downloaded successfully');
    } catch (error) {
      toast.error('Failed to generate Excel file');
      console.error(error);
    }
  };

  const handleShare = async () => {
    try {
      await shareContent(
        title,
        `Check out this ${title} from Calquix ERP`,
        window.location.href
      );
      toast.success('Link copied to clipboard');
    } catch (error) {
      toast.error('Failed to share');
      console.error(error);
    }
  };

  return (
    <div className="export-buttons">
      <button 
        className="btn btn-sm btn-outline" 
        onClick={handlePrint}
        title="Print"
      >
        <FiPrinter /> Print
      </button>
      
      <button 
        className="btn btn-sm btn-outline" 
        onClick={handlePDF}
        title="Download PDF"
      >
        <FiFile /> PDF
      </button>
      
      <button 
        className="btn btn-sm btn-outline" 
        onClick={handleExcel}
        title="Export to Excel"
      >
        <SiMicrosoftexcel /> Excel
      </button>
      
      <button 
        className="btn btn-sm btn-outline" 
        onClick={handleShare}
        title="Share"
      >
        <FiShare2 /> Share
      </button>
    </div>
  );
};

export default ExportButtons;
