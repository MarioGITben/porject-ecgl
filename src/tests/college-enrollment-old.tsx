import React, { useState, useEffect } from "react";
import Sidebar from "../components/sidebar";
import addresspinas from "@harlandgomez/addresspinas";
import { CheckCircleIcon } from "lucide-react";


const CollegeEnrollmentPage = () => {
  const [formData, setFormData] = useState({
    // Desired Course
    course: "",

    // Personal Information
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
    birthDate: "2025-07-22",
    birthPlace: "",
    email: "",
    religion: "",

    // Educational Information
    primarySchool: "",
    primaryYear: "",
    secondarySchool: "",
    secondaryYear: "",
    tertiarySchool: "",
    tertiaryYear: "",
    tertiaryCourse: "",

    // Work Information
    isWorking: false,
    employer: "",
    workShifts: false,
    position: "",

    // Family Information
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

    // Parent Information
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
    guardianRelationship: "",
  });

  const [regions, setRegions] = useState<{ name: string; reg_code: string }[]>(
    []
  );
  const [provinces, setProvinces] = useState<
    { name: string; prov_code: string }[]
  >([]);
  const [cities, setCities] = useState<{ name: string; mun_code: string }[]>(
    []
  );
  const [barangays, setBarangays] = useState<
    { name: string; brgy_code: string }[]
  >([]);
  const [isZipCodeValid, setIsZipCodeValid] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [zipCodeError, setZipCodeError] = useState("");
  const [manualOverride, setManualOverride] = useState(false);
  // console.log(addresspinas.address);
  // console.log(addresspinas.philData);
  // console.log(formData.region);
  // console.log(formData.province);

  // Debounce timer reference
  const debounceTimer = React.useRef<number | null>(null);

  // Handle zip code change with debounce
  const handleZipCodeChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const zipCode = e.target.value;
    setFormData((prev) => ({ ...prev, zipCode }));
    setZipCodeError("");

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    if (zipCode.length === 4) {
      setIsLoading(true);

      debounceTimer.current = window.setTimeout(async () => {
        try {
          const locationData = await addresspinas.address.getZipcode(zipCode);

          if (locationData) {
            setIsZipCodeValid(true);
            setManualOverride(false);

            // Set the form data with the location codes
            setFormData((prev) => ({
              ...prev,
              reg_code: locationData.reg_code,
              region: locationData.reg_code,
              province: locationData.prov_code,
              city: locationData.mun_code,
              barangay: locationData.brgy_code,
            }));

            // Load the corresponding data using the codes
            try {
              const provincesData =
                await addresspinas.address.getProvinceOfRegion(
                  locationData.reg_code
                );
              setProvinces(provincesData || []);

              const citiesData =
                await addresspinas.address.getCityNumOfProvince(
                  locationData.prov_code
                );
              setCities(citiesData || []);

              const barangaysData = addresspinas.address.getBarangaysOfCityMun(
                locationData.mun_code
              );
              setBarangays(barangaysData.barangays || []);
            } catch (error) {
              console.error("Error loading location data:", error);
              setProvinces([]);
              setCities([]);
              setBarangays([]);
            }
          } else {
            setIsZipCodeValid(false);
            setZipCodeError("Zip code not found");
          }
        } catch (error) {
          console.error("Error fetching location by zip code:", error);
          setIsZipCodeValid(false);
          setZipCodeError("Error looking up zip code");
        } finally {
          setIsLoading(false);
        }
      }, 500);
    } else {
      setIsZipCodeValid(false);
      setIsLoading(false);
    }
  };

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, []);

  // Handle manual override
  const handleManualOverride = () => {
    setManualOverride(true);
    setIsZipCodeValid(false);
    setFormData((prev) => ({
      ...prev,
      region: "",
      province: "",
      city: "",
      barangay: "",
    }));
    setProvinces([]);
    setCities([]);
    setBarangays([]);
    setZipCodeError("");
  };
  useEffect(() => {
    setRegions(addresspinas.philData.allRegions.regions);
  }, []);

  // Dynamically load provinces when region changes
  useEffect(() => {
    if (formData.region) {
      const loadProvinces = async () => {
        try {
          const result = await addresspinas.address.getProvinceOfRegion(
            formData.region
          );
          setProvinces(result.provinces || []);
          setFormData((prev) => ({
            ...prev,
            province: "",
            city: "",
            barangay: "",
          }));
          setCities([]);
          setBarangays([]);
        } catch (error) {
          setProvinces([]);
        }
      };
      loadProvinces();
    }
  }, [formData.region]);

  // Dynamically load cities when province changes
  useEffect(() => {
    if (formData.province) {
      const result = addresspinas.address.getCityMunOfProvince(
        formData.province
      );
      setCities(result.cityAndMun || result.citiesAndMunicipals || []);
      setFormData((prev) => ({ ...prev, city: "", barangay: "" }));
      setBarangays([]);
    }
  }, [formData.province]);

  console.log(formData.city);
  // Dynamically load barangays when city changes
  useEffect(() => {
    if (formData.city) {
      const result = addresspinas.address.getBarangaysOfCityMun(formData.city);
      setBarangays(result.barangays || []);
      setFormData((prev) => ({ ...prev, barangay: "" }));
    }
  }, [formData.city]);
  
  // Handle form data changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    if (name === "zipCode") {
      handleZipCodeChange(e as React.ChangeEvent<HTMLInputElement>);
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(formData);
    // Add form submission logic here
  };

  return (
    <>
      <Sidebar />
      <div className="lg:ml-76 min-h-screen bg-gray-50 p-6 pt-20 lg:pt-6">
        <form onSubmit={handleSubmit} className="max-w-6xl mx-auto">
          {/* Header */}
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            College Registration
          </h1>

          {/* Desired Course Section */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Desired Course
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Desired Course
                </label>
                <select
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">– Select –</option>
                  <option value="bsit">BS Information Technology</option>
                  <option value="bscs">BS Computer Science</option>
                  <option value="bsis">BS Information Systems</option>
                </select>
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Personal Information
            </h2>

            {/* Name Row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Middle Name
                </label>
                <input
                  type="text"
                  name="middleName"
                  value={formData.middleName}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Suffix
                </label>
                <input
                  type="text"
                  name="suffix"
                  value={formData.suffix}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>

            {/* Address */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Complete Address
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {/* Zip Code Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Zip Code
                  {isLoading && (
                    <span className="ml-2 text-blue-500 text-xs animate-pulse">
                      Looking up...
                    </span>
                  )}
                </label>
                <div className="flex items-center">
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleZipCodeChange} // Changed from handleChange to handleZipCodeChange
                    className={`w-full p-2 border rounded-md ${
                      zipCodeError
                        ? "border-red-500"
                        : isZipCodeValid
                        ? "border-green-500"
                        : "border-gray-300"
                    }`}
                    placeholder="Enter 4-digit PH zip code"
                    maxLength={4}
                    pattern="\d*"
                    disabled={manualOverride}
                  />
                  {manualOverride && (
                    <button
                      type="button"
                      onClick={() => setManualOverride(false)}
                      className="ml-2 px-2 py-1 text-xs text-blue-600 hover:text-blue-800 bg-blue-50 rounded"
                    >
                      Use Zip Code
                    </button>
                  )}
                </div>
                {zipCodeError && (
                  <p className="text-red-500 text-xs mt-1">{zipCodeError}</p>
                )}
                {isZipCodeValid && !manualOverride && (
                  <p className="text-green-500 text-xs mt-1 flex items-center">
                    <CheckCircleIcon className="h-3 w-3 mr-1" />
                    Address found!
                  </p>
                )}
              </div>

              {/* Manual Override Button */}
              {!manualOverride && (
                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={handleManualOverride}
                    className="px-3 py-2 text-sm text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                  >
                    Enter Address Manually
                  </button>
                </div>
              )}
            </div>

            {/* Address Selection Fields */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              {/* Region */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Region
                </label>
                <select
                  name="region"
                  value={formData.region}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md disabled:bg-gray-50 disabled:cursor-not-allowed"
                  disabled={isZipCodeValid && !manualOverride}
                  required
                >
                  <option value="">– Select Region –</option>
                  {regions.map((region) => (
                    <option key={region.reg_code} value={region.reg_code}>
                      {region.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Province */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Province
                </label>
                <select
                  name="province"
                  value={formData.province}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md disabled:bg-gray-50 disabled:cursor-not-allowed"
                  disabled={
                    (!formData.region && !manualOverride) ||
                    (isZipCodeValid && !manualOverride)
                  }
                  required
                >
                  <option value="">– Select Province –</option>
                  {provinces.length > 0 ? (
                    provinces.map((province) => (
                      <option
                        key={province.prov_code}
                        value={province.prov_code}
                      >
                        {province.name}
                      </option>
                    ))
                  ) : (
                    <option value="" disabled>
                      {formData.region
                        ? "No provinces found"
                        : "Select region first"}
                    </option>
                  )}
                </select>
              </div>

              {/* City */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Town/Municipality/City
                </label>
                <select
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md disabled:bg-gray-50 disabled:cursor-not-allowed"
                  disabled={
                    (!formData.province && !manualOverride) ||
                    (isZipCodeValid && !manualOverride)
                  }
                  required
                >
                  <option value="">– Select City –</option>
                  {(cities ?? []).map((city) => (
                    <option key={city.mun_code} value={city.mun_code}>
                      {city.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Barangay */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Barangay
                </label>
                <select
                  name="barangay"
                  value={formData.barangay}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md disabled:bg-gray-50 disabled:cursor-not-allowed"
                  disabled={
                    (!formData.city && !manualOverride) ||
                    (isZipCodeValid && !manualOverride)
                  }
                  required
                >
                  <option value="">– Select Barangay –</option>
                  {barangays.map((barangay) => (
                    <option key={barangay.brgy_code} value={barangay.brgy_code}>
                      {barangay.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Land Line
                </label>
                <input
                  type="text"
                  name="landline"
                  value={formData.landline}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mobile No
                </label>
                <input
                  type="text"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>

            {/* Personal Details */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Gender
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="">– Select –</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Civil Status
                </label>
                <select
                  name="civilStatus"
                  value={formData.civilStatus}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="">– Select –</option>
                  <option value="single">Single</option>
                  <option value="married">Married</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nationality
                </label>
                <select
                  name="nationality"
                  value={formData.nationality}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="">– Select –</option>
                  <option value="filipino">Filipino</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date Of Birth
                </label>
                <input
                  type="date"
                  name="birthDate"
                  value={formData.birthDate}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Place of Birth
                </label>
                <input
                  type="text"
                  name="birthPlace"
                  value={formData.birthPlace}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>

            {/* Email and Religion */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Religion
                </label>
                <select
                  name="religion"
                  value={formData.religion}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="">– Select –</option>
                  <option value="catholic">Catholic</option>
                  <option value="protestant">Protestant</option>
                </select>
              </div>
            </div>
          </div>

          {/* Educational Information */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Educational Information
            </h2>

            {/* Primary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Primary School
                </label>
                <input
                  type="text"
                  name="primarySchool"
                  value={formData.primarySchool}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Year Graduated
                </label>
                <input
                  type="text"
                  name="primaryYear"
                  value={formData.primaryYear}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>

            {/* Secondary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Secondary School
                </label>
                <select
                  name="secondarySchool"
                  value={formData.secondarySchool}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="">– Select –</option>
                  <option value="school1">Sample Secondary School</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Year Graduated
                </label>
                <input
                  type="text"
                  name="secondaryYear"
                  value={formData.secondaryYear}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>

            {/* Tertiary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tertiary School
                </label>
                <select
                  name="tertiarySchool"
                  value={formData.tertiarySchool}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="">– Select –</option>
                  <option value="college1">Sample College</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Year Graduated
                </label>
                <input
                  type="text"
                  name="tertiaryYear"
                  value={formData.tertiaryYear}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Course Graduated
                </label>
                <input
                  type="text"
                  name="tertiaryCourse"
                  value={formData.tertiaryCourse}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>
          </div>

          {/* Work Information */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Work Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Working?
                </label>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="isWorking"
                    checked={formData.isWorking}
                    onChange={handleChange}
                    className="mr-2"
                  />
                  <span>Currently Employed</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Employer
                </label>
                <input
                  type="text"
                  name="employer"
                  value={formData.employer}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  disabled={!formData.isWorking}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Work in Shifts?
                </label>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="workShifts"
                    checked={formData.workShifts}
                    onChange={handleChange}
                    className="mr-2"
                    disabled={!formData.isWorking}
                  />
                  <span>Works in shifts</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Work Position
                </label>
                <input
                  type="text"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  disabled={!formData.isWorking}
                />
              </div>
            </div>
          </div>

          {/* Family Connected to NCST */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Family Connected to NCST
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  NCST Student
                </label>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="ncstStudent"
                    checked={formData.ncstStudent}
                    onChange={handleChange}
                    className="mr-2"
                  />
                  <span>Yes</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  No of Siblings
                </label>
                <input
                  type="number"
                  name="siblings"
                  value={formData.siblings}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  NCST Employee
                </label>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="ncstEmployee"
                    checked={formData.ncstEmployee}
                    onChange={handleChange}
                    className="mr-2"
                  />
                  <span>Yes</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Relationship
                </label>
                <select
                  name="relationship"
                  value={formData.relationship}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="">– Select –</option>
                  <option value="parent">Parent</option>
                  <option value="sibling">Sibling</option>
                </select>
              </div>
            </div>
          </div>

          {/* How did Student come to know about NCST? */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              How did Student come to know about NCST?
            </h2>

            <div className="grid grid-cols-1 gap-4 mb-4">
              <div>
                <select
                  name="howKnow"
                  value={formData.howKnow}
                  onChange={handleChange}
                  className="w-full md:w-1/2 p-2 border border-gray-300 rounded-md"
                >
                  <option value="">– Select –</option>
                  <option value="friend">Friend</option>
                  <option value="relative">Relative</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Other Information
                </label>
                <input
                  type="text"
                  name="otherInfo"
                  value={formData.otherInfo}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="isTransferee"
                  checked={formData.isTransferee}
                  onChange={handleChange}
                  className="mr-2"
                />
                <label>Transferee?</label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="isALS"
                  checked={formData.isALS}
                  onChange={handleChange}
                  className="mr-2"
                />
                <label>ALS Graduate?</label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="isReturnee"
                  checked={formData.isReturnee}
                  onChange={handleChange}
                  className="mr-2"
                />
                <label>Returnee?</label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="isDTS"
                  checked={formData.isDTS}
                  onChange={handleChange}
                  className="mr-2"
                />
                <label>DTS Student?</label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="isCrossEnrollee"
                  checked={formData.isCrossEnrollee}
                  onChange={handleChange}
                  className="mr-2"
                />
                <label>Cross Enrollee?</label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="isForeign"
                  checked={formData.isForeign}
                  onChange={handleChange}
                  className="mr-2"
                />
                <label>Foreign Student?</label>
              </div>
            </div>
          </div>

          {/* Parent/Guardian Information */}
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Family Name
                  </label>
                  <input
                    type="text"
                    name="fatherLastName"
                    value={formData.fatherLastName}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Given Name
                  </label>
                  <input
                    type="text"
                    name="fatherFirstName"
                    value={formData.fatherFirstName}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Middle Name
                  </label>
                  <input
                    type="text"
                    name="fatherMiddleName"
                    value={formData.fatherMiddleName}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Deceased?
                  </label>
                  <div className="flex items-center mt-2">
                    <input
                      type="checkbox"
                      name="fatherDeceased"
                      checked={formData.fatherDeceased}
                      onChange={handleChange}
                      className="mr-2"
                    />
                    <span>Yes</span>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Father's Complete Address
                </label>
                <input
                  type="text"
                  name="fatherAddress"
                  value={formData.fatherAddress}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Land Line
                  </label>
                  <input
                    type="text"
                    name="fatherLandline"
                    value={formData.fatherLandline}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mobile No
                  </label>
                  <input
                    type="text"
                    name="fatherMobile"
                    value={formData.fatherMobile}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Occupation
                  </label>
                  <input
                    type="text"
                    name="fatherOccupation"
                    value={formData.fatherOccupation}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Family Name
                  </label>
                  <input
                    type="text"
                    name="motherLastName"
                    value={formData.motherLastName}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Given Name
                  </label>
                  <input
                    type="text"
                    name="motherFirstName"
                    value={formData.motherFirstName}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Middle Name
                  </label>
                  <input
                    type="text"
                    name="motherMiddleName"
                    value={formData.motherMiddleName}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Deceased?
                  </label>
                  <div className="flex items-center mt-2">
                    <input
                      type="checkbox"
                      name="motherDeceased"
                      checked={formData.motherDeceased}
                      onChange={handleChange}
                      className="mr-2"
                    />
                    <span>Yes</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mother Maiden Family Name
                  </label>
                  <input
                    type="text"
                    name="motherMaidenLastName"
                    value={formData.motherMaidenLastName}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mother Maiden Given Name
                  </label>
                  <input
                    type="text"
                    name="motherMaidenFirstName"
                    value={formData.motherMaidenFirstName}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mother Maiden Middle Name
                  </label>
                  <input
                    type="text"
                    name="motherMaidenMiddleName"
                    value={formData.motherMaidenMiddleName}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mother's Complete Address
                </label>
                <input
                  type="text"
                  name="motherAddress"
                  value={formData.motherAddress}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Land Line
                  </label>
                  <input
                    type="text"
                    name="motherLandline"
                    value={formData.motherLandline}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mobile No
                  </label>
                  <input
                    type="text"
                    name="motherMobile"
                    value={formData.motherMobile}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Occupation
                  </label>
                  <input
                    type="text"
                    name="motherOccupation"
                    value={formData.motherOccupation}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Family Name
                  </label>
                  <input
                    type="text"
                    name="guardianLastName"
                    value={formData.guardianLastName}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Given Name
                  </label>
                  <input
                    type="text"
                    name="guardianFirstName"
                    value={formData.guardianFirstName}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Middle Name
                  </label>
                  <input
                    type="text"
                    name="guardianMiddleName"
                    value={formData.guardianMiddleName}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Guardian Complete Address
                </label>
                <input
                  type="text"
                  name="guardianAddress"
                  value={formData.guardianAddress}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Land Line
                  </label>
                  <input
                    type="text"
                    name="guardianLandline"
                    value={formData.guardianLandline}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mobile No
                  </label>
                  <input
                    type="text"
                    name="guardianMobile"
                    value={formData.guardianMobile}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Occupation
                  </label>
                  <input
                    type="text"
                    name="guardianOccupation"
                    value={formData.guardianOccupation}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Relationship
                  </label>
                  <select
                    name="guardianRelationship"
                    value={formData.guardianRelationship}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="">– Select –</option>
                    <option value="aunt">Aunt</option>
                    <option value="uncle">Uncle</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Form Buttons */}
          <div className="flex justify-end gap-4 mt-8">
            <button
              type="button"
              className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default CollegeEnrollmentPage;
