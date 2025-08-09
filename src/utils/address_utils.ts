import addresspinas from "@harlandgomez/addresspinas";

export const loadRegions = async () => {
  try {
    return addresspinas.philData.allRegions.regions.map(region => ({
      name: region.name,
      code: region.reg_code
    }));
  } catch (err) {
    console.error("Error loading regions:", err);
    throw new Error("Failed to load regions data");
  }
};

export const loadProvinces = async (regionCode: string) => {
  try {
    const result = await addresspinas.address.getProvinceOfRegion(regionCode);
    return result?.provinces?.map(p => ({ name: p.name, code: p.prov_code })) || [];
  } catch (error) {
    console.error("Error loading provinces:", error);
    throw new Error("Failed to load provinces");
  }
};

export const loadCities = async (provinceCode: string) => {
  try {
    const result = addresspinas.address.getCityMunOfProvince(provinceCode);
    return result?.cityAndMun?.map(c => ({ name: c.name, code: c.mun_code })) || [];
  } catch (error) {
    console.error("Error loading cities:", error);
    throw new Error("Failed to load cities/municipalities");
  }
};

export const loadBarangays = async (cityCode: string) => {
  try {
    const result = addresspinas.address.getBarangaysOfCityMun(cityCode);
    return result?.barangays?.map(b => ({ name: b.name, code: b.brgy_code })) || [];
  } catch (error) {
    console.error("Error loading barangays:", error);
    throw new Error("Failed to load barangays");
  }
};

// export const lookupZipCode = async (zipCode: string) => {
//   try {
//     console.log("Looking up zipcode:", zipCode);
    
//     // Get the zipcode data
//     const result = await addresspinas.address.getZipcode(zipCode);
    
//     // Debug: Log the actual response structure
//     console.log("Zipcode API Response:", result);
//     console.log("Response type:", typeof result);
//     console.log("Is array:", Array.isArray(result));
    
//     // Handle different possible response structures
//     let locationData;
    
//     if (Array.isArray(result)) {
//       console.log("Response is array, length:", result.length);
//       if (result.length === 0) {
//         console.log("Empty array returned");
//         return null;
//       }
//       locationData = result[0];
//     } else if (result && typeof result === 'object') {
//       console.log("Response is object");
//       locationData = result;
//     } else {
//       console.log("Unexpected response format");
//       return null;
//     }
    
//     console.log("Location data:", locationData);
//     console.log("Location data keys:", Object.keys(locationData || {}));
    
//     // Check different possible property names
//     const regCode = locationData.reg_code || locationData.regCode || locationData.region_code;
//     const provCode = locationData.prov_code || locationData.provCode || locationData.province_code;
//     const munCode = locationData.mun_code || locationData.munCode || locationData.city_code || locationData.municipality_code;
//     const brgyCode = locationData.brgy_code || locationData.brgyCode || locationData.barangay_code;
    
//     console.log("Extracted codes:", { regCode, provCode, munCode, brgyCode });
    
//     // Validate that we have the required data
//     if (!regCode || !provCode || !munCode || !brgyCode) {
//       console.warn("Incomplete location data for zipcode:", zipCode);
//       console.warn("Available properties:", Object.keys(locationData || {}));
//       return null;
//     }

//     const finalResult = {
//       reg_code: regCode,
//       prov_code: provCode,
//       mun_code: munCode,
//       brgy_code: brgyCode,
//       region_name: locationData.region_name || locationData.region || '',
//       province_name: locationData.province_name || locationData.province || '',
//       city_name: locationData.city_name || locationData.city || locationData.municipality || '',
//       barangay_name: locationData.barangay_name || locationData.barangay || ''
//     };
    
//     console.log("Final result:", finalResult);
//     return finalResult;
    
//   } catch (error) {
//     console.error("Error fetching location by zip code:", error);
//     console.error("Error details:", error.message);
//     return null;
//   }
// };