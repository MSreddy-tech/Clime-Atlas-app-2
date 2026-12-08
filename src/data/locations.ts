export type CountryCode = 'IN' | 'GB' | 'US';

export interface CityLocation {
  id: string;
  name: string;
  state: string;
  stateType?: 'State' | 'Union Territory' | 'Nation' | 'District';
  country: CountryCode;
  countryName: string;
  lat: number;
  lon: number;
}

export const COUNTRY_META: Record<
  CountryCode,
  { code: CountryCode; name: string; shortLabel: string; regionLabel: string }
> = {
  IN: {
    code: 'IN',
    name: 'India',
    shortLabel: 'India',
    regionLabel: 'State / Union Territory',
  },
  GB: {
    code: 'GB',
    name: 'United Kingdom',
    shortLabel: 'UK',
    regionLabel: 'Nation / Region',
  },
  US: {
    code: 'US',
    name: 'United States',
    shortLabel: 'US',
    regionLabel: 'State',
  },
};

export const LOCATIONS: CityLocation[] = [
  // ================= INDIA: ALL 28 STATES =================
  // 1. Andhra Pradesh
  { id: 'in-ap-visakhapatnam', name: 'Visakhapatnam', state: 'Andhra Pradesh', stateType: 'State', country: 'IN', countryName: 'India', lat: 17.6868, lon: 83.2185 },
  { id: 'in-ap-vijayawada', name: 'Vijayawada', state: 'Andhra Pradesh', stateType: 'State', country: 'IN', countryName: 'India', lat: 16.5062, lon: 80.648 },
  { id: 'in-ap-tirupati', name: 'Tirupati', state: 'Andhra Pradesh', stateType: 'State', country: 'IN', countryName: 'India', lat: 13.6288, lon: 79.4192 },

  // 2. Arunachal Pradesh
  { id: 'in-ar-itanagar', name: 'Itanagar', state: 'Arunachal Pradesh', stateType: 'State', country: 'IN', countryName: 'India', lat: 27.0844, lon: 93.6053 },
  { id: 'in-ar-tawang', name: 'Tawang', state: 'Arunachal Pradesh', stateType: 'State', country: 'IN', countryName: 'India', lat: 27.5861, lon: 91.8594 },

  // 3. Assam
  { id: 'in-as-guwahati', name: 'Guwahati', state: 'Assam', stateType: 'State', country: 'IN', countryName: 'India', lat: 26.1445, lon: 91.7362 },
  { id: 'in-as-dibrugarh', name: 'Dibrugarh', state: 'Assam', stateType: 'State', country: 'IN', countryName: 'India', lat: 27.4728, lon: 94.912 },

  // 4. Bihar
  { id: 'in-br-patna', name: 'Patna', state: 'Bihar', stateType: 'State', country: 'IN', countryName: 'India', lat: 25.5941, lon: 85.1376 },
  { id: 'in-br-gaya', name: 'Gaya', state: 'Bihar', stateType: 'State', country: 'IN', countryName: 'India', lat: 24.7914, lon: 85.0002 },

  // 5. Chhattisgarh
  { id: 'in-cg-raipur', name: 'Raipur', state: 'Chhattisgarh', stateType: 'State', country: 'IN', countryName: 'India', lat: 21.2514, lon: 81.6296 },
  { id: 'in-cg-bilaspur', name: 'Bilaspur', state: 'Chhattisgarh', stateType: 'State', country: 'IN', countryName: 'India', lat: 22.0797, lon: 82.1409 },

  // 6. Goa
  { id: 'in-ga-panaji', name: 'Panaji', state: 'Goa', stateType: 'State', country: 'IN', countryName: 'India', lat: 15.4909, lon: 73.8278 },
  { id: 'in-ga-margao', name: 'Margao', state: 'Goa', stateType: 'State', country: 'IN', countryName: 'India', lat: 15.2832, lon: 73.9862 },

  // 7. Gujarat
  { id: 'in-gj-ahmedabad', name: 'Ahmedabad', state: 'Gujarat', stateType: 'State', country: 'IN', countryName: 'India', lat: 23.0225, lon: 72.5714 },
  { id: 'in-gj-surat', name: 'Surat', state: 'Gujarat', stateType: 'State', country: 'IN', countryName: 'India', lat: 21.1702, lon: 72.8311 },
  { id: 'in-gj-vadodara', name: 'Vadodara', state: 'Gujarat', stateType: 'State', country: 'IN', countryName: 'India', lat: 22.3072, lon: 73.1812 },

  // 8. Haryana
  { id: 'in-hr-gurugram', name: 'Gurugram', state: 'Haryana', stateType: 'State', country: 'IN', countryName: 'India', lat: 28.4595, lon: 77.0266 },
  { id: 'in-hr-faridabad', name: 'Faridabad', state: 'Haryana', stateType: 'State', country: 'IN', countryName: 'India', lat: 28.4089, lon: 77.3178 },

  // 9. Himachal Pradesh
  { id: 'in-hp-shimla', name: 'Shimla', state: 'Himachal Pradesh', stateType: 'State', country: 'IN', countryName: 'India', lat: 31.1048, lon: 77.1734 },
  { id: 'in-hp-manali', name: 'Manali', state: 'Himachal Pradesh', stateType: 'State', country: 'IN', countryName: 'India', lat: 32.2432, lon: 77.1892 },

  // 10. Jharkhand
  { id: 'in-jh-ranchi', name: 'Ranchi', state: 'Jharkhand', stateType: 'State', country: 'IN', countryName: 'India', lat: 23.3441, lon: 85.3096 },
  { id: 'in-jh-jamshedpur', name: 'Jamshedpur', state: 'Jharkhand', stateType: 'State', country: 'IN', countryName: 'India', lat: 22.8046, lon: 86.2029 },

  // 11. Karnataka
  { id: 'in-ka-bengaluru', name: 'Bengaluru', state: 'Karnataka', stateType: 'State', country: 'IN', countryName: 'India', lat: 12.9716, lon: 77.5946 },
  { id: 'in-ka-mysuru', name: 'Mysuru', state: 'Karnataka', stateType: 'State', country: 'IN', countryName: 'India', lat: 12.2958, lon: 76.6394 },
  { id: 'in-ka-mangaluru', name: 'Mangaluru', state: 'Karnataka', stateType: 'State', country: 'IN', countryName: 'India', lat: 12.9141, lon: 74.856 },

  // 12. Kerala
  { id: 'in-kl-kochi', name: 'Kochi', state: 'Kerala', stateType: 'State', country: 'IN', countryName: 'India', lat: 9.9312, lon: 76.2673 },
  { id: 'in-kl-thiruvananthapuram', name: 'Thiruvananthapuram', state: 'Kerala', stateType: 'State', country: 'IN', countryName: 'India', lat: 8.5241, lon: 76.9366 },
  { id: 'in-kl-kozhikode', name: 'Kozhikode', state: 'Kerala', stateType: 'State', country: 'IN', countryName: 'India', lat: 11.2588, lon: 75.7804 },

  // 13. Madhya Pradesh
  { id: 'in-mp-bhopal', name: 'Bhopal', state: 'Madhya Pradesh', stateType: 'State', country: 'IN', countryName: 'India', lat: 23.2599, lon: 77.4126 },
  { id: 'in-mp-indore', name: 'Indore', state: 'Madhya Pradesh', stateType: 'State', country: 'IN', countryName: 'India', lat: 22.7196, lon: 75.8577 },

  // 14. Maharashtra
  { id: 'in-mh-mumbai', name: 'Mumbai', state: 'Maharashtra', stateType: 'State', country: 'IN', countryName: 'India', lat: 19.076, lon: 72.8777 },
  { id: 'in-mh-pune', name: 'Pune', state: 'Maharashtra', stateType: 'State', country: 'IN', countryName: 'India', lat: 18.5204, lon: 73.8567 },
  { id: 'in-mh-nagpur', name: 'Nagpur', state: 'Maharashtra', stateType: 'State', country: 'IN', countryName: 'India', lat: 21.1458, lon: 79.0882 },

  // 15. Manipur
  { id: 'in-mn-imphal', name: 'Imphal', state: 'Manipur', stateType: 'State', country: 'IN', countryName: 'India', lat: 24.817, lon: 93.9368 },

  // 16. Meghalaya
  { id: 'in-ml-shillong', name: 'Shillong', state: 'Meghalaya', stateType: 'State', country: 'IN', countryName: 'India', lat: 25.5788, lon: 91.8933 },

  // 17. Mizoram
  { id: 'in-mz-aizawl', name: 'Aizawl', state: 'Mizoram', stateType: 'State', country: 'IN', countryName: 'India', lat: 23.7271, lon: 92.7176 },

  // 18. Nagaland
  { id: 'in-nl-kohima', name: 'Kohima', state: 'Nagaland', stateType: 'State', country: 'IN', countryName: 'India', lat: 25.6751, lon: 94.1086 },
  { id: 'in-nl-dimapur', name: 'Dimapur', state: 'Nagaland', stateType: 'State', country: 'IN', countryName: 'India', lat: 25.9091, lon: 93.7266 },

  // 19. Odisha
  { id: 'in-od-bhubaneswar', name: 'Bhubaneswar', state: 'Odisha', stateType: 'State', country: 'IN', countryName: 'India', lat: 20.2961, lon: 85.8245 },
  { id: 'in-od-puri', name: 'Puri', state: 'Odisha', stateType: 'State', country: 'IN', countryName: 'India', lat: 19.8135, lon: 85.8312 },

  // 20. Punjab
  { id: 'in-pb-amritsar', name: 'Amritsar', state: 'Punjab', stateType: 'State', country: 'IN', countryName: 'India', lat: 31.634, lon: 74.8723 },
  { id: 'in-pb-ludhiana', name: 'Ludhiana', state: 'Punjab', stateType: 'State', country: 'IN', countryName: 'India', lat: 30.901, lon: 75.8573 },

  // 21. Rajasthan
  { id: 'in-rj-jaipur', name: 'Jaipur', state: 'Rajasthan', stateType: 'State', country: 'IN', countryName: 'India', lat: 26.9124, lon: 75.7873 },
  { id: 'in-rj-udaipur', name: 'Udaipur', state: 'Rajasthan', stateType: 'State', country: 'IN', countryName: 'India', lat: 24.5854, lon: 73.7125 },
  { id: 'in-rj-jodhpur', name: 'Jodhpur', state: 'Rajasthan', stateType: 'State', country: 'IN', countryName: 'India', lat: 26.2389, lon: 73.0243 },

  // 22. Sikkim
  { id: 'in-sk-gangtok', name: 'Gangtok', state: 'Sikkim', stateType: 'State', country: 'IN', countryName: 'India', lat: 27.3389, lon: 88.6065 },

  // 23. Tamil Nadu
  { id: 'in-tn-chennai', name: 'Chennai', state: 'Tamil Nadu', stateType: 'State', country: 'IN', countryName: 'India', lat: 13.0827, lon: 80.2707 },
  { id: 'in-tn-coimbatore', name: 'Coimbatore', state: 'Tamil Nadu', stateType: 'State', country: 'IN', countryName: 'India', lat: 11.0168, lon: 76.9558 },
  { id: 'in-tn-madurai', name: 'Madurai', state: 'Tamil Nadu', stateType: 'State', country: 'IN', countryName: 'India', lat: 9.9252, lon: 78.1198 },

  // 24. Telangana
  { id: 'in-tg-hyderabad', name: 'Hyderabad', state: 'Telangana', stateType: 'State', country: 'IN', countryName: 'India', lat: 17.385, lon: 78.4867 },
  { id: 'in-tg-warangal', name: 'Warangal', state: 'Telangana', stateType: 'State', country: 'IN', countryName: 'India', lat: 17.9689, lon: 79.5941 },

  // 25. Tripura
  { id: 'in-tr-agartala', name: 'Agartala', state: 'Tripura', stateType: 'State', country: 'IN', countryName: 'India', lat: 23.8315, lon: 91.2868 },

  // 26. Uttar Pradesh
  { id: 'in-up-lucknow', name: 'Lucknow', state: 'Uttar Pradesh', stateType: 'State', country: 'IN', countryName: 'India', lat: 26.8467, lon: 80.9462 },
  { id: 'in-up-varanasi', name: 'Varanasi', state: 'Uttar Pradesh', stateType: 'State', country: 'IN', countryName: 'India', lat: 25.3176, lon: 82.9739 },
  { id: 'in-up-agra', name: 'Agra', state: 'Uttar Pradesh', stateType: 'State', country: 'IN', countryName: 'India', lat: 27.1767, lon: 78.0081 },

  // 27. Uttarakhand
  { id: 'in-uk-dehradun', name: 'Dehradun', state: 'Uttarakhand', stateType: 'State', country: 'IN', countryName: 'India', lat: 30.3165, lon: 78.0322 },
  { id: 'in-uk-nainital', name: 'Nainital', state: 'Uttarakhand', stateType: 'State', country: 'IN', countryName: 'India', lat: 29.3919, lon: 79.4542 },

  // 28. West Bengal
  { id: 'in-wb-kolkata', name: 'Kolkata', state: 'West Bengal', stateType: 'State', country: 'IN', countryName: 'India', lat: 22.5726, lon: 88.3639 },
  { id: 'in-wb-siliguri', name: 'Siliguri', state: 'West Bengal', stateType: 'State', country: 'IN', countryName: 'India', lat: 26.7271, lon: 88.3953 },
  { id: 'in-wb-darjeeling', name: 'Darjeeling', state: 'West Bengal', stateType: 'State', country: 'IN', countryName: 'India', lat: 27.041, lon: 88.2663 },

  // ================= INDIA: ALL 8 UNION TERRITORIES =================
  // 1. Andaman and Nicobar Islands
  { id: 'in-an-portblair', name: 'Port Blair', state: 'Andaman and Nicobar Islands', stateType: 'Union Territory', country: 'IN', countryName: 'India', lat: 11.6234, lon: 92.7265 },

  // 2. Chandigarh
  { id: 'in-ch-chandigarh', name: 'Chandigarh', state: 'Chandigarh', stateType: 'Union Territory', country: 'IN', countryName: 'India', lat: 30.7333, lon: 76.7794 },

  // 3. Dadra and Nagar Haveli and Daman and Diu
  { id: 'in-dn-daman', name: 'Daman', state: 'Dadra and Nagar Haveli and Daman and Diu', stateType: 'Union Territory', country: 'IN', countryName: 'India', lat: 20.3974, lon: 72.8328 },
  { id: 'in-dn-silvassa', name: 'Silvassa', state: 'Dadra and Nagar Haveli and Daman and Diu', stateType: 'Union Territory', country: 'IN', countryName: 'India', lat: 20.2734, lon: 73.0192 },

  // 4. Delhi (NCT)
  { id: 'in-dl-newdelhi', name: 'New Delhi', state: 'Delhi', stateType: 'Union Territory', country: 'IN', countryName: 'India', lat: 28.6139, lon: 77.209 },

  // 5. Jammu and Kashmir
  { id: 'in-jk-srinagar', name: 'Srinagar', state: 'Jammu and Kashmir', stateType: 'Union Territory', country: 'IN', countryName: 'India', lat: 34.0837, lon: 74.7973 },
  { id: 'in-jk-jammu', name: 'Jammu', state: 'Jammu and Kashmir', stateType: 'Union Territory', country: 'IN', countryName: 'India', lat: 32.7266, lon: 74.857 },

  // 6. Ladakh
  { id: 'in-la-leh', name: 'Leh', state: 'Ladakh', stateType: 'Union Territory', country: 'IN', countryName: 'India', lat: 34.1526, lon: 77.5771 },

  // 7. Lakshadweep
  { id: 'in-ld-kavaratti', name: 'Kavaratti', state: 'Lakshadweep', stateType: 'Union Territory', country: 'IN', countryName: 'India', lat: 10.5593, lon: 72.6358 },

  // 8. Puducherry
  { id: 'in-py-puducherry', name: 'Puducherry', state: 'Puducherry', stateType: 'Union Territory', country: 'IN', countryName: 'India', lat: 11.9416, lon: 79.8083 },

  // ================= UNITED KINGDOM =================
  { id: 'gb-eng-london', name: 'London', state: 'England', stateType: 'Nation', country: 'GB', countryName: 'United Kingdom', lat: 51.5074, lon: -0.1278 },
  { id: 'gb-eng-manchester', name: 'Manchester', state: 'England', stateType: 'Nation', country: 'GB', countryName: 'United Kingdom', lat: 53.4808, lon: -2.2426 },
  { id: 'gb-eng-birmingham', name: 'Birmingham', state: 'England', stateType: 'Nation', country: 'GB', countryName: 'United Kingdom', lat: 52.4862, lon: -1.8904 },
  { id: 'gb-eng-liverpool', name: 'Liverpool', state: 'England', stateType: 'Nation', country: 'GB', countryName: 'United Kingdom', lat: 53.4084, lon: -2.9916 },
  { id: 'gb-eng-leeds', name: 'Leeds', state: 'England', stateType: 'Nation', country: 'GB', countryName: 'United Kingdom', lat: 53.8008, lon: -1.5491 },
  { id: 'gb-eng-bristol', name: 'Bristol', state: 'England', stateType: 'Nation', country: 'GB', countryName: 'United Kingdom', lat: 51.4545, lon: -2.5879 },
  { id: 'gb-eng-oxford', name: 'Oxford', state: 'England', stateType: 'Nation', country: 'GB', countryName: 'United Kingdom', lat: 51.752, lon: -1.2577 },
  { id: 'gb-eng-cambridge', name: 'Cambridge', state: 'England', stateType: 'Nation', country: 'GB', countryName: 'United Kingdom', lat: 52.2053, lon: 0.1218 },
  { id: 'gb-eng-newcastle', name: 'Newcastle upon Tyne', state: 'England', stateType: 'Nation', country: 'GB', countryName: 'United Kingdom', lat: 54.9783, lon: -1.6178 },
  { id: 'gb-sct-edinburgh', name: 'Edinburgh', state: 'Scotland', stateType: 'Nation', country: 'GB', countryName: 'United Kingdom', lat: 55.9533, lon: -3.1883 },
  { id: 'gb-sct-glasgow', name: 'Glasgow', state: 'Scotland', stateType: 'Nation', country: 'GB', countryName: 'United Kingdom', lat: 55.8642, lon: -4.2518 },
  { id: 'gb-sct-aberdeen', name: 'Aberdeen', state: 'Scotland', stateType: 'Nation', country: 'GB', countryName: 'United Kingdom', lat: 57.1497, lon: -2.0943 },
  { id: 'gb-wls-cardiff', name: 'Cardiff', state: 'Wales', stateType: 'Nation', country: 'GB', countryName: 'United Kingdom', lat: 51.4816, lon: -3.1791 },
  { id: 'gb-wls-swansea', name: 'Swansea', state: 'Wales', stateType: 'Nation', country: 'GB', countryName: 'United Kingdom', lat: 51.6214, lon: -3.9436 },
  { id: 'gb-nir-belfast', name: 'Belfast', state: 'Northern Ireland', stateType: 'Nation', country: 'GB', countryName: 'United Kingdom', lat: 54.5973, lon: -5.9301 },

  // ================= UNITED STATES =================
  { id: 'us-ny-nyc', name: 'New York', state: 'New York', stateType: 'State', country: 'US', countryName: 'United States', lat: 40.7128, lon: -74.006 },
  { id: 'us-ca-losangeles', name: 'Los Angeles', state: 'California', stateType: 'State', country: 'US', countryName: 'United States', lat: 34.0522, lon: -118.2437 },
  { id: 'us-ca-sanfrancisco', name: 'San Francisco', state: 'California', stateType: 'State', country: 'US', countryName: 'United States', lat: 37.7749, lon: -122.4194 },
  { id: 'us-il-chicago', name: 'Chicago', state: 'Illinois', stateType: 'State', country: 'US', countryName: 'United States', lat: 41.8781, lon: -87.6298 },
  { id: 'us-tx-houston', name: 'Houston', state: 'Texas', stateType: 'State', country: 'US', countryName: 'United States', lat: 29.7604, lon: -95.3698 },
  { id: 'us-tx-austin', name: 'Austin', state: 'Texas', stateType: 'State', country: 'US', countryName: 'United States', lat: 30.2672, lon: -97.7431 },
  { id: 'us-tx-dallas', name: 'Dallas', state: 'Texas', stateType: 'State', country: 'US', countryName: 'United States', lat: 32.7767, lon: -96.797 },
  { id: 'us-fl-miami', name: 'Miami', state: 'Florida', stateType: 'State', country: 'US', countryName: 'United States', lat: 25.7617, lon: -80.1918 },
  { id: 'us-wa-seattle', name: 'Seattle', state: 'Washington', stateType: 'State', country: 'US', countryName: 'United States', lat: 47.6062, lon: -122.3321 },
  { id: 'us-ma-boston', name: 'Boston', state: 'Massachusetts', stateType: 'State', country: 'US', countryName: 'United States', lat: 42.3601, lon: -71.0589 },
  { id: 'us-co-denver', name: 'Denver', state: 'Colorado', stateType: 'State', country: 'US', countryName: 'United States', lat: 39.7392, lon: -104.9903 },
  { id: 'us-az-phoenix', name: 'Phoenix', state: 'Arizona', stateType: 'State', country: 'US', countryName: 'United States', lat: 33.4484, lon: -112.074 },
  { id: 'us-ga-atlanta', name: 'Atlanta', state: 'Georgia', stateType: 'State', country: 'US', countryName: 'United States', lat: 33.749, lon: -84.388 },
  { id: 'us-pa-philadelphia', name: 'Philadelphia', state: 'Pennsylvania', stateType: 'State', country: 'US', countryName: 'United States', lat: 39.9526, lon: -75.1652 },
  { id: 'us-nv-lasvegas', name: 'Las Vegas', state: 'Nevada', stateType: 'State', country: 'US', countryName: 'United States', lat: 36.1699, lon: -115.1398 },
  { id: 'us-dc-washington', name: 'Washington, D.C.', state: 'District of Columbia', stateType: 'District', country: 'US', countryName: 'United States', lat: 38.9072, lon: -77.0369 },
  { id: 'us-hi-honolulu', name: 'Honolulu', state: 'Hawaii', stateType: 'State', country: 'US', countryName: 'United States', lat: 21.3069, lon: -157.8583 },
];

export const DEFAULT_CITY_ID = 'in-dl-newdelhi';

export function getDefaultCityForCountry(country: CountryCode): CityLocation {
  if (country === 'IN') {
    return LOCATIONS.find((c) => c.id === DEFAULT_CITY_ID) ?? LOCATIONS[0];
  }
  if (country === 'GB') {
    return LOCATIONS.find((c) => c.id === 'gb-eng-london') ?? LOCATIONS.find((c) => c.country === 'GB')!;
  }
  return LOCATIONS.find((c) => c.id === 'us-ny-nyc') ?? LOCATIONS.find((c) => c.country === 'US')!;
}
