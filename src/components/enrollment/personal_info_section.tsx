

import React from "react";
import type { FormFieldProps } from "./form_field_renderers";
import {
  renderInputField,
  renderSelectField,
} from "./form_field_renderers";

interface PersonalInfoProps extends FormFieldProps {
  regions: { name: string; code: string }[];
  provinces: { name: string; code: string }[];
  cities: { name: string; code: string }[];
  barangays: { name: string; code: string }[];
  handleZipCodeChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const PersonalInfoSection: React.FC<PersonalInfoProps> = ({
  regions,
  provinces,
  cities,
  barangays,
  handleZipCodeChange, 
  ...props 
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Personal Information
      </h2>

      {/* Name Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
        {renderInputField(props, "lastName", "Last Name", "text", "", true)}
        {renderInputField(props, "firstName", "First Name", "text", "", true)}
        {renderInputField(props, "middleName", "Middle Name")}
        {renderInputField(props, "suffix", "Suffix")}
      </div>

      {/* Address */}
      <div className="mb-4">
        {renderInputField(props, "address", "Complete Address", "text", "", true)}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
       
        {renderInputField(
          props,
          "zipCode",
          "Zip Code",
          "text",
          "Enter 4-digit PH zip code",
          true,
          false, 
          handleZipCodeChange 
        )}
      </div>

     
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
        {/* Region */}
        {renderSelectField(
          props,
          "region",
          "Region",
          regions.map((region) => (
            <option key={region.code} value={region.code}>
              {region.name}
            </option>
          )),
          true,
          false 
        )}

        {/* Province */}
        {renderSelectField(
          props,
          "province",
          "Province",
          provinces.length > 0 ? (
            provinces.map((province) => (
              <option key={province.code} value={province.code}>
                {province.name}
              </option>
            ))
          ) : (
            <option value="" disabled>
              {props.formData.region ? "No provinces found" : "Select region first"}
            </option>
          ),
          true,
          !props.formData.region 
        )}

        {/* City */}
        {renderSelectField(
          props,
          "city",
          "Town/Municipality/City",
          cities.length > 0 ? (
            cities.map((city) => (
              <option key={city.code} value={city.code}>
                {city.name}
              </option>
            ))
          ) : (
            <option value="" disabled>
              {props.formData.province ? "No cities found" : "Select province first"}
            </option>
          ),
          true,
          !props.formData.province 
        )}

        {/* Barangay */}
        {renderSelectField(
          props,
          "barangay",
          "Barangay",
          barangays.length > 0 ? (
            barangays.map((barangay) => (
              <option key={barangay.code} value={barangay.code}>
                {barangay.name}
              </option>
            ))
          ) : (
            <option value="" disabled>
              {props.formData.city ? "No barangays found" : "Select city first"}
            </option>
          ),
          true,
          !props.formData.city 
        )}
      </div>

      {/* Contact Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {renderInputField(props, "landline", "Land Line")}
        {renderInputField(props, "mobile", "Mobile No", "tel", "", true)}
      </div>

      {/* Personal Details */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
        {renderSelectField(
          props,
          "gender",
          "Gender",
          <>
            <option value="">Select Gender</option>{" "}
            <option value="male">Male</option>
            <option value="female">Female</option>
          </>,
          true
        )}
        {renderSelectField(
          props,
          "civilStatus",
          "Civil Status",
          <>
            <option value="">Select Civil Status</option>{" "}
            <option value="single">Single</option>
            <option value="married">Married</option>
            <option value="separated">Separated</option>
            <option value="widowed">Widowed</option>
          </>
        )}
        {renderSelectField(
          props,
          "nationality",
          "Nationality",
          <>
            <option value="">Select Nationality</option>{" "}
            <option value="filipino">Filipino</option>
            <option value="other">Other</option>
          </>
        )}
        {renderInputField(props, "birthDate", "Date Of Birth", "date", "", true)}
        {renderInputField(props, "birthPlace", "Place of Birth", "text", "", true)}
      </div>

      {/* Email and Religion */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {renderInputField(props, "email", "Email Address", "email", "", true)}
        {renderSelectField(
          props,
          "religion",
          "Religion",
          <>
            <option value="">Select Religion</option>{" "}
            <option value="catholic">Catholic</option>
            <option value="protestant">Protestant</option>
            <option value="islam">Islam</option>
            <option value="other">Other</option>
          </>
        )}
      </div>
    </div>
  );
};

export default PersonalInfoSection;