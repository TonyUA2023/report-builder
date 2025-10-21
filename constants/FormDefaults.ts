import { GeneralInfoData } from '../components/forms/GeneralInformation';

// Helper to format time to string
const formatTime = (date: Date): string => {
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
};

// Default general information that can be reused across forms
export const getDefaultGeneralInfo = (): GeneralInfoData => ({
  specialInspectionAgency: 'TRSIA NYC', // Pre-filled with company name
  projectData: {
    address: '',
    borough: '',
    state: 'NY', // Default to New York
    zip: '',
  },
  siteInformation: '',
  structureArea: '',
  contractor: '',
  date: new Date(),
  timeOfArrival: formatTime(new Date()), // Now string
  timeOfDeparture: formatTime(new Date()), // Now string
  weather: '',
  temperature: '',
  fahrenheit: true,
  inspectionItem: '',
  structuralElement: '',
  specialInspectionReference: '',
  dateOfIssuance: new Date(),
  deviationsFromPlans: false,
  unexpectedSoil: false,
  improperCompaction: false,
  rebarPlacementIssues: false,
  shearKeyIssues: false,
  unsafeConditions: false,
});

// Inspection items for different form types
export const INSPECTION_ITEMS = {
  PILE_GROUTING: 'Secant Piles; Lagging; Sheeting',
  SOE: 'Support of Excavation; Bracing; Tie-backs',
  UNDERPINNING: 'Underpinning; Subgrade; Rebar; Concrete',
  FOOTING: 'Footing; Subgrade; Rebar; Concrete',
  PILE_CAP: 'Pile Cap; Subgrade; Welding; Rebar; Concrete',
  COLUMNS_WALLS: 'Columns; Foundation Wall; Shear Wall',
  SLAB_STRUCTURES: 'Slab; Drop Panel; Beam; Girder; Stud Rails',
  // Add more as needed for all 37 forms
};

// Common weather conditions
export const WEATHER_CONDITIONS = [
  'Sunny',
  'Partly Cloudy',
  'Cloudy',
  'Rainy',
  'Light Rain',
  'Heavy Rain',
  'Snowy',
  'Light Snow',
  'Heavy Snow',
  'Windy',
  'Foggy',
  'Clear',
  'Overcast',
];

// Common boroughs for NYC projects
export const NYC_BOROUGHS = [
  'Manhattan',
  'Brooklyn',
  'Queens',
  'Bronx',
  'Staten Island',
];

// Common structural elements by category
export const STRUCTURAL_ELEMENTS = {
  PILE_GROUTING: [
    'Pile P-101',
    'Pile P-102',
    'Pile P-103',
    'Secant Pile Wall',
    'Soldier Pile',
    'Sheet Pile Wall',
  ],
  SOE: [
    'North Wall',
    'South Wall',
    'East Wall',
    'West Wall',
    'Corner Bracing',
    'Raker System',
  ],
  FOUNDATION: [
    'Footing F-1',
    'Footing F-2',
    'Mat Foundation',
    'Strip Footing',
    'Isolated Footing',
  ],
  // Add more categories as needed
};

// Field types for different inspections
export const FIELD_TYPES = [
  'Initial Inspection',
  'Progress Inspection',
  'Final Inspection',
  'Re-inspection',
  'Special Inspection',
  'Quality Control',
  'Quality Assurance',
];

// Common contractor names (can be populated from a database)
export const COMMON_CONTRACTORS = [
  // These would typically come from your database
  // Listed here as examples
];