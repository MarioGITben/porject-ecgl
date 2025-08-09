import React from "react";
import type { FormData } from "../../types/enrollment_type";

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  formData: FormData;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  formData,
}) => {
  if (!isOpen) return null;
  const divStyle = {
    backgroundColor: "rgba(0, 0, 0, 0.4)",
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-20 flex items-center justify-center p-4 z-50"
      style={divStyle}
    >
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Confirm Your Information
          </h2>

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-600">Full Name:</p>
                <p className="font-medium">
                  {formData.lastName}, {formData.firstName}{" "}
                  {formData.middleName} {formData.suffix}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Date of Birth:</p>
                <p className="font-medium">{formData.birthDate}</p>
              </div>
            </div>
            <div className="mb-4">
              <p className="text-sm text-gray-600">Address:</p>
              <p className="font-medium">{formData.address}</p>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Contact Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Mobile:</p>
                <p className="font-medium">{formData.mobile}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Email:</p>
                <p className="font-medium">{formData.email}</p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Course Information
            </h3>
            <div>
              <p className="text-sm text-gray-600">Desired Course:</p>
              <p className="font-medium">
                {formData.course === "bsit"
                  ? "BS Information Technology"
                  : formData.course === "bscs"
                  ? "BS Computer Science"
                  : formData.course === "bsis"
                  ? "BS Information Systems"
                  : ""}
              </p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <p className="text-sm text-gray-600 mb-4">
              By submitting this form, I certify that the information provided
              is true and correct to the best of my knowledge.
            </p>
          </div>

          <div className="flex justify-end gap-4 mt-6">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Review Information
            </button>
            <button
              onClick={onConfirm}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Confirm and Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
