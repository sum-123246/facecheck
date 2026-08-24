"use client";
import Image from "next/image";
import { useCallback, useState } from "react";
import CameraScanner  from "@/app/components/attendance/CameraScanner";
import { recognizeFace } from "@/app/lib/recognizeaFace";

export default function RecordAttendancePage() {
  const [scanning, setScanning] = useState(false);
  const [status, setStatus] = useState("ready");
  const [captureTrigger, setCaptureTrigger] = useState(0);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [recognizedPerson, setrecognizedPerson] = useState<{ name: string; id: string; role: string } | null>(null);
  const [attendanceTime,setAttendanceTime] =useState<string |null>(null);
  const [attendanceDate,setAttendanceDate] =useState<string |null>(null);
  const [faceNotRecognized, setFaceNotRecognized] = useState(false);
  const handleCapture = useCallback(async (image: string) => {
  setCapturedImage(image);
  setTimeout(() => {
  setrecognizedPerson({
    name: "John Doe",
    id: "INT001",
    role: "Intern",
  });

  setAttendanceTime(
    new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })
  );

  setAttendanceDate(
    new Date().toLocaleDateString([], {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  );
}, 1000);
{attendanceDate && (
  <div className="mt-3 flex items-center justify-between text-sm">
    <span className="text-[#64748B]">
      Date
    </span>

    <span className="font-semibold text-[#174B70]">
      {attendanceDate}
    </span>
  </div>
)}

{attendanceTime && (
  <div className="mt-2 flex items-center justify-between text-sm">
    <span className="text-[#64748B]">
      Time
    </span>

    <span className="font-semibold text-[#174B70]">
      {attendanceTime}
    </span>
  </div>
)}
  console.log("Face captured successfully!");
setAttendanceTime(
  new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })
);
  try {
    const result = await recognizeFace(image);

    console.log("Recognition result:", result);
  } catch (error) {
    console.error("Face recognition failed:", error);
  }
}, []);

  const startScanning = () => {
    setCapturedImage(null);
    setFaceNotRecognized(false);              
    setrecognizedPerson(null);
    setScanning(true);
    setStatus("scanning");

    // Simulate scanning for 3 seconds
    setTimeout(() => {
      setStatus("processing");

      // Capture the current camera frame
      setCaptureTrigger((previous) => previous + 1);

      // Simulate processing for 2 seconds
      setTimeout(() => {
        setStatus("recognized");
        setScanning(false);
      }, 2000);
    }, 3000);
  };
const resetScanning = () => {
  setScanning(false);
  setStatus("ready");
  setCapturedImage(null);
  setrecognizedPerson(null);
  setAttendanceTime(null);
  setAttendanceDate(null);
  setFaceNotRecognized(false);
};

  return (
  <main className="min-h-screen bg-[#F4F7F8]">
    {/* Navigation Bar */}
    <nav className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        
        {/* Logo / Brand */}
        <div className="flex items-center gap-3">
          <Image
            src="/logo/facecheck-logo.jpg"
            alt="facecheck-logo"
            className="h-10 w-10 rounded-full object-cover"
            width={40}
            height={40}
          />
          <div>
            <h1 className="text-xl font-bold tracking-wide text-[#174B70]">
              FACECHECK
            </h1>

            <p className="text-[9px] font-medium tracking-wider text-[#64748B]">
              FACIAL RECOGNITION
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          <a
            href="/dashboard"
            className="font-medium text-[#174B70] transition hover:text-[#168BC4]"
          >
            Dashboard
          </a>

          <a
            href="/interns/register"
            className="font-medium text-[#174B70] transition hover:text-[#168BC4]"
          >
            Register
          </a>

          <a
            href="/attendance/record"
            className="rounded-lg bg-[#174B70] px-4 py-2 font-medium text-white"
          >
            Record Attendance
          </a>

          <a
            href="/attendance/records"
            className="font-medium text-[#174B70] transition hover:text-[#168BC4]"
          >
            Attendance Records
          </a>
        </div>
      </div>
    </nav>

    {/* Page Content */}
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#1F4E79]">
          Record Attendance
        </h1>

        <p className="mt-2 text-[#64748B]">
          Scan your face to record attendance automatically.
        </p>
      </div>

      {/* Main Card */}
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-sm">
        {/* Camera */}
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#174B70] shadow-lg">
          <CameraScanner
            captureTrigger={captureTrigger}
            onCapture={handleCapture}
          />

          {/* Face Guide */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div
  className={`relative h-72 w-56 rounded-[50%] border-4 transition-all duration-500 ${
    scanning
    ? "animate-pulse border-[#168BC4] shadow-[0_0_35px_#168BC4]"
      : status === "recognized"
        ? "border-[#38B87A] shadow-[0_0_35px_#38B87A]"
        : "border-white/80"
  }`}
            />

          </div>
          {scanning && (
  <div className="absolute left-1/2 h-1 w-44 -translate-x-1/2 animate-bounce rounded-full bg-[#38B87A] shadow-[0_0_15px_#38B87A]" />
)}
          {/* Camera Message */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center">
            <span
  className={`rounded-full px-5 py-2 text-sm font-medium text-white backdrop-blur-sm ${
    scanning
      ? "bg-[#168BC4]/90"
      : status === "recognized"
        ? "bg-[#38B87A]/90"
        : "bg-[#174B70]/90"
  }`}
>
              {status === "ready" &&
                "Position your face inside the frame"}

              {status === "scanning" &&
                "🔵 Scanning your face..."}

              {status === "processing" &&
                "🔍 Processing face..."}

              {status === "recognized" &&
                "🟢 Face recognized!"}
            </span>
          </div>
        </div>

        {/* Status */}
        <div className="mt-6 text-center">
          {status === "ready" && (
            <>
              <p className="font-semibold text-[#1F4E79]">
                Camera is ready
              </p>

              <p className="mt-1 text-sm text-[#64748B]">
                Click Start Scanning when you are ready.
              </p>
            </>
          )}

          {status === "scanning" && (
            <>
              <p className="font-semibold text-[#2196D2]">
                Face scanning in progress...
              </p>

              <p className="mt-1 text-sm text-[#64748B]">
                Please keep your face inside the frame.
              </p>
            </>
          )}

          {status === "processing" && (
            <>
              <p className="font-semibold text-[#2196D2]">
                Processing...
              </p>

              <p className="mt-1 text-sm text-[#64748B]">
                Checking your identity.
              </p>
            </>
          )}

          {status === "recognized" && (
            <>
              <p className="font-semibold text-green-600">
                Face recognized successfully!
              </p>

              <p className="mt-1 text-sm text-[#64748B]">
                Attendance has been recorded.
              </p>
            </>
          )}
        </div>

        {/* Buttons */}
        <div className="mt-6 flex justify-center gap-3">
          {!scanning && status !== "recognized" && (
            <button
  onClick={startScanning}
  className="group flex items-center gap-3 rounded-xl bg-[#174B70] px-8 py-3.5 font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#168BC4] hover:shadow-lg active:translate-y-0"
>
  <span className="text-lg transition-transform duration-300 group-hover:scale-110">
    📷
  </span>

  Start Scanning
</button>
          )}

          {scanning && (
            <button
  onClick={resetScanning}
  className="rounded-xl border border-gray-300 bg-white px-8 py-3.5 font-semibold text-[#174B70] transition-all duration-300 hover:border-[#168BC4] hover:bg-[#168BC4]/5"
>
  Cancel
</button>
          )}

          {status === "recognized" && (
            <button
              onClick={resetScanning}
              className="group flex items-center gap-3 rounded-xl bg-[#174B70] px-8 py-3.5 font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#168BC4] hover:shadow-lg active:translate-y-0"
            >
              <span className="text-lg transition-transform duration-300 group-hover:scale-110">
                🔄
              </span>

              Scan Another Person
            </button>
          )}
        </div>

        {/* Captured Face */}
        {capturedImage && (
          <div className="mt-6 text-center">
            <h3 className="mb-3 font-semibold text-[#1F4E79]">
              Captured Face
            </h3>

            <img
              src={capturedImage}
              alt="Captured face"
              className="mx-auto max-h-64 rounded-xl shadow"
            />
          </div>
        )}

        {recognizedPerson && (
  <div className="mt-6 overflow-hidden rounded-2xl border border-[#38B87A]/30 bg-white shadow-md">
    {/* Success Header */}
    <div className="bg-[#38B87A] px-6 py-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl">
          ✓
        </div>
        <div>
          <h3 className="font-bold text-white">
            Face Recognized
          </h3>

          <p className="text-sm text-white/80">
            Identity successfully verified
          </p>
        </div>
      </div>
    </div>
    

    {/* Person Information */}
    <div className="p-6">
      <div className="flex items-center gap-5">
        {/* Person Icon */}
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#174B70] text-3xl text-white">
          👤
        </div>

        {/* Details */}
        <div>
          <h4 className="text-xl font-bold text-[#174B70]">
            {recognizedPerson.name}
          </h4>

          <p className="mt-1 text-sm text-gray-500">
            ID: {recognizedPerson.id}
          </p>

          <span className="mt-2 inline-block rounded-full bg-[#168BC4]/10 px-3 py-1 text-sm font-medium text-[#168BC4]">
            {recognizedPerson.role}
          </span>
        </div>
      </div>

      {/* Attendance Status */}
      <div className="mt-6 flex items-center justify-between rounded-xl bg-[#F4F7F8] p-4">
        <div>
          <p className="text-sm text-gray-500">
            Attendance Status
          </p>

          <p className="font-semibold text-[#174B70]">
            Present
          </p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#38B87A] text-xl text-white">
          ✓
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-3 text-sm">
            <span className="text-[#64748B]">
              Time
            </span>

            <span className="font-semibold text-[#174B70]">
              {attendanceTime}
            </span>
          </div>
          {attendanceDate && (
  <div className="mt-3 flex items-center justify-between text-sm">
    <span className="text-[#64748B]">
      Date
    </span>

    <span className="font-semibold text-[#174B70]">
      {attendanceDate}
    </span>
  </div>
)}
      </div>
    </div>
  </div>
        )}
      </div> 
    </div>  
    </main>
  );
}