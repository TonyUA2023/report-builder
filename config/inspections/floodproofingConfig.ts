// config/inspections/floodproofingConfig.ts

import { InspectionConfig } from './types';

export const floodproofingConfig: InspectionConfig = {
  id: 'floodproofing',
  title: 'Floodproofing / FEMA Certificate Inspection',
  subtitle: 'Special Inspection - Dry Floodproofing Systems',
  defaultInspectionItem: 'Floodproofing / FEMA Certificate',
  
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
          placeholder: 'Dry floodproofing design & construction',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Basement – Zone 1; multiple zones as applicable',
          required: false
        },
        {
          id: 'architecturalDrawingsVerified',
          type: 'text',
          label: 'Architectural drawings verified',
          placeholder: 'AE-610.00, AE-611.00',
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
          placeholder: 'FP-101, FP-102',
          required: false
        },
        {
          id: 'shopDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'femaCertificateForm',
          type: 'text',
          label: 'FEMA Certificate form',
          placeholder: 'FEMA Form 81-65 Floodproofing Certificate for Non-Residential Structures',
          required: false
        },
        {
          id: 'floodplainManagementOrdinance',
          type: 'text',
          label: 'Floodplain management ordinance',
          placeholder: 'Local code §XX-XX; NFIP §60.3(c)(3)',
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
        
        if (data.femaCertificateForm) {
          narrative += `FEMA Certificate form: ${data.femaCertificateForm}. `;
        }
        
        if (data.floodplainManagementOrdinance) {
          narrative += `Floodplain management ordinance: ${data.floodplainManagementOrdinance}.`;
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
          placeholder: 'e.g. East Wall – Zone 1',
          required: false
        },
        {
          id: 'floodproofingMethod',
          type: 'text',
          label: 'Floodproofing method',
          placeholder: '[coating membrane / cementitious render / removable barrier panels]',
          required: false
        },
        {
          id: 'floodproofingMethod_photo',
          type: 'photo',
          label: 'FP_1 - Floodproofing Method Detail',
          description: 'Document floodproofing method detail per FP-101 specifications'
        },
        {
          id: 'designElevation',
          type: 'text',
          label: 'Design elevation',
          placeholder: 'floodproofed to EL. ___ ft (≥ BFE + 1 ft)',
          required: false
        },
        {
          id: 'designElevation_photo',
          type: 'photo',
          label: 'FP_2 - Floodproof Design Elevation',
          description: 'Document floodproof design elevation with datum NAVD88'
        },
        {
          id: 'wallSealant',
          type: 'text',
          label: 'Wall sealant',
          placeholder: 'type ___; thickness ___ mil; application per manufacturer',
          required: false
        },
        {
          id: 'wallSealant_photo',
          type: 'photo',
          label: 'FP_3 - Wall Coating & Sealant Application',
          description: 'Document wall coating and sealant application per manufacturer specifications'
        },
        {
          id: 'jointPenetrationTreatment',
          type: 'text',
          label: 'Joint & penetration treatment',
          placeholder: 'sealed with [butyl / polyurethane]; backing rod ___ in diameter',
          required: false
        },
        {
          id: 'jointPenetrationTreatment_photo',
          type: 'photo',
          label: 'FP_4 - Joint & Penetration Treatment',
          description: 'Document joint and penetration treatment sealing details'
        },
        {
          id: 'floodVents',
          type: 'text',
          label: 'Flood vents',
          placeholder: '[automatic / manual]; size ___ in²; qty ___; elevation above grade ___ ft',
          required: false
        },
        {
          id: 'floodVents_photo',
          type: 'photo',
          label: 'FP_5 - Flood Vent Installation',
          description: 'Document flood vent installation with operability tested specifications'
        },
        {
          id: 'sumpPumpDrainage',
          type: 'text',
          label: 'Sump pump & drainage',
          placeholder: 'pump model ___; capacity ___ GPM; discharge elevation ___ ft above grade',
          required: false
        },
        {
          id: 'sumpPumpDrainage_photo',
          type: 'photo',
          label: 'FP_6 - Sump Pump & Drainage Setup',
          description: 'Document sump pump and drainage setup with test runtime specifications'
        },
        {
          id: 'structuralCapability',
          type: 'text',
          label: 'Structural capability',
          placeholder: 'designed per ASCE 24-14; hydrostatic load resistance verified',
          required: false
        },
        {
          id: 'structuralCapability_photo',
          type: 'photo',
          label: 'FP_7 - Structural Load-Resistance Detail',
          description: 'Document structural load-resistance detail per ASCE 24-14'
        },
        {
          id: 'additionalZones',
          type: 'textArea',
          label: 'Additional Floodproofed Zones (if applicable)',
          placeholder: 'Repeat this block for each floodproofed zone. Increment photo_FP_## sequentially.',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.structureArea) {
          narrative += `Inspection was performed verifying floodproofing systems at ${data.structureArea}. `;
        }
        
        if (data.floodproofingMethod) {
          narrative += `Floodproofing method: ${data.floodproofingMethod}. `;
        }
        
        if (data.designElevation) {
          narrative += `Design elevation: ${data.designElevation}. `;
        }
        
        if (data.wallSealant) {
          narrative += `Wall sealant: ${data.wallSealant}. `;
        }
        
        if (data.jointPenetrationTreatment) {
          narrative += `Joint & penetration treatment: ${data.jointPenetrationTreatment}. `;
        }
        
        if (data.floodVents) {
          narrative += `Flood vents: ${data.floodVents}. `;
        }
        
        if (data.sumpPumpDrainage) {
          narrative += `Sump pump & drainage: ${data.sumpPumpDrainage}. `;
        }
        
        if (data.structuralCapability) {
          narrative += `Structural capability: ${data.structuralCapability}. `;
        }
        
        if (data.additionalZones) {
          narrative += `${data.additionalZones}`;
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
          id: 'waterTightnessTest',
          type: 'text',
          label: 'Water-tightness test (ASTM E331 / E547)',
          placeholder: 'Pass; no leakage at ___ psf',
          required: false
        },
        {
          id: 'waterTightnessTest_photo',
          type: 'photo',
          label: 'FP_M1 - Water-tightness Test Result',
          description: 'Document water-tightness test results per ASTM E331/E547'
        },
        {
          id: 'coatingAdhesion',
          type: 'text',
          label: 'Coating adhesion (ASTM D4541)',
          placeholder: '___ psi; Pass/Fail',
          required: false
        },
        {
          id: 'coatingAdhesion_photo',
          type: 'photo',
          label: 'FP_M2 - Coating Adhesion Test',
          description: 'Document coating adhesion test per ASTM D4541'
        },
        {
          id: 'jointSealantPeelTest',
          type: 'text',
          label: 'Joint sealant peel test (ASTM C794)',
          placeholder: '___ lbf/in; Pass/Fail',
          required: false
        },
        {
          id: 'jointSealantPeelTest_photo',
          type: 'photo',
          label: 'FP_M3 - Sealant Peel Test',
          description: 'Document joint sealant peel test per ASTM C794'
        },
        {
          id: 'floodVentOperability',
          type: 'text',
          label: 'Flood vent operability',
          placeholder: 'Manual/automatic operation within ___ seconds',
          required: false
        },
        {
          id: 'floodVentOperability_photo',
          type: 'photo',
          label: 'FP_M4 - Flood Vent Operability Test',
          description: 'Document flood vent operability test and operation timing'
        },
        {
          id: 'sumpPumpPerformance',
          type: 'text',
          label: 'Sump pump performance',
          placeholder: '___ GPM at ___ ft head; Pass/Fail',
          required: false
        },
        {
          id: 'sumpPumpPerformance_photo',
          type: 'photo',
          label: 'FP_M5 - Sump Pump Performance Test',
          description: 'Document sump pump performance test with GPM and head measurements'
        },
        {
          id: 'additionalTesting',
          type: 'textArea',
          label: 'Additional Testing (if applicable)',
          placeholder: 'Repeat per area; increment photo_FP_M# sequentially.',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.waterTightnessTest || data.coatingAdhesion || data.jointSealantPeelTest || data.floodVentOperability || data.sumpPumpPerformance) {
          narrative += 'Field testing and quality control performed per applicable ASTM standards and FEMA requirements. ';
          
          if (data.waterTightnessTest) {
            narrative += `Water-tightness test (ASTM E331 / E547): ${data.waterTightnessTest}. `;
          }
          
          if (data.coatingAdhesion) {
            narrative += `Coating adhesion (ASTM D4541): ${data.coatingAdhesion}. `;
          }
          
          if (data.jointSealantPeelTest) {
            narrative += `Joint sealant peel test (ASTM C794): ${data.jointSealantPeelTest}. `;
          }
          
          if (data.floodVentOperability) {
            narrative += `Flood vent operability: ${data.floodVentOperability}. `;
          }
          
          if (data.sumpPumpPerformance) {
            narrative += `Sump pump performance: ${data.sumpPumpPerformance}. `;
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
    'floodproofingMethod_photo': 'FP_1',
    'designElevation_photo': 'FP_2',
    'wallSealant_photo': 'FP_3',
    'jointPenetrationTreatment_photo': 'FP_4',
    'floodVents_photo': 'FP_5',
    'sumpPumpDrainage_photo': 'FP_6',
    'structuralCapability_photo': 'FP_7',
    
    // Materials & Testing photos
    'waterTightnessTest_photo': 'FP_M1',
    'coatingAdhesion_photo': 'FP_M2',
    'jointSealantPeelTest_photo': 'FP_M3',
    'floodVentOperability_photo': 'FP_M4',
    'sumpPumpPerformance_photo': 'FP_M5'
  }
};