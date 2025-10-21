// config/inspections/pipingSystemsConfig.ts

import { InspectionConfig } from './types';

export const pipingSystemsConfig: InspectionConfig = {
  id: 'piping-systems',
  title: 'Fuel / Steam / Gas / Water Piping Inspection',
  subtitle: 'MEP - All Piping Systems Installation & Testing',
  defaultInspectionItem: 'Piping Systems',
  
  sections: [
    // ============================================
    // SECTION 1: GENERAL INFORMATION
    // ============================================
    {
      id: 'general',
      title: 'General Information',
      icon: 'information-circle',
      iconType: 'ion',
      fields: [
        {
          id: 'dateOfIssuance',
          type: 'date',
          label: 'Date of Issuance',
          required: false
        },
        {
          id: 'reportNumber',
          type: 'text',
          label: 'Report Number',
          placeholder: 'Enter report number',
          required: false
        },
        {
          id: 'projectData',
          type: 'textArea',
          label: 'Project Data',
          placeholder: 'Address Borough, State, ZIP',  // STANDARDIZED
          required: false
        },
        {
          id: 'siteInformation',
          type: 'textArea',
          label: 'Site Information',
          placeholder: 'Excavation + SOE, Foundation work, etc.',
          required: false
        },
        {
          id: 'contractor',
          type: 'text',
          label: 'Contractor',
          placeholder: 'Enter contractor name',
          required: false
        },
        {
          id: 'date',
          type: 'date',
          label: 'Date',
          required: false
        },
        {
          id: 'timeOfArrival',
          type: 'text',  // CORRECTED: Changed to text
          label: 'Time of Arrival',
          placeholder: 'e.g. 08:20',  // CORRECTED: Custom time entry
          required: false
        },
        {
          id: 'timeOfDeparture',
          type: 'text',  // CORRECTED: Changed to text
          label: 'Time of Departure',
          placeholder: 'e.g. 08:30',  // CORRECTED: Custom time entry
          required: false
        },
        {
          id: 'weather',
          type: 'dropdown',
          label: 'Weather',
          options: ['Cloudy', 'Fair', 'Rainy', 'Sunny']
        },
        {
          id: 'temperature',
          type: 'number',
          label: 'Temperature (°F)',  // CORRECTED: Added (°F)
          placeholder: '72',
          validation: { min: -20, max: 120 }
        },
        {
          id: 'inspectionItem',
          type: 'textArea',
          label: 'Inspection Item',
          placeholder: 'Elements, Rebar placement, Concrete work'
        },
        {
          id: 'structuralElement',
          type: 'text',
          label: 'Structural Element',
          placeholder: 'Enter structural element'
        },
        // 5 Checkboxes
        {
          id: 'checkbox1',
          type: 'checkbox',
          label: 'Deviations From The Design Documents'
        },
        {
          id: 'checkbox2',
          type: 'checkbox',
          label: 'Any Significant Observations Contradicting Anticipated Field Conditions'
        },
        {
          id: 'checkbox3',
          type: 'checkbox',
          label: 'Any Work Improperly Executed'
        },
        {
          id: 'checkbox4',
          type: 'checkbox',
          label: 'Any Unsafe Job Conditions'
        },
        {
          id: 'checkbox5',
          type: 'checkbox',
          label: 'Any Precautions Taken To Maintain Safe Conditions if work was Stopped For Any Reason'
        },
      ],
    },
    // ============================================
    // SECTION 2: SCOPE & REFERENCES
    // ============================================
    {
      id: 'scope',
      title: 'Scope & References',
      icon: 'document-attach',
      iconType: 'ion',
      fields: [
        {
          id: 'inspectionPerformedFor',
          type: 'textArea',
          label: 'Inspection was performed for',
          placeholder: 'Fuel oil, steam, gas and domestic water piping systems',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Floor 1 – Main risers & branch lines',
          required: false
        },
        {
          id: 'mechanicalDrawingsVerified',
          type: 'text',
          label: 'Mechanical drawings verified',
          placeholder: 'P-101.00, P-102.00',
          required: false
        },
        {
          id: 'mechanicalDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'pipingSubmittalsReferenced',
          type: 'text',
          label: 'Piping submittals referenced',
          placeholder: 'PIP-Sub 201 (Fuel); PIP-Sub 202 (Steam/Gas/Water)',
          required: false
        },
        {
          id: 'pipingSubmittalsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'codesStandardsReferenced',
          type: 'text',
          label: 'Codes & standards referenced',
          placeholder: 'ASME B31.1 (Power Piping); B31.3 (Process Piping); B31.9 (Building Services Piping)',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.inspectionPerformedFor) {
          narrative += `Inspection was performed for ${data.inspectionPerformedFor}`;
          if (data.inspectionLocation) {
            narrative += ` in ${data.inspectionLocation}`;
          }
          narrative += '. ';
        }
        
        if (data.mechanicalDrawingsVerified) {
          narrative += `Mechanical drawings verified: ${data.mechanicalDrawingsVerified}`;
          if (data.mechanicalDrawingsApprovedDate) {
            narrative += ` approved on ${data.mechanicalDrawingsApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.pipingSubmittalsReferenced) {
          narrative += `Piping submittals referenced: ${data.pipingSubmittalsReferenced}`;
          if (data.pipingSubmittalsApprovedDate) {
            narrative += ` approved on ${data.pipingSubmittalsApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.codesStandardsReferenced) {
          narrative += `Codes & standards referenced: ${data.codesStandardsReferenced}.`;
        }
        
        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 3: WORK DETAILS & SPECS
    // ============================================
    {
      id: 'workDetails',
      title: 'Work Details & Specs',
      icon: 'construct',
      iconType: 'ion',
      fields: [
        {
          id: 'pipingSystemsFloors',
          type: 'repeatableGroup',
          label: 'Piping Systems by Floor/Zone',
          description: 'Add piping inspection data for each floor or zone (increment photo IDs: PIP3_1...PIP3_M4)',
          addButtonText: 'Add Floor/Zone',
          minItems: 1,
          maxItems: 10,
          autoExpand: true,
          fieldTemplate: [
            {
              id: 'fuelOilPipingRiser',
              type: 'text',
              label: 'Fuel oil piping – Riser',
              placeholder: 'Material: steel Schedule 40; size 1" NPS; supports @ 6 ft O.C.',
              required: false
            },
            {
              id: 'fuelOilPipingRiser_photo',
              type: 'photo',
              label: 'Fuel Oil Riser Piping & Support Detail',
              description: 'gasketed flange joints, painted'
            },
            {
              id: 'steamPipingMainBranch',
              type: 'text',
              label: 'Steam piping – Main & Branch',
              placeholder: 'Material: black steel Sch 80; size 1½" NPS; steam trap at each low point',
              required: false
            },
            {
              id: 'steamPipingMainBranch_photo',
              type: 'photo',
              label: 'Steam Main Slope & Trap Installation',
              description: 'slope 1/4"/ft toward traps'
            },
            {
              id: 'gasPipingServiceLine',
              type: 'text',
              label: 'Gas piping – Service line',
              placeholder: 'Material: CSST; size ¾"; supports @ 5 ft O.C.; bonded per code',
              required: false
            },
            {
              id: 'gasPipingServiceLine_photo',
              type: 'photo',
              label: 'Gas Service Line & Bonding Detail',
              description: 'test ports installed'
            },
            {
              id: 'domesticWaterColdHot',
              type: 'text',
              label: 'Domestic water – Cold & Hot',
              placeholder: 'Material: copper K; size 1"; supports @ 8 ft O.C.; expansion loop on hot line',
              required: false
            },
            {
              id: 'domesticWaterColdHot_photo',
              type: 'photo',
              label: 'Water Piping Expansion & Insulation',
              description: 'insulation on hot water per spec'
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.pipingSystemsFloors && data.pipingSystemsFloors.items && data.pipingSystemsFloors.items.length > 0) {
          data.pipingSystemsFloors.items.forEach((item, index) => {
            const itemData = item.data;
            let floorDetails = [];
            
            if (itemData.fuelOilPipingRiser) {
              floorDetails.push(`Fuel oil piping – Riser: ${itemData.fuelOilPipingRiser}`);
            }
            if (itemData.steamPipingMainBranch) {
              floorDetails.push(`Steam piping – Main & Branch: ${itemData.steamPipingMainBranch}`);
            }
            if (itemData.gasPipingServiceLine) {
              floorDetails.push(`Gas piping – Service line: ${itemData.gasPipingServiceLine}`);
            }
            if (itemData.domesticWaterColdHot) {
              floorDetails.push(`Domestic water – Cold & Hot: ${itemData.domesticWaterColdHot}`);
            }
            
            if (floorDetails.length > 0) {
              narrative += `Floor ${index + 1} piping systems: ${floorDetails.join('; ')}. `;
            }
          });
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 4: MATERIALS & TESTING
    // ============================================
    {
      id: 'materials',
      title: 'Materials & Testing',
      icon: 'flask',
      iconType: 'ion',
      fields: [
        {
          id: 'fuelOilHydrostaticTest',
          type: 'text',
          label: 'Fuel oil piping – Riser - Hydrostatic test',
          placeholder: '150 psi × 15 min; no leaks',
          required: false
        },
        {
          id: 'fuelOilHydrostaticTest_photo',
          type: 'photo',
          label: 'Fuel Oil Hydrostatic Test Setup',
          description: 'Test gauge and pressure readings'
        },
        {
          id: 'steamPressureTest',
          type: 'text',
          label: 'Steam piping – Main - Steam pressure test',
          placeholder: '125 psi × 2 hr; no leaks',
          required: false
        },
        {
          id: 'steamPressureTest_photo',
          type: 'photo',
          label: 'Steam Pressure Test Result',
          description: 'Pressure gauge readings and duration'
        },
        {
          id: 'gasPressureLeakTest',
          type: 'text',
          label: 'Gas piping – Service line - Gas pressure (leak) test',
          placeholder: '10" WC × 15 min; no pressure drop',
          required: false
        },
        {
          id: 'gasPressureLeakTest_photo',
          type: 'photo',
          label: 'Gas Leak Test Gauge Reading',
          description: 'Manometer or gauge showing stable pressure'
        },
        {
          id: 'domesticWaterHydrostaticTest',
          type: 'text',
          label: 'Domestic water – Branch - Hydrostatic test',
          placeholder: '150 psi × 15 min; no leaks',
          required: false
        },
        {
          id: 'domesticWaterHydrostaticTest_photo',
          type: 'photo',
          label: 'Water Hydrostatic Test Result',
          description: 'Test setup and final pressure reading'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.fuelOilHydrostaticTest || data.steamPressureTest || data.gasPressureLeakTest || data.domesticWaterHydrostaticTest) {
          narrative += 'Piping system testing performed per applicable codes and standards. ';
          
          if (data.fuelOilHydrostaticTest) {
            narrative += `Fuel oil piping hydrostatic test: ${data.fuelOilHydrostaticTest}. `;
          }
          
          if (data.steamPressureTest) {
            narrative += `Steam piping pressure test: ${data.steamPressureTest}. `;
          }
          
          if (data.gasPressureLeakTest) {
            narrative += `Gas piping pressure (leak) test: ${data.gasPressureLeakTest}. `;
          }
          
          if (data.domesticWaterHydrostaticTest) {
            narrative += `Domestic water hydrostatic test: ${data.domesticWaterHydrostaticTest}.`;
          }
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 5: PHOTO REPORT
    // ============================================
    {
      id: 'photos',
      title: 'Photo Report',
      icon: 'camera',
      iconType: 'ion',
      fields: [
        {
          id: 'photoReport',
          type: 'photoReport',
          label: 'Photo Documentation Summary',
          description: 'Review all captured photos and their status'
        }
      ]
    },

    // ============================================
    // SECTION 6: REVISION
    // ============================================
    {
      id: 'revision',
      title: 'Revision',
      icon: 'checkmark-done',
      iconType: 'ion',
      fields: [
        {
          id: 'revision',
          type: 'text',
          label: 'Revision',
          placeholder: 'Rev. 1',
          required: false
        },
        {
          id: 'inspector',
          type: 'text',
          label: 'Inspector',
          placeholder: 'J. Ramos',
          required: false
        }
      ],
    }
  ],

  // ============================================
  // PHOTO MAPPINGS FOR PDF
  // ============================================
  photoMappings: {
    // Work Details & Specs photos (from repeatable groups)
    'fuelOilPipingRiser_photo': 'PIP2_1',
    'steamPipingMainBranch_photo': 'PIP2_2', 
    'gasPipingServiceLine_photo': 'PIP2_3',
    'domesticWaterColdHot_photo': 'PIP2_4',
    
    // Materials & Testing photos
    'fuelOilHydrostaticTest_photo': 'PIP2_M1',
    'steamPressureTest_photo': 'PIP2_M2',
    'gasPressureLeakTest_photo': 'PIP2_M3',
    'domesticWaterHydrostaticTest_photo': 'PIP2_M4'
  }
};