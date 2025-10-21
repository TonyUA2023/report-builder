// config/inspections/epoxyDowelsConfig.ts

import { InspectionConfig } from './types';

export const epoxyDowelsConfig: InspectionConfig = {
  id: 'epoxy-dowels',
  title: 'Epoxy Dowels (Post-Installed) Inspection',
  subtitle: 'Special Inspection - Reinforced Concrete Placement',
  defaultInspectionItem: 'Epoxy Dowels (Post-Installed)',
  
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
          placeholder: 'Drilling, epoxy injection, dowel placement, grout & torque testing',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Epoxy Dowels D-1 through D-20 in Slab S-101, Walls W-5 & Beams B-3',
          required: false
        },
        {
          id: 'drawingsVerified',
          type: 'text',
          label: 'Drawings verified',
          placeholder: 'FO-120.23 (Dowel Layout); FO-220.23 (Anchor Detail)',
          required: false
        },
        {
          id: 'drawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'shopDrawingsSubmittals',
          type: 'text',
          label: 'Shop drawings & submittals',
          placeholder: 'DOW-Sub001 (Dowels); DOW-Sub002 (Epoxy); DOW-Sub003 (Sleeves/Plates)',
          required: false
        },
        {
          id: 'shopDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'codesStandardsReferenced',
          type: 'text',
          label: 'Codes & standards referenced',
          placeholder: 'ACI 318; ACI 355.2; ASTM E488/E1106; Manufacturer\'s TDS',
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
        
        if (data.drawingsVerified) {
          narrative += `Drawings verified: ${data.drawingsVerified}`;
          if (data.drawingsApprovedDate) {
            narrative += ` approved on ${data.drawingsApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.shopDrawingsSubmittals) {
          narrative += `Shop drawings & submittals: ${data.shopDrawingsSubmittals}`;
          if (data.shopDrawingsApprovedDate) {
            narrative += ` approved on ${data.shopDrawingsApprovedDate}`;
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
          id: 'holeDiameterDepth',
          type: 'text',
          label: 'Hole diameter & depth',
          placeholder: '5/8" dia. x 6" embed depth per FO-220.23',
          required: false
        },
        {
          id: 'holeDiameterDepth_photo',
          type: 'photo',
          label: 'DOW_1 - Drill Hole Dia. & Depth Verification',
          description: 'Document drill hole diameter and depth verification'
        },
        {
          id: 'drillingMethodBitType',
          type: 'text',
          label: 'Drilling method & bit type',
          placeholder: 'Rotary hammer; SDS-max masonry bit',
          required: false
        },
        {
          id: 'drillingMethodBitType_photo',
          type: 'photo',
          label: 'DOW_2 - Drill Rig & Bit Type in Use',
          description: 'Document drilling method and bit type being used'
        },
        {
          id: 'holeCleaningProcedure',
          type: 'text',
          label: 'Hole cleaning procedure',
          placeholder: 'Blow & brush × 3 cycles; vacuum per manufacturer\'s detail',
          required: false
        },
        {
          id: 'holeCleaningProcedure_photo',
          type: 'photo',
          label: 'DOW_3 - Hole Cleaning (Blow & Brush) Detail',
          description: 'Document hole cleaning procedure including blow and brush cycles'
        },
        {
          id: 'epoxyTypeBatchTemperature',
          type: 'text',
          label: 'Epoxy type, batch & temperature',
          placeholder: 'Two-component 300 ml cartridge; Part A #XY-123; 55°F ambient',
          required: false
        },
        {
          id: 'epoxyTypeBatchTemperature_photo',
          type: 'photo',
          label: 'DOW_4 - Epoxy Cartridge Batch & Temperature',
          description: 'Document epoxy cartridge batch and temperature conditions'
        },
        {
          id: 'injectionNozzlePositioning',
          type: 'text',
          label: 'Injection nozzle positioning',
          placeholder: 'Nozzle to bottom; withdraw slowly to avoid air entrapment',
          required: false
        },
        {
          id: 'injectionNozzlePositioning_photo',
          type: 'photo',
          label: 'DOW_5 - Epoxy Injection Nozzle Positioning',
          description: 'Document epoxy injection nozzle positioning and technique'
        },
        {
          id: 'dowelRodSizeGradeCoating',
          type: 'text',
          label: 'Dowel rod size, grade & coating',
          placeholder: '#7 (7/8") ASTM A615 Gr 60; epoxy coat',
          required: false
        },
        {
          id: 'dowelRodSizeGradeCoating_photo',
          type: 'photo',
          label: 'DOW_6 - Dowel Rod Identification & Epoxy Coating',
          description: 'Document dowel rod identification and epoxy coating verification'
        },
        {
          id: 'alignmentTolerance',
          type: 'text',
          label: 'Alignment & tolerance',
          placeholder: 'Centerline ± 1/8"; plumb/level within 1°',
          required: false
        },
        {
          id: 'alignmentTolerance_photo',
          type: 'photo',
          label: 'DOW_7 - Dowel Alignment & Tolerance Measurement',
          description: 'Document dowel alignment and tolerance measurement verification'
        },
        {
          id: 'torqueVerification',
          type: 'text',
          label: 'Torque verification',
          placeholder: '150 ft-lb per ASTM E488/E1106 after cure',
          required: false
        },
        {
          id: 'torqueVerification_photo',
          type: 'photo',
          label: 'DOW_8 - Torque Testing Setup',
          description: 'Document torque verification testing setup and procedure'
        },
        {
          id: 'cureTimeTemperature',
          type: 'text',
          label: 'Cure time & temperature',
          placeholder: '24 hr @ 40-75°F ambient',
          required: false
        },
        {
          id: 'cureTimeTemperature_photo',
          type: 'photo',
          label: 'DOW_9 - Cured Dowel Joint Inspection',
          description: 'Document cured dowel joint inspection and final condition'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.holeDiameterDepth) {
          narrative += `Hole diameter & depth: ${data.holeDiameterDepth}. `;
        }
        
        if (data.drillingMethodBitType) {
          narrative += `Drilling method & bit type: ${data.drillingMethodBitType}. `;
        }
        
        if (data.holeCleaningProcedure) {
          narrative += `Hole cleaning procedure: ${data.holeCleaningProcedure}. `;
        }
        
        if (data.epoxyTypeBatchTemperature) {
          narrative += `Epoxy type, batch & temperature: ${data.epoxyTypeBatchTemperature}. `;
        }
        
        if (data.injectionNozzlePositioning) {
          narrative += `Injection nozzle positioning: ${data.injectionNozzlePositioning}. `;
        }
        
        if (data.dowelRodSizeGradeCoating) {
          narrative += `Dowel rod size, grade & coating: ${data.dowelRodSizeGradeCoating}. `;
        }
        
        if (data.alignmentTolerance) {
          narrative += `Alignment & tolerance: ${data.alignmentTolerance}. `;
        }
        
        if (data.torqueVerification) {
          narrative += `Torque verification: ${data.torqueVerification}. `;
        }
        
        if (data.cureTimeTemperature) {
          narrative += `Cure time & temperature: ${data.cureTimeTemperature}.`;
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
          id: 'epoxyMaterialBatchCertificate',
          type: 'text',
          label: 'Epoxy material batch & certificate',
          placeholder: 'Batch #EPO-2025; TDS issued 01/2025',
          required: false
        },
        {
          id: 'epoxyMaterialBatchCertificate_photo',
          type: 'photo',
          label: 'DOW_M1 - Epoxy Material Certificate Sample',
          description: 'Document epoxy material batch certificate and specifications'
        },
        {
          id: 'drillHoleDimensionCleanlinessCheck',
          type: 'text',
          label: 'Drill hole dimension & cleanliness check',
          placeholder: 'Dia. 5/8" ± 1/16"; dust removed per vacuum record',
          required: false
        },
        {
          id: 'drillHoleDimensionCleanlinessCheck_photo',
          type: 'photo',
          label: 'DOW_M2 - Hole Dimension & Cleanliness Check Record',
          description: 'Document drill hole dimension and cleanliness verification'
        },
        {
          id: 'epoxyTensileShearTest',
          type: 'text',
          label: 'Epoxy tensile/shear test (manufacturer data)',
          placeholder: 'Shear 4,500 psi; tensile 3,200 psi',
          required: false
        },
        {
          id: 'epoxyTensileShearTest_photo',
          type: 'photo',
          label: 'DOW_M3 - Epoxy Tensile/Shear Test Report',
          description: 'Document epoxy tensile and shear test results from manufacturer'
        },
        {
          id: 'proofLoadPushPullTest',
          type: 'text',
          label: 'Proof-load (push-pull) test',
          placeholder: '10 ksi after 24 hr cure',
          required: false
        },
        {
          id: 'proofLoadPushPullTest_photo',
          type: 'photo',
          label: 'DOW_M4 - Proof-Load Test Record',
          description: 'Document proof-load push-pull test setup and results'
        },
        {
          id: 'torqueTestRecord',
          type: 'text',
          label: 'Torque test record',
          placeholder: '150 ft-lb ± 10%',
          required: false
        },
        {
          id: 'torqueTestRecord_photo',
          type: 'photo',
          label: 'DOW_M5 - Torque Test Data Sheet',
          description: 'Document torque test data sheet and verification results'
        },
        {
          id: 'ambientSubstrateTemperatureLog',
          type: 'text',
          label: 'Ambient & substrate temperature log',
          placeholder: '55°F at start; 60°F at completion',
          required: false
        },
        {
          id: 'ambientSubstrateTemperatureLog_photo',
          type: 'photo',
          label: 'DOW_M6 - Temperature Log',
          description: 'Document ambient and substrate temperature log throughout installation'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.epoxyMaterialBatchCertificate || data.drillHoleDimensionCleanlinessCheck) {
          narrative += 'Field testing and quality control performed per applicable standards. ';
          
          if (data.epoxyMaterialBatchCertificate) {
            narrative += `Epoxy material batch & certificate: ${data.epoxyMaterialBatchCertificate}. `;
          }
          
          if (data.drillHoleDimensionCleanlinessCheck) {
            narrative += `Drill hole dimension & cleanliness check: ${data.drillHoleDimensionCleanlinessCheck}. `;
          }
        }
        
        if (data.epoxyTensileShearTest) {
          narrative += `Epoxy tensile/shear test (manufacturer data): ${data.epoxyTensileShearTest}. `;
        }
        
        if (data.proofLoadPushPullTest) {
          narrative += `Proof-load (push-pull) test: ${data.proofLoadPushPullTest}. `;
        }
        
        if (data.torqueTestRecord) {
          narrative += `Torque test record: ${data.torqueTestRecord}. `;
        }
        
        if (data.ambientSubstrateTemperatureLog) {
          narrative += `Ambient & substrate temperature log: ${data.ambientSubstrateTemperatureLog}.`;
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
          placeholder: 'Inspector Name',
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
    'holeDiameterDepth_photo': 'DOW_1',
    'drillingMethodBitType_photo': 'DOW_2',
    'holeCleaningProcedure_photo': 'DOW_3',
    'epoxyTypeBatchTemperature_photo': 'DOW_4',
    'injectionNozzlePositioning_photo': 'DOW_5',
    'dowelRodSizeGradeCoating_photo': 'DOW_6',
    'alignmentTolerance_photo': 'DOW_7',
    'torqueVerification_photo': 'DOW_8',
    'cureTimeTemperature_photo': 'DOW_9',
    
    // Materials & Testing photos
    'epoxyMaterialBatchCertificate_photo': 'DOW_M1',
    'drillHoleDimensionCleanlinessCheck_photo': 'DOW_M2',
    'epoxyTensileShearTest_photo': 'DOW_M3',
    'proofLoadPushPullTest_photo': 'DOW_M4',
    'torqueTestRecord_photo': 'DOW_M5',
    'ambientSubstrateTemperatureLog_photo': 'DOW_M6'
  }
};