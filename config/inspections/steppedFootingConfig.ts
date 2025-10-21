// config/inspections/steppedFootingConfig.ts

import { InspectionConfig } from './types';

export const steppedFootingConfig: InspectionConfig = {
  id: 'stepped-footing',
  title: 'Stepped Footing Inspection',
  subtitle: 'Concrete rebar placement - Stepped Footing',
  defaultInspectionItem: 'Concrete rebar placement - Stepped Footing',
  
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
          placeholder: 'Rebar installation / concrete placement - Stepped Footing',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Basement wall footing, Grid C7-C9 step zone',
          required: false
        },
        {
          id: 'layoutVerifiedDrawings',
          type: 'text',
          label: 'Layout verified per drawings',
          placeholder: 'FO-100.01, FO-100C.00, FO-404.00, FO-211.00 (Sections 3, 6, 9)',
          required: false
        },
        {
          id: 'layoutApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'shopDrawings',
          type: 'text',
          label: 'Shop drawings',
          placeholder: 'FO1, FO2, FO9 (Sections 3, 6, 9)',
          required: false
        },
        {
          id: 'shopDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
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
        
        if (data.layoutVerifiedDrawings) {
          narrative += `Layout verified per drawings ${data.layoutVerifiedDrawings}`;
          if (data.layoutApprovedDate) {
            narrative += ` approved on ${data.layoutApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.shopDrawings) {
          narrative += `Shop drawings ${data.shopDrawings}`;
          if (data.shopDrawingsApprovedDate) {
            narrative += ` approved on ${data.shopDrawingsApprovedDate}`;
          }
          narrative += '.';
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
          id: 'steppedFootingLocation',
          type: 'text',
          label: 'Inspection was performed verifying stepped footing reinforcement at ___',
          placeholder: '[Step Footing Location / Grid ID]',
          required: false
        },
        {
          id: 'steppedFootingLocation_photo',
          type: 'photo',
          label: 'ST_1 - General View - Stepped Footing Location',
          description: 'Document stepped footing location and grid identification'
        },
        {
          id: 'individualStepSizes',
          type: 'text',
          label: 'Individual step sizes verified: [Step 1] width ___", depth ___"; [Step 2] width ___", depth ___"',
          placeholder: '[Step Sizes]',
          required: false
        },
        {
          id: 'individualStepSizes_photo',
          type: 'photo',
          label: 'ST_2 - Step Sizes Verified',
          description: 'Verify and document individual step dimensions'
        },
        {
          id: 'longitudinalRebarConfiguration',
          type: 'text',
          label: 'Longitudinal rebar configuration: # ___ bars @ ___" O.C. (top & bottom of each step)',
          placeholder: '[Bar Size]; [Spacing]',
          required: false
        },
        {
          id: 'longitudinalRebarConfiguration_photo',
          type: 'photo',
          label: 'ST_3 - Longitudinal Rebar at Step Transitions',
          description: 'Document longitudinal reinforcement at step transitions'
        },
        {
          id: 'transverseRebarDowelTransitions',
          type: 'text',
          label: 'Transverse rebar and dowel transitions verified between steps: ___',
          placeholder: '[Transition Detail]',
          required: false
        },
        {
          id: 'transverseRebarDowelTransitions_photo',
          type: 'photo',
          label: 'ST_4 - Transverse Rebar & Dowel at Step Joint',
          description: 'Document transverse rebar and dowel connection details'
        },
        {
          id: 'hookLengthObserved',
          type: 'text',
          label: 'Hook length observed at ___"; spacing matches approved layout',
          placeholder: '[Hook Size]; [Bar Configuration]',
          required: false
        },
        {
          id: 'hookLengthObserved_photo',
          type: 'photo',
          label: 'ST_5 - Hook Length & Bar Layout',
          description: 'Verify hook lengths and bar configuration per drawings'
        },
        {
          id: 'concreteCoverVerified',
          type: 'text',
          label: 'Concrete cover verified: bottom ___"; lateral ___"; top ___"',
          placeholder: '[Bottom Cover]; [Side Cover]; [Top Cover]',
          required: false
        },
        {
          id: 'concreteCoverVerified_photo',
          type: 'photo',
          label: 'ST_6 - Concrete Cover - Bottom / Side / Top',
          description: 'Verify concrete cover dimensions on all sides'
        },
        {
          id: 'additionalSteppedFootings',
          type: 'textArea',
          label: 'Additional Stepped Footings (if applicable)',
          placeholder: 'Use this same layout to report additional stepped footings inspected. Label photo fields sequentially (e.g. photo_ST_7, photo_ST_8, etc.).',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.steppedFootingLocation) {
          narrative += `Inspection was performed verifying stepped footing reinforcement at ${data.steppedFootingLocation}. `;
        }
        
        if (data.individualStepSizes) {
          narrative += `Individual step sizes verified: ${data.individualStepSizes}. `;
        }
        
        if (data.longitudinalRebarConfiguration) {
          narrative += `Longitudinal rebar configuration: ${data.longitudinalRebarConfiguration} O.C. (top & bottom of each step). `;
        }
        
        if (data.transverseRebarDowelTransitions) {
          narrative += `Transverse rebar and dowel transitions verified between steps: ${data.transverseRebarDowelTransitions}. `;
        }
        
        if (data.hookLengthObserved) {
          narrative += `Hook length observed at ${data.hookLengthObserved}" with spacing matching approved layout. `;
        }
        
        if (data.concreteCoverVerified) {
          narrative += `Concrete cover verified: bottom ${data.concreteCoverVerified}", lateral ${data.concreteCoverVerified}", top ${data.concreteCoverVerified}". `;
        }
        
        if (data.additionalSteppedFootings) {
          narrative += `${data.additionalSteppedFootings}`;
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
          id: 'concreteStrengthMix',
          type: 'text',
          label: 'Concrete strength & mix',
          placeholder: '____ psi, (Normal / Lightweight / High Strength / Specialty)',
          required: false
        },
        {
          id: 'concreteStrengthMix_photo',
          type: 'photo',
          label: 'ST_M1 - Concrete Delivery - Mix Type',
          description: 'Document concrete mix specifications and delivery'
        },
        {
          id: 'slumpTestPerformed',
          type: 'text',
          label: 'Slump test performed',
          placeholder: '___" recorded @ delivery',
          required: false
        },
        {
          id: 'slumpTestPerformed_photo',
          type: 'photo',
          label: 'ST_M2 - Slump Test Verification',
          description: 'Document slump test measurement and results'
        },
        {
          id: 'concreteTemperatureMeasured',
          type: 'text',
          label: 'Concrete temperature measured',
          placeholder: '___°F',
          required: false
        },
        {
          id: 'concreteTemperatureMeasured_photo',
          type: 'photo',
          label: 'ST_M3 - Concrete Temperature Reading',
          description: 'Record concrete temperature at time of placement'
        },
        {
          id: 'cylindricalSamplesTaken',
          type: 'text',
          label: 'Cylindrical samples taken',
          placeholder: '(Thermo-curing box / Field curing / Lab method)',
          required: false
        },
        {
          id: 'cylindricalSamplesTaken_photo',
          type: 'photo',
          label: 'ST_M4 - Cylindrical Sample & Curing Method',
          description: 'Document sampling process and curing method'
        },
        {
          id: 'vibrationMethodUsed',
          type: 'text',
          label: 'Vibration method used',
          placeholder: '(Internal / External / Pencil / Immersion)',
          required: false
        },
        {
          id: 'vibrationMethodUsed_photo',
          type: 'photo',
          label: 'ST_M5 - Vibration Method Observed',
          description: 'Document vibration method used during concrete placement'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.concreteStrengthMix) {
          narrative += `Concrete strength & mix: ${data.concreteStrengthMix}. `;
        }
        
        if (data.slumpTestPerformed || data.concreteTemperatureMeasured || data.cylindricalSamplesTaken) {
          narrative += `Field testing and sampling performed by a certified lab technician per applicable ASTM standards; test results were within acceptable values. `;
          
          if (data.slumpTestPerformed) {
            narrative += `Slump test performed: ${data.slumpTestPerformed}" recorded @ delivery. `;
          }
          
          if (data.concreteTemperatureMeasured) {
            narrative += `Concrete temperature measured: ${data.concreteTemperatureMeasured}°F. `;
          }
          
          if (data.cylindricalSamplesTaken) {
            narrative += `Cylindrical samples taken: ${data.cylindricalSamplesTaken}. `;
          }
        }
        
        if (data.vibrationMethodUsed) {
          narrative += `Vibration method used: ${data.vibrationMethodUsed}.`;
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
    'steppedFootingLocation_photo': 'ST_1',
    'individualStepSizes_photo': 'ST_2',
    'longitudinalRebarConfiguration_photo': 'ST_3',
    'transverseRebarDowelTransitions_photo': 'ST_4',
    'hookLengthObserved_photo': 'ST_5',
    'concreteCoverVerified_photo': 'ST_6',
    
    // Materials & Testing photos
    'concreteStrengthMix_photo': 'ST_M1',
    'slumpTestPerformed_photo': 'ST_M2',
    'concreteTemperatureMeasured_photo': 'ST_M3',
    'cylindricalSamplesTaken_photo': 'ST_M4',
    'vibrationMethodUsed_photo': 'ST_M5'
  }
};