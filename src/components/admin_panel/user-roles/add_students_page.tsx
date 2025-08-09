import React, { useState, useEffect, useMemo } from 'react';
import { PlusCircle, Save, XCircle } from 'lucide-react'; // Assuming you have lucide-react for icons

// Define the Student interface
interface Student {
  id: string; // This will be the unique student ID, e.g., "2025-00001"
  name: string;
  course: string;
  yearLevel: string;
  status: 'Enrolled' | 'Graduated' | 'On Leave' | 'Dropped';
}

const AddStudentPage: React.FC = () => {
  const [newStudent, setNewStudent] = useState<Omit<Student, 'id'>>({
    name: '',
    course: '',
    yearLevel: '',
    status: 'Enrolled', // Default status for new students
  });
  const [lastStudentId, setLastStudentId] = useState<string>(''); // To store the last generated ID or fetch from backend
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // In a real application, you would fetch the last student ID from your backend here.
  useEffect(() => {
    const fetchLastStudentId = async () => {
      setIsLoading(true);
      try {
        // --- Backend Integration Placeholder ---
        // In a real application, make an API call to get the last student ID.
        // Example (using a dummy endpoint for demonstration):
        // const response = await fetch('/api/last-student-id');
        // if (!response.ok) {
        //   throw new Error('Failed to fetch last student ID');
        // }
        // const data = await response.json();
        // setLastStudentId(data.lastId || `${new Date().getFullYear()}-00000`);
        // --- End Backend Integration Placeholder ---

        // For now, simulate fetching from local storage or setting a default
        const storedLastId = localStorage.getItem('lastStudentId');
        if (storedLastId) {
          setLastStudentId(storedLastId);
        } else {
          // If no ID is stored, start with a base for the current year.
          const currentYear = new Date().getFullYear();
          setLastStudentId(`${currentYear}-00000`);
        }
      } catch (error) {
        console.error('Error fetching last student ID:', error);
        // Fallback to a default if fetching fails
        const currentYear = new Date().getFullYear();
        setLastStudentId(`${currentYear}-00000`);
        setMessage({ type: 'error', text: 'Could not load current student ID sequence. Please check connection.' });
      } finally {
        setIsLoading(false);
      }
    };

    fetchLastStudentId();
  }, []); // Run once on component mount

  const generateNextStudentId = (lastId: string): string => {
    const currentYear = new Date().getFullYear();
    const [yearPart, sequencePart] = lastId.split('-');
    let nextSequenceNum = 1;

    // If the year part of the last ID matches the current year, increment the sequence
    if (yearPart === String(currentYear)) {
      nextSequenceNum = parseInt(sequencePart, 10) + 1;
    } else {
      // If the year has changed, reset the sequence to 1 for the new year
      nextSequenceNum = 1;
    }

    // Format the sequence number with leading zeros (e.g., 00001)
    const formattedSequence = String(nextSequenceNum).padStart(5, '0');
    return `${currentYear}-${formattedSequence}`;
  };

  // Use useMemo to re-calculate nextStudentId only when lastStudentId changes
  const nextGeneratedStudentId = useMemo(() => {
    if (lastStudentId) {
      return generateNextStudentId(lastStudentId);
    }
    // Fallback if lastStudentId is not yet loaded
    const currentYear = new Date().getFullYear();
    return `${currentYear}-00001`; // Default if no last ID is available yet
  }, [lastStudentId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewStudent((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    // Use the currently displayed nextGeneratedStudentId for submission
    const studentIdToSubmit = nextGeneratedStudentId;

    try {
      // --- Backend Integration Placeholder ---
      // In a real application, you'd send this to your backend
      // The backend should *ideally* generate and return the definitive ID.
      // We pass the frontend-generated ID here as a suggestion, but the backend
      // should still be the source of truth for uniqueness and incrementing.

      const studentToAdd: Student = { ...newStudent, id: studentIdToSubmit }; // Assign the ID

      console.log('Sending to backend (simulated):', studentToAdd);

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Simulate successful addition. In a real app, the response from the backend
      // would contain the *actual* student ID assigned by the server.
      // For this demo, we assume the frontend-generated ID is what gets used.
      const actualAssignedId = studentIdToSubmit; // Replace with response.data.id from backend

      setMessage({ type: 'success', text: `Student "${studentToAdd.name}" added successfully with ID: ${actualAssignedId}` });
      setLastStudentId(actualAssignedId); // Update the last ID based on what was *actually* assigned
      localStorage.setItem('lastStudentId', actualAssignedId); // Store for persistence (for this frontend demo)

      // Reset form
      setNewStudent({
        name: '',
        course: '',
        yearLevel: '',
        status: 'Enrolled',
      });
    } catch (error) {
      console.error('Failed to add student:', error);
      setMessage({ type: 'error', text: 'Failed to add student. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setNewStudent({
      name: '',
      course: '',
      yearLevel: '',
      status: 'Enrolled',
    });
    setMessage(null);
  };

  return (
    <div className="container mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
          <PlusCircle className="mr-3 text-indigo-600" size={32} />
          Add New Student
        </h2>
        <p className="text-gray-600 mb-8">
          Fill in the details below to enroll a new student after their application has been accepted.
        </p>

        {message && (
          <div
            className={`p-4 mb-6 rounded-md ${
              message.type === 'success' ? 'bg-green-100 text-green-700"}' : 'bg-red-100 text-red-700'
            }`}
            role="alert"
          >
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Display Next Student ID */}
          <div className="bg-indigo-50 p-4 rounded-md border border-indigo-200">
            <label className="block text-sm font-medium text-indigo-700 mb-1">
              Next Student ID (Preview)
            </label>
            <p className="text-xl font-bold text-indigo-900">
              {isLoading ? (
                <span className="text-gray-500">Loading ID...</span>
              ) : (
                nextGeneratedStudentId
              )}
            </p>
            <p className="text-xs text-indigo-600 mt-1">
              This ID will be assigned to the new student.
            </p>
          </div>

          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Student Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              value={newStudent.name}
              onChange={handleChange}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>

          <div>
            <label htmlFor="course" className="block text-sm font-medium text-gray-700 mb-1">
              Course
            </label>
            <input
              type="text"
              name="course"
              id="course"
              value={newStudent.course}
              onChange={handleChange}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>

          <div>
            <label htmlFor="yearLevel" className="block text-sm font-medium text-gray-700 mb-1">
              Year Level
            </label>
            <input
              type="text"
              name="yearLevel"
              id="yearLevel"
              value={newStudent.yearLevel}
              onChange={handleChange}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>

          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              id="status"
              name="status"
              value={newStudent.status}
              onChange={handleChange}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            >
              <option value="Enrolled">Enrolled</option>
              <option value="Graduated">Graduated</option>
              <option value="On Leave">On Leave</option>
              <option value="Dropped">Dropped</option>
            </select>
          </div>

          <div className="flex justify-end space-x-3 mt-8">
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center px-5 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <XCircle className="h-5 w-5 mr-2 text-gray-500" /> Clear
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center px-5 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Adding...
                </>
              ) : (
                <>
                  <Save className="h-5 w-5 mr-2" /> Add Student
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudentPage;