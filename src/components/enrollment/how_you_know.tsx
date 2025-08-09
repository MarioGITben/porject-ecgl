import React from "react";
import type { FormFieldProps } from "./form_field_renderers";
import { renderCheckboxField, renderInputField, renderSelectField } from "./form_field_renderers";

const HowKnowSection: React.FC<FormFieldProps> = (props) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        How did Student come to know about NCST?
      </h2>

      <div className="grid grid-cols-1 gap-4 mb-4">
        <div>
          {renderSelectField(
            props,
            "howKnow",
            "How did you hear about us?",
            <>
              <option value="friend">Friend</option>
              <option value="relative">Relative</option>
              <option value="social">Social Media</option>
              <option value="newspaper">Newspaper</option>
              <option value="radio">Radio</option>
              <option value="other">Other</option>
            </>
          )}
        </div>
        <div>
          {renderInputField(props, "otherInfo", "Other Information")}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div>
          {renderCheckboxField(props, "isTransferee", "Transferee?")}
        </div>
        <div>
          {renderCheckboxField(props, "isALS", "ALS Graduate?")}
        </div>
        <div>
          {renderCheckboxField(props, "isReturnee", "Returnee?")}
        </div>
        <div>
          {renderCheckboxField(props, "isDTS", "DTS Student?")}
        </div>
        <div>
          {renderCheckboxField(props, "isCrossEnrollee", "Cross Enrollee?")}
        </div>
        <div>
          {renderCheckboxField(props, "isForeign", "Foreign Student?")}
        </div>
      </div>
    </div>
  );
};

export default HowKnowSection;