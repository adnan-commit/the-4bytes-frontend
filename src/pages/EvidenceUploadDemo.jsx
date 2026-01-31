import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Camera, Mic, FileText, Shield } from 'lucide-react';
import EvidenceUploadModal from '../components/dashboard/EvidenceUploadModal';

const EvidenceUploadDemo = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const handleEvidenceSubmit = (files) => {
    const newFiles = files.map(fileObj => ({
      id: Date.now() + Math.random(),
      name: fileObj.name,
      type: fileObj.type,
      size: fileObj.size,
      timestamp: new Date().toLocaleString(),
      isRecorded: fileObj.isRecorded
    }));
    
    setUploadedFiles(prev => [...prev, ...newFiles]);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileTypeIcon = (fileType) => {
    if (fileType.startsWith('image/')) return '🖼️';
    if (fileType.startsWith('video/')) return '🎥';
    if (fileType.startsWith('audio/')) return '🎵';
    return '📄';
  };

  return (
    <div className="min-h-screen bg-tactical-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-emerald flex items-center justify-center shadow-2xl">
              <Shield className="w-8 h-8 text-tactical-900" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-100">EVIDENCE UPLOAD SYSTEM</h1>
              <p className="text-xl text-accent-cyan">SENTINEL / TSA Tactical Evidence Management</p>
            </div>
          </div>
          <p className="text-tactical-200 text-lg">Secure evidence collection with multimedia support</p>
        </div>

        {/* Demo Card */}
        <div className="panel p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Recording Demo */}
            <div className="text-center">
              <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera className="w-8 h-8 text-red-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-100 mb-2">Live Recording</h3>
              <p className="text-sm text-tactical-200">
                Record photos, videos, and audio directly from your device camera/microphone
              </p>
            </div>

            {/* File Upload Demo */}
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-100 mb-2">File Upload</h3>
              <p className="text-sm text-tactical-200">
                Upload existing evidence files including images, videos, documents, and audio
              </p>
            </div>

            {/* Secure Storage Demo */}
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-100 mb-2">Secure Storage</h3>
              <p className="text-sm text-tactical-200">
                Military-grade encryption and secure transmission of all evidence
              </p>
            </div>
          </div>
        </div>

        {/* Main Demo Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Interface */}
          <div className="panel p-6">
            <h2 className="text-xl font-bold text-gray-100 mb-6">Evidence Collection</h2>
            
            <div className="space-y-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full py-4 bg-gradient-to-r from-accent-cyan to-accent-emerald hover:from-accent-emerald hover:to-accent-cyan text-tactical-900 font-bold rounded-lg flex items-center justify-center gap-3 transition-all transform hover:scale-105 shadow-lg"
              >
                <Upload className="w-6 h-6" />
                OPEN EVIDENCE UPLOAD
              </button>

              <div className="text-center text-sm text-tactical-200">
                <p>Click above to demonstrate full evidence collection workflow</p>
                <p className="mt-1">Supports live recording and file uploads</p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="mt-6 pt-4 border-t border-tactical-700">
              <h3 className="text-sm font-semibold text-gray-100 mb-3">Supported Formats</h3>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-tactical-800/50 p-2 rounded">
                  <div className="font-medium text-tactical-100">Images</div>
                  <div className="text-tactical-200">JPG, PNG, GIF, WEBP</div>
                </div>
                <div className="bg-tactical-800/50 p-2 rounded">
                  <div className="font-medium text-tactical-100">Videos</div>
                  <div className="text-tactical-200">MP4, WEBM, MOV</div>
                </div>
                <div className="bg-tactical-800/50 p-2 rounded">
                  <div className="font-medium text-tactical-100">Audio</div>
                  <div className="text-tactical-200">MP3, WAV, WEBM</div>
                </div>
                <div className="bg-tactical-800/50 p-2 rounded">
                  <div className="font-medium text-tactical-100">Documents</div>
                  <div className="text-tactical-200">PDF, TXT, DOC</div>
                </div>
              </div>
            </div>
          </div>

          {/* Uploaded Evidence Display */}
          <div className="panel p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-100">Collected Evidence</h2>
              <span className="px-3 py-1 bg-tactical-700 rounded-full text-sm text-gray-100">
                {uploadedFiles.length} items
              </span>
            </div>

            {uploadedFiles.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-tactical-400 mx-auto mb-4" />
                <p className="text-tactical-200">No evidence collected yet</p>
                <p className="text-sm text-tactical-300 mt-2">Upload evidence using the button on the left</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {uploadedFiles.map((file) => (
                  <motion.div
                    key={file.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-3 bg-tactical-800/50 rounded-lg border border-tactical-700"
                  >
                    <div className="flex items-start gap-3">
                      <div className="text-2xl flex-shrink-0 pt-1">
                        {getFileTypeIcon(file.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-medium text-gray-100 truncate">
                            {file.name}
                          </h3>
                          {file.isRecorded && (
                            <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded">
                              LIVE
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-3 mt-1 text-xs text-tactical-200">
                          <span>{formatFileSize(file.size)}</span>
                          <span>•</span>
                          <span className="font-mono">{file.timestamp}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Features List */}
        <div className="panel p-6 mt-8">
          <h2 className="text-xl font-bold text-gray-100 mb-6">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-accent-cyan rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="font-medium text-gray-100">Multi-format Support</h3>
                <p className="text-sm text-tactical-200">Accepts images, videos, audio, and documents</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-accent-cyan rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="font-medium text-gray-100">Live Recording</h3>
                <p className="text-sm text-tactical-200">Direct camera/microphone recording capabilities</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-accent-cyan rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="font-medium text-gray-100">Secure Transmission</h3>
                <p className="text-sm text-tactical-200">Military-grade encryption for all uploads</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-accent-cyan rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="font-medium text-gray-100">Real-time Feedback</h3>
                <p className="text-sm text-tactical-200">Progress indicators and upload status</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-accent-cyan rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="font-medium text-gray-100">Mission Integration</h3>
                <p className="text-sm text-tactical-200">Seamlessly connects to active mission workflows</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-accent-cyan rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="font-medium text-gray-100">Evidence Tracking</h3>
                <p className="text-sm text-tactical-200">Timestamps and metadata for all collected evidence</p>
              </div>
            </div>
          </div>
        </div>

        {/* Evidence Upload Modal */}
        <EvidenceUploadModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onEvidenceSubmit={handleEvidenceSubmit}
        />
      </div>
    </div>
  );
};

export default EvidenceUploadDemo;