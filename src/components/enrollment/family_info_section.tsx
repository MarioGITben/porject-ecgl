import React from "react";
import type { FormFieldProps } from "./form_field_renderers";
import { renderCheckboxField, renderInputField, renderSelectField } from "./form_field_renderers";

const FamilyInfoSection: React.FC<FormFieldProps> = (props) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Family Connected to NCST
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          {renderCheckboxField(props, "ncstStudent", "NCST Student")}
        </div>
        <div>
          {renderInputField(props, "siblings", "No of Siblings", "number")}
        </div>
        <div>
          {renderCheckboxField(props, "ncstEmployee", "NCST Employee")}
        </div>
        <div>
          {renderSelectField(
            props,
            "relationship",
            "Relationship",
            <>
              <option value="parent">Parent</option>
              <option value="sibling">Sibling</option>
              <option value="relative">Other Relative</option>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default FamilyInfoSection;