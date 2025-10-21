// config/inspections/curtainWallsConfig.ts

import { InspectionConfig } from './types';

export const curtainWallsConfig: InspectionConfig = {
  id: 'curtain-walls',
  title: 'Curtain Walls / Wall Panels / Veneers Inspection',
  subtitle: 'Special Inspection - Curtain Wall Systems',
  defaultInspectionItem: 'Curtain Walls / Wall Panels / Veneers',
  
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
          placeholder: 'Curtain wall installation, panel alignment, anchoring system, sealant application',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'East Facade - Grid A-3 to C-3',
          required: false
        },
        {
          id: 'drawingsVerified',
          type: 'text',
          label: 'Drawings verified per',
          placeholder: 'CW-100.01 (Curtain Wall Plan); CW-200.02 (Details); CW-300.01 (Sections)',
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
          placeholder: 'CW-Sub001 (Panel Shop Drawings); CW-Sub002 (Anchor Details); CW-Sub003 (Sealant Specs)',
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
          placeholder: 'ASTM E330; ASTM E331; AAMA 501; ASTM D7522; ASTM C1193',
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
          narrative += `Drawings verified per ${data.drawingsVerified}`;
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
          id: 'structureArea',
          type: 'text',
          label: 'Structure / Area',
          placeholder: 'e.g. East Facade - Grid A-3 to C-3',
          required: false
        },
        {
          id: 'panelType',
          type: 'text',
          label: 'Panel type',
          placeholder: '[unitized curtain / stone veneer / metal panel]',
          required: false
        },
        {
          id: 'panelType_photo',
          type: 'photo',
          label: 'CW_1 - Panel Type & Location',
          description: 'Document panel type and location on facade'
        },
        {
          id: 'anchorType',
          type: 'text',
          label: 'Anchor type & spacing',
          placeholder: '[stainless bracket / back-anchored / Z-clip]; spacing ___ in',
          required: false
        },
        {
          id: 'anchorType_photo',
          type: 'photo',
          label: 'CW_2 - Anchorage Bracket & Spacing',
          description: 'Verify anchor type and spacing measurements'
        },
        {
          id: 'alignmentTolerance',
          type: 'text',
          label: 'Alignment tolerance',
          placeholder: '± ___ in (plumb & level)',
          required: false
        },
        {
          id: 'alignmentTolerance_photo',
          type: 'photo',
          label: 'CW_3 - Panel Alignment Check',
          description: 'Document panel alignment within tolerance'
        },
        {
          id: 'sealantSpecs',
          type: 'text',
          label: 'Sealant specifications',
          placeholder: '[silicone / polyurethane]; joint width ___ in; depth ___ in',
          required: false
        },
        {
          id: 'sealantSpecs_photo',
          type: 'photo',
          label: 'CW_4 - Sealant Joint Installation',
          description: 'Verify sealant application and joint dimensions'
        },
        {
          id: 'flashingDetails',
          type: 'text',
          label: 'Flashing details',
          placeholder: '[metal / membrane]; lap ___ in; integration with panel joints',
          required: false
        },
        {
          id: 'flashingDetails_photo',
          type: 'photo',
          label: 'CW_5 - Flashing Interface Detail',
          description: 'Document flashing installation and integration'
        },
        {
          id: 'drainageSystem',
          type: 'text',
          label: 'Drainage system',
          placeholder: 'weeps every ___ in; drainage mat installed',
          required: false
        },
        {
          id: 'drainageSystem_photo',
          type: 'photo',
          label: 'CW_6 - Drainage / Weep Detail',
          description: 'Verify drainage system and weep hole spacing'
        },
        {
          id: 'panelFinishCondition',
          type: 'text',
          label: 'Panel finish & condition',
          placeholder: '[anodized / painted / natural]; [OK / damage noted]',
          required: false
        },
        {
          id: 'panelFinishCondition_photo',
          type: 'photo',
          label: 'CW_7 - Panel Surface Condition',
          description: 'Document panel finish and surface condition'
        },
        {
          id: 'additionalAreas',
          type: 'textArea',
          label: 'Additional Areas (if applicable)',
          placeholder: 'Copy this block for each facade or panel area. Increment photo_CW_## sequentially.',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.structureArea) {
          narrative += `Inspection was performed verifying curtain wall installation at ${data.structureArea}. `;
        }
        
        if (data.panelType) {
          narrative += `Panel type: ${data.panelType}. `;
        }
        
        if (data.anchorType) {
          narrative += `Anchor type: ${data.anchorType}. `;
        }
        
        if (data.alignmentTolerance) {
          narrative += `Alignment tolerance: ${data.alignmentTolerance}. `;
        }
        
        if (data.sealantSpecs) {
          narrative += `Sealant: ${data.sealantSpecs}. `;
        }
        
        if (data.flashingDetails) {
          narrative += `Flashing: ${data.flashingDetails}. `;
        }
        
        if (data.drainageSystem) {
          narrative += `Drainage: ${data.drainageSystem}. `;
        }
        
        if (data.panelFinishCondition) {
          narrative += `Panel finish & condition: ${data.panelFinishCondition}. `;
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
          id: 'anchorPullTest',
          type: 'text',
          label: 'Anchor pull test (ASTM D7522)',
          placeholder: '___ lbf; Pass/Fail',
          required: false
        },
        {
          id: 'anchorPullTest_photo',
          type: 'photo',
          label: 'CW_M1 - Anchor Pull Test Result',
          description: 'Document anchor pull test setup and results'
        },
        {
          id: 'sealantAdhesion',
          type: 'text',
          label: 'Sealant adhesion (ASTM C1193)',
          placeholder: 'Pass/Fail; joint width ___ in',
          required: false
        },
        {
          id: 'sealantAdhesion_photo',
          type: 'photo',
          label: 'CW_M2 - Sealant Adhesion Test',
          description: 'Document sealant adhesion test and joint quality'
        },
        {
          id: 'waterPenetration',
          type: 'text',
          label: 'Water penetration (AAMA 501)',
          placeholder: 'Pass/Fail; pressure ___ psf',
          required: false
        },
        {
          id: 'waterPenetration_photo',
          type: 'photo',
          label: 'CW_M3 - Water Penetration Test',
          description: 'Document water penetration test setup and results'
        },
        {
          id: 'thermalCycling',
          type: 'text',
          label: 'Thermal cycling performance',
          placeholder: 'No cracks or sealant failures',
          required: false
        },
        {
          id: 'thermalCycling_photo',
          type: 'photo',
          label: 'CW_M4 - Thermal Performance Verification',
          description: 'Document thermal cycling test results and performance'
        },
        {
          id: 'additionalTesting',
          type: 'textArea',
          label: 'Additional Testing (if applicable)',
          placeholder: 'Repeat per panel area. Increment photo_CW_M# sequentially.',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.anchorPullTest || data.sealantAdhesion || data.waterPenetration || data.thermalCycling) {
          narrative += 'Field testing and quality control performed per applicable standards. ';
          
          if (data.anchorPullTest) {
            narrative += `Anchor pull test (ASTM D7522): ${data.anchorPullTest}. `;
          }
          
          if (data.sealantAdhesion) {
            narrative += `Sealant adhesion (ASTM C1193): ${data.sealantAdhesion}. `;
          }
          
          if (data.waterPenetration) {
            narrative += `Water penetration (AAMA 501): ${data.waterPenetration}. `;
          }
          
          if (data.thermalCycling) {
            narrative += `Thermal cycling performance: ${data.thermalCycling}. `;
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
    'panelType_photo': 'CW_1',
    'anchorType_photo': 'CW_2',
    'alignmentTolerance_photo': 'CW_3',
    'sealantSpecs_photo': 'CW_4',
    'flashingDetails_photo': 'CW_5',
    'drainageSystem_photo': 'CW_6',
    'panelFinishCondition_photo': 'CW_7',
    
    // Materials & Testing photos
    'anchorPullTest_photo': 'CW_M1',
    'sealantAdhesion_photo': 'CW_M2',
    'waterPenetration_photo': 'CW_M3',
    'thermalCycling_photo': 'CW_M4'
  }
};