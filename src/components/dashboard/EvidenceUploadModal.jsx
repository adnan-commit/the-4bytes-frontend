import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, Camera, Mic, File, Image, Video, AudioLines, CheckCircle, AlertCircle } from 'lucide-react';

const EvidenceUploadModal = ({ isOpen, onClose, onEvidenceSubmit }) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [mediaType, setMediaType] = useState('photo'); // photo, video, audio
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  
  const fileInputRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const recordedChunksRef = useRef([]);
  const recordingTimerRef = useRef(null);

  // Supported file types
  const supportedTypes = {
    images: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    videos: ['video/mp4', 'video/webm', 'video/quicktime'],
    audio: ['audio/mp3', 'audio/wav', 'audio/webm', 'audio/m4a'],
    documents: ['application/pdf', 'text/plain', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
  };

  // Start media recording
  const startRecording = async () => {
    try {
      let stream;
      
      if (mediaType === 'photo') {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setMediaType('photo');
      } else if (mediaType === 'video') {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        setMediaType('video');
      } else if (mediaType === 'audio') {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        setMediaType('audio');
      }

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      recordedChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { 
          type: mediaType === 'audio' ? 'audio/webm' : 
                mediaType === 'video' ? 'video/webm' : 'image/jpeg' 
        });
        
        const fileName = `${mediaType}_${new Date().getTime()}.${mediaType === 'audio' ? 'webm' : mediaType === 'video' ? 'webm' : 'jpg'}`;
        const file = new File([blob], fileName, { type: blob.type });
        
        setSelectedFiles(prev => [...prev, {
          file,
          name: fileName,
          size: blob.size,
          type: blob.type,
          preview: mediaType !== 'audio' ? URL.createObjectURL(blob) : null,
          isRecorded: true
        }]);
        
        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      // Start timer
      recordingTimerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);

    } catch (error) {
      console.error('Error accessing media devices:', error);
      alert('Could not access camera/microphone. Please check permissions.');
    }
  };

  // Stop recording
  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      clearInterval(recordingTimerRef.current);
    }
  };

  // Handle file selection
  const handleFileSelect = (event) => {
    const files = Array.from(event.target.files);
    const validFiles = files.filter(file => {
      const fileType = file.type;
      return Object.values(supportedTypes).some(types => types.includes(fileType));
    });

    if (validFiles.length !== files.length) {
      alert('Some files were rejected due to unsupported format.');
    }

    const fileObjects = validFiles.map(file => ({
      file,
      name: file.name,
      size: file.size,
      type: file.type,
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null,
      isRecorded: false
    }));

    setSelectedFiles(prev => [...prev, ...fileObjects]);
  };

  // Remove file
  const removeFile = (index) => {
    const fileToRemove = selectedFiles[index];
    if (fileToRemove.preview) {
      URL.revokeObjectURL(fileToRemove.preview);
    }
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Format recording time
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Submit evidence
  const handleSubmit = async () => {
    if (selectedFiles.length === 0) {
      alert('Please add at least one evidence file.');
      return;
    }

    setIsProcessing(true);
    setUploadProgress(0);

    try {
      // Simulate upload progress
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 10;
        });
      }, 200);

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      clearInterval(interval);
      
      // Call parent submit handler
      if (onEvidenceSubmit) {
        onEvidenceSubmit(selectedFiles);
      }

      // Close modal and reset
      setTimeout(() => {
        handleClose();
      }, 500);

    } catch (error) {
      console.error('Upload failed:', error);
      alert('Upload failed. Please try again.');
      setIsProcessing(false);
    }
  };

  // Close modal and cleanup
  const handleClose = () => {
    if (isRecording) {
      stopRecording();
    }
    
    // Cleanup previews
    selectedFiles.forEach(file => {
      if (file.preview) {
        URL.revokeObjectURL(file.preview);
      }
    });

    setSelectedFiles([]);
    setIsRecording(false);
    setRecordingTime(0);
    setIsProcessing(false);
    setUploadProgress(0);
    onClose();
  };

  // Get file icon based on type
  const getFileIcon = (fileType) => {
    if (fileType.startsWith('image/')) return <Image className="w-5 h-5 text-blue-400" />;
    if (fileType.startsWith('video/')) return <Video className="w-5 h-5 text-purple-400" />;
    if (fileType.startsWith('audio/')) return <AudioLines className="w-5 h-5 text-pink-400" />;
    return <File className="w-5 h-5 text-gray-400" />;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="panel w-full max-w-2xl max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-panel-border">
              <h2 className="text-lg font-bold text-gray-100">Upload Evidence</h2>
              <button
                onClick={handleClose}
                className="p-2 hover:bg-tactical-600 rounded-lg transition-colors"
                disabled={isProcessing}
              >
                <X className="w-5 h-5 text-tactical-100" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {/* Recording Section */}
              <div className="panel p-4">
                <h3 className="text-md font-semibold text-gray-100 mb-4 flex items-center gap-2">
                  <Camera className="w-5 h-5 text-accent-cyan" />
                  Record Evidence
                </h3>
                
                <div className="flex flex-wrap gap-3 mb-4">
                  <button
                    onClick={() => setMediaType('photo')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      mediaType === 'photo' 
                        ? 'bg-accent-cyan text-tactical-900' 
                        : 'bg-tactical-700 text-tactical-100 hover:bg-tactical-600'
                    }`}
                    disabled={isRecording}
                  >
                    Photo
                  </button>
                  <button
                    onClick={() => setMediaType('video')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      mediaType === 'video' 
                        ? 'bg-accent-cyan text-tactical-900' 
                        : 'bg-tactical-700 text-tactical-100 hover:bg-tactical-600'
                    }`}
                    disabled={isRecording}
                  >
                    Video
                  </button>
                  <button
                    onClick={() => setMediaType('audio')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      mediaType === 'audio' 
                        ? 'bg-accent-cyan text-tactical-900' 
                        : 'bg-tactical-700 text-tactical-100 hover:bg-tactical-600'
                    }`}
                    disabled={isRecording}
                  >
                    Audio
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  {!isRecording ? (
                    <button
                      onClick={startRecording}
                      className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium flex items-center gap-2 transition-colors"
                    >
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                      Start Recording
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={stopRecording}
                        className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium flex items-center gap-2 transition-colors"
                      >
                        <div className="w-3 h-3 bg-white rounded-sm"></div>
                        Stop Recording
                      </button>
                      <div className="flex items-center gap-2 text-red-400">
                        <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
                        <span className="font-mono">{formatTime(recordingTime)}</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* File Upload Section */}
              <div className="panel p-4">
                <h3 className="text-md font-semibold text-gray-100 mb-4">Upload Files</h3>
                
                <div className="border-2 border-dashed border-tactical-600 rounded-lg p-6 text-center hover:border-accent-cyan transition-colors">
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*,video/*,audio/*,.pdf,.txt,.doc,.docx"
                    onChange={handleFileSelect}
                    className="hidden"
                    disabled={isProcessing}
                  />
                  <div className="space-y-2">
                    <Upload className="w-12 h-12 text-tactical-300 mx-auto" />
                    <p className="text-tactical-100">
                      Drag & drop files here or{' '}
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="text-accent-cyan hover:underline font-medium"
                        disabled={isProcessing}
                      >
                        browse files
                      </button>
                    </p>
                    <p className="text-xs text-tactical-200">
                      Supports images, videos, audio, PDFs, and documents
                    </p>
                  </div>
                </div>
              </div>

              {/* Selected Files */}
              {selectedFiles.length > 0 && (
                <div className="panel p-4">
                  <h3 className="text-md font-semibold text-gray-100 mb-4">
                    Selected Evidence ({selectedFiles.length})
                  </h3>
                  
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {selectedFiles.map((fileObj, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-tactical-700/50 rounded-lg">
                        <div className="flex-shrink-0">
                          {getFileIcon(fileObj.type)}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-gray-100 truncate">
                              {fileObj.name}
                            </p>
                            <button
                              onClick={() => removeFile(index)}
                              className="p-1 hover:bg-tactical-600 rounded transition-colors"
                              disabled={isProcessing}
                            >
                              <X className="w-4 h-4 text-tactical-200" />
                            </button>
                          </div>
                          
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-tactical-200">
                              {formatFileSize(fileObj.size)}
                            </span>
                            {fileObj.isRecorded && (
                              <span className="text-xs bg-accent-cyan/20 text-accent-cyan px-2 py-0.5 rounded">
                                Recorded
                              </span>
                            )}
                          </div>
                          
                          {fileObj.preview && (
                            <img 
                              src={fileObj.preview} 
                              alt="Preview" 
                              className="mt-2 w-20 h-20 object-cover rounded border border-panel-border"
                            />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-panel-border flex items-center justify-between">
              {isProcessing ? (
                <div className="flex-1">
                  <div className="w-full bg-tactical-700 rounded-full h-2.5">
                    <div 
                      className="bg-accent-cyan h-2.5 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-tactical-100 mt-2 text-center">
                    Uploading evidence... {uploadProgress}%
                  </p>
                </div>
              ) : (
                <>
                  <button
                    onClick={handleClose}
                    className="px-4 py-2 border border-panel-border text-tactical-100 rounded-lg hover:bg-tactical-600 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={selectedFiles.length === 0 || isRecording}
                    className="px-6 py-2 bg-accent-cyan hover:bg-accent-emerald text-tactical-900 font-medium rounded-lg flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Upload className="w-4 h-4" />
                    Submit Evidence ({selectedFiles.length})
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default EvidenceUploadModal;