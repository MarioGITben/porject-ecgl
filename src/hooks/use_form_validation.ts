import type { FormData } from "../types/enrollment_type";

export const useFormValidation = (formData: FormData) => {
  const validateForm = () => {
    const errors: Record<string, string> = {};
    const requiredFields: Array<keyof FormData> = [
      'course', 'lastName', 'firstName', 'address', 'region', 'province', 
      'city', 'barangay', 'mobile', 'gender', 'birthDate', 'birthPlace', 
      'email', 'secondarySchool', 'secondaryYear'
    ];

    requiredFields.forEach(field => {
      if (!formData[field]) {
        errors[field] = "This field is required";
      }
    });

    // Email validation
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }

    // Mobile number validation
    if (formData.mobile && !/^[0-9]{11}$/.test(formData.mobile)) {
      errors.mobile = "Please enter a valid 11-digit mobile number";
    }

    return errors;
  };

  return { validateForm };
};