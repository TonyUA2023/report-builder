// config/inspections/tr1PreliminaryFinalFloorSignoffsConfig.ts

import { InspectionConfig } from './types';

export const tr1PreliminaryFinalFloorSignoffsConfig: InspectionConfig = {
  id: 'tr1-preliminary-final-floor-signoffs',
  title: 'TR1: Preliminary / Final / Floor Signoffs',
  subtitle: 'Energy Code - Project milestone documentation and progress signoffs',
  defaultInspectionItem: 'TR1 Preliminary / Final / Floor Signoffs',
  
  sections: [
    // ============================================
    // SECTION 1: GENERAL INFORMATION (Standard)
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
          placeholder: 'Preliminary inspection; floor-by-floor progress signoffs; final inspection',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: '(Building A – Floors 1 through Roof)',
          required: false
        },
        {
          id: 'energyCodeDrawingsVerified',
          type: 'text',
          label: 'Energy code drawings verified',
          placeholder: 'EC-101.00, EC-102.00',
          required: false
        },
        {
          id: 'energyCodeDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'controlStructuralDrawings',
          type: 'text',
          label: 'Control & structural drawings',
          placeholder: 'M-201.00, EL-301.00',
          required: false
        },
        {
          id: 'controlStructuralDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'codeStandardsReferenced',
          type: 'text',
          label: 'Code / standards referenced',
          placeholder: 'NYC BC §28-116.2.1 (Preliminary); §BC 110.3 (Progress); §BC 110.5 (Final)',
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
        
        if (data.energyCodeDrawingsVerified) {
          narrative += `Energy code drawings verified: ${data.energyCodeDrawingsVerified}`;
          if (data.energyCodeDrawingsApprovedDate) {
            narrative += ` approved on ${data.energyCodeDrawingsApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.controlStructuralDrawings) {
          narrative += `Control & structural drawings: ${data.controlStructuralDrawings}`;
          if (data.controlStructuralDrawingsApprovedDate) {
            narrative += ` approved on ${data.controlStructuralDrawingsApprovedDate}`;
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
          id: 'signoffInspections',
          type: 'repeatableGroup',
          label: 'Signoff Types & Progress Documentation',
          description: 'Repeat this block for each required signoff. Increment Photo IDs sequentially.',
          addButtonText: 'Add Signoff',
          minItems: 1,
          maxItems: 10,
          autoExpand: true,
          fieldTemplate: [
            {
              id: 'signoffType',
              type: 'dropdown',
              label: 'Signoff Type',
              options: [
                'Preliminary Inspection',
                'Floor Signoff – Floor 1',
                'Floor Signoff – Floor 2',
                'Floor Signoff – Floor 3',
                'Floor Signoff – Floor 4',
                'Floor Signoff – Floor 5',
                'Floor Signoff – Floor [n]',
                'Final Inspection'
              ],
              required: true
            },
            {
              id: 'inspectionDate',
              type: 'date',
              label: 'Date',
              placeholder: '__/__/___',
              required: false
            },
            {
              id: 'inspectionScope',
              type: 'text',
              label: 'Scope',
              placeholder: 'excavation, subgrade prep / foundation, framing, MEP / envelope, controls, finishes / All progress & special inspections complete',
              required: false
            },
            {
              id: 'inspectionScope_photo',
              type: 'photo',
              label: 'Signoff Documentation',
              description: 'Document inspection scope and completion status'
            },
            {
              id: 'notes',
              type: 'text',
              label: 'Notes',
              placeholder: 'per BC 110.2.1 / Copy row for each floor / per BC 110.5',
              required: false
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.signoffInspections && data.signoffInspections.items && data.signoffInspections.items.length > 0) {
          data.signoffInspections.items.forEach((item, index) => {
            const itemData = item.data;
            
            if (itemData.signoffType) {
              narrative += `${itemData.signoffType}`;
              
              if (itemData.inspectionDate) {
                narrative += ` - Date: ${itemData.inspectionDate}`;
              }
              
              if (itemData.inspectionScope) {
                narrative += `; Scope: ${itemData.inspectionScope}`;
              }
              
              if (itemData.notes) {
                narrative += ` (${itemData.notes})`;
              }
              
              narrative += '. ';
            }
          });
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 4: DOCUMENTATION & SUBMISSION
    // ============================================
    {
      id: 'documentation',
      title: 'Documentation & Submission',
      icon: 'document-text',
      iconType: 'ion',
      fields: [
        {
          id: 'tr1FormStatus',
          type: 'text',
          label: 'TR1 Form – Sections 4A & 4B',
          placeholder: 'Completed, signed & sealed',
          required: false
        },
        {
          id: 'tr1FormStatus_photo',
          type: 'photo',
          label: 'Completed & Signed TR1 Form',
          description: 'Document completed TR1 form with signatures and seal'
        },
        {
          id: 'bisJobNumberLabel',
          type: 'text',
          label: 'BIS Job Number Label',
          placeholder: 'Affixed in designated location',
          required: false
        },
        {
          id: 'bisJobNumberLabel_photo',
          type: 'photo',
          label: 'BIS Label on TR1',
          description: 'Document BIS job number label placement'
        },
        {
          id: 'inspectorSignatureLicense',
          type: 'text',
          label: 'Inspector Signature & License',
          placeholder: 'Name: ___; License #: ___; Date signed',
          required: false
        },
        {
          id: 'inspectorSignatureLicense_photo',
          type: 'photo',
          label: 'Inspector Signature Detail',
          description: 'Document inspector signature and license information'
        },
        {
          id: 'tr1FilingConfirmation',
          type: 'text',
          label: 'TR1 Filing Confirmation (DOBNOW)',
          placeholder: 'Date filed: __/__/___; Reference #: ________',
          required: false
        },
        {
          id: 'tr1FilingConfirmation_photo',
          type: 'photo',
          label: 'TR1 Filing Confirmation Screenshot',
          description: 'Document DOBNOW filing confirmation'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.tr1FormStatus) {
          narrative += `TR1 Form – Sections 4A & 4B: ${data.tr1FormStatus}. `;
        }
        
        if (data.bisJobNumberLabel) {
          narrative += `BIS Job Number Label: ${data.bisJobNumberLabel}. `;
        }
        
        if (data.inspectorSignatureLicense) {
          narrative += `Inspector Signature & License: ${data.inspectorSignatureLicense}. `;
        }
        
        if (data.tr1FilingConfirmation) {
          narrative += `TR1 Filing Confirmation (DOBNOW): ${data.tr1FilingConfirmation}.`;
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
          placeholder: 'Rev.1',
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
    'inspectionScope_photo': 'TR1_1', // Will be dynamically numbered as TR1_1, TR1_2, TR1_3, TR1_4
    
    // Documentation & Submission photos
    'tr1FormStatus_photo': 'TR1_M1',
    'bisJobNumberLabel_photo': 'TR1_M2',
    'inspectorSignatureLicense_photo': 'TR1_M3',
    'tr1FilingConfirmation_photo': 'TR1_M4'
  }
};