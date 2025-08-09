import React from "react";
import { Loader2 } from "lucide-react";

interface FormButtonsProps {
  isSubmitting: boolean;
  onCancel: () => void;
  onSubmit: () => void;
}

const FormButtons: React.FC<FormButtonsProps> = ({
  isSubmitting,
  onCancel,
  onSubmit,
}) => {
  return (
    <div className="flex justify-end gap-4 mt-8">
      <button
        type="button"
        className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
        onClick={onCancel}
      >
        Cancel
      </button>
      <button
        type="button"
        className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center min-w-24"
        onClick={onSubmit}
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="animate-spin mr-2 h-4 w-4" />
            Submitting...
          </>
        ) : (
          "Submit"
        )}
      </button>
    </div>
  );
};

export default FormButtons;