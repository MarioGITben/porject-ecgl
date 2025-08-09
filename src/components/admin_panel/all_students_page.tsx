import React, { useState, useEffect, useMemo } from 'react';

const AllStudentsPage = () => {
    // State for search and filters
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCourse, setFilterCourse] = useState('');
    const [filterStatus, setFilterStatus] = useState('');

    // State for student data, loading, and error (future-proofing for backend)
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Dummy student data (will be replaced by API call in a real app)
    const dummyStudents = [
        { id: 1, name: 'John Doe', course: 'BSIT', status: 'Enrolled' },
        { id: 2, name: 'Jane Smith', course: 'BSHM', status: 'Admitted' },
        { id: 3, name: 'Michael Brown', course: 'BSCS', status: 'Applied' },
        { id: 4, name: 'Emily White', course: 'BSIT', status: 'Applied' },
        { id: 5, name: 'David Green', course: 'BSCS', status: 'Enrolled' },
        { id: 6, name: 'Sarah Black', course: 'BSHM', status: 'Enrolled' },
    ];

    // Simulate fetching data from a backend
    useEffect(() => {
        const fetchStudents = async () => {
            setLoading(true);
            setError(null);
            try {
                // In a real application, you'd make an API call here:
                // const response = await fetch('/api/students');
                // if (!response.ok) {
                //     throw new Error(`HTTP error! status: ${response.status}`);
                // }
                // const data = await response.json();
                // setStudents(data);

                // For now, use dummy data with a delay
                await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
                setStudents(dummyStudents);
            } catch (err) {
                setError('Failed to fetch students. Please try again.');
                console.error("Error fetching students:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchStudents();
    }, []); // Empty dependency array means this runs once on mount

    // Memoize filtered students to prevent unnecessary re-renders
    const filteredStudents = useMemo(() => {
        return students.filter(student => {
            const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCourse = filterCourse ? student.course === filterCourse : true;
            const matchesStatus = filterStatus ? student.status === filterStatus : true;
            return matchesSearch && matchesCourse && matchesStatus;
        });
    }, [students, searchTerm, filterCourse, filterStatus]);

    // Handler for search input change
    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    // Handler for course filter change
    const handleCourseChange = (e) => {
        setFilterCourse(e.target.value);
    };

    // Handler for status filter change
    const handleStatusChange = (e) => {
        setFilterStatus(e.target.value);
    };

    // Handler for export button
    const handleExport = () => {
        if (filteredStudents.length === 0) {
            alert("No students to export.");
            return;
        }

        const headers = ['ID', 'Name', 'Course', 'Status'];
        const rows = filteredStudents.map(s => [s.id, s.name, s.course, s.status]);

        let csvContent = "data:text/csv;charset=utf-8,"
            + headers.join(',') + "\n"
            + rows.map(e => e.join(',')).join('\n');

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "students.csv");
        document.body.appendChild(link); // Required for Firefox
        link.click();
        document.body.removeChild(link); // Clean up
    };

    // Placeholder action handlers
    const handleView = (studentId) => {
        console.log(`View student with ID: ${studentId}`);
        // In a real app, this would navigate to a detail page or open a modal
        alert(`Viewing details for student ID: ${studentId}`);
    };

    const handleEdit = (studentId) => {
        console.log(`Edit student with ID: ${studentId}`);
        // In a real app, this would navigate to an edit form or open an edit modal
        alert(`Editing student ID: ${studentId}`);
    };

    const handleDelete = (studentId) => {
        console.log(`Delete student with ID: ${studentId}`);
        // In a real app, this would typically open a confirmation dialog
        // and then send a DELETE request to the backend.
        if (window.confirm(`Are you sure you want to delete student ID: ${studentId}?`)) {
            // Simulate deletion for dummy data (not persistent)
            setStudents(prevStudents => prevStudents.filter(s => s.id !== studentId));
            alert(`Student ID: ${studentId} deleted (simulated).`);
        }
    };

    return (
        <div className="lg:ml-76 flex-1 p-8 bg-gray-100 min-h-screen">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">All Students</h1>

            <div className="bg-white p-6 rounded-lg shadow-md">
                {/* Search and Filter Section */}
                <div className="mb-4 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 md:space-x-4">
                    <input
                        type="text"
                        placeholder="Search students by name..."
                        value={searchTerm}
                        onChange={handleSearchChange}
                        className="flex-1 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                    <select
                        value={filterCourse}
                        onChange={handleCourseChange}
                        className="border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    >
                        <option value="">Filter by Course</option>
                        {/* Dynamically generate options from available courses in students data (optional but good) */}
                        {Array.from(new Set(dummyStudents.map(s => s.course))).map(course => (
                            <option key={course} value={course}>{course}</option>
                        ))}
                    </select>
                    <select
                        value={filterStatus}
                        onChange={handleStatusChange}
                        className="border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    >
                        <option value="">Filter by Status</option>
                        {/* Dynamically generate options from available statuses in students data (optional but good) */}
                        {Array.from(new Set(dummyStudents.map(s => s.status))).map(status => (
                            <option key={status} value={status}>{status}</option>
                        ))}
                    </select>
                    <button
                        onClick={handleExport}
                        disabled={filteredStudents.length === 0 && !loading} // Disable if no students or still loading
                        className={`px-4 py-2 rounded-md ${filteredStudents.length === 0 && !loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'} text-white`}
                    >
                        Export
                    </button>
                </div>

                {/* Loading, Error, and Student List Table */}
                {loading ? (
                    <div className="text-center py-8">
                        <p className="text-gray-600">Loading students...</p>
                        {/* You can add a spinner here */}
                    </div>
                ) : error ? (
                    <div className="text-center py-8 text-red-600">
                        <p>{error}</p>
                        <button
                            onClick={() => window.location.reload()} // Simple retry mechanism
                            className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                        >
                            Retry
                        </button>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        {filteredStudents.length === 0 && !searchTerm && !filterCourse && !filterStatus ? (
                            <div className="text-center py-8 text-gray-600">
                                <p>No students found. Add some students to get started!</p>
                            </div>
                        ) : filteredStudents.length === 0 && (searchTerm || filterCourse || filterStatus) ? (
                            <div className="text-center py-8 text-gray-600">
                                <p>No students match your current filters.</p>
                                <button
                                    onClick={() => { setSearchTerm(''); setFilterCourse(''); setFilterStatus(''); }}
                                    className="mt-4 bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400"
                                >
                                    Clear Filters
                                </button>
                            </div>
                        ) : (
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            ID
                                        </th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Name
                                        </th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Course
                                        </th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Status
                                        </th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredStudents.map((student) => (
                                        <tr key={student.id}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{student.id}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.name}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.course}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.status}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <button
                                                    onClick={() => handleView(student.id)}
                                                    className="text-blue-600 hover:text-blue-900 mr-4"
                                                >
                                                    View
                                                </button>
                                                <button
                                                    onClick={() => handleEdit(student.id)}
                                                    className="text-indigo-600 hover:text-indigo-900 mr-4"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(student.id)}
                                                    className="text-red-600 hover:text-red-900"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AllStudentsPage;