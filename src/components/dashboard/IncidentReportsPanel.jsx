import { useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, Upload, User } from 'lucide-react'
import EvidenceUploadModal from './EvidenceUploadModal'

const reports = [
  { id: '1', title: 'Wounded Soldier Bravo 2', time: '12:45', reporter: 'Sgt. Miller', type: 'wound' },
  { id: '2', title: 'Drone Encounter', time: '11:30', reporter: 'Cpl. Adams', type: 'drone' },
  { id: '3', title: 'Suspicious Activity SE Sector', time: '10:50', reporter: 'Lt. Carter', type: 'suspicious' }
]

export default function IncidentReportsPanel() {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadedEvidence, setUploadedEvidence] = useState([]);

  const handleEvidenceSubmit = (files) => {
    // Add to uploaded evidence
    const newEvidence = files.map(fileObj => ({
      id: Date.now() + Math.random(),
      name: fileObj.name,
      type: fileObj.type,
      size: fileObj.size,
      timestamp: new Date().toLocaleTimeString()
    }));
    
    setUploadedEvidence(prev => [...prev, ...newEvidence]);
    console.log('Evidence submitted:', files);
    
    // Here you would typically send to backend
    // api.uploadEvidence(files);
  };

  return (
    <div className="panel flex-1 flex flex-col">
      <div className="flex items-center justify-between p-3 border-b border-panel-border">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-accent-cyan" />
          <h2 className="text-sm font-semibold text-gray-100">Incident Reports</h2>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {reports.map((report, index) => (
          <motion.div key={report.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }} className="p-3 rounded-lg bg-tactical-700/50 border border-panel-border hover:border-panel-border-glow transition-colors cursor-pointer">
            <div className="flex items-start gap-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${report.type === 'wound' ? 'bg-status-critical/20' : report.type === 'drone' ? 'bg-status-warning/20' : 'bg-status-info/20'}`}>
                <FileText className={`w-4 h-4 ${report.type === 'wound' ? 'text-status-critical' : report.type === 'drone' ? 'text-status-warning' : 'text-status-info'}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-medium text-gray-100 truncate">{report.title}</h3>
                  <span className="text-xs text-tactical-200 font-mono flex-shrink-0">{report.time}</span>
                </div>
                <p className="text-xs text-tactical-200 mt-1 flex items-center gap-1"><User className="w-3 h-3" />{report.reporter}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-3 border-t border-panel-border">
        <button 
          onClick={() => setIsUploadModalOpen(true)}
          className="w-full py-2.5 rounded-lg bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan text-sm font-medium flex items-center justify-center gap-2 hover:bg-accent-cyan/20 transition-colors cursor-pointer"
        >
          <Upload className="w-4 h-4" />
          Upload Evidence
        </button>
      </div>
      
      {/* Uploaded Evidence Display */}
      {uploadedEvidence.length > 0 && (
        <div className="p-3 border-t border-panel-border bg-tactical-800/30">
          <h3 className="text-xs font-medium text-tactical-100 mb-2">Recently Uploaded Evidence ({uploadedEvidence.length})</h3>
          <div className="space-y-1 max-h-20 overflow-y-auto">
            {uploadedEvidence.slice(-3).map((evidence) => (
              <div key={evidence.id} className="text-xs text-tactical-200 flex items-center justify-between">
                <span className="truncate mr-2">{evidence.name}</span>
                <span className="text-tactical-300 font-mono text-[10px]">{evidence.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* Evidence Upload Modal */}
      <EvidenceUploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onEvidenceSubmit={handleEvidenceSubmit}
      />
    </div>
  )
}
