// config/inspections/stripFootingConfig.ts

import { InspectionConfig } from './types';

export const stripFootingConfig: InspectionConfig = {
  id: 'strip-footing',
  title: 'Strip Footing Inspection',
  subtitle: 'Concrete rebar placement - Strip Footing (Wall Footing)',
  defaultInspectionItem: 'Concrete rebar placement - Strip Footing',
  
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
          placeholder: 'Rebar installation / concrete placement - Strip Footing',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Wall footing @ Grid C-D, Basement Level',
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
          id: 'stripFootingLocationGrid',
          type: 'text',
          label: 'Inspection was performed verifying wall footing reinforcement at ___',
          placeholder: '[Strip Footing Location / Grid ID]',
          required: false
        },
        {
          id: 'stripFootingLocationGrid_photo',
          type: 'photo',
          label: 'SF_1 - General View - Wall Footing @ Grid',
          description: 'Document strip footing location and grid identification'
        },
        {
          id: 'footingSize',
          type: 'text',
          label: 'Footing size verified: width ___, depth ___',
          placeholder: '[Width], [Depth]',
          required: false
        },
        {
          id: 'footingSize_photo',
          type: 'photo',
          label: 'SF_2 - Footing Width & Depth Confirmation',
          description: 'Verify and document footing dimensions'
        },
        {
          id: 'longitudinalBars',
          type: 'text',
          label: 'Rebar observed - longitudinal bars: # ___ @ ___ O.C. (top & bottom)',
          placeholder: '[Longitudinal Bar]; [Spacing]',
          required: false
        },
        {
          id: 'longitudinalBars_photo',
          type: 'photo',
          label: 'SF_3 - Longitudinal Rebar Verification',
          description: 'Document longitudinal reinforcement bar size and spacing'
        },
        {
          id: 'transverseBars',
          type: 'text',
          label: 'Rebar observed - transverse bars: # ___ @ ___ O.C. (top & bottom)',
          placeholder: '[Transverse Bar]; [Spacing]',
          required: false
        },
        {
          id: 'transverseBars_photo',
          type: 'photo',
          label: 'SF_4 - Transverse Rebar Verification',
          description: 'Document transverse reinforcement bar size and spacing'
        },
        {
          id: 'hookLengthObserved',
          type: 'text',
          label: 'Hook length verified at ___"; bar layout matches drawings',
          placeholder: '[Hook Size]; [Bar Configuration]',
          required: false
        },
        {
          id: 'hookLengthObserved_photo',
          type: 'photo',
          label: 'SF_5 - Hook Length & Bar Configuration',
          description: 'Verify hook lengths and bar layout per drawings'
        },
        {
          id: 'concreteCoverVerified',
          type: 'text',
          label: 'Concrete cover verified: bottom ___", lateral ___", top ___"',
          placeholder: '[Bottom Cover]; [Side Cover]; [Top Cover]',
          required: false
        },
        {
          id: 'concreteCoverVerified_photo',
          type: 'photo',
          label: 'SF_6 - Concrete Cover - Bottom / Side / Top',
          description: 'Verify concrete cover dimensions on all sides'
        },
        {
          id: 'additionalStripFootings',
          type: 'textArea',
          label: 'Additional Strip Footings (if applicable)',
          placeholder: 'Use same logic above to report multiple footings in same inspection. New photo fields continue as photo_SF_7, photo_SF_8, etc.',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.stripFootingLocationGrid) {
          narrative += `Inspection was performed verifying wall footing reinforcement at ${data.stripFootingLocationGrid}. `;
        }
        
        if (data.footingSize) {
          narrative += `Footing size verified: width ${data.footingSize}, depth ${data.footingSize}. `;
        }
        
        if (data.longitudinalBars) {
          narrative += `Longitudinal reinforcement observed: ${data.longitudinalBars} O.C. (top & bottom). `;
        }
        
        if (data.transverseBars) {
          narrative += `Transverse reinforcement observed: ${data.transverseBars} O.C. (top & bottom). `;
        }
        
        if (data.hookLengthObserved) {
          narrative += `Hook length verified at ${data.hookLengthObserved}" with bar layout matching drawings. `;
        }
        
        if (data.concreteCoverVerified) {
          narrative += `Concrete cover verified: bottom ${data.concreteCoverVerified}", lateral ${data.concreteCoverVerified}", top ${data.concreteCoverVerified}". `;
        }
        
        if (data.additionalStripFootings) {
          narrative += `${data.additionalStripFootings}`;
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
          label: 'SF_M1 - Concrete Delivery - Mix Type',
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
          label: 'SF_M2 - Slump Test Verification',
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
          label: 'SF_M3 - Concrete Temperature Reading',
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
          label: 'SF_M4 - Cylindrical Sample & Curing Method',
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
          label: 'SF_M5 - Vibration Method Observed',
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
    'stripFootingLocationGrid_photo': 'SF_1',
    'footingSize_photo': 'SF_2',
    'longitudinalBars_photo': 'SF_3',
    'transverseBars_photo': 'SF_4',
    'hookLengthObserved_photo': 'SF_5',
    'concreteCoverVerified_photo': 'SF_6',
    
    // Materials & Testing photos
    'concreteStrengthMix_photo': 'SF_M1',
    'slumpTestPerformed_photo': 'SF_M2',
    'concreteTemperatureMeasured_photo': 'SF_M3',
    'cylindricalSamplesTaken_photo': 'SF_M4',
    'vibrationMethodUsed_photo': 'SF_M5'
  }
};