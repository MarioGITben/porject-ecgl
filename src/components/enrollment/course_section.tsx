import React from "react";
import type { FormFieldProps } from "./form_field_renderers";
import { renderSelectField } from "./form_field_renderers";

// This is correct: CourseSection directly uses FormFieldProps
const CourseSection: React.FC<FormFieldProps> = (props) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Desired Course
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {renderSelectField(
          props,
          "course",
          "Desired Course",
          <>
            <option value="bsit">BS Information Technology</option>
            <option value="bscs">BS Computer Science</option>
            <option value="bsis">BS Information Systems</option>
          </>,
          true
        )}
      </div>
    </div>
  );
};

export default CourseSection;