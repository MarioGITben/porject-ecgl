import { useEffect, useState } from "react";
import addresspinas from "@harlandgomez/addresspinas";
import { toast } from "react-toastify";
import { AddressComponent, FormData } from "../types/enrollment_type";

export const useAddress = (initialFormData: FormData) => {
  const [regions, setRegions] = useState<AddressComponent[]>([]);
  const [provinces, setProvinces] = useState<AddressComponent[]>([]);
  const [cities, setCities] = useState<AddressComponent[]>([]);
  const [barangays, setBarangays] = useState<AddressComponent[]>([]);
  const [isZipCodeValid, setIsZipCodeValid] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [zipCodeError, setZipCodeError] = useState("");
  const [manualOverride, setManualOverride] = useState(false);
  const [formData, setFormData] = useState<FormData>(initialFormData);

  // Load regions on component mount
  useEffect(() => {
    const loadRegions = () => {
      try {
        const regionsData = addresspinas.philData.allRegions.regions.map(region => ({
          name: region.name,
          code: region.reg_code
        }));
        setRegions(regionsData);
      } catch (err) {
        console.error("Error loading regions:", err);
        toast.error("Failed to load regions data");
      }
    };
    
    loadRegions();
  }, []);

  // Handle zip code change with debounce
  const handleZipCodeChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const zipCode = e.target.value;
    setFormData(prev => ({ ...prev, zipCode }));
    setZipCodeError("");

    // Only proceed if we have a complete zip code (4 digits)
    if (zipCode.length === 4) {
      setIsLoading(true);

      try {
        const locationData = await addresspinas.address.getZipcode(zipCode);

        if (locationData) {
          setIsZipCodeValid(true);
          setManualOverride(false);

          // Update form with location data
          setFormData(prev => ({
            ...prev,
            reg_code: locationData.reg_code,
            region: locationData.reg_code,
            province: locationData.prov_code,
            city: locationData.mun_code,
            barangay: locationData.brgy_code,
          }));

          // Load the corresponding data using the codes
          try {
            const provincesData = await addresspinas.address.getProvinceOfRegion(locationData.reg_code);
            setProvinces(provincesData?.provinces?.map(p => ({ name: p.name, code: p.prov_code })) || []);

            const citiesData = await addresspinas.address.getCityMunOfProvince(locationData.prov_code);
            setCities(citiesData?.cityAndMun?.map(c => ({ name: c.name, code: c.mun_code })) || []);

            const barangaysData = addresspinas.address.getBarangaysOfCityMun(locationData.mun_code);
            setBarangays(barangaysData?.barangays?.map(b => ({ name: b.name, code: b.brgy_code })) || []);
          } catch (error) {
            console.error("Error loading location data:", error);
            toast.error("Failed to load location details");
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
        toast.error("Failed to lookup zip code");
      } finally {
        setIsLoading(false);
      }
    } else {
      setIsZipCodeValid(false);
      setIsLoading(false);
    }
  };

  // Handle manual override of address
  const handleManualOverride = () => {
    setManualOverride(true);
    setIsZipCodeValid(false);
    setFormData(prev => ({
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

  // Load provinces when region changes
  useEffect(() => {
    const loadProvinces = async () => {
      if (formData.region) {
        try {
          const result = await addresspinas.address.getProvinceOfRegion(formData.region);
          setProvinces(result?.provinces?.map(p => ({ name: p.name, code: p.prov_code })) || []);
          setFormData(prev => ({
            ...prev,
            province: "",
            city: "",
            barangay: "",
          }));
          setCities([]);
          setBarangays([]);
        } catch (error) {
          console.error("Error loading provinces:", error);
          toast.error("Failed to load provinces");
          setProvinces([]);
        }
      }
    };
    
    loadProvinces();
  }, [formData.region]);

  // Load cities when province changes
  useEffect(() => {
    const loadCities = () => {
      if (formData.province) {
        try {
          const result = addresspinas.address.getCityMunOfProvince(formData.province);
          setCities(result?.cityAndMun?.map(c => ({ name: c.name, code: c.mun_code })) || []);
          setFormData(prev => ({ ...prev, city: "", barangay: "" }));
          setBarangays([]);
        } catch (error) {
          console.error("Error loading cities:", error);
          toast.error("Failed to load cities/municipalities");
          setCities([]);
        }
      }
    };
    
    loadCities();
  }, [formData.province]);

  // Load barangays when city changes
  useEffect(() => {
    const loadBarangays = () => {
      if (formData.city) {
        try {
          const result = addresspinas.address.getBarangaysOfCityMun(formData.city);
          setBarangays(result?.barangays?.map(b => ({ name: b.name, code: b.brgy_code })) || []);
          setFormData(prev => ({ ...prev, barangay: "" }));
        } catch (error) {
          console.error("Error loading barangays:", error);
          toast.error("Failed to load barangays");
          setBarangays([]);
        }
      }
    };
    
    loadBarangays();
  }, [formData.city]);

  // Handle form data changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return {
    formData,
    setFormData,
    regions,
    provinces,
    cities,
    barangays,
    isZipCodeValid,
    isLoading,
    zipCodeError,
    manualOverride,
    handleChange,
    handleZipCodeChange,
    handleManualOverride,
  };
};