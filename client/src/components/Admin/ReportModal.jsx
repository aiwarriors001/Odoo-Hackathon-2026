import { useState } from 'react';
import { supabase } from '../../lib/supabase';
import toast from 'react-hot-toast';

export default function ReportModal({ onClose }) {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [format, setFormat] = useState('json');
  const [loading, setLoading] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState(null);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setDownloadUrl(null);
    
    const { data: { session } } = await supabase.auth.getSession();
    
    try {
      const res = await fetch(`http://localhost:3000/api/attendance/report?from=${from}&to=${to}&format=${format}`, {
        headers: { 'Authorization': `Bearer ${session.access_token}` }
      });

      if (!res.ok) {
        const json = await res.json();
        toast.error(json.error?.message || 'Failed to generate report');
        setLoading(false);
        return;
      }

      if (format === 'csv') {
        // If the backend streams it directly as attachment, handle blob download
        // If it returned a JSON with a signed URL because it was large, handle it.
        const contentType = res.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
          const json = await res.json();
          if (json.data && json.data.url) {
            setDownloadUrl(json.data.url);
          } else {
             // small JSON fallback or error
          }
        } else {
          // Direct file stream
          const blob = await res.blob();
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `report_${from}_${to}.csv`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          toast.success("Download started");
          onClose();
        }
      } else if (format === 'pdf' || format === 'json') {
         const json = await res.json();
         if (json.success && json.data.url) {
           setDownloadUrl(json.data.url);
           toast.success("Report ready!");
         } else if (format === 'json') {
           // just log it or handle it for json
           console.log(json);
           toast.success("Report generated (check console)");
           onClose();
         }
      }
    } catch (e) {
      toast.error('Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h3 className="text-lg font-bold text-gray-900">Generate Report</h3>
        </div>
        <form onSubmit={handleGenerate} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
              <input type="date" required value={from} onChange={e => setFrom(e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm px-3 py-2 border focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
              <input type="date" required value={to} onChange={e => setTo(e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm px-3 py-2 border focus:ring-blue-500 focus:border-blue-500" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Format</label>
            <select value={format} onChange={e => setFormat(e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm px-3 py-2 border focus:ring-blue-500 focus:border-blue-500">
              <option value="json">JSON</option>
              <option value="csv">CSV</option>
              <option value="pdf">PDF</option>
            </select>
          </div>
          
          {downloadUrl && (
            <div className="mt-4 p-4 bg-green-50 rounded-md border border-green-200">
              <p className="text-sm text-green-800 mb-2">Report generation complete!</p>
              <a href={downloadUrl} target="_blank" rel="noreferrer" className="text-blue-600 font-medium hover:underline">Click here to download</a>
            </div>
          )}

          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={onClose} disabled={loading} className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">Close</button>
            {!downloadUrl && (
              <button type="submit" disabled={loading} className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50">
                {loading ? 'Preparing...' : 'Generate'}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
