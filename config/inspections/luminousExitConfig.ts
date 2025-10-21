// config/inspections/luminousExitConfig.ts

import { InspectionConfig } from './types';

export const luminousExitConfig: InspectionConfig = {
  id: 'luminous-exit',
  title: 'Luminous Exit Path Markings Inspection',
  subtitle: 'Special Inspection - Photoluminescent Exit Path Systems',
  defaultInspectionItem: 'Luminous Exit Path Markings',
  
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
          placeholder: 'Layout, installation, adhesion & performance of photoluminescent exit-path markings',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Corridor Level 1 – Grid A-C; multiple zones as needed',
          required: false
        },
        {
          id: 'architecturalDrawingsVerified',
          type: 'text',
          label: 'Architectural drawings verified',
          placeholder: 'AE-410.00, AE-412.00',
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
          placeholder: 'LEX-101, LEX-102',
          required: false
        },
        {
          id: 'shopDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'nfpaReference',
          type: 'text',
          label: 'NFPA reference',
          placeholder: 'NFPA 101: 7.8.5 (exit-path marking requirements)',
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
        
        if (data.nfpaReference) {
          narrative += `NFPA reference: ${data.nfpaReference}.`;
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
          placeholder: 'e.g. Corridor 1 – Grid A-C',
          required: false
        },
        {
          id: 'markingType',
          type: 'text',
          label: 'Marking type',
          placeholder: '[tape / paint / mold-in-place]; width ___ in',
          required: false
        },
        {
          id: 'markingType_photo',
          type: 'photo',
          label: 'LEX_1 - Marking Type & Zone',
          description: 'Document marking type and installation zone'
        },
        {
          id: 'materialIdBatch',
          type: 'text',
          label: 'Material ID & batch',
          placeholder: '___',
          required: false
        },
        {
          id: 'materialIdBatch_photo',
          type: 'photo',
          label: 'LEX_2 - Material ID & Batch',
          description: 'Document material identification and batch number'
        },
        {
          id: 'adhesiveType',
          type: 'text',
          label: 'Adhesive type & application method',
          placeholder: '___; application method: [trowel / roller / spray]',
          required: false
        },
        {
          id: 'adhesiveType_photo',
          type: 'photo',
          label: 'LEX_3 - Adhesive Application Method',
          description: 'Document adhesive type and application method used'
        },
        {
          id: 'locationVerified',
          type: 'text',
          label: 'Location verified',
          placeholder: 'top 2 in below wall-ceiling junction',
          required: false
        },
        {
          id: 'locationVerified_photo',
          type: 'photo',
          label: 'LEX_4 - Location & Dimension Verification',
          description: 'Verify marking location and dimensional requirements'
        },
        {
          id: 'contrastRatio',
          type: 'text',
          label: 'Contrast ratio',
          placeholder: '___% (marking to background)',
          required: false
        },
        {
          id: 'contrastRatio_photo',
          type: 'photo',
          label: 'LEX_5 - Contrast Ratio Check',
          description: 'Document contrast ratio measurement between marking and background'
        },
        {
          id: 'mockBlackoutTest',
          type: 'text',
          label: 'Mock blackout test (dark room)',
          placeholder: '[Pass / Fail]; duration ___ min',
          required: false
        },
        {
          id: 'mockBlackoutTest_photo',
          type: 'photo',
          label: 'LEX_6 - Blackout Performance Test',
          description: 'Document blackout test setup and performance results'
        },
        {
          id: 'additionalZones',
          type: 'textArea',
          label: 'Additional Corridors or Zones (if applicable)',
          placeholder: 'Copy this block for each corridor or zone. Increment photo_LEX_## sequentially.',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.structureArea) {
          narrative += `Inspection was performed verifying luminous exit path marking installation at ${data.structureArea}. `;
        }
        
        if (data.markingType) {
          narrative += `Marking type: ${data.markingType}. `;
        }
        
        if (data.materialIdBatch) {
          narrative += `Material ID & batch: ${data.materialIdBatch}. `;
        }
        
        if (data.adhesiveType) {
          narrative += `Adhesive type: ${data.adhesiveType}. `;
        }
        
        if (data.locationVerified) {
          narrative += `Location verified: ${data.locationVerified}. `;
        }
        
        if (data.contrastRatio) {
          narrative += `Contrast ratio: ${data.contrastRatio}. `;
        }
        
        if (data.mockBlackoutTest) {
          narrative += `Mock blackout test (dark room): ${data.mockBlackoutTest}. `;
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
          id: 'adhesionPullTest',
          type: 'text',
          label: 'Adhesion pull test (ASTM D4541)',
          placeholder: '___ psi; Pass/Fail',
          required: false
        },
        {
          id: 'adhesionPullTest_photo',
          type: 'photo',
          label: 'LEX_M1 - Adhesion Pull Test Result',
          description: 'Document adhesion pull test setup and results per ASTM D4541'
        },
        {
          id: 'luminanceRetention',
          type: 'text',
          label: 'Luminance retention (ASTM E2072)',
          placeholder: 'Initial ___ mcd/m²; after 10 min ___ mcd/m',
          required: false
        },
        {
          id: 'luminanceRetention_photo',
          type: 'photo',
          label: 'LEX_M2 - Luminance Retention Test',
          description: 'Document luminance retention test measurements per ASTM E2072'
        },
        {
          id: 'thicknessGauge',
          type: 'text',
          label: 'Thickness gauge',
          placeholder: '___ mil; tolerance ± ___ mil',
          required: false
        },
        {
          id: 'thicknessGauge_photo',
          type: 'photo',
          label: 'LEX_M3 - Marking Thickness Verification',
          description: 'Document marking thickness measurement and tolerance verification'
        },
        {
          id: 'contrastMeasurement',
          type: 'text',
          label: 'Contrast measurement (ISO 3864-4)',
          placeholder: 'Ratio ≥ ___: 1',
          required: false
        },
        {
          id: 'contrastMeasurement_photo',
          type: 'photo',
          label: 'LEX_M4 - Contrast Measurement Result',
          description: 'Document contrast measurement per ISO 3864-4 standard'
        },
        {
          id: 'additionalTesting',
          type: 'textArea',
          label: 'Additional Testing (if applicable)',
          placeholder: 'Repeat per area; increment photo_LEX_M# sequentially.',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.adhesionPullTest || data.luminanceRetention || data.thicknessGauge || data.contrastMeasurement) {
          narrative += 'Field testing and quality control performed per applicable ASTM and ISO standards. ';
          
          if (data.adhesionPullTest) {
            narrative += `Adhesion pull test (ASTM D4541): ${data.adhesionPullTest}. `;
          }
          
          if (data.luminanceRetention) {
            narrative += `Luminance retention (ASTM E2072): ${data.luminanceRetention}. `;
          }
          
          if (data.thicknessGauge) {
            narrative += `Thickness gauge: ${data.thicknessGauge}. `;
          }
          
          if (data.contrastMeasurement) {
            narrative += `Contrast measurement (ISO 3864-4): ${data.contrastMeasurement}. `;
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
    'markingType_photo': 'LEX_1',
    'materialIdBatch_photo': 'LEX_2',
    'adhesiveType_photo': 'LEX_3',
    'locationVerified_photo': 'LEX_4',
    'contrastRatio_photo': 'LEX_5',
    'mockBlackoutTest_photo': 'LEX_6',
    
    // Materials & Testing photos
    'adhesionPullTest_photo': 'LEX_M1',
    'luminanceRetention_photo': 'LEX_M2',
    'thicknessGauge_photo': 'LEX_M3',
    'contrastMeasurement_photo': 'LEX_M4'
  }
};