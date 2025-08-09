import React, { useState, useEffect, useRef, useCallback } from "react";
import Sidebar from "../components/sidebar";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import type {EnrollmentFormData } from "../types/enrollment_type"; // Use EnrollmentFormData
import { loadRegions, loadProvinces, loadCities, loadBarangays } from "../utils/address_utils";
import { validateForm } from "../utils/validation_utils";
import ConfirmationModal from "../components/enrollment/confirmation_modal";
import CourseSection from "../components/enrollment/course_section";
import PersonalInfoSection from "../components/enrollment/personal_info_section";
import EducationalInfoSection from "../components/enrollment/educational_info_section";
import WorkInfoSection from "../components/enrollment/work_info_section";
import FamilyInfoSection from "../components/enrollment/family_info_section";
import HowKnowSection from "../components/enrollment/how_you_know";
import ParentGuardianSection from "../components/enrollment/parent_guardian_section";
import FormButtons from "../components/enrollment/form_button";

const CollegeEnrollmentPage = () => {
  // Form state management
  const [formData, setFormData] = useState<EnrollmentFormData>({
    // Initialize all fields with empty values
    course: "",
    lastName: "",
    firstName: "",
    middleName: "",
    suffix: "",
    address: "",
    zipCode: "",
    reg_code: "",
    region: "",
    province: "",
    city: "",
    barangay: "",
    landline: "",
    mobile: "",
    gender: "",
    civilStatus: "",
    nationality: "",
    birthDate: new Date().toISOString().split('T')[0],
    birthPlace: "",
    email: "",
    religion: "",
    primarySchool: "",
    primaryYear: "",
    secondarySchool: "",
    secondaryYear: "",
    tertiarySchool: "",
    tertiaryYear: "",
    tertiaryCourse: "",
    isWorking: false,
    employer: "",
    workShifts: false,
    position: "",
    ncstStudent: false,
    siblings: 0,
    ncstEmployee: false,
    relationship: "",
    howKnow: "",
    otherInfo: "",
    isTransferee: false,
    isALS: false,
    isReturnee: false,
    isDTS: false,
    isCrossEnrollee: false,
    isForeign: false,
    fatherLastName: "",
    fatherFirstName: "",
    fatherMiddleName: "",
    fatherDeceased: false,
    fatherAddress: "",
    fatherLandline: "",
    fatherMobile: "",
    fatherOccupation: "",
    motherLastName: "",
    motherFirstName: "",
    motherMiddleName: "",
    motherDeceased: false,
    motherMaidenLastName: "",
    motherMaidenFirstName: "",
    motherMaidenMiddleName: "",
    motherAddress: "",
    motherLandline: "",
    motherMobile: "",
    motherOccupation: "",
    guardianLastName: "",
    guardianFirstName: "",
    guardianMiddleName: "",
    guardianAddress: "",
    guardianLandline: "",
    guardianMobile: "",
    guardianOccupation: "",
    guardianRelationship: ""
  });

  // Address state management
  const [regions, setRegions] = useState<{ name: string; code: string }[]>([]);
  const [provinces, setProvinces] = useState<{ name: string; code: string }[]>([]);
  const [cities, setCities] = useState<{ name: string; code: string }[]>([]);
  const [barangays, setBarangays] = useState<{ name: string; code: string }[]>([]);

  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [showConfirmation, setShowConfirmation] = useState(false);

  // --- NEW: Ref for form fields ---
  const fieldRefs = useRef<Map<keyof EnrollmentFormData, HTMLElement>>(new Map());

  // Function to set a ref for a specific field
  const setFieldRef = useCallback((name: keyof FormData, element: HTMLElement | null) => {
    if (element) {
      fieldRefs.current.set(name, element);
    } else {
      fieldRefs.current.delete(name);
    }
  }, []);
  // --- END NEW ---

  // Load regions on component mount
  useEffect(() => {
    const loadInitialRegions = async () => {
      try {
        const regionsData = await loadRegions();
        setRegions(regionsData);
      } catch (err) {
        console.error("Error loading regions:", err);
        toast.error("Failed to load regions data");
      }
    };

    loadInitialRegions();
  }, []);

  // Simplified handle zip code change (no lookup, just update formData)
  const handleZipCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const zipCode = e.target.value;
    setFormData(prev => ({ ...prev, zipCode }));
  };

  // Load provinces when region changes
  useEffect(() => {
    const loadProvincesData = async () => {
      if (formData.region) {
        try {
          const provincesData = await loadProvinces(formData.region);
          setProvinces(provincesData);
          setFormData(prev => ({
            ...prev,
            province: "",
            city: "",
            barangay: "",
            reg_code: regions.find(r => r.code === formData.region)?.code || ""
          }));
          setCities([]);
          setBarangays([]);
        } catch (error) {
          console.error("Error loading provinces:", error);
          toast.error("Failed to load provinces");
          setProvinces([]);
        }
      } else {
        setProvinces([]);
        setCities([]);
        setBarangays([]);
        setFormData(prev => ({
            ...prev,
            province: "",
            city: "",
            barangay: "",
            reg_code: ""
          }));
      }
    };

    loadProvincesData();
  }, [formData.region, regions]);

  // Load cities when province changes
  useEffect(() => {
    const loadCitiesData = async () => {
      if (formData.province) {
        try {
          const citiesData = await loadCities(formData.province);
          setCities(citiesData);
          setFormData(prev => ({ ...prev, city: "", barangay: "" }));
          setBarangays([]);
        } catch (error) {
          console.error("Error loading cities:", error);
          toast.error("Failed to load cities/municipalities");
          setCities([]);
        }
      } else {
        setCities([]);
        setBarangays([]);
        setFormData(prev => ({ ...prev, city: "", barangay: "" }));
      }
    };

    loadCitiesData();
  }, [formData.province]);

  // Load barangays when city changes
  useEffect(() => {
    const loadBarangaysData = async () => {
      if (formData.city) {
        try {
          const barangaysData = await loadBarangays(formData.city);
          setBarangays(barangaysData);
          setFormData(prev => ({ ...prev, barangay: "" }));
        } catch (error) {
          console.error("Error loading barangays:", error);
          toast.error("Failed to load barangays");
          setBarangays([]);
        }
      } else {
        setBarangays([]);
        setFormData(prev => ({ ...prev, barangay: "" }));
      }
    };

    loadBarangaysData();
  }, [formData.city]);

  // Handle form data changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    // Special handling for zip code
    if (name === "zipCode") {
      handleZipCodeChange(e as React.ChangeEvent<HTMLInputElement>);
      return;
    }

    // Clear error for this field if it exists
    if (formErrors[name]) {
      setFormErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }

    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const isValid = validateForm(formData);
    setFormErrors(isValid);

    if (Object.keys(isValid).length > 0) {
      toast.error("Please fill in all required fields correctly");

      // --- NEW: Scroll to the first empty/invalid field ---
      const firstErrorField = Object.keys(isValid)[0] as keyof FormData;
      const element = fieldRefs.current.get(firstErrorField);

      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
        // Optionally, focus the element
        element.focus();
      }
      // --- END NEW ---

      return;
    }

    setShowConfirmation(true);
  };

  // Handle confirmed submission
  const handleConfirmedSubmit = async () => {
    setShowConfirmation(false);
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log("Form submitted:", formData);
      toast.success("Enrollment submitted successfully!");

      // Reset form after successful submission
      setFormData({
        // Reset all fields to initial state except for some defaults
        course: "",
        lastName: "",
        firstName: "",
        middleName: "",
        suffix: "",
        address: "",
        zipCode: "",
        reg_code: "",
        region: "",
        province: "",
        city: "",
        barangay: "",
        landline: "",
        mobile: "",
        gender: "",
        civilStatus: "",
        nationality: "",
        birthDate: new Date().toISOString().split('T')[0],
        birthPlace: "",
        email: "",
        religion: "",
        primarySchool: "",
        primaryYear: "",
        secondarySchool: "",
        secondaryYear: "",
        tertiarySchool: "",
        tertiaryYear: "",
        tertiaryCourse: "",
        isWorking: false,
        employer: "",
        workShifts: false,
        position: "",
        ncstStudent: false,
        siblings: 0,
        ncstEmployee: false,
        relationship: "",
        howKnow: "",
        otherInfo: "",
        isTransferee: false,
        isALS: false,
        isReturnee: false,
        isDTS: false,
        isCrossEnrollee: false,
        isForeign: false,
        fatherLastName: "",
        fatherFirstName: "",
        fatherMiddleName: "",
        fatherDeceased: false,
        fatherAddress: "",
        fatherLandline: "",
        fatherMobile: "",
        fatherOccupation: "",
        motherLastName: "",
        motherFirstName: "",
        motherMiddleName: "",
        motherDeceased: false,
        motherMaidenLastName: "",
        motherMaidenFirstName: "",
        motherMaidenMiddleName: "",
        motherAddress: "",
        motherLandline: "",
        motherMobile: "",
        motherOccupation: "",
        guardianLastName: "",
        guardianFirstName: "",
        guardianMiddleName: "",
        guardianAddress: "",
        guardianLandline: "",
        guardianMobile: "",
        guardianOccupation: "",
        guardianRelationship: ""
      });
      // Clear dropdowns as well
      setProvinces([]);
      setCities([]);
      setBarangays([]);
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("Failed to submit enrollment. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle cancel
  const handleCancel = () => {
    if (confirm("Are you sure you want to cancel? All entered data will be lost.")) {
      // Reset form or navigate away
      setFormData({
        ...formData, // Keep some initial defaults if needed
        course: "",
        lastName: "",
        firstName: "",
        middleName: "",
        suffix: "",
        address: "",
        zipCode: "",
        reg_code: "",
        region: "",
        province: "",
        city: "",
        barangay: "",
        landline: "",
        mobile: "",
        gender: "",
        civilStatus: "",
        nationality: "",
        birthDate: new Date().toISOString().split('T')[0],
        birthPlace: "",
        email: "",
        religion: "",
      });
      // Clear dropdowns as well
      setProvinces([]);
      setCities([]);
      setBarangays([]);
    }
  };

  // Prepare form field props - now includes setFieldRef
  const formFieldProps = {
    formData,
    formErrors,
    handleChange,
    setFieldRef, // Pass the ref setting function
  };

  return (
    <>
      <Sidebar />
      <div className="lg:ml-76 min-h-screen bg-gray-50 p-6 pt-20 lg:pt-6">
        <form onSubmit={handleSubmit} className="max-w-6xl mx-auto">
          {/* Header with progress indicator */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              College Registration
            </h1>
            <p className="text-gray-600 mb-4">
              Please fill out all required fields marked with *
            </p>
          </div>

          <CourseSection {...formFieldProps} />

          <PersonalInfoSection
            {...formFieldProps}
            regions={regions}
            provinces={provinces}
            cities={cities}
            barangays={barangays}
            handleZipCodeChange={handleZipCodeChange}
          />

          <EducationalInfoSection {...formFieldProps} />

          <WorkInfoSection {...formFieldProps} />

          <FamilyInfoSection {...formFieldProps} />

          <HowKnowSection {...formFieldProps} />

          <ParentGuardianSection {...formFieldProps} />

          <FormButtons
            isSubmitting={isSubmitting}
            onCancel={handleCancel}
            onSubmit={() => handleSubmit({ preventDefault: () => {} } as React.FormEvent<HTMLFormElement>)}
          />
        </form>

        <ConfirmationModal
          isOpen={showConfirmation}
          onClose={() => setShowConfirmation(false)}
          onConfirm={handleConfirmedSubmit}
          formData={formData}
        />
      </div>
    </>
  );
};

export default CollegeEnrollmentPage;