
declare module '@harlandgomez/addresspinas' {
  const addresspinas: {
    philData: {
      allRegions: {
        regions: { name: string; reg_code: string }[];
      };
      allProvinces: {
        name: string;
        provinces: { name: string; reg_code: string; prov_code: string }[];
      };
      allCitiesAndMunicipal: {
        
        citiesAndMunicipals: { name: string; prov_code: string; mun_code: string }[];
        name: string;
      };
      allBrgys: {
        name: string;
        barangays: { name: string; mun_code: string }[];
      };
    };
    address: {
      getBarangaysOfCityMun(cityMunCode: string): Promise<{
        name: string;
        barangays: { name: string; mun_code: string; brgy_code?: string }[];
      }>;
      getCityMunOfProvince(provinceCode: string): Promise<{
        citiesAndMunicipals: { name: string; prov_code: string; mun_code: string }[];
        name: string;
      }>;
      getProvinceOfRegion(regionCode: string): Promise<{
        name: string;
        provinces: { name: string; reg_code: string; prov_code: string }[];
      }>;
      getZipcode(zipCode: string): Promise<{
        reg_code: string;
        prov_code: string;
        mun_code: string;
        brgy_code: string;
        // Add other properties returned by getZipcode if any
      } | null>;
    };
  };
};