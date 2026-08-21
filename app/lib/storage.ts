// lib/storage.ts
//
// Simple localStorage persistence so the record-attendance page works
// standalone. Replace these with real API calls to your backend/DB
// once you build the enrollment + storage side.

import { AttendanceRecord, EnrolledPerson } from "@/types/attendance";

const PEOPLE_KEY = "attendance:people";
const RECORDS_KEY = "attendance:records";

export function getEnrolledPeople(): EnrolledPerson[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(PEOPLE_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveEnrolledPeople(people: EnrolledPerson[]): void {
  localStorage.setItem(PEOPLE_KEY, JSON.stringify(people));
}

export function getAttendanceRecords(): AttendanceRecord[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(RECORDS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function addAttendanceRecord(record: AttendanceRecord): void {
  const records = getAttendanceRecords();
  records.push(record);
  localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
}

/** True if this person already has a record today (avoid duplicate marks). */
export function hasMarkedToday(personId: string): boolean {
  const today = new Date().toDateString();
  return getAttendanceRecords().some(
    (r) => r.personId === personId && new Date(r.timestamp).toDateString() === today
  );
}