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
}) => {
  const [day, setDay] = useState<Weekday>(scheduleToEdit?.day || "Monday");
  const [startTime, setStartTime] = useState(scheduleToEdit?.startTime || "");
  const [endTime, setEndTime] = useState(scheduleToEdit?.endTime || "");
  const [selectedRoomId, setSelectedRoomId] = useState<string | "addNewRoom">(
    String(scheduleToEdit?.roomId || 0)
  ); // Can be number or 'addNewRoom'

  // const [units, setUnits] = useState(scheduleToEdit?.units || 0); // Removed units state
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
      // Removed units from validation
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
        // Removed units from Omit
        sectionId,
        subjectId: Number(selectedSubjectId),
        instructorId: selectedInstructorId,
        day,
        startTime,
        endTime,
        roomId: actualRoomId,
        // units, // Removed units from scheduleData
        type,
      };
      await onSave(
        scheduleData as Omit<ClassSchedule, "id">,
        scheduleToEdit?.id
      ); // Cast back to original Omit type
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
                    : Number(e.target.value)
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
    sectionId: string,
    scheduleData: Omit<ClassSchedule, "id">
  ) => Promise<void>;
  onEditSchedule: (
    sectionId: string,
    scheduleId: string,
    updatedScheduleData: Partial<ClassSchedule>
  ) => Promise<void>;
  onDeleteSchedule: (sectionId: string, scheduleId: string) => Promise<void>;
  onRoomAdded: () => void; // Callback to re-fetch rooms in parent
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
            Section Details: {section.sectionName}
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
            <strong>Academic Year:</strong>{" "}
            {getAcademicYearName(section.academicYearId)}
          </p>
          <p>
            <strong>Semester:</strong> {getSemesterName(section.semesterId)}
          </p>
          <p>
            <strong>Course:</strong> {getCourseName(Number(section.courseId))}
          </p>
          <p>
            <strong>Year Level:</strong> {section.yearLevel}
          </p>
          <p>
            <strong>Capacity:</strong> {section.capacity}
          </p>
          <p>
            <strong>Current Enrollment:</strong> {section.currentEnrollment}
          </p>
        </div>

        <div className="border-t pt-4 mt-4">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xl font-semibold text-gray-800">
              Section Schedule
            </h4>
            <button
              onClick={handleOpenAddSchedule}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center text-sm"
            >
              <PlusCircle className="h-4 w-4 mr-2" /> Add Schedule
            </button>
          </div>

          {section.schedules.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Code
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Description
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Units
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Days
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Start
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      End
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Section
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Room
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Instructor
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {section.schedules.map((schedule) => (
                    <tr key={schedule.id}>
                      <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                        {getSubjectDetails(Number(schedule.subjectId)).code}
                      </td>
                      <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                        {getSubjectDetails(Number(schedule.subjectId)).name}
                      </td>
                      <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                        {schedule.units}
                      </td>
                      <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                        {schedule.type}
                      </td>
                      <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                        {schedule.day}
                      </td>
                      <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                        {schedule.startTime}
                      </td>
                      <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                        {schedule.endTime}
                      </td>
                      <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                        {section.sectionName}
                      </td>
                      <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                        {getRoomName(String(schedule.roomId))}
                      </td>
                      <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                        {getInstructorName(schedule.instructorId)}
                      </td>
                      <td className="px-4 py-2 whitespace-nowrap text-sm font-medium flex space-x-2">
                        <button
                          onClick={() => handleOpenEditSchedule(schedule)}
                          className="text-indigo-600 hover:text-indigo-900"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteScheduleClick(schedule)}
                          className="text-red-600 hover:text-red-900"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-600 text-center py-4">
              No schedules defined for this section.
            </p>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400"
          >
            Close
          </button>
        </div>
      </div>
      {isScheduleModalOpen && (
        <ScheduleModal
          sectionId={section.id}
          subjects={subjects}
          instructors={instructors}
          rooms={rooms}
          scheduleToEdit={scheduleToEdit}
          onSave={handleSaveSchedule}
          onClose={() => setIsScheduleModalOpen(false)}
          onRoomAdded={onRoomAdded} // Pass the callback
        />
      )}
    </div>
  );
};

// --- Edit Section Modal Component ---
interface EditSectionModalProps {
  section: Section;
  academicYears: AcademicYear[];
  allSemesters: Semester[];
  courses: Course[];
  onClose: () => void;
  onUpdate: (id: string, updatedSection: Partial<Section>) => Promise<void>;
}

const EditSectionModal: React.FC<EditSectionModalProps> = ({
  section,
  academicYears,
  allSemesters,
  courses,
  onClose,
  onUpdate,
}) => {
  const [sectionName, setSectionName] = useState(section.sectionName);
  const [academicYearId, setAcademicYearId] = useState(section.academicYearId);
  const [semesterId, setSemesterId] = useState(section.semesterId);
  const [courseId, setCourseId] = useState(section.courseId);
  const [capacity, setCapacity] = useState(section.capacity);
  const [yearLevel, setYearLevel] = useState(section.yearLevel);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filteredSemesters = useMemo(() => {
    return (allSemesters || []).filter(
      (s) => s.acad_year_id === academicYearId
    );
  }, [academicYearId, allSemesters]);

  useEffect(() => {
    const isCurrentSemesterValid = filteredSemesters.some(
      (s) => s.semester_id === semesterId
    );
    if (!isCurrentSemesterValid && filteredSemesters.length > 0) {
      setSemesterId(filteredSemesters[0].semester_id);
    } else if (filteredSemesters.length === 0) {
      setSemesterId(0);
    }
  }, [academicYearId, filteredSemesters, semesterId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const updatedSection: Partial<Section> = {
        sectionName,
        academicYearId,
        semesterId,
        courseId,
        capacity,
        yearLevel,
      };
      await onUpdate(section.id, updatedSection);
      onClose();
      showSwal("success", "Success", "Section updated successfully!");
    } catch (err: any) {
      setError(err.message || "Failed to update section.");
      showSwal("error", "Error", err.message || "Failed to update section.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 overflow-y-auto h-full w-full z-50 flex items-center justify-center"
      style={divStyle}
    >
      <div className="relative p-8 bg-white w-full max-w-md rounded-lg shadow-xl">
        <div className="flex justify-between items-center pb-3">
          <h3 className="text-2xl font-bold text-gray-800">
            Edit Section: {section.sectionName}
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
              htmlFor="sectionName"
              className="block text-sm font-medium text-gray-700"
            >
              Section Name
            </label>
            <input
              type="text"
              id="sectionName"
              value={sectionName}
              onChange={(e) => setSectionName(e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
              required
            />
          </div>
          <div>
            <label
              htmlFor="academicYear"
              className="block text-sm font-medium text-gray-700"
            >
              Academic Year
            </label>
            <select
              id="academicYear"
              value={academicYearId}
              onChange={(e) => setAcademicYearId(Number(e.target.value))}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
              required
            >
              {academicYears.map((y) => (
                <option key={y.acad_year_id} value={y.acad_year_id}>
                  {y.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="semester"
              className="block text-sm font-medium text-gray-700"
            >
              Semester
            </label>
            <select
              id="semester"
              value={semesterId}
              onChange={(e) => setSemesterId(Number(e.target.value))}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
              required
            >
              {filteredSemesters.length > 0 ? (
                filteredSemesters.map((s) => (
                  <option key={s.semester_id} value={s.semester_id}>
                    {s.semester_name}
                  </option>
                ))
              ) : (
                <option value="">
                  No semesters available for this academic year
                </option>
              )}
            </select>
          </div>
          <div>
            <label
              htmlFor="course"
              className="block text-sm font-medium text-gray-700"
            >
              Course
            </label>
            <select
              id="course"
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
              required
            >
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="capacity"
              className="block text-sm font-medium text-gray-700"
            >
              Capacity
            </label>
            <input
              type="number"
              id="capacity"
              value={capacity}
              onChange={(e) => setCapacity(Number(e.target.value))}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
              required
              min="1"
            />
          </div>
          <div>
            <label
              htmlFor="yearLevel"
              className="block text-sm font-medium text-gray-700"
            >
              Year Level
            </label>
            <input
              type="number"
              id="yearLevel"
              value={yearLevel}
              onChange={(e) => setYearLevel(Number(e.target.value))}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
              required
              min="1"
              max="5"
            />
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
              {loading ? "Updating..." : "Update Section"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- Add Section Modal Component ---
interface AddSectionModalProps {
  onClose: () => void;
  onAdd: (
    newSection: Omit<Section, "id" | "currentEnrollment"> & {
      schedules: Omit<ClassSchedule, "id">[];
    }
  ) => Promise<void>;
  subjects: Subject[];
  instructors: Instructor[];
  academicYears: AcademicYear[];
  allSemesters: Semester[];
  courses: Course[];
  rooms: Room[]; // Added rooms prop
  onRoomAdded: () => void; // Callback to re-fetch rooms in parent
}

const AddSectionModal: React.FC<AddSectionModalProps> = ({
  onClose,
  onAdd,
  subjects,
  instructors,
  academicYears,
  allSemesters,
  courses,
  rooms,
  onRoomAdded,
}) => {
  const [sectionName, setSectionName] = useState("");
  const [academicYearId, setAcademicYearId] = useState(
    academicYears && academicYears.length > 0
      ? academicYears[0].acad_year_id
      : 0
  );
  const [courseId, setCourseId] = useState(
    courses && courses.length > 0 ? courses[0].id : ""
  );
  const [capacity, setCapacity] = useState(40);
  const [yearLevel, setYearLevel] = useState(1);
  const [schedules, setSchedules] = useState<Omit<ClassSchedule, "id">[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [scheduleToEdit, setScheduleToEdit] = useState<Omit<
    ClassSchedule,
    "id"
  > | null>(null);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const filteredSemesters = useMemo(() => {
    return (allSemesters || []).filter(
      (s) => s.acad_year_id === academicYearId
    );
  }, [academicYearId, allSemesters]);

  useEffect(() => {
    if (filteredSemesters.length > 0) {
      setSemesterId(filteredSemesters[0].semester_id);
    } else {
      setSemesterId(0);
    }
  }, [academicYearId, filteredSemesters]);

  const [semesterId, setSemesterId] = useState(
    filteredSemesters && filteredSemesters.length > 0
      ? filteredSemesters[0].semester_id
      : 0
  );

  const handleAddSchedule = (scheduleData: Omit<ClassSchedule, "id">) => {
    setSchedules((prevSchedules) => [...prevSchedules, scheduleData]);
  };

  const handleEditSchedule = (
    updatedScheduleData: Omit<ClassSchedule, "id">,
    index: number
  ) => {
    setSchedules((prevSchedules) =>
      prevSchedules.map((s, i) => (i === index ? updatedScheduleData : s))
    );
  };

  const handleDeleteSchedule = (index: number) => {
    setSchedules((prevSchedules) =>
      prevSchedules.filter((_, i) => i !== index)
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (
        !sectionName ||
        !academicYearId ||
        !semesterId ||
        !courseId ||
        capacity <= 0 ||
        yearLevel <= 0 ||
        schedules.length === 0
      ) {
        throw new Error(
          "Please fill all fields and add at least one schedule."
        );
      }
      const newSection = {
        sectionName,
        academicYearId,
        semesterId,
        courseId: Number(courseId),
        capacity,
        yearLevel,
        schedules,
      };
      await onAdd(newSection);
      onClose();
      showSwal("success", "Success", "Section added successfully!");
    } catch (err: any) {
      setError(err.message || "Failed to add section.");
      showSwal("error", "Error", err.message || "Failed to add section.");
    } finally {
      setLoading(false);
    }
  };

  const getSubjectName = (subjectId: number) =>
    (subjects || []).find((s) => s.id === subjectId)?.code || "N/A";
  console.log(subjects);
  console.log(schedules);
  const getInstructorName = (instructorId: string) => {
    const instructor = (instructors || []).find((i) => i.id === instructorId);
    return instructor
      ? `${instructor.firstname} ${instructor.lastname}`
      : "N/A";
  };

  const getRoomName = useCallback(
    (roomId: string) =>
      (rooms || []).find((r) => r.id === roomId)?.room_name || "Unknown Room",
    [rooms]
  );

  return (
    <div
      className="fixed inset-0 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4"
      style={divStyle}
    >
      <div className="relative p-8 bg-white w-full max-w-2xl rounded-lg shadow-xl">
        <div className="flex justify-between items-center pb-3">
          <h3 className="text-2xl font-bold text-gray-800">Add New Section</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 text-2xl"
          >
            &times;
          </button>
        </div>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="addSectionName"
                className="block text-sm font-medium text-gray-700"
              >
                Section Name
              </label>
              <input
                type="text"
                id="addSectionName"
                value={sectionName}
                onChange={(e) => setSectionName(e.target.value)}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
                required
              />
            </div>
            <div>
              <label
                htmlFor="addYearLevel"
                className="block text-sm font-medium text-gray-700"
              >
                Year Level
              </label>
              <input
                type="number"
                id="addYearLevel"
                value={yearLevel}
                onChange={(e) => setYearLevel(Number(e.target.value))}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
                required
                min="1"
                max="5"
              />
            </div>
            <div>
              <label
                htmlFor="addAcademicYear"
                className="block text-sm font-medium text-gray-700"
              >
                Academic Year
              </label>
              <select
                id="addAcademicYear"
                value={academicYearId}
                onChange={(e) => setAcademicYearId(Number(e.target.value))}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
                required
              >
                {academicYears.map((y) => (
                  <option key={y.acad_year_id} value={y.acad_year_id}>
                    {y.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="addSemester"
                className="block text-sm font-medium text-gray-700"
              >
                Semester
              </label>
              <select
                id="addSemester"
                value={semesterId}
                onChange={(e) => setSemesterId(Number(e.target.value))}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
                required
              >
                {filteredSemesters.length > 0 ? (
                  filteredSemesters.map((s) => (
                    <option key={s.semester_id} value={s.semester_id}>
                      {s.semester_name}
                    </option>
                  ))
                ) : (
                  <option value="">
                    No semesters available for this academic year
                  </option>
                )}
              </select>
            </div>
            <div>
              <label
                htmlFor="addCourse"
                className="block text-sm font-medium text-gray-700"
              >
                Course
              </label>
              <select
                id="addCourse"
                value={courseId}
                onChange={(e) => setCourseId(e.target.value)}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
                required
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="addCapacity"
                className="block text-sm font-medium text-gray-700"
              >
                Capacity
              </label>
              <input
                type="number"
                id="addCapacity"
                value={capacity}
                onChange={(e) => setCapacity(Number(e.target.value))}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
                required
                min="1"
              />
            </div>
          </div>

          <div className="border-t pt-4 mt-4">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-lg font-semibold text-gray-800">Schedules</h4>
              <button
                type="button"
                onClick={() => {
                  setScheduleToEdit(null);
                  setEditingIndex(null);
                  setIsScheduleModalOpen(true);
                }}
                className="px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center text-sm"
              >
                <PlusCircle className="h-4 w-4 mr-1" /> Add
              </button>
            </div>
            {schedules.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-left font-medium text-gray-500">
                        Subject
                      </th>
                      <th className="px-3 py-2 text-left font-medium text-gray-500">
                        Instructor
                      </th>
                      <th className="px-3 py-2 text-left font-medium text-gray-500">
                        Day
                      </th>
                      <th className="px-3 py-2 text-left font-medium text-gray-500">
                        Time
                      </th>
                      <th className="px-3 py-2 text-left font-medium text-gray-500">
                        Room
                      </th>
                      {/* Removed Units header */}
                      {/* <th className="px-3 py-2 text-left font-medium text-gray-500">Units</th> */}
                      <th className="px-3 py-2 text-left font-medium text-gray-500">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {schedules.map((schedule, index) => (
                      <tr key={index}>
                        <td className="px-3 py-2 whitespace-nowrap">
                          {getSubjectName(schedule.subjectId)}
                        </td>

                        <td className="px-3 py-2 whitespace-nowrap">
                          {getInstructorName(schedule.instructorId)}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap">
                          {schedule.day}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap">{`${schedule.startTime} - ${schedule.endTime}`}</td>
                        <td className="px-3 py-2 whitespace-nowrap">
                          {getRoomName(String(schedule.roomId))}
                        </td>
                        {/* Removed Units data cell */}
                        {/* <td className="px-3 py-2 whitespace-nowrap">{schedule.units}</td> */}
                        <td className="px-3 py-2 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => {
                              setScheduleToEdit(schedule);
                              setEditingIndex(index);
                              setIsScheduleModalOpen(true);
                            }}
                            className="text-indigo-600 hover:text-indigo-900 mr-2"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteSchedule(index)}
                            className="text-red-600 hover:text-red-900"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-600 text-center text-sm">
                No schedules added yet.
              </p>
            )}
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
              {loading ? "Adding..." : "Add Section"}
            </button>
          </div>
        </form>
      </div>
      {isScheduleModalOpen && (
        <ScheduleModal
          sectionId="new-section-temp"
          subjects={subjects}
          instructors={instructors}
          rooms={rooms}
          scheduleToEdit={scheduleToEdit}
          onSave={async (scheduleData) => {
            if (editingIndex !== null) {
              handleAddSchedule(scheduleData);
            } else {
              handleAddSchedule(scheduleData);
            }
          }}
          onClose={() => {
            setIsScheduleModalOpen(false);
            setEditingIndex(null);
          }}
          onRoomAdded={onRoomAdded} // Pass the callback
        />
      )}
    </div>
  );
};

// --- Main Section Management Page Component ---
const SectionManagementPage: React.FC = () => {
  const [sections, setSections] = useState<Section[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [academicYears, setAcademicYears] = useState<AcademicYear[]>([]);
  const [semesters, setSemesters] = useState<Semester[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]); // New state for rooms

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedSection, setSelectedSection] = useState<Section | null>(null);

  const [filterAcademicYear, setFilterAcademicYear] = useState<"all" | number>(
    "all"
  );
  const [filterCourse, setFilterCourse] = useState<"all" | string>("all");
  const [filterYearLevel, setFilterYearLevel] = useState<"all" | number>("all");

  const [searchTerm, setSearchTerm] = useState("");
  const [sortKey, setSortKey] = useState<keyof Section>("sectionName");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  // Helper functions for data mapping and retrieval from fetched data
  const getAcademicYearName = useCallback(
    (acadYearId: number) =>
      (academicYears || []).find((y) => y.acad_year_id === acadYearId)?.name ||
      "Unknown Year",
    [academicYears]
  );
  const getSemesterName = useCallback(
    (semId: number) =>
      (semesters || []).find((s) => s.semester_id === semId)?.semester_name ||
      "Unknown Semester",
    [semesters]
  );
  const getCourseCode = useCallback(
    (courseId: number) =>
      (courses || []).find((c) => c.id === courseId)?.code || "N/A",
    [courses]
  );
  const getCourseName = useCallback(
    (courseId: number) =>
      (courses || []).find((c) => c.id === courseId)?.name || "N/A",
    [courses]
  );
  const getRoomName = useCallback(
    (roomId: string) =>
      (rooms || []).find((r) => r.id === roomId)?.room_name || "Unknown Room",
    [rooms]
  );

  // --- Core Data Fetching Function ---
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch Sections
      const fetchedSections: any[] = await apiCall(
        `${API_BASE_URL}/sections.php`
      );

      // Fetch Academic Years and Semesters
      const acadSemData = await apiCall<{
        data: { academic_years: any[]; semesters: any[] };
      }>(`${API_BASE_URL}/academicYearSem.php`);
      const fetchedAcademicYears: AcademicYear[] = (
        acadSemData.data.academic_years || []
      ).map((y: any) => ({
        acad_year_id: Number(y.acad_year_id),
        year_start: Number(y.year_start),
        year_end: Number(y.year_end),
        name: `${y.year_start}-${y.year_end}`,
        is_current: y.is_current === "1",
      }));
      const fetchedSemesters: Semester[] = (
        acadSemData.data.semesters || []
      ).map((s: any) => ({
        semester_id: Number(s.semester_id),
        acad_year_id: Number(s.acad_year_id),
        semester_name: s.semester_name,
        start_date: s.start_date,
        end_date: s.end_date,
        is_active: s.is_active === "1" || s.is_active === 1,
      }));

      // Fetch Courses
      const fetchedCourses: Course[] = await apiCall(
        `${API_BASE_URL}/courses.php`
      );

      // Fetch Subjects
      const fetchedSubjects: Subject[] = await apiCall(
        `${API_BASE_URL}/subjects.php`
      );

      // Fetch Instructors
      const fetchedInstructors: Instructor[] = await apiCall(
        `${API_BASE_URL}/instructors.php`
      );

      // Fetch Rooms
      const fetchedRooms: Room[] = await apiCall(`${API_BASE_URL}/rooms.php`); 

      // Update states
      setAcademicYears(fetchedAcademicYears);
      setSemesters(fetchedSemesters);
      setCourses(fetchedCourses);
      setSubjects(fetchedSubjects);
      setInstructors(fetchedInstructors);
      setRooms(fetchedRooms); // Set rooms state
      setSections(fetchedSections);
    } catch (err: any) {
      setError(err.message || "Failed to fetch initial data.");
      showSwal(
        "error",
        "Error",
        err.message || "Failed to fetch initial data."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // --- CRUD Operations ---
  const handleAddSection = async (
    newSectionData: Omit<Section, "id" | "currentEnrollment"> & {
      schedules: Omit<ClassSchedule, "id">[];
    }
  ) => {
    try {
      const result = await apiCall<any>(`${API_BASE_URL}/sections.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newSectionData),
      });
      showSwal(
        "success",
        "Success",
        result.message || "Section added successfully!"
      );
      fetchData();
    } catch (err: any) {
      showSwal("error", "Error", err.message || "Failed to add section.");
    }
  };

  const handleUpdateSection = async (
    id: string,
    updatedData: Partial<Section>
  ) => {
    try {
      const payload = { section_id: id, ...updatedData };
      const result = await apiCall<any>(`${API_BASE_URL}/sections.php`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      showSwal(
        "success",
        "Success",
        result.message || "Section updated successfully!"
      );
      fetchData();
    } catch (err: any) {
      showSwal("error", "Error", err.message || "Failed to update section.");
    }
  };

  const handleDeleteSection = async (id: string) => {
    const result = await showSwal(
      "warning",
      "Confirm Delete",
      "Are you sure you want to delete this section?",
      "Yes, delete it!"
    );
    if (result.isConfirmed) {
      try {
        const apiResult = await apiCall<any>(
          `${API_BASE_URL}/sections.php?section_id=${id}`,
          {
            method: "DELETE",
          }
        );
        showSwal(
          "success",
          "Deleted!",
          apiResult.message || "Section deleted successfully."
        );
        fetchData();
      } catch (err: any) {
        showSwal("error", "Error", err.message || "Failed to delete section.");
      }
    }
  };

 
  const handleAddSchedule = async (
    sectionId: string,
    newScheduleData: Omit<ClassSchedule, "id">
  ) => {
    const newScheduleWithId: ClassSchedule = {
      ...newScheduleData,
      id: `sch-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      sectionId: sectionId,
    };

    setSections((prevSections) =>
      prevSections.map((s) =>
        s.id === sectionId
          ? { ...s, schedules: [...s.schedules, newScheduleWithId] }
          : s
      )
    );
    setSelectedSection((prevSection) =>
      prevSection && prevSection.id === sectionId
        ? {
            ...prevSection,
            schedules: [...prevSection.schedules, newScheduleWithId],
          }
        : prevSection
    );
   
  };

  const handleEditSchedule = async (
    sectionId: string,
    scheduleId: string,
    updatedScheduleData: Partial<ClassSchedule>
  ) => {
    setSections((prevSections) =>
      prevSections.map((s) =>
        s.id === sectionId
          ? {
              ...s,
              schedules: s.schedules.map((sch) =>
                sch.id === scheduleId ? { ...sch, ...updatedScheduleData } : sch
              ),
            }
          : s
      )
    );
    setSelectedSection((prevSection) =>
      prevSection && prevSection.id === sectionId
        ? {
            ...prevSection,
            schedules: prevSection.schedules.map((sch) =>
              sch.id === scheduleId ? { ...sch, ...updatedScheduleData } : sch
            ),
          }
        : prevSection
    );
    showSwal(
      "success",
      "Success",
      "Schedule updated locally. (Backend integration needed)"
    );
  };

  const handleDeleteSchedule = async (
    sectionId: string,
    scheduleId: string
  ) => {
    const result = await showSwal(
      "warning",
      "Confirm Delete",
      "Are you sure you want to delete this schedule?",
      "Yes, delete it!"
    );
    if (result.isConfirmed) {
      setSections((prevSections) =>
        prevSections.map((s) =>
          s.id === sectionId
            ? {
                ...s,
                schedules: s.schedules.filter((sch) => sch.id !== scheduleId),
              }
            : s
        )
      );
      setSelectedSection((prevSection) =>
        prevSection && prevSection.id === sectionId
          ? {
              ...prevSection,
              schedules: prevSection.schedules.filter(
                (sch) => sch.id !== scheduleId
              ),
            }
          : prevSection
      );
      showSwal(
        "success",
        "Deleted!",
        "Schedule deleted locally. (Backend integration needed)"
      );
    }
  };

  const handleViewSection = (section: Section) => {
    setSelectedSection(section);
    setIsViewModalOpen(true);
  };

  const handleEditSection = (section: Section) => {
    setSelectedSection(section);
    setIsEditModalOpen(true);
  };

  // --- Filtering and Sorting Logic ---
  const filteredAndSortedSections = useMemo(() => {
    let filtered = sections;

    if (filterAcademicYear !== "all") {
      filtered = filtered.filter(
        (s) => s.academicYearId === filterAcademicYear
      );
    }
    if (filterCourse !== "all") {
      filtered = filtered.filter((s) => s.courseId === filterCourse);
    }
    if (filterYearLevel !== "all") {
      filtered = filtered.filter((s) => s.yearLevel === filterYearLevel);
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (s) =>
          s.sectionName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          getCourseCode(s.courseId)
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
      );
    }

    return filtered.sort((a, b) => {
      const aValue = a[sortKey];
      const bValue = b[sortKey];

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortDirection === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      if (typeof aValue === "number" && typeof bValue === "number") {
        return sortDirection === "asc" ? aValue - bValue : bValue - aValue;
      }
      return 0;
    });
  }, [
    sections,
    filterAcademicYear,
    filterCourse,
    filterYearLevel,
    searchTerm,
    sortKey,
    sortDirection,
    getCourseCode,
  ]);

  const handleSort = (key: keyof Section) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };
  
  return (
    <div className="lg:ml-76 flex-1 p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        Section Management
      </h1>
      <p className="text-gray-600 mb-6">
        Manage all academic sections and their schedules.
      </p>

      {/* Controls */}
      <div className="mb-6 flex justify-end">
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center justify-center whitespace-nowrap"
        >
          <PlusCircle className="h-4 w-4 mr-2" /> Add New Section
        </button>
      </div>
      <div className="bg-white p-4 rounded-lg shadow-md mb-6 flex flex-wrap gap-4 items-center">
        {/* Academic Year Filter */}
        <div className="flex-1 min-w-[150px]">
          <label
            htmlFor="filterYear"
            className="block text-sm font-medium text-gray-700"
          >
            Academic Year
          </label>
          <select
            id="filterYear"
            value={filterAcademicYear}
            onChange={(e) =>
              setFilterAcademicYear(
                e.target.value === "all" ? "all" : Number(e.target.value)
              )
            }
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
          >
            <option value="all">All Years</option>
            {academicYears.map((y) => (
              <option key={y.acad_year_id} value={y.acad_year_id}>
                {y.name}
              </option>
            ))}
          </select>
        </div>
        {/* Course Filter */}
        <div className="flex-1 min-w-[150px]">
          <label
            htmlFor="filterCourse"
            className="block text-sm font-medium text-gray-700"
          >
            Course
          </label>
          <select
            id="filterCourse"
            value={filterCourse}
            onChange={(e) => setFilterCourse(e.target.value)}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
          >
            <option value="all">All Courses</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.code}
              </option>
            ))}
          </select>
        </div>
        {/* Year Level Filter */}
        <div className="flex-1 min-w-[150px]">
          <label
            htmlFor="filterYearLevel"
            className="block text-sm font-medium text-gray-700"
          >
            Year Level
          </label>
          <select
            id="filterYearLevel"
            value={filterYearLevel}
            onChange={(e) =>
              setFilterYearLevel(
                e.target.value === "all" ? "all" : Number(e.target.value)
              )
            }
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
          >
            <option value="all">All Levels</option>
            <option value={1}>1st Year</option>
            <option value={2}>2nd Year</option>
            <option value={3}>3rd Year</option>
            <option value={4}>4th Year</option>
            <option value={5}>5th Year</option>
          </select>
        </div>
        {/* Search and Add Button */}
        <div className="flex-grow flex items-end gap-2 w-full md:w-auto">
          <div className="flex-grow">
            <label
              htmlFor="search"
              className="block text-sm font-medium text-gray-700"
            >
              Search
            </label>
            <input
              type="text"
              id="search"
              placeholder="Search sections..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {loading && (
        <div className="text-center py-10">
          <div className="spinner-border text-blue-500" role="status">
            <span className="sr-only">Loading...</span>
          </div>
          <p className="mt-2 text-gray-600">Loading sections...</p>
        </div>
      )}
      {error && (
        <div
          className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg"
          role="alert"
        >
          <p>{error}</p>
        </div>
      )}
      {!loading && !error && filteredAndSortedSections.length === 0 && (
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <p className="text-gray-600">
            No sections found. Try adjusting your filters or add a new section.
          </p>
        </div>
      )}

      {!loading && !error && filteredAndSortedSections.length > 0 && (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                    onClick={() => handleSort("sectionName")}
                  >
                    Section Name{" "}
                    {sortKey === "sectionName" &&
                      (sortDirection === "asc" ? (
                        <ChevronUp className="inline h-4 w-4 ml-1" />
                      ) : (
                        <ChevronDown className="inline h-4 w-4 ml-1" />
                      ))}
                  </th>
                  <th
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                    onClick={() => handleSort("academicYearId")}
                  >
                    Academic Year{" "}
                    {sortKey === "academicYearId" &&
                      (sortDirection === "asc" ? (
                        <ChevronUp className="inline h-4 w-4 ml-1" />
                      ) : (
                        <ChevronDown className="inline h-4 w-4 ml-1" />
                      ))}
                  </th>
                  <th
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                    onClick={() => handleSort("semesterId")}
                  >
                    Semester{" "}
                    {sortKey === "semesterId" &&
                      (sortDirection === "asc" ? (
                        <ChevronUp className="inline h-4 w-4 ml-1" />
                      ) : (
                        <ChevronDown className="inline h-4 w-4 ml-1" />
                      ))}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Course
                  </th>
                  <th
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                    onClick={() => handleSort("yearLevel")}
                  >
                    Year Level{" "}
                    {sortKey === "yearLevel" &&
                      (sortDirection === "asc" ? (
                        <ChevronUp className="inline h-4 w-4 ml-1" />
                      ) : (
                        <ChevronDown className="inline h-4 w-4 ml-1" />
                      ))}
                  </th>
                  <th
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                    onClick={() => handleSort("capacity")}
                  >
                    Capacity{" "}
                    {sortKey === "capacity" &&
                      (sortDirection === "asc" ? (
                        <ChevronUp className="inline h-4 w-4 ml-1" />
                      ) : (
                        <ChevronDown className="inline h-4 w-4 ml-1" />
                      ))}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Enrollment
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredAndSortedSections.map((section) => (
                  <tr key={section.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {section.sectionName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {getAcademicYearName(section.academicYearId)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {getSemesterName(section.semesterId)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {getCourseCode(Number(section.courseId))}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {section.yearLevel}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {section.capacity}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {section.currentEnrollment}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => handleViewSection(section)}
                        className="text-blue-600 hover:text-blue-900 mx-1"
                      >
                        <Eye className="h-5 w-5 inline" />
                      </button>
                      <button
                        onClick={() => handleEditSection(section)}
                        className="text-indigo-600 hover:text-indigo-900 mx-1"
                      >
                        <Edit className="h-5 w-5 inline" />
                      </button>
                      <button
                        onClick={() => handleDeleteSection(section.id)}
                        className="text-red-600 hover:text-red-900 mx-1"
                      >
                        <Trash2 className="h-5 w-5 inline" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {isAddModalOpen && (
        <AddSectionModal
          onClose={() => setIsAddModalOpen(false)}
          onAdd={handleAddSection}
          subjects={subjects}
          instructors={instructors}
          academicYears={academicYears}
          allSemesters={semesters}
          courses={courses}
          rooms={rooms}
          onRoomAdded={fetchData} 
        />
      )}

      {isEditModalOpen && selectedSection && (
        <EditSectionModal
          section={selectedSection}
          academicYears={academicYears}
          allSemesters={semesters}
          courses={courses}
          onClose={() => {
            setIsEditModalOpen(false);
            setSelectedSection(null);
          }}
          onUpdate={handleUpdateSection}
        />
      )}

      {isViewModalOpen && selectedSection && (
        <ViewSectionModal
          section={selectedSection}
          subjects={subjects}
          instructors={instructors}
          academicYears={academicYears}
          semesters={semesters}
          courses={courses}
          rooms={rooms}
          onClose={() => {
            setIsViewModalOpen(false);
            setSelectedSection(null);
          }}
          onAddSchedule={handleAddSchedule}
          onEditSchedule={handleEditSchedule}
          onDeleteSchedule={handleDeleteSchedule}
          onRoomAdded={fetchData} // Pass fetchData to re-fetch rooms when a new one is added
        />
      )}
    </div>
  );
};

export default SectionManagementPage;
