import React from "react";
import type { FormFieldProps } from "./form_field_renderers";
import { renderInputField } from "./form_field_renderers";

const EducationalInfoSection: React.FC<FormFieldProps> = (props) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Educational Information
      </h2>

      {/* Primary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="md:col-span-2">
          {renderInputField(props, "primarySchool", "Primary School")}
        </div>
        <div>
          {renderInputField(props, "primaryYear", "Year Graduated")}
        </div>
      </div>

      {/* Secondary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="md:col-span-2">
          {renderInputField(props, "secondarySchool", "Secondary School", "text", "", true)}
        </div>
        <div>
          {renderInputField(props, "secondaryYear", "Year Graduated", "text", "", true)}
        </div>
      </div>

      {/* Tertiary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          {renderInputField(props, "tertiarySchool", "Tertiary School")}
        </div>
        <div>
          {renderInputField(props, "tertiaryYear", "Year Graduated")}
        </div>
        <div>
          {renderInputField(props, "tertiaryCourse", "Course Graduated")}
        </div>
      </div>
    </div>
  );
};

export default EducationalInfoSection;