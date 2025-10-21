// config/inspections/eifsConfig.ts

import { InspectionConfig } from './types';

export const eifsConfig: InspectionConfig = {
  id: 'eifs',
  title: 'Exterior Insulation and Finish System (EIFS) Inspection',
  subtitle: 'Special Inspection - EIFS Installation',
  defaultInspectionItem: 'Exterior Insulation and Finish System (EIFS)',
  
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
          placeholder: 'Substrate prep, weather barrier, EIFS base & finish coats, mesh & sealant installation',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'West Facade – Grid B-1 to D-1; repeat as needed',
          required: false
        },
        {
          id: 'architecturalDrawingsVerified',
          type: 'text',
          label: 'Architectural drawings verified',
          placeholder: 'AE-201.00, AE-202.00',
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
          placeholder: 'EIFS-101, EIFS-102',
          required: false
        },
        {
          id: 'shopDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'mockUpApproved',
          type: 'text',
          label: 'Mock-up approved',
          placeholder: 'MU-002 (if applicable)',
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
        
        if (data.mockUpApproved) {
          narrative += `Mock-up approved: ${data.mockUpApproved}.`;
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
          placeholder: 'e.g. West Facade – Grid B-1',
          required: false
        },
        {
          id: 'substrateCondition',
          type: 'text',
          label: 'Substrate',
          placeholder: '[cement board / gypsum sheathing] – condition OK / repair needed',
          required: false
        },
        {
          id: 'substrateCondition_photo',
          type: 'photo',
          label: 'EI_1 - Substrate Condition',
          description: 'Document substrate type and condition'
        },
        {
          id: 'weatherBarrierType',
          type: 'text',
          label: 'Weather barrier',
          placeholder: 'type ___; overlap ___ in; fastener spacing ___ in',
          required: false
        },
        {
          id: 'weatherBarrierType_photo',
          type: 'photo',
          label: 'EI_2 - Weather Barrier Installation',
          description: 'Verify weather barrier type, overlap, and fastener spacing'
        },
        {
          id: 'baseCoatSpecs',
          type: 'text',
          label: 'Base coat',
          placeholder: 'EIFS base type ___; thickness ___ in',
          required: false
        },
        {
          id: 'baseCoatSpecs_photo',
          type: 'photo',
          label: 'EI_3 - EIFS Base Coat Thickness',
          description: 'Document EIFS base coat type and thickness'
        },
        {
          id: 'meshEmbedment',
          type: 'text',
          label: 'Mesh embedment',
          placeholder: 'mesh type ___; 100% embedment / partial',
          required: false
        },
        {
          id: 'meshEmbedment_photo',
          type: 'photo',
          label: 'EI_4 - Mesh Embedment Detail',
          description: 'Verify mesh type and embedment quality'
        },
        {
          id: 'finishCoatSpecs',
          type: 'text',
          label: 'Finish coat',
          placeholder: 'texture [sand / fine]; color code ___; thickness ___ in',
          required: false
        },
        {
          id: 'finishCoatSpecs_photo',
          type: 'photo',
          label: 'EI_5 - Finish Coat Texture & Color',
          description: 'Document finish coat texture, color, and thickness'
        },
        {
          id: 'expansionJoint',
          type: 'text',
          label: 'Expansion joint',
          placeholder: 'sealant type ___; joint width ___ in; depth ___ in',
          required: false
        },
        {
          id: 'expansionJoint_photo',
          type: 'photo',
          label: 'EI_6 - Expansion Joint & Sealant Detail',
          description: 'Verify expansion joint sealant and dimensions'
        },
        {
          id: 'sealantInterface',
          type: 'text',
          label: 'Sealant interface',
          placeholder: '[EIFS-to-window / EIFS-to-coping]; bond breaker installed',
          required: false
        },
        {
          id: 'sealantInterface_photo',
          type: 'photo',
          label: 'EI_7 - Sealant Interface Condition',
          description: 'Document sealant interface and bond breaker installation'
        },
        {
          id: 'systemCondition',
          type: 'text',
          label: 'Condition',
          placeholder: '[No cracks / Blistering / Debonding]',
          required: false
        },
        {
          id: 'systemCondition_photo',
          type: 'photo',
          label: 'EI_8 - EIFS Surface Condition',
          description: 'Document overall EIFS surface condition'
        },
        {
          id: 'additionalAreas',
          type: 'textArea',
          label: 'Additional Areas (if applicable)',
          placeholder: 'Copy this block for each facade area. Increment photo_EI_## sequentially.',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.structureArea) {
          narrative += `Inspection was performed verifying EIFS installation at ${data.structureArea}. `;
        }
        
        if (data.substrateCondition) {
          narrative += `Substrate: ${data.substrateCondition}. `;
        }
        
        if (data.weatherBarrierType) {
          narrative += `Weather barrier: ${data.weatherBarrierType}. `;
        }
        
        if (data.baseCoatSpecs) {
          narrative += `Base coat: ${data.baseCoatSpecs}. `;
        }
        
        if (data.meshEmbedment) {
          narrative += `Mesh embedment: ${data.meshEmbedment}. `;
        }
        
        if (data.finishCoatSpecs) {
          narrative += `Finish coat: ${data.finishCoatSpecs}. `;
        }
        
        if (data.expansionJoint) {
          narrative += `Expansion joint: ${data.expansionJoint}. `;
        }
        
        if (data.sealantInterface) {
          narrative += `Sealant interface: ${data.sealantInterface}. `;
        }
        
        if (data.systemCondition) {
          narrative += `Condition: ${data.systemCondition}. `;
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
          id: 'baseCoatAdhesionTest',
          type: 'text',
          label: 'Base coat adhesion pull test (ASTM C297)',
          placeholder: '___ lbf; Pass/Fail',
          required: false
        },
        {
          id: 'baseCoatAdhesionTest_photo',
          type: 'photo',
          label: 'EI_M1 - Base Coat Adhesion Test',
          description: 'Document base coat adhesion test setup and results'
        },
        {
          id: 'meshTensileStrength',
          type: 'text',
          label: 'Mesh tensile strength (ASTM D5035)',
          placeholder: 'MD: ___ lbf; CD: ___ lbf',
          required: false
        },
        {
          id: 'meshTensileStrength_photo',
          type: 'photo',
          label: 'EI_M2 - Mesh Tensile Strength Test',
          description: 'Document mesh tensile strength test results'
        },
        {
          id: 'finishCoatThickness',
          type: 'text',
          label: 'Finish coat thickness gauge',
          placeholder: '___ in; tolerance ± ___ in',
          required: false
        },
        {
          id: 'finishCoatThickness_photo',
          type: 'photo',
          label: 'EI_M3 - Finish Coat Thickness Verification',
          description: 'Document finish coat thickness measurement and tolerance'
        },
        {
          id: 'waterPenetrationTest',
          type: 'text',
          label: 'Water penetration test (AAMA 501.2)',
          placeholder: 'Pass/Fail at ___ psf',
          required: false
        },
        {
          id: 'waterPenetrationTest_photo',
          type: 'photo',
          label: 'EI_M4 - Water Penetration Test Result',
          description: 'Document water penetration test setup and results'
        },
        {
          id: 'additionalTesting',
          type: 'textArea',
          label: 'Additional Testing (if applicable)',
          placeholder: 'Repeat per area; increment photo_EI_M# sequentially.',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.baseCoatAdhesionTest || data.meshTensileStrength || data.finishCoatThickness || data.waterPenetrationTest) {
          narrative += 'Field testing and quality control performed per applicable ASTM standards. ';
          
          if (data.baseCoatAdhesionTest) {
            narrative += `Base coat adhesion pull test (ASTM C297): ${data.baseCoatAdhesionTest}. `;
          }
          
          if (data.meshTensileStrength) {
            narrative += `Mesh tensile strength (ASTM D5035): ${data.meshTensileStrength}. `;
          }
          
          if (data.finishCoatThickness) {
            narrative += `Finish coat thickness gauge: ${data.finishCoatThickness}. `;
          }
          
          if (data.waterPenetrationTest) {
            narrative += `Water penetration test (AAMA 501.2): ${data.waterPenetrationTest}. `;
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
    'substrateCondition_photo': 'EI_1',
    'weatherBarrierType_photo': 'EI_2',
    'baseCoatSpecs_photo': 'EI_3',
    'meshEmbedment_photo': 'EI_4',
    'finishCoatSpecs_photo': 'EI_5',
    'expansionJoint_photo': 'EI_6',
    'sealantInterface_photo': 'EI_7',
    'systemCondition_photo': 'EI_8',
    
    // Materials & Testing photos
    'baseCoatAdhesionTest_photo': 'EI_M1',
    'meshTensileStrength_photo': 'EI_M2',
    'finishCoatThickness_photo': 'EI_M3',
    'waterPenetrationTest_photo': 'EI_M4'
  }
};