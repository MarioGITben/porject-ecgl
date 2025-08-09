import React from "react";
import type { FormFieldProps } from "./form_field_renderers";
import { renderCheckboxField, renderInputField, renderSelectField } from "./form_field_renderers";

const ParentGuardianSection: React.FC<FormFieldProps> = (props) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Parent/Guardian Information
      </h2>

      {/* Father Information */}
      <div className="mb-8">
        <h3 className="text-lg font-medium text-gray-700 mb-4">
          Father Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div>
            {renderInputField(props, "fatherLastName", "Family Name")}
          </div>
          <div>
            {renderInputField(props, "fatherFirstName", "Given Name")}
          </div>
          <div>
            {renderInputField(props, "fatherMiddleName", "Middle Name")}
          </div>
          <div>
            {renderCheckboxField(props, "fatherDeceased", "Deceased?")}
          </div>
        </div>

        <div className="mb-4">
          {renderInputField(props, "fatherAddress", "Father's Complete Address")}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            {renderInputField(props, "fatherLandline", "Land Line")}
          </div>
          <div>
            {renderInputField(props, "fatherMobile", "Mobile No")}
          </div>
          <div>
            {renderInputField(props, "fatherOccupation", "Occupation")}
          </div>
        </div>
      </div>

      {/* Mother Information */}
      <div className="mb-8">
        <h3 className="text-lg font-medium text-gray-700 mb-4">
          Mother Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div>
            {renderInputField(props, "motherLastName", "Family Name")}
          </div>
          <div>
            {renderInputField(props, "motherFirstName", "Given Name")}
          </div>
          <div>
            {renderInputField(props, "motherMiddleName", "Middle Name")}
          </div>
          <div>
            {renderCheckboxField(props, "motherDeceased", "Deceased?")}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            {renderInputField(props, "motherMaidenLastName", "Maiden Family Name")}
          </div>
          <div>
            {renderInputField(props, "motherMaidenFirstName", "Maiden Given Name")}
          </div>
          <div>
            {renderInputField(props, "motherMaidenMiddleName", "Maiden Middle Name")}
          </div>
        </div>

        <div className="mb-4">
          {renderInputField(props, "motherAddress", "Mother's Complete Address")}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            {renderInputField(props, "motherLandline", "Land Line")}
          </div>
          <div>
            {renderInputField(props, "motherMobile", "Mobile No")}
          </div>
          <div>
            {renderInputField(props, "motherOccupation", "Occupation")}
          </div>
        </div>
      </div>

      {/* Guardian Information */}
      <div>
        <h3 className="text-lg font-medium text-gray-700 mb-4">
          Guardian Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            {renderInputField(props, "guardianLastName", "Family Name")}
          </div>
          <div>
            {renderInputField(props, "guardianFirstName", "Given Name")}
          </div>
          <div>
            {renderInputField(props, "guardianMiddleName", "Middle Name")}
          </div>
        </div>

        <div className="mb-4">
          {renderInputField(props, "guardianAddress", "Guardian Complete Address")}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            {renderInputField(props, "guardianLandline", "Land Line")}
          </div>
          <div>
            {renderInputField(props, "guardianMobile", "Mobile No")}
          </div>
          <div>
            {renderInputField(props, "guardianOccupation", "Occupation")}
          </div>
          <div>
            {renderSelectField(
              props,
              "guardianRelationship",
              "Relationship",
              <>
                <option value="aunt">Aunt</option>
                <option value="uncle">Uncle</option>
                <option value="grandparent">Grandparent</option>
                <option value="other">Other</option>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParentGuardianSection;