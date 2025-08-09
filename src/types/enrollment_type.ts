export type AddressComponent = {
  name: string;
  code: string;
};

export type EnrollmentFormData = {
  // Personal Information
  lastName: string;
  firstName: string;
  middleName: string;
  suffix: string;
  address: string;
  zipCode: string;
  reg_code: string;
  region: string;
  province: string;
  city: string;
  barangay: string;
  landline: string;
  mobile: string;
  gender: string;
  civilStatus: string;
  nationality: string;
  birthDate: string;
  birthPlace: string;
  email: string;
  religion: string;
  
  // Educational Information
  primarySchool: string;
  primaryYear: string;
  secondarySchool: string;
  secondaryYear: string;
  tertiarySchool: string;
  tertiaryYear: string;
  tertiaryCourse: string;
  
  // Work Information
  isWorking: boolean;
  employer: string;
  workShifts: boolean;
  position: string;
  
  // Family Information
  ncstStudent: boolean;
  siblings: number;
  ncstEmployee: boolean;
  relationship: string;
  howKnow: string;
  otherInfo: string;
  isTransferee: boolean;
  isALS: boolean;
  isReturnee: boolean;
  isDTS: boolean;
  isCrossEnrollee: boolean;
  isForeign: boolean;
  
  // Parent Information
  fatherLastName: string;
  fatherFirstName: string;
  fatherMiddleName: string;
  fatherDeceased: boolean;
  fatherAddress: string;
  fatherLandline: string;
  fatherMobile: string;
  fatherOccupation: string;
  
  motherLastName: string;
  motherFirstName: string;
  motherMiddleName: string;
  motherDeceased: boolean;
  motherMaidenLastName: string;
  motherMaidenFirstName: string;
  motherMaidenMiddleName: string;
  motherAddress: string;
  motherLandline: string;
  motherMobile: string;
  motherOccupation: string;
  
  guardianLastName: string;
  guardianFirstName: string;
  guardianMiddleName: string;
  guardianAddress: string;
  guardianLandline: string;
  guardianMobile: string;
  guardianOccupation: string;
  guardianRelationship: string;
  
  // Course Information
  course: string;
};

export type FormErrors = Partial<Record<keyof EnrollmentFormData, string>>;