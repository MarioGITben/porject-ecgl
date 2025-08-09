import React, { useState, useEffect, useCallback, useMemo } from "react";
import Swal from "sweetalert2";
import {
  PlusCircle,
  Eye,
  Edit,
  Trash2,
  ChevronDown,
  ChevronUp,
  Archive,
  Section,
} from "lucide-react"; // Icons

// --- Interfaces (Shared Data Structures for the Application) ---
interface Course {
  id: number;
  name: string;
  code: string;
}

interface Subject {
  id: number;
  code: string;
  name: string;
  description: string;
  prerequisites: string[];
}

interface Instructor {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
}

// New Room Interface
interface Room {
  id: string; // Assuming room_id is an integer
  room_name: string;
  capacity: number;
  type: string;
}

type Weekday =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

interface ClassSchedule {
  id?: string;
  sectionId?: string;
  subjectId: number;
  instructorId: string;
  day: Weekday;
  startTime: string;
  endTime: string;
  roomId: number; // Changed from 'room: string' to 'roomId: number'
  units: number; // Still part of the interface as it's fetched from backend
  type: "Lec" | "Lab" | string;
}

interface Section {
  id: string;
  sectionName: string;
  academicYearId: number;
  semesterId: number;
  courseId: number;
  capacity: number;
  currentEnrollment: number;
  schedules: ClassSchedule[];
  yearLevel: number;
}

interface Semester {
  semester_id: number;
  acad_year_id: number;
  semester_name: string;
  start_date: string;
  end_date: string;
  is_active: boolean;
}

interface AcademicYear {
  acad_year_id: number;
  year_start: number;
  year_end: number;
  name: string;
  is_current: boolean;
}

// --- API Base URL (Adjust if your backend is on a different host/port) ---
const API_BASE_URL = "http://localhost/ECGL_BACKEND/api/new-sections-admin";

// --- SweetAlert2 Utility Function ---
const showSwal = (
  icon: "success" | "error" | "warning" | "info" | "question",
  title: string,
  text: string,
  confirmButtonText = "OK"
) => {
  return Swal.fire({
    icon,
    title,
    text,
    confirmButtonText,
  });
};

// --- Global style for modal overlay ---
const divStyle = {
  backgroundColor: "rgba(0, 0, 0, 0.4)",
};

// --- API Call Helper with Enhanced Error Handling ---
async function apiCall<T>(url: string, options?: RequestInit): Promise<T> {
  try {
    const response = await fetch(url, options);

    if (!response.ok) {
      let errorMessage = `HTTP error! Status: ${response.status}`;
      const contentType = response.headers.get("content-type");

      if (contentType && contentType.includes("application/json")) {
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorData.error || errorMessage;
        } catch (jsonError) {
          errorMessage = `${errorMessage} (Failed to parse error JSON)`;
          console.error("JSON parsing error on API response:", jsonError);
        }
      } else {
        const errorText = await response.text();
        errorMessage = `${errorMessage}: ${errorText || response.statusText}`;
      }
      console.error(`API Error on ${url}:`, errorMessage, response);
      throw new Error(errorMessage);
    }

    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      return await response.json();
    } else {
      const text = await response.text();
      if (text) {
        try {
          return JSON.parse(text);
        } catch {
          return text as T;
        }
      }
      return {} as T;
    }
  } catch (networkError: any) {
    console.error(`Network or unexpected error on ${url}:`, networkError);
    throw new Error(
      `Network error or unexpected issue: ${networkError.message}`
    );
  }
}

// --- Add/Edit Schedule Modal Component ---
interface ScheduleModalProps {
  scheduleToEdit?: ClassSchedule | null;
  sectionId: string;
  subjects: Subject[];
  instructors: Instructor[];
  rooms: Room[]; // Added rooms prop
  onSave: (
    scheduleData: Omit<ClassSchedule, "id">,
    scheduleId?: string
  ) => Promise<void>;
  onClose: () => void;
  onRoomAdded: () => void; // Callback to re-fetch rooms in parent
  onAddScheduleSuccess?: () => void; // New callback for a successful save
}

const ScheduleModal: React.FC<ScheduleModalProps> = ({
  scheduleToEdit,
  sectionId,
  subjects,
  instructors,
  rooms,
  onSave,
  onClose,
  onRoomAdded,
  onAddScheduleSuccess,
}) => {
  const [day, setDay] = useState<Weekday>(scheduleToEdit?.day || "Monday");
  const [startTime, setStartTime] = useState(scheduleToEdit?.startTime || "");
  const [endTime, setEndTime] = useState(scheduleToEdit?.endTime || "");
  const [selectedRoomId, setSelectedRoomId] = useState<string | "addNewRoom">(
    String(scheduleToEdit?.roomId || 0)
  ); // Can be number or 'addNewRoom'
  const [type, setType] = useState(scheduleToEdit?.type || "Lec");
  const [selectedSubjectId, setSelectedSubjectId] = useState(
    scheduleToEdit?.subjectId || ""
  );
  const [selectedInstructorId, setSelectedInstructorId] = useState(
    scheduleToEdit?.instructorId || ""
  );

  const [newRoomName, setNewRoomName] = useState("");
  const [newRoomCapacity, setNewRoomCapacity] = useState(40);
  const [newRoomType, setNewRoomType] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Effect to set initial selectedInstructorId and update when instructors or scheduleToEdit changes
  useEffect(() => {
    if (scheduleToEdit?.instructorId) {
      setSelectedInstructorId(scheduleToEdit.instructorId);
    } else if (instructors && instructors.length > 0) {
      setSelectedInstructorId(instructors[0].id);
    } else {
      setSelectedInstructorId("");
    }
  }, [scheduleToEdit, instructors]);

  // Effect to set initial selectedSubjectId and update when subjects or scheduleToEdit changes
  useEffect(() => {
    if (scheduleToEdit?.subjectId) {
      setSelectedSubjectId(scheduleToEdit.subjectId);
    } else if (subjects && subjects.length > 0) {
      setSelectedSubjectId(String(subjects[0].id));
    } else {
      setSelectedSubjectId("");
    }
  }, [scheduleToEdit, subjects]);

  // Effect to set initial selectedRoomId and update when rooms or scheduleToEdit changes
  useEffect(() => {
    if (scheduleToEdit?.roomId) {
      setSelectedRoomId(String(scheduleToEdit.roomId));
    } else if (rooms && rooms.length > 0 && selectedRoomId !== "addNewRoom") {
      setSelectedRoomId(String(rooms[0].id));
    } else if (rooms && rooms.length === 0 && selectedRoomId !== "addNewRoom") {
      setSelectedRoomId(String(0)); // No rooms available, default to "Select a Room"
    }
  }, [scheduleToEdit, rooms, selectedRoomId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    let actualRoomId: number;

    try {
      if (selectedRoomId === "addNewRoom") {
        if (
          !newRoomName.trim() ||
          newRoomCapacity <= 0 ||
          !newRoomType.trim()
        ) {
          throw new Error(
            "Please fill all new room details (name, capacity, and type)."
          );
        }
        // Step 1: Add new room to the database
        const newRoomResult = await apiCall<{ id: number; message: string }>(
          `${API_BASE_URL}/rooms.php`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              room_name: newRoomName,
              capacity: newRoomCapacity,
              type: newRoomType,
            }),
          }
        );
        actualRoomId = newRoomResult.id;
        onRoomAdded(); // Notify parent to re-fetch rooms
        showSwal(
          "success",
          "Room Added!",
          `New room "${newRoomName}" added successfully.`
        );
      } else {
        actualRoomId = Number(selectedRoomId);
      }

      // Validate common schedule fields
      if (
        !day ||
        !startTime ||
        !endTime ||
        actualRoomId === 0 ||
        !type ||
        !selectedInstructorId ||
        !selectedSubjectId
      ) {
        throw new Error("Please fill all schedule fields.");
      }
      if (startTime >= endTime) {
        throw new Error("Start time must be before end time.");
      }

      // Step 2: Save the schedule with the determined roomId
      const scheduleData: Omit<ClassSchedule, "id" | "units"> = {
        sectionId,
        subjectId: Number(selectedSubjectId),
        instructorId: selectedInstructorId,
        day,
        startTime,
        endTime,
        roomId: actualRoomId,
        type,
      };
      await onSave(
        scheduleData as Omit<ClassSchedule, "id">,
        scheduleToEdit?.id
      ); // Cast back to original Omit type

      // Here is the new crucial part: if the onAddScheduleSuccess prop exists, call it.
      if (onAddScheduleSuccess) {
        onAddScheduleSuccess();
      }

      onClose();
      showSwal(
        "success",
        "Success",
        `Schedule ${scheduleToEdit ? "updated" : "added"} successfully!`
      );
    } catch (err: any) {
      setError(err.message || "Failed to save schedule.");
      showSwal("error", "Error", err.message || "Failed to save schedule.");
    } finally {
      setLoading(false);
    }
  };

  const weekdays: Weekday[] = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  return (
    <div
      className="fixed inset-0 overflow-y-auto h-full w-full z-50 flex items-center justify-center"
      style={divStyle}
    >
      <div className="relative p-8 bg-white w-full max-w-md rounded-lg shadow-xl">
        <div className="flex justify-between items-center pb-3">
          <h3 className="text-2xl font-bold text-gray-800">
            {scheduleToEdit ? "Edit Schedule" : "Add Schedule"}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 text-2xl"
          >
            &times;
          </button>
        </div>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="scheduleSubject"
              className="block text-sm font-medium text-gray-700"
            >
              Subject
            </label>
            <select
              id="scheduleSubject"
              value={selectedSubjectId}
              onChange={(e) => setSelectedSubjectId(e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
              required
            >
              {(subjects || []).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="scheduleInstructor"
              className="block text-sm font-medium text-gray-700"
            >
              Instructor
            </label>
            <select
              id="scheduleInstructor"
              value={selectedInstructorId}
              onChange={(e) => setSelectedInstructorId(e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
              required
            >
              {(instructors || []).map((i) => (
                <option key={i.id} value={i.id}>
                  {i.firstname} {i.lastname}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="day"
              className="block text-sm font-medium text-gray-700"
            >
              Day
            </label>
            <select
              id="day"
              value={day}
              onChange={(e) => setDay(e.target.value as Weekday)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
              required
            >
              {weekdays.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="startTime"
                className="block text-sm font-medium text-gray-700"
              >
                Start Time
              </label>
              <input
                type="time"
                id="startTime"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
                required
              />
            </div>
            <div>
              <label
                htmlFor="endTime"
                className="block text-sm font-medium text-gray-700"
              >
                End Time
              </label>
              <input
                type="time"
                id="endTime"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
                required
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="room"
              className="block text-sm font-medium text-gray-700"
            >
              Room
            </label>
            <select
              id="room"
              value={selectedRoomId}
              onChange={(e) =>
                setSelectedRoomId(
                  e.target.value === "addNewRoom"
                    ? "addNewRoom"
                    : e.target.value
                )
              }
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
              required
            >
              <option value={0}>Select a Room</option>
              {(rooms || []).map((r) => (
                <option key={r.id} value={r.id}>
                  {r.room_name} (Capacity: {r.capacity})
                </option>
              ))}
              <option value="addNewRoom">Add New Room...</option>
            </select>
          </div>

          {selectedRoomId === "addNewRoom" && (
            <>
              <div className="border-t pt-4 mt-4">
                <h4 className="text-lg font-semibold text-gray-800 mb-2">
                  New Room Details
                </h4>
                <div>
                  <label
                    htmlFor="newRoomName"
                    className="block text-sm font-medium text-gray-700"
                  >
                    New Room Name
                  </label>
                  <input
                    type="text"
                    id="newRoomName"
                    value={newRoomName}
                    onChange={(e) => setNewRoomName(e.target.value)}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
                    required={selectedRoomId === "addNewRoom"}
                  />
                </div>
                <div>
                  <label
                    htmlFor="newRoomCapacity"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Capacity
                  </label>
                  <input
                    type="number"
                    id="newRoomCapacity"
                    value={newRoomCapacity}
                    onChange={(e) => setNewRoomCapacity(Number(e.target.value))}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
                    required={selectedRoomId === "addNewRoom"}
                    min="1"
                  />
                </div>
                <div>
                  <label
                    htmlFor="newRoomType"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Type
                  </label>
                  <input
                    type="text"
                    id="newRoomType"
                    value={newRoomType}
                    onChange={(e) => setNewRoomType(e.target.value)}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
                    required={selectedRoomId === "addNewRoom"}
                  />
                </div>
              </div>
            </>
          )}
          <div>
            <label
              htmlFor="type"
              className="block text-sm font-medium text-gray-700"
            >
              Type
            </label>
            <select
              id="type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
              required
            >
              <option value="Lec">Lecture</option>
              <option value="Lab">Laboratory</option>
              <option value="Online">Online</option>
            </select>
          </div>
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          <div className="flex justify-end space-x-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save Schedule"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- View Section Details Modal Component ---
interface ViewSectionModalProps {
  section: Section;
  subjects: Subject[];
  instructors: Instructor[];
  academicYears: AcademicYear[];
  semesters: Semester[];
  courses: Course[];
  rooms: Room[]; // Added rooms prop
  onClose: () => void;
  onAddSchedule: (
    scheduleData: Omit<ClassSchedule, "id">,
    scheduleId?: string
  ) => Promise<void>;
  onEditSchedule: (
    sectionId: string,
    scheduleId: string,
    updatedScheduleData: Partial<ClassSchedule>
  ) => Promise<void>;
  onDeleteSchedule: (sectionId: string, scheduleId: string) => Promise<void>;
  onRoomAdded: () => void; // Callback to re-fetch rooms in parent
  fetchData: () => void; // New prop to re-fetch all data
}

const ViewSectionModal: React.FC<ViewSectionModalProps> = ({
  section,
  subjects,
  instructors,
  academicYears,
  semesters,
  courses,
  rooms,
  onClose,
  onAddSchedule,
  onEditSchedule,
  onDeleteSchedule,
  onRoomAdded,
  fetchData,
}) => {
  const getSubjectDetails = (subjectId: number) =>
    (subjects || []).find((s) => s.id === subjectId) || {
      id: "",
      code: "N/A",
      name: "Unknown Subject",
      description: "",
      prerequisites: [],
    };
  const getInstructorName = (instructorId: string) => {
    const instructor = (instructors || []).find((i) => i.id === instructorId);
    return instructor
      ? `${instructor.firstname} ${instructor.lastname}`
      : "Unassigned Instructor";
  };
  const getAcademicYearName = (acadYearId: number) =>
    (academicYears || []).find((y) => y.acad_year_id === acadYearId)?.name ||
    "Unknown Year";
  const getSemesterName = (semId: number) =>
    (semesters || []).find((s) => s.semester_id === semId)?.semester_name ||
    "Unknown Semester";
  const getCourseName = (courseId: number) =>
    (courses || []).find((c) => c.id === courseId)?.name || "Unknown Course";
  const getRoomName = useCallback(
    (roomId: string) =>
      (rooms || []).find((r) => r.id === roomId)?.room_name || "Unknown Room",
    [rooms]
  ); // New helper for room name
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [scheduleToEdit, setScheduleToEdit] = useState<ClassSchedule | null>(
    null
  );
  console.log(section);
  const handleOpenAddSchedule = () => {
    setScheduleToEdit(null);
    setIsScheduleModalOpen(true);
  };
  const handleOpenEditSchedule = (schedule: ClassSchedule) => {
    setScheduleToEdit(schedule);
    setIsScheduleModalOpen(true);
  };
  const handleSaveSchedule = async (
    scheduleData: Omit<ClassSchedule, "id">,
    scheduleId?: string
  ) => {
    if (scheduleId) {
      await onEditSchedule(section.id, scheduleId, scheduleData);
    } else {
      await onAddSchedule(section.id, scheduleData);
      fetchData(); // This is the crucial line to refresh the data
    }
  };
  const handleDeleteScheduleClick = async (schedule: ClassSchedule) => {
    const result = await showSwal(
      "warning",
      "Confirm Delete",
      "Are you sure you want to delete this schedule?",
      "Yes, delete it!"
    );
    if (result.isConfirmed) {
      try {
        await onDeleteSchedule(section.id, schedule.id!);
        showSwal("success", "Deleted!", "Schedule deleted successfully.");
      } catch (error: any) {
        showSwal(
          "error",
          "Error",
          error.message || "Failed to delete schedule."
        );
      }
    }
  };
  return (
    <div
      className="fixed inset-0 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4"
      style={divStyle}
    >
      <div className="relative p-8 bg-white w-full max-w-5xl rounded-lg shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center pb-3 border-b-2 mb-4">
          <h3 className="text-2xl font-bold text-gray-800">
            {" "}
            Section Details: {section.sectionName}{" "}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 text-2xl"
          >
            &times;
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700 text-base mb-6">
          <p>
            {" "}
            <strong>Academic Year:</strong>{" "}
            {getAcademicYearName(section.academicYearId)}{" "}
          </p>
          <p>
            {" "}
            <strong>Semester:</strong> {getSemesterName(section.semesterId)}{" "}
          </p>
          <p>
            {" "}
            <strong>Course:</strong> {getCourseName(Number(section.courseId))}{" "}
          </p>
          <p>
            {" "}
            <strong>Year Level:</strong> {section.yearLevel}{" "}
          </p>
          <p>
            {" "}
            <strong>Capacity:</strong> {section.capacity}{" "}
          </p>
          <p>
            {" "}
            <strong>Current Enrollment:</strong> {section.currentEnrollment}{" "}
          </p>
        </div>
        <div className="border-t pt-4 mt-4">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xl font-semibold text-gray-800">
              {" "}
              Section Schedule{" "}
            </h4>
            <button
              onClick={handleOpenAddSchedule}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center text-sm"
            >
              {" "}
              <PlusCircle className="h-4 w-4 mr-2" /> Add Schedule{" "}
            </button>
          </div>
          {section.schedules.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {" "}
                      Code{" "}
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {" "}
                      Description{" "}
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {" "}
                      Units{" "}
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {" "}
                      Type{" "}
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {" "}
                      Days{" "}
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {" "}
                      Start{" "}
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {" "}
                      End{" "}
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {" "}
                      Section{" "}
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {" "}
                      Room{" "}
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {" "}
                      Instructor{" "}
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {" "}
                      Actions{" "}
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {section.schedules.map((schedule) => {
                    const subject = getSubjectDetails(schedule.subjectId);
                    return (
                      <tr key={schedule.id}>
                        <td className="px-4 py-2 whitespace-nowrap text-sm font-medium text-gray-900">
                          {subject.code}
                        </td>
                        <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">
                          {subject.name}
                        </td>
                        <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">
                          {schedule.units}
                        </td>
                        <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">
                          {schedule.type}
                        </td>
                        <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">
                          {schedule.day}
                        </td>
                        <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">
                          {schedule.startTime}
                        </td>
                        <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">
                          {schedule.endTime}
                        </td>
                        <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">
                          {section.sectionName}
                        </td>
                        <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">
                          {getRoomName(String(schedule.roomId))}
                        </td>
                        <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">
                          {getInstructorName(schedule.instructorId)}
                        </td>
                        <td className="px-4 py-2 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleOpenEditSchedule(schedule)}
                              className="text-indigo-600 hover:text-indigo-900"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() =>
                                handleDeleteScheduleClick(schedule)
                              }
                              className="text-red-600 hover:text-red-900"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-4 text-gray-500">
              No schedules found for this section.
            </div>
          )}
        </div>

        <ScheduleModal
          isOpen={isScheduleModalOpen}
          onClose={() => setIsScheduleModalOpen(false)}
          scheduleToEdit={scheduleToEdit}
          sectionId={section.id}
          subjects={subjects}
          instructors={instructors}
          rooms={rooms}
          onSave={handleSaveSchedule}
          onRoomAdded={onRoomAdded}
          onAddScheduleSuccess={fetchData} // Pass the fetchData function to the modal
        />
      </div>
    </div>
  );
};
