// config/inspections/occupantProtectionPlanConfig.ts

import { InspectionConfig } from './types';

export const occupantProtectionPlanConfig: InspectionConfig = {
  id: 'occupant-protection-plan',
  title: 'Occupant Protection Plan Inspection',
  subtitle: 'Special Inspection - Occupant Protection Measures',
  defaultInspectionItem: 'Occupant Protection Plan',
  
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
          placeholder: 'Installation & verification of occupant protection measures',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Apts 1A-1F; Level 1 Corridors; multiple zones as needed',
          required: false
        },
        {
          id: 'architecturalDrawingsVerified',
          type: 'text',
          label: 'Architectural drawings verified',
          placeholder: 'AE-410.01, AE-410.02',
          required: false
        },
        {
          id: 'architecturalDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'shopDrawings',
          type: 'text',
          label: 'Shop drawings',
          placeholder: 'OP-101, OP-102',
          required: false
        },
        {
          id: 'shopDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'codeStandardsReferenced',
          type: 'text',
          label: 'Code / standards referenced',
          placeholder: 'NYC BC §3303.10; AC §28-104.8.4',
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
        
        if (data.architecturalDrawingsVerified) {
          narrative += `Architectural drawings verified: ${data.architecturalDrawingsVerified}`;
          if (data.architecturalDrawingsApprovedDate) {
            narrative += ` approved on ${data.architecturalDrawingsApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.shopDrawings) {
          narrative += `Shop drawings: ${data.shopDrawings}`;
          if (data.shopDrawingsApprovedDate) {
            narrative += ` approved on ${data.shopDrawingsApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.codeStandardsReferenced) {
          narrative += `Code / standards referenced: ${data.codeStandardsReferenced}.`;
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
          id: 'structureArea',
          type: 'text',
          label: 'Structure / Area',
          placeholder: 'Apt 3B – Living Room',
          required: false
        },
        {
          id: 'protectionType',
          type: 'text',
          label: 'Protection type',
          placeholder: 'dust curtain; material: polyethylene, 6 mil',
          required: false
        },
        {
          id: 'protectionType_photo',
          type: 'photo',
          label: 'OP_1 - Dust Curtain Installation',
          description: 'Document dust curtain installation per OP-101 specifications'
        },
        {
          id: 'installationMethod',
          type: 'text',
          label: 'Installation method',
          placeholder: 'tension rods at ceiling; spacing 48 in O.C.',
          required: false
        },
        {
          id: 'installationMethod_photo',
          type: 'photo',
          label: 'OP_2 - Tension Rod Attachment',
          description: 'Document tension rod attachment method and spacing'
        },
        {
          id: 'floorProtection',
          type: 'text',
          label: 'Floor protection',
          placeholder: 'ram board, ½ in thickness; taped seams',
          required: false
        },
        {
          id: 'floorProtection_photo',
          type: 'photo',
          label: 'OP_3 - Floor Protection Application',
          description: 'Document floor protection application with edges sealed with tape'
        },
        {
          id: 'partitionSeals',
          type: 'text',
          label: 'Partition seals',
          placeholder: 'no gaps; height 8 ft',
          required: false
        },
        {
          id: 'partitionSeals_photo',
          type: 'photo',
          label: 'OP_4 - Partition Seal Verification',
          description: 'Verify partition seals with continuous sealant and proper height'
        },
        {
          id: 'vibrationMonitoring',
          type: 'text',
          label: 'Vibration monitoring',
          placeholder: 'peak 0.5 in/s at RL +10 ft',
          required: false
        },
        {
          id: 'vibrationMonitoring_photo',
          type: 'photo',
          label: 'OP_5 - Vibration Monitoring Data',
          description: 'Document vibration monitoring data per ISO 2631 compliance'
        },
        {
          id: 'noiseBarrier',
          type: 'text',
          label: 'Noise barrier',
          placeholder: 'acoustic panels; reduction 25 dB',
          required: false
        },
        {
          id: 'noiseBarrier_photo',
          type: 'photo',
          label: 'OP_6 - Noise Barrier Details',
          description: 'Document noise barrier installation per manufacturer specifications'
        },
        {
          id: 'additionalAreas',
          type: 'textArea',
          label: 'Additional Protected Areas (if applicable)',
          placeholder: 'Copy this block for each protected area. Increment photo_OP_## sequentially.',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.structureArea) {
          narrative += `Inspection was performed verifying occupant protection measures at ${data.structureArea}. `;
        }
        
        if (data.protectionType) {
          narrative += `Protection type: ${data.protectionType}. `;
        }
        
        if (data.installationMethod) {
          narrative += `Installation: ${data.installationMethod}. `;
        }
        
        if (data.floorProtection) {
          narrative += `Floor protection: ${data.floorProtection}. `;
        }
        
        if (data.partitionSeals) {
          narrative += `Partition seals: ${data.partitionSeals}. `;
        }
        
        if (data.vibrationMonitoring) {
          narrative += `Vibration monitoring: ${data.vibrationMonitoring}. `;
        }
        
        if (data.noiseBarrier) {
          narrative += `Noise barrier: ${data.noiseBarrier}. `;
        }
        
        if (data.additionalAreas) {
          narrative += `${data.additionalAreas}`;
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
          id: 'dustConcentrationTest',
          type: 'text',
          label: 'Dust concentration (ASTM D4285)',
          placeholder: 'Pass; < 10 μg/m³',
          required: false
        },
        {
          id: 'dustConcentrationTest_photo',
          type: 'photo',
          label: 'OP_M1 - Dust Test Result',
          description: 'Document dust concentration test per ASTM D4285'
        },
        {
          id: 'vibrationLevelTest',
          type: 'text',
          label: 'Vibration level (ISO 2631)',
          placeholder: '0.5 in/s; Pass',
          required: false
        },
        {
          id: 'vibrationLevelTest_photo',
          type: 'photo',
          label: 'OP_M2 - Vibration Test Result',
          description: 'Document vibration level test per ISO 2631'
        },
        {
          id: 'airQualityTest',
          type: 'text',
          label: 'Air quality (ISO 14644-1)',
          placeholder: 'Class 8',
          required: false
        },
        {
          id: 'airQualityTest_photo',
          type: 'photo',
          label: 'OP_M3 - Air Quality Test Result',
          description: 'Document air quality test per ISO 14644-1'
        },
        {
          id: 'acousticAttenuationTest',
          type: 'text',
          label: 'Acoustic attenuation test',
          placeholder: '25 dB reduction; Pass',
          required: false
        },
        {
          id: 'acousticAttenuationTest_photo',
          type: 'photo',
          label: 'OP_M4 - Acoustic Attenuation Test',
          description: 'Document acoustic attenuation test results and dB reduction'
        },
        {
          id: 'additionalTesting',
          type: 'textArea',
          label: 'Additional Testing (if applicable)',
          placeholder: 'Copy this block for each protected area. Increment photo_OP_M# sequentially.',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.dustConcentrationTest || data.vibrationLevelTest || data.airQualityTest || data.acousticAttenuationTest) {
          narrative += 'Field testing and quality control performed per applicable ASTM and ISO standards. ';
          
          if (data.dustConcentrationTest) {
            narrative += `Dust concentration (ASTM D4285): ${data.dustConcentrationTest}. `;
          }
          
          if (data.vibrationLevelTest) {
            narrative += `Vibration level (ISO 2631): ${data.vibrationLevelTest}. `;
          }
          
          if (data.airQualityTest) {
            narrative += `Air quality (ISO 14644-1): ${data.airQualityTest}. `;
          }
          
          if (data.acousticAttenuationTest) {
            narrative += `Acoustic attenuation test: ${data.acousticAttenuationTest}. `;
          }
        }
        
        if (data.additionalTesting) {
          narrative += `${data.additionalTesting}`;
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
    // Work Details & Specs photos
    'protectionType_photo': 'OP_1',
    'installationMethod_photo': 'OP_2',
    'floorProtection_photo': 'OP_3',
    'partitionSeals_photo': 'OP_4',
    'vibrationMonitoring_photo': 'OP_5',
    'noiseBarrier_photo': 'OP_6',
    
    // Materials & Testing photos
    'dustConcentrationTest_photo': 'OP_M1',
    'vibrationLevelTest_photo': 'OP_M2',
    'airQualityTest_photo': 'OP_M3',
    'acousticAttenuationTest_photo': 'OP_M4'
  }
};