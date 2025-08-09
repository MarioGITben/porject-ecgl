import React, { useState, useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom"; // Import useLocation and useNavigate
import { Edit, Eye, Trash2, XCircle, CheckCircle } from "lucide-react"; // Icons for edit, view, delete

// Define the structure for a student record (more comprehensive based on forms)
interface Student {
  id: string;
  studentId: string; // Unique ID for enrolled students
  name: string; // Combined full name for display
  lastName: string; // From Personal Information
  firstName: string; // From Personal Information
  middleName: string; // From Personal Information
  suffix?: string; // From Personal Information
  course: string;
  yearLevel: number;
  status: "Enrolled" | "Graduated" | "On Leave" | "Dropped";
  email: string;
  mobile: string;
  landline: string;
  dob: string;
  placeOfBirth: string;
  address: string; // Combined address
  zipCode: string;
  region: string;
  province: string;
  townCity: string;
  barangay: string;
  lastSchool: string; // Secondary school
  gender: string;
  civilStatus: string;
  nationality: string;
  religion: string;

  primarySchool: string;
  primaryGradYear: string;
  secondarySchool: string;
  secondaryGradYear: string;
  tertiarySchool: string;
  tertiaryGradYear: string;
  tertiaryCourse: string;

  isCurrentlyEmployed: boolean;
  worksInShifts: boolean;
  employer: string;
  workPosition: string;

  isNCSTStudent: boolean;
  noOfSiblings: number;
  isNCSTEmployee: boolean;
  ncstRelationship: string;

  howHeard: string;
  otherInformationSource: string;
  isTransferree: boolean;
  isALSGraduate: boolean;
  isReturnee: boolean;
  isDTSStudent: boolean;
  isCrossEnrollee: boolean;
  isForeignStudent: boolean;

  fatherFamilyName: string;
  fatherGivenName: string;
  fatherMiddleName: string;
  fatherIsDeceased: boolean;
  fatherAddress: string;
  fatherLandline: string;
  fatherMobile: string;
  fatherOccupation: string;

  motherFamilyName: string;
  motherGivenName: string;
  motherMiddleName: string;
  motherMaidenFamilyName: string;
  motherMaidenGivenName: string;
  motherMaidenMiddleName: string;
  motherIsDeceased: boolean;
  motherAddress: string;
  motherLandline: string;
  motherMobile: string;
  motherOccupation: string;

  guardianFamilyName: string;
  guardianGivenName: string;
  guardianMiddleName: string;
  guardianAddress: string;
  guardianLandline: string;
  guardianMobile: string;
  guardianOccupation: string;
  guardianRelationship: string;

  enrollmentDate: string; // Date when they officially enrolled
}

// Props for the Edit Student Modal
interface EditStudentModalProps {
  student: Student | null;
  onClose: () => void;
  onSave: (updatedStudent: Student) => void;
}

const EditStudentModal: React.FC<EditStudentModalProps> = ({
  student,
  onClose,
  onSave,
}) => {
  const [formData, setFormData] = useState<Student | null>(student);

  useEffect(() => {
    setFormData(student); // Update form data if student prop changes
  }, [student]);

  if (!formData) return null;

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev!,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData) {
      // Reconstruct combined fields if necessary for backend
      const updatedStudentData = {
        ...formData,
        name: `${formData.firstName} ${
          formData.middleName ? formData.middleName + " " : ""
        }${formData.lastName}${
          formData.suffix ? " " + formData.suffix : ""
        }`.trim(),
        address:
          `${formData.address}, ${formData.barangay}, ${formData.townCity}, ${formData.province}, ${formData.region} ${formData.zipCode}`.trim(),
      };
      onSave(updatedStudentData);
    }
  };

  const divStyle = {
    backgroundColor: "rgba(0, 0, 0, 0.4)",
  };
  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 p-4"
      style={divStyle}
    >
      <div className="bg-white rounded-lg shadow-xl w-full max-w-5xl max-h-[90vh] overflow-y-auto relative p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-3">
          Edit Student Record: {formData.name}
        </h2>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
        >
          <XCircle className="h-6 w-6" />
        </button>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Student ID & Enrollment Date */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="studentId"
              >
                Student ID
              </label>
              <input
                type="text"
                id="studentId"
                name="studentId"
                value={formData.studentId}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-gray-100"
                readOnly
              />
            </div>
            <div>
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="enrollmentDate"
              >
                Enrollment Date
              </label>
              <input
                type="date"
                id="enrollmentDate"
                name="enrollmentDate"
                value={formData.enrollmentDate}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-gray-100"
                readOnly
              />
            </div>
          </div>

          {/* Desired Course & Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="course"
              >
                Current Course
              </label>
              <input
                type="text"
                id="course"
                name="course"
                value={formData.course}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                required
              />
            </div>
            <div>
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="yearLevel"
              >
                Year Level
              </label>
              <input
                type="number"
                id="yearLevel"
                name="yearLevel"
                value={formData.yearLevel}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                required
              />
            </div>
            <div>
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="status"
              >
                Status
              </label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              >
                <option value="Enrolled">Enrolled</option>
                <option value="Graduated">Graduated</option>
                <option value="On Leave">On Leave</option>
                <option value="Dropped">Dropped</option>
              </select>
            </div>
          </div>

          {/* Personal Information */}
          <div className="border p-4 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="lastName"
                >
                  Last Name
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  required
                />
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="firstName"
                >
                  First Name
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  required
                />
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="middleName"
                >
                  Middle Name
                </label>
                <input
                  type="text"
                  id="middleName"
                  name="middleName"
                  value={formData.middleName}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                />
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="suffix"
                >
                  Suffix
                </label>
                <input
                  type="text"
                  id="suffix"
                  name="suffix"
                  value={formData.suffix || ""}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                />
              </div>
              <div className="md:col-span-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="address"
                >
                  Complete Address
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  required
                />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 col-span-full gap-4">
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="zipCode"
                  >
                    Zip Code
                  </label>
                  <input
                    type="text"
                    id="zipCode"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="region"
                  >
                    Region
                  </label>
                  <input
                    type="text"
                    id="region"
                    name="region"
                    value={formData.region}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="province"
                  >
                    Province
                  </label>
                  <input
                    type="text"
                    id="province"
                    name="province"
                    value={formData.province}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="townCity"
                  >
                    Town/Municipality/City
                  </label>
                  <input
                    type="text"
                    id="townCity"
                    name="townCity"
                    value={formData.townCity}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="barangay"
                  >
                    Barangay
                  </label>
                  <input
                    type="text"
                    id="barangay"
                    name="barangay"
                    value={formData.barangay}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="landline"
                >
                  Land Line
                </label>
                <input
                  type="text"
                  id="landline"
                  name="landline"
                  value={formData.landline}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                />
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="mobile"
                >
                  Mobile No
                </label>
                <input
                  type="text"
                  id="mobile"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  required
                />
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="gender"
                >
                  Gender
                </label>
                <select
                  id="gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  required
                >
                  <option value="">- Select -</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="civilStatus"
                >
                  Civil Status
                </label>
                <select
                  id="civilStatus"
                  name="civilStatus"
                  value={formData.civilStatus}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  required
                >
                  <option value="">- Select -</option>
                  <option value="Single">Single</option>
                  <option value="Married">Married</option>
                  <option value="Divorced">Divorced</option>
                  <option value="Widowed">Widowed</option>
                </select>
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="nationality"
                >
                  Nationality
                </label>
                <input
                  type="text"
                  id="nationality"
                  name="nationality"
                  value={formData.nationality}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  required
                />
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="dob"
                >
                  Date of Birth
                </label>
                <input
                  type="date"
                  id="dob"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  required
                />
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="placeOfBirth"
                >
                  Place of Birth
                </label>
                <input
                  type="text"
                  id="placeOfBirth"
                  name="placeOfBirth"
                  value={formData.placeOfBirth}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  required
                />
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="email"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  required
                />
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="religion"
                >
                  Religion
                </label>
                <input
                  type="text"
                  id="religion"
                  name="religion"
                  value={formData.religion}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                />
              </div>
            </div>
          </div>

          {/* Educational Information */}
          <div className="border p-4 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Educational Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="primarySchool"
                >
                  Primary School
                </label>
                <input
                  type="text"
                  id="primarySchool"
                  name="primarySchool"
                  value={formData.primarySchool}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                />
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="primaryGradYear"
                >
                  Year Graduated (Primary)
                </label>
                <input
                  type="text"
                  id="primaryGradYear"
                  name="primaryGradYear"
                  value={formData.primaryGradYear}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                />
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="secondarySchool"
                >
                  Secondary School *
                </label>
                <input
                  type="text"
                  id="secondarySchool"
                  name="secondarySchool"
                  value={formData.secondarySchool}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  required
                />
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="secondaryGradYear"
                >
                  Year Graduated (Secondary) *
                </label>
                <input
                  type="text"
                  id="secondaryGradYear"
                  name="secondaryGradYear"
                  value={formData.secondaryGradYear}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  required
                />
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="tertiarySchool"
                >
                  Tertiary School
                </label>
                <input
                  type="text"
                  id="tertiarySchool"
                  name="tertiarySchool"
                  value={formData.tertiarySchool}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                />
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="tertiaryGradYear"
                >
                  Year Graduated (Tertiary)
                </label>
                <input
                  type="text"
                  id="tertiaryGradYear"
                  name="tertiaryGradYear"
                  value={formData.tertiaryGradYear}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                />
              </div>
              <div className="col-span-full">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="tertiaryCourse"
                >
                  Course Graduated (Tertiary)
                </label>
                <input
                  type="text"
                  id="tertiaryCourse"
                  name="tertiaryCourse"
                  value={formData.tertiaryCourse}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                />
              </div>
            </div>
          </div>

          {/* Work Information */}
          <div className="border p-4 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Work Information
            </h3>
            <div className="flex items-center mb-4">
              <input
                type="checkbox"
                id="isCurrentlyEmployed"
                name="isCurrentlyEmployed"
                checked={formData.isCurrentlyEmployed}
                onChange={handleChange}
                className="mr-2 leading-tight"
              />
              <label
                htmlFor="isCurrentlyEmployed"
                className="text-sm text-gray-700"
              >
                Currently Employed
              </label>
            </div>
            {formData.isCurrentlyEmployed && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center col-span-full">
                  <input
                    type="checkbox"
                    id="worksInShifts"
                    name="worksInShifts"
                    checked={formData.worksInShifts}
                    onChange={handleChange}
                    className="mr-2 leading-tight"
                  />
                  <label
                    htmlFor="worksInShifts"
                    className="text-sm text-gray-700"
                  >
                    Works in shifts
                  </label>
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="employer"
                  >
                    Employer
                  </label>
                  <input
                    type="text"
                    id="employer"
                    name="employer"
                    value={formData.employer}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="workPosition"
                  >
                    Work Position
                  </label>
                  <input
                    type="text"
                    id="workPosition"
                    name="workPosition"
                    value={formData.workPosition}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Family Connected to NCST */}
          <div className="border p-4 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Family Connected to NCST
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isNCSTStudent"
                  name="isNCSTStudent"
                  checked={formData.isNCSTStudent}
                  onChange={handleChange}
                  className="mr-2 leading-tight"
                />
                <label
                  htmlFor="isNCSTStudent"
                  className="text-sm text-gray-700"
                >
                  NCST Student
                </label>
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="noOfSiblings"
                >
                  No of Siblings
                </label>
                <input
                  type="number"
                  id="noOfSiblings"
                  name="noOfSiblings"
                  value={formData.noOfSiblings}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                />
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isNCSTEmployee"
                  name="isNCSTEmployee"
                  checked={formData.isNCSTEmployee}
                  onChange={handleChange}
                  className="mr-2 leading-tight"
                />
                <label
                  htmlFor="isNCSTEmployee"
                  className="text-sm text-gray-700"
                >
                  NCST Employee
                </label>
              </div>
              {formData.isNCSTEmployee && (
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="ncstRelationship"
                  >
                    Relationship
                  </label>
                  <select
                    id="ncstRelationship"
                    name="ncstRelationship"
                    value={formData.ncstRelationship}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  >
                    <option value="">- Select -</option>
                    <option value="Parent">Parent</option>
                    <option value="Sibling">Sibling</option>
                    <option value="Other Relative">Other Relative</option>
                  </select>
                </div>
              )}
            </div>
          </div>

          {/* Parent/Guardian Information */}
          <div className="border p-4 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Parent/Guardian Information
            </h3>
            <div className="mb-6 p-3 bg-gray-50 rounded">
              <h4 className="font-medium text-lg mb-2">Father Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="fatherFamilyName"
                  >
                    Family Name
                  </label>
                  <input
                    type="text"
                    id="fatherFamilyName"
                    name="fatherFamilyName"
                    value={formData.fatherFamilyName}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="fatherGivenName"
                  >
                    Given Name
                  </label>
                  <input
                    type="text"
                    id="fatherGivenName"
                    name="fatherGivenName"
                    value={formData.fatherGivenName}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="fatherMiddleName"
                  >
                    Middle Name
                  </label>
                  <input
                    type="text"
                    id="fatherMiddleName"
                    name="fatherMiddleName"
                    value={formData.fatherMiddleName}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div className="flex items-center col-span-full">
                  <input
                    type="checkbox"
                    id="fatherIsDeceased"
                    name="fatherIsDeceased"
                    checked={formData.fatherIsDeceased}
                    onChange={handleChange}
                    className="mr-2 leading-tight"
                  />
                  <label
                    htmlFor="fatherIsDeceased"
                    className="text-sm text-gray-700"
                  >
                    Deceased?
                  </label>
                </div>
                <div className="col-span-full">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="fatherAddress"
                  >
                    Father's Complete Address
                  </label>
                  <input
                    type="text"
                    id="fatherAddress"
                    name="fatherAddress"
                    value={formData.fatherAddress}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="fatherLandline"
                  >
                    Land Line
                  </label>
                  <input
                    type="text"
                    id="fatherLandline"
                    name="fatherLandline"
                    value={formData.fatherLandline}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="fatherMobile"
                  >
                    Mobile No
                  </label>
                  <input
                    type="text"
                    id="fatherMobile"
                    name="fatherMobile"
                    value={formData.fatherMobile}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="fatherOccupation"
                  >
                    Occupation
                  </label>
                  <input
                    type="text"
                    id="fatherOccupation"
                    name="fatherOccupation"
                    value={formData.fatherOccupation}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
              </div>
            </div>

            <div className="mb-6 p-3 bg-gray-50 rounded">
              <h4 className="font-medium text-lg mb-2">Mother Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="motherFamilyName"
                  >
                    Family Name
                  </label>
                  <input
                    type="text"
                    id="motherFamilyName"
                    name="motherFamilyName"
                    value={formData.motherFamilyName}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="motherGivenName"
                  >
                    Given Name
                  </label>
                  <input
                    type="text"
                    id="motherGivenName"
                    name="motherGivenName"
                    value={formData.motherGivenName}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="motherMiddleName"
                  >
                    Middle Name
                  </label>
                  <input
                    type="text"
                    id="motherMiddleName"
                    name="motherMiddleName"
                    value={formData.motherMiddleName}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div className="flex items-center col-span-full">
                  <input
                    type="checkbox"
                    id="motherIsDeceased"
                    name="motherIsDeceased"
                    checked={formData.motherIsDeceased}
                    onChange={handleChange}
                    className="mr-2 leading-tight"
                  />
                  <label
                    htmlFor="motherIsDeceased"
                    className="text-sm text-gray-700"
                  >
                    Deceased?
                  </label>
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="motherMaidenFamilyName"
                  >
                    Maiden Family Name
                  </label>
                  <input
                    type="text"
                    id="motherMaidenFamilyName"
                    name="motherMaidenFamilyName"
                    value={formData.motherMaidenFamilyName}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="motherMaidenGivenName"
                  >
                    Maiden Given Name
                  </label>
                  <input
                    type="text"
                    id="motherMaidenGivenName"
                    name="motherMaidenGivenName"
                    value={formData.motherMaidenGivenName}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="motherMaidenMiddleName"
                  >
                    Maiden Middle Name
                  </label>
                  <input
                    type="text"
                    id="motherMaidenMiddleName"
                    name="motherMaidenMiddleName"
                    value={formData.motherMaidenMiddleName}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div className="col-span-full">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="motherAddress"
                  >
                    Mother's Complete Address
                  </label>
                  <input
                    type="text"
                    id="motherAddress"
                    name="motherAddress"
                    value={formData.motherAddress}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="motherLandline"
                  >
                    Land Line
                  </label>
                  <input
                    type="text"
                    id="motherLandline"
                    name="motherLandline"
                    value={formData.motherLandline}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="motherMobile"
                  >
                    Mobile No
                  </label>
                  <input
                    type="text"
                    id="motherMobile"
                    name="motherMobile"
                    value={formData.motherMobile}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="motherOccupation"
                  >
                    Occupation
                  </label>
                  <input
                    type="text"
                    id="motherOccupation"
                    name="motherOccupation"
                    value={formData.motherOccupation}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
              </div>
            </div>

            <div className="p-3 bg-gray-50 rounded">
              <h4 className="font-medium text-lg mb-2">Guardian Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="guardianFamilyName"
                  >
                    Family Name
                  </label>
                  <input
                    type="text"
                    id="guardianFamilyName"
                    name="guardianFamilyName"
                    value={formData.guardianFamilyName}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="guardianGivenName"
                  >
                    Given Name
                  </label>
                  <input
                    type="text"
                    id="guardianGivenName"
                    name="guardianGivenName"
                    value={formData.guardianGivenName}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="guardianMiddleName"
                  >
                    Middle Name
                  </label>
                  <input
                    type="text"
                    id="guardianMiddleName"
                    name="guardianMiddleName"
                    value={formData.guardianMiddleName}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div className="col-span-full">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="guardianAddress"
                  >
                    Guardian Complete Address
                  </label>
                  <input
                    type="text"
                    id="guardianAddress"
                    name="guardianAddress"
                    value={formData.guardianAddress}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="guardianLandline"
                  >
                    Land Line
                  </label>
                  <input
                    type="text"
                    id="guardianLandline"
                    name="guardianLandline"
                    value={formData.guardianLandline}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="guardianMobile"
                  >
                    Mobile No
                  </label>
                  <input
                    type="text"
                    id="guardianMobile"
                    name="guardianMobile"
                    value={formData.guardianMobile}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="guardianOccupation"
                  >
                    Occupation
                  </label>
                  <input
                    type="text"
                    id="guardianOccupation"
                    name="guardianOccupation"
                    value={formData.guardianOccupation}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="guardianRelationship"
                  >
                    Relationship
                  </label>
                  <select
                    id="guardianRelationship"
                    name="guardianRelationship"
                    value={formData.guardianRelationship}
                    onChange={handleChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  >
                    <option value="">- Select -</option>
                    <option value="Father">Father</option>
                    <option value="Mother">Mother</option>
                    <option value="Sibling">Sibling</option>
                    <option value="Grandparent">Grandparent</option>
                    <option value="Aunt/Uncle">Aunt/Uncle</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* How Did Student Come to Know About NCST? */}
          <div className="border p-4 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Other Information
            </h3>
            <div>
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="howHeard"
              >
                How did Student come to know about NCST?
              </label>
              <select
                id="howHeard"
                name="howHeard"
                value={formData.howHeard}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              >
                <option value="">- Select -</option>
                <option value="Social Media">Social Media</option>
                <option value="Friend/Family">Friend/Family</option>
                <option value="TV/Radio Ad">TV/Radio Ad</option>
                <option value="School Fair">School Fair</option>
                <option value="Website">Website</option>
                <option value="Other">Other</option>
              </select>
            </div>
            {formData.howHeard === "Other" && (
              <div className="mt-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="otherInformationSource"
                >
                  Other Information Source
                </label>
                <input
                  type="text"
                  id="otherInformationSource"
                  name="otherInformationSource"
                  value={formData.otherInformationSource}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                />
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isTransferree"
                  name="isTransferree"
                  checked={formData.isTransferree}
                  onChange={handleChange}
                  className="mr-2 leading-tight"
                />
                <label
                  htmlFor="isTransferree"
                  className="text-sm text-gray-700"
                >
                  Transferree?
                </label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isALSGraduate"
                  name="isALSGraduate"
                  checked={formData.isALSGraduate}
                  onChange={handleChange}
                  className="mr-2 leading-tight"
                />
                <label
                  htmlFor="isALSGraduate"
                  className="text-sm text-gray-700"
                >
                  ALS Graduate?
                </label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isReturnee"
                  name="isReturnee"
                  checked={formData.isReturnee}
                  onChange={handleChange}
                  className="mr-2 leading-tight"
                />
                <label htmlFor="isReturnee" className="text-sm text-gray-700">
                  Returnee?
                </label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isDTSStudent"
                  name="isDTSStudent"
                  checked={formData.isDTSStudent}
                  onChange={handleChange}
                  className="mr-2 leading-tight"
                />
                <label htmlFor="isDTSStudent" className="text-sm text-gray-700">
                  DTS Student?
                </label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isCrossEnrollee"
                  name="isCrossEnrollee"
                  checked={formData.isCrossEnrollee}
                  onChange={handleChange}
                  className="mr-2 leading-tight"
                />
                <label
                  htmlFor="isCrossEnrollee"
                  className="text-sm text-gray-700"
                >
                  Cross Enrollee?
                </label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isForeignStudent"
                  name="isForeignStudent"
                  checked={formData.isForeignStudent}
                  onChange={handleChange}
                  className="mr-2 leading-tight"
                />
                <label
                  htmlFor="isForeignStudent"
                  className="text-sm text-gray-700"
                >
                  Foreign Student?
                </label>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-4 mt-6">
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center"
            >
              <CheckCircle className="h-5 w-5 mr-2" /> Save Changes
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const ManageStudentRecordsPage: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const location = useLocation(); // To read query parameters
  const navigate = useNavigate(); // To navigate programmatically

  // Filter states
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [courseFilter, setCourseFilter] = useState<string>("");
  const uniqueCourses = useMemo(() => {
    const courses = new Set<string>();
    students.forEach((app) => courses.add(app.course));
    return Array.from(courses).sort();
  }, [students]); // Recalculate only when applications change

  const filteredApplications = useMemo(() => {
      return students.filter(app => {
        const matchesSearch = searchTerm === '' ||
          app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          app.course.toLowerCase().includes(searchTerm.toLowerCase());
  
        const matchesStatus = statusFilter === '' || app.status === statusFilter;
        const matchesCourse = courseFilter === '' || app.course === courseFilter;
  
        return matchesSearch && matchesStatus && matchesCourse;
      });
    }, [students, searchTerm, statusFilter, courseFilter]); // Re-filter when any of these change
  useEffect(() => {
    // Simulate fetching enrolled student data from an API
    const fetchStudents = async () => {
      await new Promise((resolve) => setTimeout(resolve, 700)); // Simulate delay
      const dummyStudents: Student[] = [
        {
          id: "s001",
          studentId: "STU-2023-0001",
          name: "Maria Clara D. Santos",
          lastName: "Santos",
          firstName: "Maria Clara",
          middleName: "D.",
          suffix: "",
          course: "BS Information Technology",
          yearLevel: 2,
          status: "Enrolled",
          email: "maria.santos@example.com",
          mobile: "09171234567",
          landline: "",
          dob: "2004-03-15",
          placeOfBirth: "Imus City, Cavite",
          address: "123 Rizal St.",
          zipCode: "4103",
          region: "CALABARZON",
          province: "Cavite",
          townCity: "Imus City",
          barangay: "San Juan",
          lastSchool: "Cavite National High School",
          gender: "Female",
          civilStatus: "Single",
          nationality: "Filipino",
          religion: "Roman Catholic",
          primarySchool: "Imus Elementary School",
          primaryGradYear: "2016",
          secondarySchool: "Cavite National High School",
          secondaryGradYear: "2020",
          tertiarySchool: "Cavite State University",
          tertiaryGradYear: "2024",
          tertiaryCourse: "BSIT",
          isCurrentlyEmployed: false,
          worksInShifts: false,
          employer: "",
          workPosition: "",
          isNCSTStudent: false,
          noOfSiblings: 0,
          isNCSTEmployee: false,
          ncstRelationship: "",
          howHeard: "Social Media",
          otherInformationSource: "",
          isTransferree: false,
          isALSGraduate: false,
          isReturnee: false,
          isDTSStudent: false,
          isCrossEnrollee: false,
          isForeignStudent: false,
          fatherFamilyName: "Santos",
          fatherGivenName: "Juan",
          fatherMiddleName: "C.",
          fatherIsDeceased: false,
          fatherAddress: "123 Rizal St., Brgy. San Juan, Imus City, Cavite",
          fatherLandline: "",
          fatherMobile: "09181112222",
          fatherOccupation: "Engineer",
          motherFamilyName: "Santos",
          motherGivenName: "Maria",
          motherMiddleName: "G.",
          motherMaidenFamilyName: "De La Cruz",
          motherMaidenGivenName: "Maria",
          motherMaidenMiddleName: "A.",
          motherIsDeceased: false,
          motherAddress: "123 Rizal St., Brgy. San Juan, Imus City, Cavite",
          motherLandline: "",
          motherMobile: "09193334444",
          motherOccupation: "Teacher",
          guardianFamilyName: "",
          guardianGivenName: "",
          guardianMiddleName: "",
          guardianAddress: "",
          guardianLandline: "",
          guardianMobile: "",
          guardianOccupation: "",
          guardianRelationship: "",
          enrollmentDate: "2023-08-01",
        },
        {
          id: "s002",
          studentId: "STU-2023-0002",
          name: "Jose P. Dela Cruz",
          lastName: "Dela Cruz",
          firstName: "Jose",
          middleName: "P.",
          suffix: "",
          course: "BS Hotel Management",
          yearLevel: 3,
          status: "Enrolled",
          email: "jose.delacruz@example.com",
          mobile: "09998765432",
          landline: "",
          dob: "2003-11-20",
          placeOfBirth: "Dasmariñas City, Cavite",
          address: "456 Mabini Ave.",
          zipCode: "4114",
          region: "CALABARZON",
          province: "Cavite",
          townCity: "Dasmariñas City",
          barangay: "Poblacion",
          lastSchool: "Dasmariñas Integrated High School",
          gender: "Male",
          civilStatus: "Single",
          nationality: "Filipino",
          religion: "Iglesia ni Cristo",
          primarySchool: "Dasmariñas Elementary School",
          primaryGradYear: "2015",
          secondarySchool: "Dasmariñas Integrated High School",
          secondaryGradYear: "2019",
          tertiarySchool: "De La Salle University - Dasma",
          tertiaryGradYear: "2023",
          tertiaryCourse: "BSHM",
          isCurrentlyEmployed: true,
          worksInShifts: false,
          employer: "Hotel XYZ",
          workPosition: "Front Desk Officer",
          isNCSTStudent: false,
          noOfSiblings: 0,
          isNCSTEmployee: false,
          ncstRelationship: "",
          howHeard: "Friend/Family",
          otherInformationSource: "",
          isTransferree: true,
          isALSGraduate: false,
          isReturnee: false,
          isDTSStudent: false,
          isCrossEnrollee: false,
          isForeignStudent: false,
          fatherFamilyName: "Dela Cruz",
          fatherGivenName: "Pedro",
          fatherMiddleName: "R.",
          fatherIsDeceased: false,
          fatherAddress: "456 Mabini Ave., Poblacion, Dasmariñas City, Cavite",
          fatherLandline: "",
          fatherMobile: "09085556666",
          fatherOccupation: "Farmer",
          motherFamilyName: "Dela Cruz",
          motherGivenName: "Elena",
          motherMiddleName: "S.",
          motherMaidenFamilyName: "Garcia",
          motherMaidenGivenName: "Elena",
          motherMaidenMiddleName: "T.",
          motherIsDeceased: false,
          motherAddress: "456 Mabini Ave., Poblacion, Dasmariñas City, Cavite",
          motherLandline: "",
          motherMobile: "09097778888",
          motherOccupation: "Homemaker",
          guardianFamilyName: "",
          guardianGivenName: "",
          guardianMiddleName: "",
          guardianAddress: "",
          guardianLandline: "",
          guardianMobile: "",
          guardianOccupation: "",
          guardianRelationship: "",
          enrollmentDate: "2022-08-15",
        },
        {
          id: "s003",
          studentId: "STU-2024-0001",
          name: "Ana L. Reyes",
          lastName: "Reyes",
          firstName: "Ana",
          middleName: "L.",
          suffix: "",
          course: "BS Computer Science",
          yearLevel: 1,
          status: "Enrolled",
          email: "ana.reyes@example.com",
          mobile: "09223334444",
          landline: "",
          dob: "2006-01-25",
          placeOfBirth: "Imus City, Cavite",
          address: "789 Gen. Luna St.",
          zipCode: "4103",
          region: "CALABARZON",
          province: "Cavite",
          townCity: "Imus City",
          barangay: "Malagasang I",
          lastSchool: "Imus National High School",
          gender: "Female",
          civilStatus: "Single",
          nationality: "Filipino",
          religion: "Roman Catholic",
          primarySchool: "Malagasang Elementary School",
          primaryGradYear: "2018",
          secondarySchool: "Imus National High School",
          secondaryGradYear: "2024",
          tertiarySchool: "",
          tertiaryGradYear: "",
          tertiaryCourse: "",
          isCurrentlyEmployed: false,
          worksInShifts: false,
          employer: "",
          workPosition: "",
          isNCSTStudent: false,
          noOfSiblings: 0,
          isNCSTEmployee: false,
          ncstRelationship: "",
          howHeard: "School Fair",
          otherInformationSource: "",
          isTransferree: false,
          isALSGraduate: false,
          isReturnee: false,
          isDTSStudent: false,
          isCrossEnrollee: false,
          isForeignStudent: false,
          fatherFamilyName: "Reyes",
          fatherGivenName: "Carlos",
          fatherMiddleName: "V.",
          fatherIsDeceased: false,
          fatherAddress: "789 Gen. Luna St., Malagasang I, Imus City, Cavite",
          fatherLandline: "",
          fatherMobile: "09231112222",
          fatherOccupation: "Driver",
          motherFamilyName: "Reyes",
          motherGivenName: "Liza",
          motherMiddleName: "F.",
          motherMaidenFamilyName: "Dizon",
          motherMaidenGivenName: "Liza",
          motherMaidenMiddleName: "E.",
          motherIsDeceased: false,
          motherAddress: "789 Gen. Luna St., Malagasang I, Imus City, Cavite",
          motherLandline: "",
          motherMobile: "09243334444",
          motherOccupation: "Vendor",
          guardianFamilyName: "",
          guardianGivenName: "",
          guardianMiddleName: "",
          guardianAddress: "",
          guardianLandline: "",
          guardianMobile: "",
          guardianOccupation: "",
          guardianRelationship: "",
          enrollmentDate: "2024-08-05",
        },
      ];
      setStudents(dummyStudents);

      // Check for student ID in URL params and open modal if found
      const params = new URLSearchParams(location.search);
      const studentIdFromUrl = params.get("id");
      if (studentIdFromUrl) {
        const studentToEdit = dummyStudents.find(
          (s) => s.id === studentIdFromUrl
        );
        if (studentToEdit) {
          setSelectedStudent(studentToEdit);
          setIsEditModalOpen(true);
        }
      }
    };

    fetchStudents();
  }, [location.search]); // Re-run effect if URL search params change

  const handleEditClick = (student: Student) => {
    setSelectedStudent(student);
    setIsEditModalOpen(true);
    navigate(`/admin/students/records?id=${student.id}`); // Update URL to reflect current student
  };

  const handleDeleteClick = (studentId: string) => {
    if (
      window.confirm(
        `Are you sure you want to delete student ${studentId}? This action cannot be undone.`
      )
    ) {
      console.log(`Deleting student: ${studentId}`);
      setStudents((prevStudents) =>
        prevStudents.filter((s) => s.id !== studentId)
      );
      alert(`Student ${studentId} deleted.`);
    }
  };

  const handleSaveStudent = (updatedStudent: Student) => {
    console.log("Saving student:", updatedStudent);
    setStudents((prevStudents) =>
      prevStudents.map((s) => (s.id === updatedStudent.id ? updatedStudent : s))
    );
    alert(`Student ${updatedStudent.name}'s record updated.`);
    closeEditModal();
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setSelectedStudent(null);
    navigate("/admin/students/records"); // Clean URL params when modal closes
  };

  return (
    <div className="lg:ml-76 flex-1 p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Manage Student Records
      </h1>

      <div className="bg-white p-6 rounded-lg shadow-md">
        {/* Search and Filter Section */}
        <div className="mb-4 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 md:space-x-4">
          <input
            type="text"
            placeholder="Search by name or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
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
          <select 
          value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500">
            <option value="">Filter by Status</option>
            <option value="Enrolled">Enrolled</option>
            <option value="Graduated">Graduated</option>
            <option value="On Leave">On Leave</option>
            <option value="Dropped">Dropped</option>
          </select>
        </div>

        {/* Student Records List Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Student ID
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Name
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Course
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Year Level
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Status
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
  {filteredApplications.length > 0 ? (
    filteredApplications.map((student) => (
      <tr key={student.id}>
        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
          {student.studentId}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
          {student.name}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
          {student.course}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
          {student.yearLevel}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm">
          <span
            className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
              student.status === "Enrolled"
                ? "bg-green-100 text-green-800"
                : student.status === "Graduated"
                ? "bg-blue-100 text-blue-800"
                : student.status === "On Leave"
                ? "bg-yellow-100 text-yellow-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {student.status}
          </span>
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex items-center space-x-2">
          <button
            onClick={() => handleEditClick(student)}
            className="text-indigo-600 hover:text-indigo-900 flex items-center"
            title="Edit Student Record"
          >
            <Edit className="h-4 w-4 mr-1" /> Edit
          </button>
          <button
            onClick={() => handleDeleteClick(student.id)}
            className="text-red-600 hover:text-red-900 flex items-center"
            title="Delete Student Record"
          >
            <Trash2 className="h-4 w-4 mr-1" /> Delete
          </button>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td
        colSpan={6} // Changed colSpan to 6 to account for all columns
        className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center"
      >
        No applications found matching your criteria.
      </td>
    </tr>
  )}
</tbody>
          </table>
        </div>
      </div>

      {isEditModalOpen && (
        <EditStudentModal
          student={selectedStudent}
          onClose={closeEditModal}
          onSave={handleSaveStudent}
        />
      )}
    </div>
  );
};

export default ManageStudentRecordsPage;
