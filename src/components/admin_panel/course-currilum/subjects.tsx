import React, { useState, useEffect, useCallback } from 'react';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const MySwal = withReactContent(Swal);

// --- Interfaces ---
interface Subject {
  subject_id: string; 
  subject_code: string;
  subject_name: string; 
  description: string;
  credits: number;
  lecturer_hours: number;
  lab_hours: number;
  is_active: boolean;
}

// --- API Service ---
const API_BASE_URL = 'http://localhost/ecgl_backend/api/course-curriculum/subjects.php';

const subjectService = {
  async fetchSubjects(): Promise<Subject[]> {
    const response = await fetch(API_BASE_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data: Subject[] = await response.json();
    return data.map(subject => ({
      ...subject,
      subject_id: String(subject.subject_id),

      subject_name: subject.subject_name.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ')
    }));
  },

  async addSubject(subjectData: Omit<Subject, 'subject_id' | 'is_active'>): Promise<Subject> {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(subjectData),
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to add subject.');
    }
    const result = await response.json();
    if (!result.success) {
      throw new Error(result.message || 'Failed to add subject.');
    }
    return {
      ...result.subject,
      subject_id: String(result.subject.subject_id),
      subject_name: result.subject.subject_name.split(' ').map((word: string) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ')
    };
  },

  async updateSubject(subjectId: string, updatedData: Omit<Subject, 'subject_id' | 'is_active'>): Promise<Subject> {
    const response = await fetch(API_BASE_URL, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subject_id: subjectId, ...updatedData }),
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to update subject.');
    }
    const result = await response.json();
    if (!result.success) {
      throw new Error(result.message || 'Failed to update subject.');
    }
    return {
      ...result.subject,
      subject_id: String(result.subject.subject_id),
      subject_name: result.subject.subject_name.split(' ').map((word: string) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ')
    };
  },

  async deleteSubject(subjectId: string): Promise<{ success: boolean }> {
    const response = await fetch(`${API_BASE_URL}?subject_id=${subjectId}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to delete subject.');
    }
    const result = await response.json();
    if (!result.success) {
      throw new Error(result.message || 'Failed to delete subject.');
    }
    return { success: true };
  }
};

// --- Subject List Component ---
interface SubjectListProps {
  subjects: Subject[];
  onEdit: (subject: Subject) => void;
  onDelete: (id: string) => void;
}

const SubjectList: React.FC<SubjectListProps> = ({ subjects, onEdit, onDelete }) => {
  if (subjects.length === 0) {
    return <p className="text-gray-600 mt-4">No subjects available. Add a new subject!</p>;
  }

  return (
    <div className="mt-6 border-t border-gray-200 pt-6">
      <h3 className="text-xl font-semibold text-gray-700 mb-4">Available Subjects</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map(subject => (
          <div key={subject.subject_id} className="bg-gray-50 p-5 rounded-lg shadow-sm border border-gray-200">
            <h4 className="text-lg font-bold text-blue-700">{subject.subject_code}: {subject.subject_name}</h4>
            <p className="text-sm text-gray-600 mt-1">{subject.description}</p>
            <div className="mt-2 text-sm text-gray-500">
                <p>Credits: {subject.credits}</p>
                <p>Lecturer Hours: {subject.lecturer_hours}</p>
                <p>Lab Hours: {subject.lab_hours}</p>
            </div>
            <div className="mt-4 flex space-x-2">
              <button
                onClick={() => onEdit(subject)}
                className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition duration-200 text-sm"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(subject.subject_id)}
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

// --- Subject Form Component ---
interface SubjectFormProps {
  subjectToEdit?: Subject | null;
  onSubmit: (subjectData: Omit<Subject, 'subject_id' | 'is_active'>, id?: string) => Promise<void>;
  onCancel: () => void;
}

const SubjectForm: React.FC<SubjectFormProps> = ({ subjectToEdit, onSubmit, onCancel }) => {
  const [subject_code, setSubjectCode] = useState<string>(subjectToEdit?.subject_code || '');
  const [subject_name, setSubjectName] = useState<string>(subjectToEdit?.subject_name || '');
  const [description, setDescription] = useState<string>(subjectToEdit?.description || '');
  const [credits, setCredits] = useState<number>(subjectToEdit?.credits || 0);
  const [lecturer_hours, setLecturerHours] = useState<number>(subjectToEdit?.lecturer_hours || 0);
  const [lab_hours, setLabHours] = useState<number>(subjectToEdit?.lab_hours || 0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (subjectToEdit) {
      setSubjectCode(subjectToEdit.subject_code);
      setSubjectName(subjectToEdit.subject_name);
      setDescription(subjectToEdit.description);
      setCredits(subjectToEdit.credits);
      setLecturerHours(subjectToEdit.lecturer_hours);
      setLabHours(subjectToEdit.lab_hours);
    } else {
      setSubjectCode('');
      setSubjectName('');
      setDescription('');
      setCredits(0);
      setLecturerHours(0);
      setLabHours(0);
    }
  }, [subjectToEdit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const subjectData = {
        subject_code: subject_code.trim().toUpperCase(),
        subject_name: subject_name.trim(),
        description: description.trim(),
        credits,
        lecturer_hours,
        lab_hours,
      };

      if (!subjectData.subject_code || !subjectData.subject_name || !subjectData.description) {
        throw new Error('Subject Code, Name, and Description are required.');
      }
      
      await onSubmit(subjectData, subjectToEdit?.subject_id);
      
    } catch (err: any) {
      setError(err.message || 'Failed to save subject.');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 p-6 bg-blue-50 rounded-lg shadow-inner">
      <h3 className="text-xl font-semibold text-blue-800 mb-4">{subjectToEdit ? 'Edit Subject' : 'Add New Subject'}</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="subject_code" className="block text-sm font-medium text-gray-700">Subject Code</label>
          <input
            type="text"
            id="subject_code"
            value={subject_code}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSubjectCode(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
            required
            maxLength={50}
          />
        </div>
        <div>
          <label htmlFor="subject_name" className="block text-sm font-medium text-gray-700">Subject Name</label>
          <input
            type="text"
            id="subject_name"
            value={subject_name}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSubjectName(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setDescription(e.target.value)}
            rows={3}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
            required
          ></textarea>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
                <label htmlFor="credits" className="block text-sm font-medium text-gray-700">Credits</label>
                <input
                    type="number"
                    id="credits"
                    value={credits}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCredits(parseFloat(e.target.value))}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                    step="0.1"
                />
            </div>
            <div>
                <label htmlFor="lecturer_hours" className="block text-sm font-medium text-gray-700">Lecturer Hours</label>
                <input
                    type="number"
                    id="lecturer_hours"
                    value={lecturer_hours}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLecturerHours(parseFloat(e.target.value))}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                    step="0.1"
                />
            </div>
            <div>
                <label htmlFor="lab_hours" className="block text-sm font-medium text-gray-700">Lab Hours</label>
                <input
                    type="number"
                    id="lab_hours"
                    value={lab_hours}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLabHours(parseFloat(e.target.value))}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                    step="0.1"
                />
            </div>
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
            {loading ? 'Saving...' : (subjectToEdit ? 'Update Subject' : 'Add Subject')}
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

// --- Main SubjectsPage Component ---
const SubjectsPage: React.FC = () => {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showSubjectForm, setShowSubjectForm] = useState<boolean>(false);
  const [subjectToEdit, setSubjectToEdit] = useState<Subject | null>(null);

  const fetchSubjects = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await subjectService.fetchSubjects();
      setSubjects(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch subjects.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSubjects();
  }, [fetchSubjects]);

  const handleSaveSubject = async (subjectData: Omit<Subject, 'subject_id' | 'is_active'>, id: string | undefined = undefined) => {
    try {
      if (id) {
        const updatedSubject = await subjectService.updateSubject(id, subjectData);
        setSubjects(prevSubjects =>
          prevSubjects.map(subject => (subject.subject_id === id ? updatedSubject : subject))
        );
        MySwal.fire({
          icon: 'success',
          title: 'Updated!',
          text: 'Subject has been updated successfully.',
          timer: 1500,
          showConfirmButton: false
        });
      } else {
        const newSubject = await subjectService.addSubject(subjectData);
        setSubjects(prevSubjects => [...prevSubjects, newSubject]);
        MySwal.fire({
          icon: 'success',
          title: 'Added!',
          text: 'New subject has been added successfully.',
          timer: 1500,
          showConfirmButton: false
        });
      }
      setShowSubjectForm(false);
      setSubjectToEdit(null);
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to save subject.';
      setError(errorMessage);
      MySwal.fire({
        icon: 'error',
        title: 'Error!',
        text: errorMessage
      });
      throw err;
    }
  };

  const handleDeleteSubject = async (id: string) => {
    MySwal.fire({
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
          await subjectService.deleteSubject(id);
          setSubjects(prevSubjects => prevSubjects.filter(subject => subject.subject_id !== id));
          MySwal.fire(
            'Deleted!',
            'Your subject has been deleted.',
            'success'
          );
        } catch (err: any) {
          const errorMessage = err.message || 'Failed to delete subject.';
          setError(errorMessage);
          MySwal.fire(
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

  const handleEditSubject = (subject: Subject) => {
    setSubjectToEdit(subject);
    setShowSubjectForm(true);
  };

  const handleCancelForm = () => {
    setShowSubjectForm(false);
    setSubjectToEdit(null);
  };

  return (
    <div className="lg:ml-76 flex-1 p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Subjects Management</h1>

      <div className="mb-6 flex justify-end">
        <button
          onClick={() => { setShowSubjectForm(true); setSubjectToEdit(null); }}
          className="px-6 py-3 bg-green-600 text-white rounded-md shadow-md hover:bg-green-700 transition duration-200"
        >
          Add New Subject
        </button>
      </div>

      {showSubjectForm && (
        <SubjectForm
          subjectToEdit={subjectToEdit}
          onSubmit={handleSaveSubject}
          onCancel={handleCancelForm}
        />
      )}

      {loading && <p className="text-blue-600 text-center mt-8">Loading subjects...</p>}
      {error && <p className="text-red-600 text-center mt-8">Error: {error}</p>}

      {!loading && !error && (
        <SubjectList
          subjects={subjects}
          onEdit={handleEditSubject}
          onDelete={handleDeleteSubject}
        />
      )}
    </div>
  );
};

export default SubjectsPage;