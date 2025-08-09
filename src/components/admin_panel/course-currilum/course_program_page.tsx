import { useState, useEffect, useCallback } from 'react';
import Swal from 'sweetalert2';

// --- Types ---
interface Course {
  id: string;
  name: string;
  description: string;
  code: string;
}

interface CourseFormData {
  name: string;
  description: string;
  code: string;
}

// --- API Service ---
const API_BASE_URL = 'http://localhost/ecgl_backend/api/course-curriculum/course.php';

const courseService = {
  async fetchCourses(): Promise<Course[]> {
    console.log('API: Fetching courses...');
    const response = await fetch(API_BASE_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.map((course: any) => ({
      id: String(course.course_id), 
      name: course.course_name,
      description: course.description,
      code: course.course_code,
    }));
  },

  async addCourse(courseData: Omit<Course, 'id'>): Promise<Course> {
    console.log('API: Adding course...', courseData);
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(courseData),
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    const result = await response.json();
    if (!result.success) {
      throw new Error(result.message || 'Failed to add course.');
    }
    return {
      id: String(result.course.id),
      ...result.course,
    };
  },

  async updateCourse(courseId: string, updatedData: Partial<Course>): Promise<Course> {
    console.log('API: Updating course...', courseId, updatedData);
    const response = await fetch(API_BASE_URL, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id: courseId, ...updatedData }),
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    const result = await response.json();
    if (!result.success) {
      throw new Error(result.message || 'Failed to update course.');
    }
    return {
      id: String(result.course.id),
      ...result.course,
    };
  },

  async deleteCourse(courseId: string): Promise<{ success: boolean }> {
    console.log('API: Deleting course...', courseId);
    const response = await fetch(`${API_BASE_URL}?id=${courseId}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    const result = await response.json();
    if (!result.success) {
      throw new Error(result.message || 'Failed to delete course.');
    }
    return { success: true };
  }
};

// --- Course List Component ---
interface CourseListProps {
  courses: Course[];
  onEdit: (course: Course) => void;
  onDelete: (id: string) => void;
}

const CourseList = ({ courses, onEdit, onDelete }: CourseListProps) => {
  if (courses.length === 0) {
    return <p className="text-gray-600 mt-4">No courses available. Add a new course!</p>;
  }

  return (
    <div className="mt-6 border-t border-gray-200 pt-6">
      <h3 className="text-xl font-semibold text-gray-700 mb-4">Available Courses</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(course => (
          <div key={course.id} className="bg-gray-50 p-5 rounded-lg shadow-sm border border-gray-200">
            <h1 className="text-3xl poppins-semibold text-blue-700">{course.code}</h1>
            <h4 className="text-lg font-bold text-blue-700">{course.name}</h4>
            <p className="text-sm text-gray-600 mt-1">{course.description}</p>

            <div className="mt-4 flex space-x-2">
              <button
                onClick={() => onEdit(course)}
                className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition duration-200 text-sm"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(course.id)}
                className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition duration-200 text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Course Form Component ---
interface CourseFormProps {
  courseToEdit: Course | null;
  onSubmit: (data: CourseFormData, id: string | null) => Promise<void>;
  onCancel: () => void;
}

const CourseForm = ({ courseToEdit, onSubmit, onCancel }: CourseFormProps) => {
  const [code, setCode] = useState(courseToEdit?.code || ''); // Corrected to use courseToEdit.code
  const [name, setName] = useState(courseToEdit?.name || '');
  const [description, setDescription] = useState(courseToEdit?.description || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (courseToEdit) {
      setCode(courseToEdit.code);
      setName(courseToEdit.name);
      setDescription(courseToEdit.description);
    } else {
      setCode('');
      setName('');
      setDescription('');
    }
  }, [courseToEdit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const courseData: CourseFormData = {
        code,
        name,
        description,
      };
      await onSubmit(courseData, courseToEdit?.id || null);
      if (!courseToEdit) {
        setCode('');
        setName('');
        setDescription('');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save course.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 p-6 bg-blue-50 rounded-lg shadow-inner">
      <h3 className="text-xl font-semibold text-blue-800 mb-4">{courseToEdit ? 'Edit Course' : 'Add New Course'}</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="code" className="block text-sm font-medium text-gray-700">Code Name</label>
          <input
            type="text"
            id="code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">Course Name</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <div className="flex space-x-3">
          <button
            type="submit"
            className={`px-5 py-2 rounded-md transition duration-200 ${
              loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
            disabled={loading}
          >
            {loading ? 'Saving...' : (courseToEdit ? 'Update Course' : 'Add Course')}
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

// --- Main CoursesProgramsPage Component ---
const CoursesProgramsPage = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCourseForm, setShowCourseForm] = useState(false);
  const [courseToEdit, setCourseToEdit] = useState<Course | null>(null);

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await courseService.fetchCourses();
      setCourses(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch courses.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const handleSaveCourse = async (courseData: CourseFormData, id: string | null = null) => {
        try {
            if (id) {
                const updatedCourse = await courseService.updateCourse(id, courseData);
                setCourses(prevCourses =>
                    prevCourses.map(course => (course.id === id ? updatedCourse : course))
                );
                Swal.fire({
                    icon: 'success',
                    title: 'Updated!',
                    text: 'Course has been updated successfully.',
                    timer: 1500,
                    showConfirmButton: false
                });
            } else {
                const newCourse = await courseService.addCourse(courseData);
                setCourses(prevCourses => [...prevCourses, newCourse]);
                Swal.fire({
                    icon: 'success',
                    title: 'Added!',
                    text: 'New course has been added successfully.',
                    timer: 1500,
                    showConfirmButton: false
                });
            }
            setShowCourseForm(false);
            setCourseToEdit(null);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to save course.';
            setError(errorMessage);
            Swal.fire({
                icon: 'error',
                title: 'Error!',
                text: errorMessage
            });
            throw err;
        }
    };

  const handleDeleteCourse = async (id: string) => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!'
        }).then(async (result) => {
            if (result.isConfirmed) {
                setLoading(true);
                setError(null);
                try {
                    await courseService.deleteCourse(id);
                    setCourses(prevCourses => prevCourses.filter(course => course.id !== id));
                    Swal.fire(
                        'Deleted!',
                        'Your course has been deleted.',
                        'success'
                    );
                } catch (err) {
                    const errorMessage = err instanceof Error ? err.message : 'Failed to delete course.';
                    setError(errorMessage);
                    Swal.fire(
                        'Error!',
                        errorMessage,
                        'error'
                    );
                } finally {
                    setLoading(false);
                }
            }
        });
    };

  const handleEditCourse = (course: Course) => {
    setCourseToEdit(course);
    setShowCourseForm(true);
  };

  const handleCancelForm = () => {
    setShowCourseForm(false);
    setCourseToEdit(null);
  };

  return (
    <div className="lg:ml-76 flex-1 p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Manage Courses</h1>

      <div className="mb-6 flex justify-end">
        <button
          onClick={() => { setShowCourseForm(true); setCourseToEdit(null); }}
          className="px-6 py-3 bg-green-600 text-white rounded-md shadow-md hover:bg-green-700 transition duration-200"
        >
          Add New Course
        </button>
      </div>

      {showCourseForm && (
        <CourseForm
          courseToEdit={courseToEdit}
          onSubmit={handleSaveCourse}
          onCancel={handleCancelForm}
        />
      )}

      {loading && <p className="text-blue-600 text-center mt-8">Loading courses...</p>}
      {error && <p className="text-red-600 text-center mt-8">Error: {error}</p>}

      {!loading && !error && (
        <CourseList
          courses={courses}
          onEdit={handleEditCourse}
          onDelete={handleDeleteCourse}
        />
      )}
    </div>
  );
};

export default CoursesProgramsPage;