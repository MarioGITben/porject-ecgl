import type { EnrollmentFormData, FormErrors } from "../types/enrollment_type";

export const validateForm = (
  formData: EnrollmentFormData
): Partial<Record<keyof EnrollmentFormData, string>> => {
  const errors: Partial<Record<keyof EnrollmentFormData, string>> = {};

  const requiredFields: (keyof EnrollmentFormData)[] = [
    'course', 'lastName', 'firstName', 'address', 'region', 'province',
    'city', 'barangay', 'mobile', 'gender', 'birthDate', 'birthPlace',
    'email', 'secondarySchool', 'secondaryYear'
  ];

  requiredFields.forEach((field) => {
    if (!formData[field]) {
      errors[field] = "This field is required";
    }
  });

  if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = "Please enter a valid email address";
  }

  if (formData.mobile && !/^[0-9]{11}$/.test(formData.mobile)) {
    errors.mobile = "Please enter a valid 11-digit mobile number";
  }

  return errors;
};
