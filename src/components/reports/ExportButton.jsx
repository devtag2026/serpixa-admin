"use client";
import { HiDownload } from "react-icons/hi";
import { useState } from "react";
import { useTranslation } from "@/i18n/context";

/**
 * ExportButton - Button for exporting performance data
 */
export default function ExportButton({ onExport }) {
  const { t } = useTranslation();
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      // Simulate export process
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (onExport) {
        onExport();
      } else {
        // Default export behavior - create CSV
        const csvContent = generateCSV();
        downloadFile(csvContent, 'performance-report.csv', 'text/csv');
      }
    } catch (error) {
      console.error('Export failed:', error);
      alert(t("reports.export.exportFailed"));
    } finally {
      setIsExporting(false);
    }
  };

  const generateCSV = () => {
    // Generate sample CSV content
    const headers = ['Date', 'Total Audits', 'Active Users', 'Revenue', 'AI Generations'];
    const rows = [
      ['2024-12-01', '800', '6', '$297.00', '156'],
      ['2024-11-01', '720', '5', '$297.00', '132'],
      ['2024-10-01', '650', '5', '$297.00', '92'],
    ];
    
    return [headers, ...rows].map(row => row.join(',')).join('\n');
  };

  const downloadFile = (content, filename, contentType) => {
    const blob = new Blob([content], { type: contentType });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  return (
    <button
      onClick={handleExport}
      disabled={isExporting}
      className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary/90 rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <HiDownload className="w-4 h-4" />
      {isExporting ? t("reports.export.exporting") : t("reports.export.exportData")}
    </button>
  );
}

