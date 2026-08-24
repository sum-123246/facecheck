// types/attendance.ts

export interface EnrolledPerson {
  id: string;
  name: string;
  // face-api.js descriptors are Float32Array(128) — stored as plain number[]
  // so they can be saved to localStorage / a database as JSON.
  descriptors: number[][];
}

export interface AttendanceRecord {
  id: string;
  personId: string;
  name: string;
  timestamp: string; // ISO string
  confidence: number; // 0-1, how confident the match was
}