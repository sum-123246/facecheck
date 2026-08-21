// "use client";
// import React, { useState, useRef, useEffect } from 'react';
// import Navbar from '@/components/Navbar';
// import StudentCard from '@/components/StudentCard';
// import { Camera, CameraOff, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';

// export default function RecordAttendancePage() {
//   const [isCameraActive, setIsCameraActive] = useState(false);
//   const [recognitionState, setRecognitionState] = useState('CAMERA_READY');
//   const [currentStudent, setCurrentStudent] = useState<any>(null);
//   const videoRef = useRef<HTMLVideoElement | null>(null);
//   const mediaStreamRef = useRef<MediaStream | null>(null);

//   const startCamera = async () => {
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({ video: true });
//       mediaStreamRef.current = stream;
//       if (videoRef.current) videoRef.current.srcObject = stream;
//       setIsCameraActive(true);
//     } catch (err) {
//       alert("Camera permission denied.");
//     }
//   };

//   const stopCamera = () => {
//     mediaStreamRef.current?.getTracks().forEach(track => track.stop());
//     setIsCameraActive(false);
//   };

//   const simulateSuccess = () => {
//     setRecognitionState('SUCCESS');
//     setCurrentStudent({
//       name: 'Michael Chen',
//       studentId: 'STU-2026-5541',
//       department: 'Information Technology',
//       time: new Date().toLocaleTimeString(),
//       photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
//     });
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
//       <Navbar />
      
//       <main className="max-w-7xl w-full mx-auto p-8 space-y-8 flex-1">
//         <h1 className="text-2xl font-bold">Record Attendance</h1>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
//           {/* Camera Column */}
//           <div className="lg:col-span-2 bg-white rounded-2xl border p-4 space-y-4">
//             <div className="flex justify-between items-center">
//               <span className="text-sm font-semibold">{isCameraActive ? 'Camera Active' : 'Camera Offline'}</span>
//               {!isCameraActive ? (
//                 <button onClick={startCamera} className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm flex items-center gap-2">
//                   <Camera size={16} /> Start Camera
//                 </button>
//               ) : (
//                 <button onClick={stopCamera} className="bg-rose-600 text-white px-4 py-2 rounded-xl text-sm flex items-center gap-2">
//                   <CameraOff size={16} /> Stop Camera
//                 </button>
//               )}
//             </div>

//             <div className="relative aspect-[16/10] bg-slate-950 rounded-xl overflow-hidden flex items-center justify-center">
//               <video ref={videoRef} autoPlay playsInline muted className={`w-full h-full object-cover ${isCameraActive ? 'block' : 'hidden'}`} />
//               {!isCameraActive && <p className="text-slate-400 text-sm">Camera is offline</p>}
//             </div>

//             {isCameraActive && (
//               <button onClick={simulateSuccess} className="w-full bg-emerald-600 text-white py-2 rounded-xl text-sm font-semibold">
//                 Simulate Face Scan & Record Attendance
//               </button>
//             )}
//           </div>

//           {/* Student Info Column */}
//           <div>
//             <StudentCard student={currentStudent} />
//           </div>

//         </div>
//       </main>
//     </div>
//   );
// }