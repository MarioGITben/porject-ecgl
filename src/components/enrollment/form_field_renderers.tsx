import React from "react";
import type { EnrollmentFormData } from "../../types/enrollment_type";

export interface FormFieldProps {
  formData: EnrollmentFormData;
  formErrors: Partial<Record<keyof EnrollmentFormData, string>>;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  setFieldRef: (name: keyof EnrollmentFormData, element: HTMLElement | null) => void;
}

export const renderInputField = (
  props: FormFieldProps,
  name: keyof EnrollmentFormData,
  label: string,
  type?: React.HTMLInputTypeAttribute,
  placeholder?: string,
  required?: boolean,
  disabled?: boolean,
  onChangeOverride?: (e: React.ChangeEvent<HTMLInputElement>) => void
) => {
  const inputType = type || "text";
  const inputPlaceholder = placeholder || "";
  const inputRequired = required || false;
  const inputDisabled = disabled || false;

  const hasError = !!props.formErrors[name];
  const errorMessage = props.formErrors[name];

  const inputValue =
    (props.formData[name] as string | number | readonly string[] | undefined) || "";

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {inputRequired && <span className="text-red-500">*</span>}
      </label>
      <input
        type={inputType}
        name={name as string}
        value={inputValue}
        onChange={onChangeOverride || props.handleChange}
        className={`w-full p-2 border rounded-md ${
          hasError ? "border-red-500" : "border-gray-300"
        } ${inputDisabled ? "bg-gray-50 cursor-not-allowed" : ""}`}
        placeholder={inputPlaceholder}
        required={inputRequired}
        disabled={inputDisabled}
        ref={(el) => props.setFieldRef && props.setFieldRef(name, el)}
      />
      {hasError && <p className="text-red-500 text-xs mt-1">{errorMessage}</p>}
    </div>
  );
};

export const renderSelectField = (
  props: FormFieldProps,
  name: keyof EnrollmentFormData,
  label: string,
  options: React.ReactNode,
  required = false,
  disabled = false
) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <select
      name={name as string}
      value={(props.formData[name] as string | number | readonly string[] | undefined) || ""}
      onChange={props.handleChange}
      className={`w-full p-2 border rounded-md ${
        props.formErrors[name] ? "border-red-500" : "border-gray-300"
      } ${disabled ? "bg-gray-50 cursor-not-allowed" : ""}`}
      disabled={disabled}
      required={required}
      ref={(el) => props.setFieldRef && props.setFieldRef(name, el)}
    >
      <option value="">– Select –</option>
      {options}
    </select>
    {props.formErrors[name] && (
      <p className="text-red-500 text-xs mt-1">{props.formErrors[name]}</p>
    )}
  </div>
);

export const renderCheckboxField = (
  props: FormFieldProps,
  name: keyof EnrollmentFormData,
  label: string,
  disabled = false
) => (
  <div className="flex items-center">
    <input
      type="checkbox"
      name={name as string}
      checked={(props.formData[name] as boolean) || false}
      onChange={props.handleChange}
      className="mr-2"
      disabled={disabled}
      ref={(el) => props.setFieldRef && props.setFieldRef(name, el)}
    />
    <label>{label}</label>
  </div>
);
