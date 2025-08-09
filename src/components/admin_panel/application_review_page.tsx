import React, { useState, useEffect, useMemo } from 'react';
import { Eye, CheckCircle, XCircle } from 'lucide-react'; // Icons for view, accept, reject

// Define the shape of an Application object using a TypeScript interface
interface Document {
  type: string;
  name: string;
  url: string;
}

interface Application {
  id: string;
  name: string; // From Personal Information (full name combined)
  lastName: string; // From Personal Information
  firstName: string; // From Personal Information
  middleName: string; // From Personal Information
  suffix?: string; // From Personal Information
  desiredCourse: string; // From Desired Course
  email: string; // From Personal Information
  mobile: string; // From Personal Information
  landline?: string; // From Personal Information
  dob: string; // From Personal Information
  placeOfBirth: string; // From Personal Information
  address: string; // From Personal Information (Complete Address)
  zipCode: string; // From Personal Information
  region: string; // From Personal Information
  province: string; // From Personal Information
  townCity: string; // From Personal Information
  barangay: string; // From Personal Information
  lastSchool: string; // From Educational Information (Secondary School)
  status: 'Pending' | 'Accepted' | 'Rejected'; // Enforce specific status values
  gender: string; // From Personal Information
  civilStatus: string; // From Personal Information
  nationality: string; // From Personal Information
  religion: string; // From Personal Information

  // Educational Information
  primarySchool: string;
  primaryGradYear: string;
  secondarySchool: string;
  secondaryGradYear: string;
  tertiarySchool: string;
  tertiaryGradYear: string; // New field from image
  tertiaryCourse: string; // From image

  // Work Information
  isCurrentlyEmployed: boolean;
  worksInShifts: boolean; // From image
  employer: string;
  workPosition: string;

  // Family Connected to NCST
  isNCSTStudent: boolean;
  noOfSiblings: number;
  isNCSTEmployee: boolean;
  ncstRelationship: string;

  // How did Student come to know about NCST?
  howHeard: string;
  otherInformationSource?: string; // From image

  // Other checkboxes
  isTransferree: boolean;
  isALSGraduate: boolean;
  isReturnee: boolean;
  isDTSStudent: boolean;
  isCrossEnrollee: boolean;
  isForeignStudent: boolean;

  // Parent/Guardian Information
  fatherFamilyName: string; // From image
  fatherGivenName: string; // From image
  fatherMiddleName: string; // From image
  fatherIsDeceased: boolean; // From image
  fatherAddress: string; // From image (Father's Complete Address)
  fatherLandline: string; // From image
  fatherMobile: string; // From image
  fatherOccupation: string; // From image

  motherFamilyName: string; // From image
  motherGivenName: string; // From image
  motherMiddleName: string; // From image
  motherMaidenFamilyName: string; // From image
  motherMaidenGivenName: string; // From image
  motherMaidenMiddleName: string; // From image
  motherIsDeceased: boolean; // From image
  motherAddress: string; // From image (Mother's Complete Address)
  motherLandline: string; // From image
  motherMobile: string; // From image
  motherOccupation: string; // From image

  guardianFamilyName: string; // From image
  guardianGivenName: string; // From image
  guardianMiddleName: string; // From image
  guardianAddress: string; // From image (Guardian Complete Address)
  guardianLandline: string; // From image
  guardianMobile: string; // From image
  guardianOccupation: string; // From image
  guardianRelationship: string; // From image

  applicationDate?: string; // Added applicationDate, assuming it might come from backend
  documents: Document[];
}

// Define props for ApplicationDetailModalContent
interface ApplicationDetailModalContentProps {
  application: Application | null; // Can be Application object or null
  onClose: () => void;
  onAccept: (appId: string) => void;
  onReject: (appId: string) => void;
}

const ApplicationDetailModalContent: React.FC<ApplicationDetailModalContentProps> = ({ application, onClose, onAccept, onReject }) => {
  if (!application) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">Review Application: {application.firstName} {application.lastName}</h2>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
        >
          <XCircle className="h-6 w-6" />
        </button>

        <div className="space-y-6 text-gray-700 text-sm">
          {/* Desired Course */}
          <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Desired Course</h3>
            <p><strong>Course:</strong> {application.desiredCourse}</p>
          </div>

          {/* Personal Information */}
          <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
              <div><strong>Name:</strong> {application.lastName}, {application.firstName} {application.middleName} {application.suffix}</div>
              <div><strong>Address:</strong> {application.address}, {application.barangay}, {application.townCity}, {application.province}, {application.region} {application.zipCode}</div>
              <div><strong>Email:</strong> {application.email}</div>
              <div><strong>Mobile No:</strong> {application.mobile}</div>
              <div><strong>Landline:</strong> {application.landline || 'N/A'}</div>
              <div><strong>Date of Birth:</strong> {application.dob}</div>
              <div><strong>Place of Birth:</strong> {application.placeOfBirth}</div>
              <div><strong>Gender:</strong> {application.gender}</div>
              <div><strong>Civil Status:</strong> {application.civilStatus}</div>
              <div><strong>Nationality:</strong> {application.nationality}</div>
              <div><strong>Religion:</strong> {application.religion}</div>
            </div>
          </div>

          {/* Educational Information */}
          <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Educational Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
              <div><strong>Primary:</strong> {application.primarySchool} ({application.primaryGradYear})</div>
              <div><strong>Secondary:</strong> {application.secondarySchool} ({application.secondaryGradYear})</div>
              <div><strong>Tertiary:</strong> {application.tertiarySchool} ({application.tertiaryGradYear}) - {application.tertiaryCourse}</div>
            </div>
          </div>

          {/* Work Information */}
          <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Work Information</h3>
            <p><strong>Currently Employed:</strong> {application.isCurrentlyEmployed ? 'Yes' : 'No'}</p>
            {application.isCurrentlyEmployed && (
              <>
                <p><strong>Works in Shifts:</strong> {application.worksInShifts ? 'Yes' : 'No'}</p>
                <p><strong>Employer:</strong> {application.employer}</p>
                <p><strong>Position:</strong> {application.workPosition}</p>
              </>
            )}
          </div>

          {/* Family Connected to NCST */}
          <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Family Connected to NCST</h3>
            <p><strong>NCST Student:</strong> {application.isNCSTStudent ? 'Yes' : 'No'}</p>
            <p><strong>No. of Siblings:</strong> {application.noOfSiblings}</p>
            <p><strong>NCST Employee:</strong> {application.isNCSTEmployee ? 'Yes' : 'No'}</p>
            {application.isNCSTEmployee && <p><strong>Relationship to NCST Employee:</strong> {application.ncstRelationship}</p>}
          </div>

          {/* Parent/Guardian Information */}
          <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Parent/Guardian Information</h3>
            <div className="mb-4">
              <h4 className="font-medium">Father</h4>
              <p><strong>Name:</strong> {application.fatherFamilyName}, {application.fatherGivenName} {application.fatherMiddleName}</p>
              <p><strong>Deceased:</strong> {application.fatherIsDeceased ? 'Yes' : 'No'}</p>
              <p><strong>Address:</strong> {application.fatherAddress}</p>
              <p><strong>Landline:</strong> {application.fatherLandline}</p>
              <p><strong>Mobile:</strong> {application.fatherMobile}</p>
              <p><strong>Occupation:</strong> {application.fatherOccupation}</p>
            </div>
            <div className="mb-4">
              <h4 className="font-medium">Mother</h4>
              <p><strong>Name:</strong> {application.motherFamilyName}, {application.motherGivenName} {application.motherMiddleName}</p>
              <p><strong>Maiden Name:</strong> {application.motherMaidenFamilyName}, {application.motherMaidenGivenName} {application.motherMaidenMiddleName}</p>
              <p><strong>Deceased:</strong> {application.motherIsDeceased ? 'Yes' : 'No'}</p>
              <p><strong>Address:</strong> {application.motherAddress}</p>
              <p><strong>Landline:</strong> {application.motherLandline}</p>
              <p><strong>Mobile:</strong> {application.motherMobile}</p>
              <p><strong>Occupation:</strong> {application.motherOccupation}</p>
            </div>
            <div>
              <h4 className="font-medium">Guardian</h4>
              <p><strong>Name:</strong> {application.guardianFamilyName}, {application.guardianGivenName} {application.guardianMiddleName}</p>
              <p><strong>Address:</strong> {application.guardianAddress}</p>
              <p><strong>Landline:</strong> {application.guardianLandline}</p>
              <p><strong>Mobile:</strong> {application.guardianMobile}</p>
              <p><strong>Occupation:</strong> {application.guardianOccupation}</p>
              <p><strong>Relationship:</strong> {application.guardianRelationship}</p>
            </div>
          </div>

          {/* Other Details */}
          <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Other Details</h3>
            <p><strong>How Heard About NCST:</strong> {application.howHeard}</p>
            {application.otherInformationSource && <p><strong>Other Information Source:</strong> {application.otherInformationSource}</p>}
            <p><strong>Transferree:</strong> {application.isTransferree ? 'Yes' : 'No'}</p>
            <p><strong>ALS Graduate:</strong> {application.isALSGraduate ? 'Yes' : 'No'}</p>
            <p><strong>Returnee:</strong> {application.isReturnee ? 'Yes' : 'No'}</p>
            <p><strong>DTS Student:</strong> {application.isDTSStudent ? 'Yes' : 'No'}</p>
            <p><strong>Cross Enrollee:</strong> {application.isCrossEnrollee ? 'Yes' : 'No'}</p>
            <p><strong>Foreign Student:</strong> {application.isForeignStudent ? 'Yes' : 'No'}</p>
          </div>

          {/* Documents Section (simplified) */}
          <div className="mt-8">
            <h3 className="text-xl font-semibold text-gray-700 mb-4 border-b pb-2">Required Documents</h3>
            <ul className="list-disc pl-5 text-gray-700">
                {application.documents && application.documents.length > 0 ? (
                    application.documents.map((doc, index) => (
                        <li key={index} className="flex items-center justify-between py-1">
                          <span>{doc.type}: {doc.name}</span>
                          <a href={doc.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View</a>
                        </li>
                    ))
                ) : (
                    <li>No documents uploaded.</li>
                )}
            </ul>
          </div>

          <p className="text-base mt-6"><strong>Application Status:</strong> <span className={`font-semibold ${
            application.status === 'Pending' ? 'text-yellow-600' :
            application.status === 'Accepted' ? 'text-green-600' : 'text-red-600'
          }`}>{application.status}</span></p>
        </div>

        {/* Action Buttons for Admin */}
        <div className="mt-8 flex justify-end space-x-4">
          <button
            onClick={() => onAccept(application.id)}
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center"
          >
            <CheckCircle className="h-5 w-5 mr-2" /> Accept
          </button>
          <button
            onClick={() => onReject(application.id)}
            className="px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 flex items-center"
          >
            <XCircle className="h-5 w-5 mr-2" /> Reject
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const ApplicationReviewPage: React.FC = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Filter states
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [courseFilter, setCourseFilter] = useState<string>('');

  // Extract unique courses for the filter dropdown
  const uniqueCourses = useMemo(() => {
    const courses = new Set<string>();
    applications.forEach(app => courses.add(app.desiredCourse));
    return Array.from(courses).sort();
  }, [applications]); // Recalculate only when applications change

  useEffect(() => {
    // In a real application, you would fetch this data from your backend API
    // using axios or fetch.
    const fetchApplications = async () => {
      // Simulating API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      setApplications([
        {
          id: 'app001',
          name: 'Maria Clara D. Santos',
          lastName: 'Santos',
          firstName: 'Maria Clara',
          middleName: 'D.',
          suffix: '',
          desiredCourse: 'Bachelor of Science in Information Technology',
          email: 'maria.santos@example.com',
          mobile: '09171234567',
          landline: '',
          dob: '2005-03-15',
          placeOfBirth: 'Imus City, Cavite',
          address: '123 Rizal St.',
          zipCode: '4103',
          region: 'CALABARZON',
          province: 'Cavite',
          townCity: 'Imus City',
          barangay: 'San Juan',
          lastSchool: 'Cavite National High School',
          status: 'Pending',
          gender: 'Female',
          civilStatus: 'Single',
          nationality: 'Filipino',
          religion: 'Roman Catholic',
          primarySchool: 'Imus Elementary School', primaryGradYear: '2017',
          secondarySchool: 'Cavite National High School', secondaryGradYear: '2023',
          tertiarySchool: '', tertiaryGradYear: '', tertiaryCourse: '',
          isCurrentlyEmployed: false, worksInShifts: false, employer: '', workPosition: '',
          isNCSTStudent: false, noOfSiblings: 0, isNCSTEmployee: false, ncstRelationship: '',
          howHeard: 'Social Media', otherInformationSource: '',
          isTransferree: false, isALSGraduate: false, isReturnee: false, isDTSStudent: false, isCrossEnrollee: false, isForeignStudent: false,
          fatherFamilyName: 'Santos', fatherGivenName: 'Juan', fatherMiddleName: 'C.', fatherIsDeceased: false,
          fatherAddress: '123 Rizal St., Brgy. San Juan, Imus City, Cavite', fatherLandline: '', fatherMobile: '09181112222', fatherOccupation: 'Engineer',
          motherFamilyName: 'Santos', motherGivenName: 'Maria', motherMiddleName: 'G.',
          motherMaidenFamilyName: 'De La Cruz', motherMaidenGivenName: 'Maria', motherMaidenMiddleName: 'A.',
          motherIsDeceased: false, motherAddress: '123 Rizal St., Brgy. San Juan, Imus City, Cavite', motherLandline: '', motherMobile: '09193334444', motherOccupation: 'Teacher',
          guardianFamilyName: '', guardianGivenName: '', guardianMiddleName: '', guardianAddress: '', guardianLandline: '', guardianMobile: '', guardianOccupation: '', guardianRelationship: '',
          applicationDate: '2025-07-20', // Example date
          documents: [
            { type: 'Birth Certificate', name: 'birth_cert_maria.pdf', url: '/dummy/birth_cert.pdf' },
            { type: 'Good Moral Certificate', name: 'good_moral_maria.pdf', url: '/dummy/good_moral.pdf' },
          ]
        },
        {
          id: 'app002',
          name: 'Jose P. Dela Cruz',
          lastName: 'Dela Cruz',
          firstName: 'Jose',
          middleName: 'P.',
          suffix: '',
          desiredCourse: 'Bachelor of Science in Hotel Management',
          email: 'jose.delacruz@example.com',
          mobile: '09998765432',
          landline: '',
          dob: '2004-11-20',
          placeOfBirth: 'Dasmariñas City, Cavite',
          address: '456 Mabini Ave.',
          zipCode: '4114',
          region: 'CALABARZON',
          province: 'Cavite',
          townCity: 'Dasmariñas City',
          barangay: 'Poblacion',
          lastSchool: 'Dasmariñas Integrated High School',
          status: 'Pending',
          gender: 'Male',
          civilStatus: 'Single',
          nationality: 'Filipino',
          religion: 'Iglesia ni Cristo',
          primarySchool: 'Dasmariñas Elementary School', primaryGradYear: '2016',
          secondarySchool: 'Dasmariñas Integrated High School', secondaryGradYear: '2022',
          tertiarySchool: '', tertiaryGradYear: '', tertiaryCourse: '',
          isCurrentlyEmployed: true, worksInShifts: false, employer: 'Hotel XYZ', workPosition: 'Front Desk Officer',
          isNCSTStudent: false, noOfSiblings: 0, isNCSTEmployee: false, ncstRelationship: '',
          howHeard: 'Friend/Family', otherInformationSource: '',
          isTransferree: true, isALSGraduate: false, isReturnee: false, isDTSStudent: false, isCrossEnrollee: false, isForeignStudent: false,
          fatherFamilyName: 'Dela Cruz', fatherGivenName: 'Pedro', fatherMiddleName: 'R.', fatherIsDeceased: false,
          fatherAddress: '456 Mabini Ave., Poblacion, Dasmariñas City, Cavite', fatherLandline: '', fatherMobile: '09085556666', fatherOccupation: 'Farmer',
          motherFamilyName: 'Dela Cruz', motherGivenName: 'Elena', motherMiddleName: 'S.',
          motherMaidenFamilyName: 'Garcia', motherMaidenGivenName: 'Elena', motherMaidenMiddleName: 'T.',
          motherIsDeceased: false, motherAddress: '456 Mabini Ave., Poblacion, Dasmariñas City, Cavite', motherLandline: '', motherMobile: '09097778888', motherOccupation: 'Homemaker',
          guardianFamilyName: '', guardianGivenName: '', guardianMiddleName: '', guardianAddress: '', guardianLandline: '', guardianMobile: '', guardianOccupation: '', guardianRelationship: '',
          applicationDate: '2025-07-22', // Example date
          documents: [
            { type: 'Birth Certificate', name: 'birth_cert_jose.pdf', url: '/dummy/birth_cert.pdf' },
            { type: 'Transcript of Records (Transfer)', name: 'tor_jose.pdf', url: '/dummy/tor.pdf' },
          ]
        },
        {
          id: 'app003',
          name: 'Roberto L. Go',
          lastName: 'Go',
          firstName: 'Roberto',
          middleName: 'L.',
          suffix: '',
          desiredCourse: 'Bachelor of Science in Computer Science',
          email: 'roberto.go@example.com',
          mobile: '09201112222',
          landline: '',
          dob: '2006-01-01',
          placeOfBirth: 'Manila',
          address: '789 Kalayaan St.',
          zipCode: '1000',
          region: 'NCR',
          province: 'Metro Manila',
          townCity: 'Manila',
          barangay: 'Sampaloc',
          lastSchool: 'Manila Science High School',
          status: 'Accepted',
          gender: 'Male',
          civilStatus: 'Single',
          nationality: 'Filipino',
          religion: 'Buddhist',
          primarySchool: 'Sampaloc Elementary School', primaryGradYear: '2018',
          secondarySchool: 'Manila Science High School', secondaryGradYear: '2024',
          tertiarySchool: '', tertiaryGradYear: '', tertiaryCourse: '',
          isCurrentlyEmployed: false, worksInShifts: false, employer: '', workPosition: '',
          isNCSTStudent: false, noOfSiblings: 1, isNCSTEmployee: false, ncstRelationship: '',
          howHeard: 'School Fair', otherInformationSource: '',
          isTransferree: false, isALSGraduate: false, isReturnee: false, isDTSStudent: false, isCrossEnrollee: false, isForeignStudent: false,
          fatherFamilyName: 'Go', fatherGivenName: 'Peter', fatherMiddleName: 'K.', fatherIsDeceased: false,
          fatherAddress: '789 Kalayaan St., Sampaloc, Manila', fatherLandline: '', fatherMobile: '09213334444', fatherOccupation: 'Businessman',
          motherFamilyName: 'Go', motherGivenName: 'Linda', motherMiddleName: 'Q.',
          motherMaidenFamilyName: 'Lim', motherMaidenGivenName: 'Linda', motherMaidenMiddleName: 'N.',
          motherIsDeceased: false, motherAddress: '789 Kalayaan St., Sampaloc, Manila', motherLandline: '', motherMobile: '09225556666', motherOccupation: 'Accountant',
          guardianFamilyName: '', guardianGivenName: '', guardianMiddleName: '', guardianAddress: '', guardianLandline: '', guardianMobile: '', guardianOccupation: '', guardianRelationship: '',
          applicationDate: '2025-07-18', // Example date
          documents: [
            { type: 'Birth Certificate', name: 'birth_cert_roberto.pdf', url: '/dummy/birth_cert.pdf' },
            { type: 'High School Diploma', name: 'diploma_roberto.pdf', url: '/dummy/diploma.pdf' },
          ]
        },
        {
          id: 'app004',
          name: 'Jessica A. Tan',
          lastName: 'Tan',
          firstName: 'Jessica',
          middleName: 'A.',
          suffix: '',
          desiredCourse: 'Bachelor of Science in Information Technology',
          email: 'jessica.tan@example.com',
          mobile: '09391231234',
          landline: '',
          dob: '2005-09-10',
          placeOfBirth: 'Quezon City, Metro Manila',
          address: '101 Katipunan Ave.',
          zipCode: '1100',
          region: 'NCR',
          province: 'Metro Manila',
          townCity: 'Quezon City',
          barangay: 'Loyola Heights',
          lastSchool: 'Ateneo de Manila Senior High School',
          status: 'Rejected',
          gender: 'Female',
          civilStatus: 'Single',
          nationality: 'Filipino',
          religion: 'Roman Catholic',
          primarySchool: 'Miriam College Grade School', primaryGradYear: '2017',
          secondarySchool: 'Ateneo de Manila Senior High School', secondaryGradYear: '2023',
          tertiarySchool: '', tertiaryGradYear: '', tertiaryCourse: '',
          isCurrentlyEmployed: false, worksInShifts: false, employer: '', workPosition: '',
          isNCSTStudent: false, noOfSiblings: 2, isNCSTEmployee: false, ncstRelationship: '',
          howHeard: 'Alumni Referral', otherInformationSource: '',
          isTransferree: false, isALSGraduate: false, isReturnee: false, isDTSStudent: false, isCrossEnrollee: false, isForeignStudent: false,
          fatherFamilyName: 'Tan', fatherGivenName: 'Alfred', fatherMiddleName: 'C.', fatherIsDeceased: false,
          fatherAddress: '101 Katipunan Ave., Loyola Heights, Quezon City, Metro Manila', fatherLandline: '', fatherMobile: '09405556666', fatherOccupation: 'Doctor',
          motherFamilyName: 'Tan', motherGivenName: 'Grace', motherMiddleName: 'F.',
          motherMaidenFamilyName: 'Reyes', motherMaidenGivenName: 'Grace', motherMaidenMiddleName: 'H.',
          motherIsDeceased: false, motherAddress: '101 Katipunan Ave., Loyola Heights, Quezon City, Metro Manila', motherLandline: '', motherMobile: '09417778888', motherOccupation: 'Architect',
          guardianFamilyName: '', guardianGivenName: '', guardianMiddleName: '', guardianAddress: '', guardianLandline: '', guardianMobile: '', guardianOccupation: '', guardianRelationship: '',
          applicationDate: '2025-07-15', // Example date
          documents: [
            { type: 'Birth Certificate', name: 'birth_cert_jessica.pdf', url: '/dummy/birth_cert.pdf' },
            { type: 'High School Report Card', name: 'report_card_jessica.pdf', url: '/dummy/report_card.pdf' },
          ]
        },
      ]);
    };

    fetchApplications();
  }, []);

  const handleReviewClick = (application: Application) => {
    setSelectedApplication(application);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedApplication(null);
  };

  const handleAccept = (appId: string) => {
    console.log(`Accepting application: ${appId}`);
    setApplications(prevApps =>
      prevApps.map(app =>
        app.id === appId ? { ...app, status: 'Accepted' } : app
      )
    );
    alert(`Application ${appId} Accepted!`);
    closeModal();
  };

  const handleReject = (appId: string) => {
    console.log(`Rejecting application: ${appId}`);
    setApplications(prevApps =>
      prevApps.map(app =>
        app.id === appId ? { ...app, status: 'Rejected' } : app
      )
    );
    alert(`Application ${appId} Rejected!`);
    closeModal();
  };

  // Filtered applications based on search term and dropdowns
  const filteredApplications = useMemo(() => {
    return applications.filter(app => {
      const matchesSearch = searchTerm === '' ||
        app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.desiredCourse.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === '' || app.status === statusFilter;
      const matchesCourse = courseFilter === '' || app.desiredCourse === courseFilter;

      return matchesSearch && matchesStatus && matchesCourse;
    });
  }, [applications, searchTerm, statusFilter, courseFilter]); // Re-filter when any of these change

  return (
    <div className="lg:ml-76 flex-1 p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Review Student Applications</h1>

      <div className="bg-white p-6 rounded-lg shadow-md">
        {/* Search and Filter Section */}
        <div className="mb-4 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 md:space-x-4">
          <input
            type="text"
            placeholder="Search by name or course..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Filter by Status (All)</option>
            <option value="Pending">Pending</option>
            <option value="Accepted">Accepted</option>
            <option value="Rejected">Rejected</option>
          </select>
          <select
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            className="border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Filter by Course (All)</option>
            {uniqueCourses.map(course => (
              <option key={course} value={course}>{course}</option>
            ))}
          </select>
        </div>

        {/* Applications List Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Applicant Name
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Desired Course
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Application Date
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
              {filteredApplications.length > 0 ? (
                filteredApplications.map((app) => (
                  <tr key={app.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{app.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{app.desiredCourse}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {app.applicationDate ? new Date(app.applicationDate).toLocaleDateString() : 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        app.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                        app.status === 'Accepted' ? 'bg-green-100 text-green-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex items-center space-x-2">
                      <button
                        onClick={() => handleReviewClick(app)}
                        className="text-blue-600 hover:text-blue-900 flex items-center"
                        title="Review Application Details"
                      >
                        <Eye className="h-4 w-4 mr-1" /> Review
                      </button>
                      {app.status === 'Pending' && (
                          <>
                              <button
                                  onClick={() => handleAccept(app.id)}
                                  className="text-green-600 hover:text-green-900 flex items-center"
                                  title="Quick Accept"
                              >
                                  <CheckCircle className="h-4 w-4" />
                              </button>
                              <button
                                  onClick={() => handleReject(app.id)}
                                  className="text-red-600 hover:text-red-900 flex items-center"
                                  title="Quick Reject"
                              >
                                  <XCircle className="h-4 w-4" />
                              </button>
                          </>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                    No applications found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <ApplicationDetailModalContent
          application={selectedApplication}
          onClose={closeModal}
          onAccept={handleAccept}
          onReject={handleReject}
        />
      )}
    </div>
  );
};

export default ApplicationReviewPage;