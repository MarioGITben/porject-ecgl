import React from "react";
import Sidebar from "../components/sidebar";
import "../styles/native-css/sidebar.css";
import { CircleCheckBig } from "lucide-react";

const AdmissionPage = () => {

  const RequirementItem = ({ content }) => (
    <li className="flex items-start">
      <CircleCheckBig
        className="text-green-500 mt-0.5 mr-2 flex-shrink-0"
        size={15}
      />
      <span className="text-gray-700">{content}</span>
    </li>
  );
  // Data structure for requirements
  const requirements = {
    freshmen: [
      {
        id: 1,
        content: (
          <>
            Filled-out Application Form{" "}
            <a
              href="/admissions/college-enrollment"
              className="text-blue-600 hover:underline"
            >
              (College Enrollment)
            </a>
          </>
        ),
      },
      {
        id: 2,
        content:
          "Recent 2x2 ID Picture (White background with name tag), 2 copies",
      },
      {
        id: 3,
        content: "PSA Birth Certificate (Photocopy), 2 copies",
      },
      {
        id: 4,
        content: (
          <>
            Report card/Rating form/TOR:
            <ul className="ml-5 mt-2 space-y-2">
              <RequirementItem content="Grade 11 Report Card (For those currently in Grade 11)" />
              <RequirementItem content="Grade 11 & Grade 12 Report Cards and Certification from Previous School - must state that form 137 (Permanent Record) was not sent to any College or university." />
            </ul>
          </>
        ),
      },
    ],
    transferees: [
      {
        id: 1,
        content: "Student-Applicant with Senior High School Diploma",
      },
      {
        id: 2,
        content: (
          <>
            Student-Applicant who have entered college prior to the full
            implementation of the K-12 program must have completed at least (2)
            years or (4) semesters of college with the following requirements:
            <ul className="ml-5 mt-2 space-y-2">
              <RequirementItem content="Has met the Graded Weight Average(GWA) and other requirements of the college" />
              <RequirementItem content="Has no accumulated Failing Grades, Incomplete(INC), and Unofficial Dropped(UD), for a total of nine(9) units on one semester of fifteen(15) units in total stay in college upon application" />
            </ul>
          </>
        ),
      },
      {
        id: 3,
        content: (
          <>
            Report Card/Rating Form/TOR:
            <ul className="ml-5 mt-2 space-y-2">
              <RequirementItem content="Transcript of Records (TOR) - from previous college/university" />
              <RequirementItem content="Honorable Dismissal - proof that the student has not officially withdrawn from the previous college/university" />
            </ul>
          </>
        ),
      },
    ],
  };

  return (
    <>
      <Sidebar />
      <div className="lg:ml-76 min-h-screen bg-gray-50">
        <div className="p-6 pt-20 lg:pt-6">
          {/* Header Section */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Enrollment Requirements
            </h1>
            <div className="bg-gray-100 rounded-md p-4">
              <h2 className="font-semibold text-gray-800 mb-1">College</h2>
              <p className="text-gray-600 text-sm">(NO ENTRANCE EXAMINATION)</p>
            </div>
          </div>

          {/* Freshmen Requirements */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h3 className="font-medium text-gray-800 mb-6">
              If you are incoming Freshmen, the following documents are required
              for admission.
            </h3>

            <div className="mb-8">
              <ul className="space-y-3 text-sm">
                {requirements.freshmen.map((item) => (
                  <RequirementItem
                    key={`freshmen-${item.id}`}
                    content={item.content}
                  />
                ))}
              </ul>
            </div>

            {/* Transferees Requirements*/}
            <h3 className="font-medium text-gray-800 mb-6">
              If you are a transferee, the following documents are required for
              admission.
            </h3>

            <div className="mb-8">
              <ul className="space-y-3 text-sm">
                {requirements.transferees.map((item) => (
                  <RequirementItem
                    key={`transferee-${item.id}`}
                    content={item.content}
                  />
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default AdmissionPage;
