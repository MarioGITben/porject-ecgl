import React from "react";
import type { FormFieldProps } from "./form_field_renderers";
import { renderCheckboxField, renderInputField } from "./form_field_renderers";

const WorkInfoSection: React.FC<FormFieldProps> = (props) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Work Information
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          {renderCheckboxField(props, "isWorking", "Currently Employed")}
        </div>
        <div>
          {renderInputField(
            props,
            "employer",
            "Employer",
            "text",
            "",
            false,
            !props.formData.isWorking
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          {renderCheckboxField(
            props,
            "workShifts",
            "Works in shifts",
            !props.formData.isWorking
          )}
        </div>
        <div>
          {renderInputField(
            props,
            "position",
            "Work Position",
            "text",
            "",
            false,
            !props.formData.isWorking
          )}
        </div>
      </div>
    </div>
  );
};

export default WorkInfoSection;