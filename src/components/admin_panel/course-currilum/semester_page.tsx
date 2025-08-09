import React, { useState, useEffect, useCallback } from "react";
import Swal from "sweetalert2";
// --- Interfaces ---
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
  is_current: boolean;
  semesters?: Semester[];
}

// --- API Service ---
const API_BASE_URL =
  "http://localhost/ECGL_BACKEND/api/course-curriculum/academicYearSem.php";

const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Request failed");
  }
  return response.json();
};

const academicCalendarService = {
  async fetchAcademicYears(): Promise<AcademicYear[]> {
    const response = await fetch(`${API_BASE_URL}`);
    const data = await handleResponse(response);
    return data.data.map((year: any) => ({
      ...year,
      is_current: year.is_current === "1",
    }));
  },
  async addAcademicYear(yearStart: number, yearEnd: number): Promise<number> {
    const response = await fetch(`${API_BASE_URL}?action=add_academic_year`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ yearStart, yearEnd }),
    });
    const data = await handleResponse(response);
    return data.data.id;
  },

  async updateAcademicYear(
    id: number,
    yearStart: number,
    yearEnd: number
  ): Promise<void> {
    const response = await fetch(
      `${API_BASE_URL}?action=update_academic_year`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, yearStart, yearEnd }),
      }
    );
    await handleResponse(response);
  },

  async deleteAcademicYear(id: number): Promise<void> {
    const response = await fetch(
      `${API_BASE_URL}?action=delete_academic_year`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      }
    );
    await handleResponse(response);
  },

  async addSemester(
    acadYearId: number,
    name: string,
    startDate: string,
    endDate: string
  ): Promise<number> {
    const response = await fetch(`${API_BASE_URL}?action=add_semester`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ acadYearId, name, startDate, endDate }),
    });
    const data = await handleResponse(response);
    return data.data.id;
  },

  async updateSemester(
    id: number,
    name: string,
    startDate: string,
    endDate: string
  ): Promise<void> {
    const response = await fetch(`${API_BASE_URL}?action=update_semester`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id, name, startDate, endDate }),
    });
    await handleResponse(response);
  },

  async deleteSemester(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}?action=delete_semester`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });
    await handleResponse(response);
  },

  async setActiveAcademicYear(id: number): Promise<void> {
    const response = await fetch(
      `${API_BASE_URL}?action=set_active_academic_year`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      }
    );
    await handleResponse(response);
  },

  async setActiveSemester(
    acadYearId: number,
    semesterId: number
  ): Promise<void> {
    const response = await fetch(`${API_BASE_URL}?action=set_active_semester`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ acadYearId, semesterId }),
    });
    await handleResponse(response);
  },
};

// --- School Year List Component ---
interface SchoolYearListProps {
  academicYears: AcademicYear[];
  onEditAcademicYear: (year: AcademicYear) => void;
  onDeleteAcademicYear: (yearId: number) => void;
  onAddSemester: (yearId: number) => void;
  onEditSemester: (yearId: number, semester: Semester) => void;
  onDeleteSemester: (semesterId: number) => void;
  onSetActiveAcademicYear: (yearId: number) => void;
  onSetActiveSemester: (yearId: number, semesterId: number) => void;
}

const SchoolYearList: React.FC<SchoolYearListProps> = ({
  academicYears,
  onEditAcademicYear,
  onDeleteAcademicYear,
  onAddSemester,
  onEditSemester,
  onDeleteSemester,
  onSetActiveAcademicYear,
  onSetActiveSemester,
}) => {
  if (academicYears.length === 0) {
    return (
      <p className="text-gray-600 mt-4">
        No academic years defined. Add a new academic year!
      </p>
    );
  }
  const formatDate = (dateString: string): string => {
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  console.log(academicYears);
  return (
    <div className="mt-6 border-t border-gray-200 pt-6">
      <h3 className="text-xl font-semibold text-gray-700 mb-4">
        Defined Academic Calendar
      </h3>
      <div className="space-y-8">
        {academicYears.map((year) => (
          <div
            key={year.acad_year_id}
            className="bg-white p-6 rounded-lg shadow-md border border-gray-200"
          >
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-xl font-bold text-blue-700">
                Academic Year {year.year_start}-{year.year_end}
                {year.is_current && ( // Now works with boolean `true`/`false`
                  <span className="ml-3 px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">
                    Current Academic Year
                  </span>
                )}
              </h4>
              <div className="flex space-x-2">
                {!year.is_current && (
                  <button
                    onClick={() => onSetActiveAcademicYear(year.acad_year_id)}
                    className="px-4 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600 transition duration-200 text-sm"
                  >
                    Set Active
                  </button>
                )}
                <button
                  onClick={() => onEditAcademicYear(year)}
                  className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition duration-200 text-sm"
                >
                  Edit Year
                </button>
                <button
                  onClick={() => onDeleteAcademicYear(year.acad_year_id)}
                  className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition duration-200 text-sm"
                >
                  Delete Year
                </button>
              </div>
            </div>

            <h5 className="text-lg font-semibold text-gray-700 mt-6 mb-3">
              Semesters:
            </h5>
            {year.semesters && year.semesters.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {year.semesters.map((semester) => (
                  <div
                    key={semester.semester_id}
                    className="bg-gray-50 p-4 rounded-md shadow-sm border border-gray-100"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <h6 className="font-semibold text-indigo-600">
                        {semester.semester_name}
                        {Boolean(semester.is_active) && (
                          <span className="ml-2 px-2 py-0.5 bg-indigo-100 text-indigo-700 text-xs font-medium rounded-full">
                            Active Semester
                          </span>
                        )}
                      </h6>
                      <div className="flex space-x-1">
                        {!semester.is_active && (
                          <button
                            onClick={() =>
                              onSetActiveSemester(
                                year.acad_year_id,
                                semester.semester_id
                              )
                            }
                            className="px-3 py-1 bg-purple-400 text-white rounded-md hover:bg-purple-500 transition duration-200 text-xs"
                          >
                            Set Active
                          </button>
                        )}
                        <button
                          onClick={() =>
                            onEditSemester(year.acad_year_id, semester)
                          }
                          className="px-3 py-1 bg-yellow-400 text-white rounded-md hover:bg-yellow-500 transition duration-200 text-xs"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => onDeleteSemester(semester.semester_id)}
                          className="px-3 py-1 bg-red-400 text-white rounded-md hover:bg-red-500 transition duration-200 text-xs"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">
                      Term: {formatDate(semester.start_date)} to{" "}
                      {formatDate(semester.end_date)}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600 text-sm">
                No semesters defined for this academic year.
              </p>
            )}
            <button
              onClick={() => onAddSemester(year.acad_year_id)}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200 text-sm"
            >
              Add Semester
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Academic Year Form Component ---
interface AcademicYearFormProps {
  yearToEdit?: AcademicYear | null;
  onSubmit: (yearStart: number, yearEnd: number, id?: number) => Promise<void>;
  onCancel: () => void;
}

const AcademicYearForm: React.FC<AcademicYearFormProps> = ({
  yearToEdit,
  onSubmit,
  onCancel,
}) => {
  const [yearStart, setYearStart] = useState<number>(
    yearToEdit?.year_start || new Date().getFullYear()
  );
  const [yearEnd, setYearEnd] = useState<number>(
    yearToEdit?.year_end || new Date().getFullYear() + 1
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (!yearStart || !yearEnd) {
        throw new Error("Both years are required");
      }
      if (yearStart >= yearEnd) {
        throw new Error("Start year must be before end year");
      }
      await onSubmit(yearStart, yearEnd, yearToEdit?.acad_year_id);
    } catch (err: any) {
      setError(err.message || "Failed to save academic year");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 p-6 bg-blue-50 rounded-lg shadow-inner">
      <h3 className="text-xl font-semibold text-blue-800 mb-4">
        {yearToEdit ? "Edit Academic Year" : "Add New Academic Year"}
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="yearStart"
            className="block text-sm font-medium text-gray-700"
          >
            Start Year
          </label>
          <input
            type="number"
            id="yearStart"
            value={yearStart}
            onChange={(e) => setYearStart(parseInt(e.target.value))}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
            required
            min="2000"
            max="2100"
          />
        </div>
        <div>
          <label
            htmlFor="yearEnd"
            className="block text-sm font-medium text-gray-700"
          >
            End Year
          </label>
          <input
            type="number"
            id="yearEnd"
            value={yearEnd}
            onChange={(e) => setYearEnd(parseInt(e.target.value))}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
            required
            min="2001"
            max="2101"
          />
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <div className="flex space-x-3">
          <button
            type="submit"
            className={`px-5 py-2 rounded-md transition duration-200 ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
            disabled={loading}
          >
            {loading ? "Saving..." : yearToEdit ? "Update Year" : "Add Year"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 transition duration-200"
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

// --- Semester Form Component ---
interface SemesterFormProps {
  parentYearId: number;
  semesterToEdit?: Semester | null;
  onSubmit: (
    name: string,
    startDate: string,
    endDate: string,
    semesterId?: number
  ) => Promise<void>;
  onCancel: () => void;
}

const SemesterForm: React.FC<SemesterFormProps> = ({
  parentYearId,
  semesterToEdit,
  onSubmit,
  onCancel,
}) => {
  const [name, setName] = useState<string>(semesterToEdit?.semester_name || "");
  const [startDate, setStartDate] = useState<string>(
    semesterToEdit?.start_date || ""
  );
  const [endDate, setEndDate] = useState<string>(
    semesterToEdit?.end_date || ""
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (!name || !startDate || !endDate) {
        throw new Error("All fields are required for the semester");
      }
      if (new Date(startDate) >= new Date(endDate)) {
        throw new Error("Start date must be before end date");
      }
      await onSubmit(name, startDate, endDate, semesterToEdit?.semester_id);
    } catch (err: any) {
      setError(err.message || "Failed to save semester");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 p-6 bg-blue-50 rounded-lg shadow-inner">
      <h3 className="text-xl font-semibold text-blue-800 mb-4">
        {semesterToEdit ? "Edit Semester" : "Add New Semester"}
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="semesterName"
            className="block text-sm font-medium text-gray-700"
          >
            Semester Name (e.g., Fall 2023)
          </label>
          <input
            type="text"
            id="semesterName"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        <div>
          <label
            htmlFor="startDate"
            className="block text-sm font-medium text-gray-700"
          >
            Start Date
          </label>
          <input
            type="date"
            id="startDate"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        <div>
          <label
            htmlFor="endDate"
            className="block text-sm font-medium text-gray-700"
          >
            End Date
          </label>
          <input
            type="date"
            id="endDate"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <div className="flex space-x-3">
          <button
            type="submit"
            className={`px-5 py-2 rounded-md transition duration-200 ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
            disabled={loading}
          >
            {loading
              ? "Saving..."
              : semesterToEdit
              ? "Update Semester"
              : "Add Semester"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 transition duration-200"
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

// --- Main Component ---
const AcademicCalendarPage: React.FC = () => {
  const [academicYears, setAcademicYears] = useState<AcademicYear[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [showYearForm, setShowYearForm] = useState<boolean>(false);
  const [yearToEdit, setYearToEdit] = useState<AcademicYear | null>(null);

  const [showSemesterForm, setShowSemesterForm] = useState<boolean>(false);
  const [parentYearIdForSemester, setParentYearIdForSemester] = useState<
    number | null
  >(null);
  const [semesterToEdit, setSemesterToEdit] = useState<Semester | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await academicCalendarService.fetchAcademicYears();
      setAcademicYears(data);
    } catch (err: any) {
      const errorMessage =
        err.message || "Failed to fetch academic calendar data";
      setError(errorMessage);
      Swal.fire({
        title: "Error!",
        text: errorMessage,
        icon: "error",
        confirmButtonText: "OK",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Academic Year Handlers
  const handleSaveAcademicYear = async (
    yearStart: number,
    yearEnd: number,
    id?: number
  ) => {
    try {
      if (id) {
        await academicCalendarService.updateAcademicYear(
          id,
          yearStart,
          yearEnd
        );
        Swal.fire({
          title: "Success!",
          text: "Academic year updated successfully",
          icon: "success",
          confirmButtonText: "OK",
        });
      } else {
        await academicCalendarService.addAcademicYear(yearStart, yearEnd);
        Swal.fire({
          title: "Success!",
          text: "Academic year added successfully",
          icon: "success",
          confirmButtonText: "OK",
        });
      }
      await fetchData();
      setShowYearForm(false);
      setYearToEdit(null);
    } catch (err: any) {
      Swal.fire({
        title: "Error!",
        text: err.message || "Failed to save academic year",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  const handleDeleteAcademicYear = async (yearId: number) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await academicCalendarService.deleteAcademicYear(yearId);
          await fetchData();
          Swal.fire("Deleted!", "Academic year has been deleted.", "success");
        } catch (err: any) {
          Swal.fire({
            title: "Error!",
            text: err.message || "Failed to delete academic year",
            icon: "error",
            confirmButtonText: "OK",
          });
        }
      }
    });
  };

  const handleSetActiveAcademicYear = async (yearId: number) => {
    try {
      await academicCalendarService.setActiveAcademicYear(yearId);
      await fetchData();
      Swal.fire({
        title: "Success!",
        text: "Active academic year updated",
        icon: "success",
        confirmButtonText: "OK",
      });
    } catch (err: any) {
      Swal.fire({
        title: "Error!",
        text: err.message || "Failed to set active academic year",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  // Semester Handlers
  const handleSaveSemester = async (
    name: string,
    startDate: string,
    endDate: string,
    semesterId?: number
  ) => {
    try {
      if (semesterId) {
        await academicCalendarService.updateSemester(
          semesterId,
          name,
          startDate,
          endDate
        );
        Swal.fire({
          title: "Success!",
          text: "Semester updated successfully",
          icon: "success",
          confirmButtonText: "OK",
        });
      } else if (parentYearIdForSemester) {
        await academicCalendarService.addSemester(
          parentYearIdForSemester,
          name,
          startDate,
          endDate
        );
        Swal.fire({
          title: "Success!",
          text: "Semester added successfully",
          icon: "success",
          confirmButtonText: "OK",
        });
      }
      await fetchData();
      setShowSemesterForm(false);
      setParentYearIdForSemester(null);
      setSemesterToEdit(null);
    } catch (err: any) {
      Swal.fire({
        title: "Error!",
        text: err.message || "Failed to save semester",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  const handleDeleteSemester = async (semesterId: number) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await academicCalendarService.deleteSemester(semesterId);
          await fetchData();
          Swal.fire("Deleted!", "Semester has been deleted.", "success");
        } catch (err: any) {
          Swal.fire({
            title: "Error!",
            text: err.message || "Failed to delete semester",
            icon: "error",
            confirmButtonText: "OK",
          });
        }
      }
    });
  };

  const handleSetActiveSemester = async (
    yearId: number,
    semesterId: number
  ) => {
    try {
      await academicCalendarService.setActiveSemester(yearId, semesterId);
      await fetchData();
      Swal.fire({
        title: "Success!",
        text: "Active semester updated",
        icon: "success",
        confirmButtonText: "OK",
      });
    } catch (err: any) {
      Swal.fire({
        title: "Error!",
        text: err.message || "Failed to set active semester",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  return (
    <div className="lg:ml-76 flex-1 p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Academic Calendar Management
      </h1>

      <div className="mb-6 flex justify-end">
        <button
          onClick={() => {
            setShowYearForm(true);
            setYearToEdit(null);
          }}
          className="px-6 py-3 bg-green-600 text-white rounded-md shadow-md hover:bg-green-700 transition duration-200"
        >
          Add New Academic Year
        </button>
      </div>

      {showYearForm && (
        <AcademicYearForm
          yearToEdit={yearToEdit}
          onSubmit={handleSaveAcademicYear}
          onCancel={() => setShowYearForm(false)}
        />
      )}

      {showSemesterForm && (
        <SemesterForm
          parentYearId={parentYearIdForSemester || 0}
          semesterToEdit={semesterToEdit}
          onSubmit={handleSaveSemester}
          onCancel={() => setShowSemesterForm(false)}
        />
      )}

      {loading && (
        <p className="text-blue-600 text-center mt-8">
          Loading academic calendar data...
        </p>
      )}
      {error && <p className="text-red-600 text-center mt-8">Error: {error}</p>}

      {!loading && !error && (
        <SchoolYearList
          academicYears={academicYears}
          onEditAcademicYear={(year) => {
            setYearToEdit(year);
            setShowYearForm(true);
          }}
          onDeleteAcademicYear={handleDeleteAcademicYear}
          onAddSemester={(yearId) => {
            setParentYearIdForSemester(yearId);
            setShowSemesterForm(true);
          }}
          onEditSemester={(yearId, semester) => {
            setParentYearIdForSemester(yearId);
            setSemesterToEdit(semester);
            setShowSemesterForm(true);
          }}
          onDeleteSemester={handleDeleteSemester}
          onSetActiveAcademicYear={handleSetActiveAcademicYear}
          onSetActiveSemester={handleSetActiveSemester}
        />
      )}
    </div>
  );
};

export default AcademicCalendarPage;
