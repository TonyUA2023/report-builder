// config/inspections/slopedFootingConfig.ts

import { InspectionConfig } from './types';

export const slopedFootingConfig: InspectionConfig = {
  id: 'sloped-footing',
  title: 'Sloped Footing Inspection',
  subtitle: 'Concrete rebar placement - Sloped Footing',
  defaultInspectionItem: 'Concrete rebar placement - Sloped Footing',
  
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
          placeholder: 'Rebar installation / concrete placement - Sloped Footing',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Sloped footing between Grids E-G, Level 1',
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
          id: 'slopedFootingLocation',
          type: 'text',
          label: 'Inspection was performed verifying sloped footing placement at ___',
          placeholder: '[Sloped Footing Location / Grid ID]',
          required: false
        },
        {
          id: 'slopedFootingLocation_photo',
          type: 'photo',
          label: 'SLF_1 - Overall Sloped Footing Location',
          description: 'Document sloped footing location and grid identification'
        },
        {
          id: 'footingDimensions',
          type: 'text',
          label: 'Footing dimensions: top depth ___", bottom depth ___", width ___", length ___"',
          placeholder: '[Top Depth]; [Bottom Depth]; [Width]; [Length]',
          required: false
        },
        {
          id: 'footingDimensions_photo',
          type: 'photo',
          label: 'SLF_2 - Footing Top & Bottom Depth, Width & Length',
          description: 'Verify and document footing dimensions with slope'
        },
        {
          id: 'slopeAngleVerified',
          type: 'text',
          label: 'Slope angle verified: ___° (rise:run = ___:___)',
          placeholder: '[Slope Angle]; [Rise]; [Run]',
          required: false
        },
        {
          id: 'slopeAngleVerified_photo',
          type: 'photo',
          label: 'SLF_3 - Slope Angle & Rise:Run Verification',
          description: 'Document slope angle and rise/run ratio measurement'
        },
        {
          id: 'longitudinalRebarParallel',
          type: 'text',
          label: 'Longitudinal rebar: # ___ @ ___" O.C. (parallel to slope)',
          placeholder: '[Bar Size]; [Spacing]',
          required: false
        },
        {
          id: 'longitudinalRebarParallel_photo',
          type: 'photo',
          label: 'SLF_4 - Longitudinal Rebar on Slope',
          description: 'Document longitudinal reinforcement parallel to slope'
        },
        {
          id: 'transverseRebarPerpendicular',
          type: 'text',
          label: 'Transverse rebar: # ___ @ ___" O.C. (perpendicular to slope)',
          placeholder: '[Bar Size]; [Spacing]',
          required: false
        },
        {
          id: 'transverseRebarPerpendicular_photo',
          type: 'photo',
          label: 'SLF_5 - Transverse Rebar on Slope',
          description: 'Document transverse reinforcement perpendicular to slope'
        },
        {
          id: 'hookLengthObserved',
          type: 'text',
          label: 'Hook length observed: ___"; dowels anchored at top & bottom',
          placeholder: '[Hook Size]; [Dowel Spec]',
          required: false
        },
        {
          id: 'hookLengthObserved_photo',
          type: 'photo',
          label: 'SLF_6 - Rebar Hook & Dowel Detail',
          description: 'Verify hook lengths and dowel anchorage details'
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
          label: 'SLF_7 - Concrete Cover - Bottom / Side / Top',
          description: 'Verify concrete cover dimensions on all sides'
        },
        {
          id: 'additionalSlopedFootings',
          type: 'textArea',
          label: 'Additional Sloped Footings (if applicable)',
          placeholder: 'Repeat the same fields above for each additional footing; continue photo labels as photo_SLF_8, photo_SLF_9, etc.',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.slopedFootingLocation) {
          narrative += `Inspection was performed verifying sloped footing placement at ${data.slopedFootingLocation}. `;
        }
        
        if (data.footingDimensions) {
          narrative += `Footing dimensions: top depth ${data.footingDimensions}, bottom depth ${data.footingDimensions}, width ${data.footingDimensions}, length ${data.footingDimensions}. `;
        }
        
        if (data.slopeAngleVerified) {
          narrative += `Slope angle verified: ${data.slopeAngleVerified}° (rise:run = ${data.slopeAngleVerified}). `;
        }
        
        if (data.longitudinalRebarParallel) {
          narrative += `Longitudinal rebar: ${data.longitudinalRebarParallel} O.C. (parallel to slope). `;
        }
        
        if (data.transverseRebarPerpendicular) {
          narrative += `Transverse rebar: ${data.transverseRebarPerpendicular} O.C. (perpendicular to slope). `;
        }
        
        if (data.hookLengthObserved) {
          narrative += `Hook length observed: ${data.hookLengthObserved}" with dowels anchored at top & bottom. `;
        }
        
        if (data.concreteCoverVerified) {
          narrative += `Concrete cover verified: bottom ${data.concreteCoverVerified}", lateral ${data.concreteCoverVerified}", top ${data.concreteCoverVerified}". `;
        }
        
        if (data.additionalSlopedFootings) {
          narrative += `${data.additionalSlopedFootings}`;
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
          label: 'SLF_M1 - Concrete Delivery - Mix Type',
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
          label: 'SLF_M2 - Slump Test Verification',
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
          label: 'SLF_M3 - Concrete Temperature Reading',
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
          label: 'SLF_M4 - Cylindrical Sample & Curing Method',
          description: 'Document sampling process and curing method'
        },
        {
          id: 'slopeMeasurementDevice',
          type: 'text',
          label: 'Slope measurement device used',
          placeholder: '(Digital inclinometer / Bubble level)',
          required: false
        },
        {
          id: 'slopeMeasurementDevice_photo',
          type: 'photo',
          label: 'SLF_M5 - Slope Measurement Device',
          description: 'Document slope measurement device and method'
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
          label: 'SLF_M6 - Vibration Method Observed',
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
        
        if (data.slopeMeasurementDevice) {
          narrative += `Slope measurement device used: ${data.slopeMeasurementDevice}. `;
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
    'slopedFootingLocation_photo': 'SLF_1',
    'footingDimensions_photo': 'SLF_2',
    'slopeAngleVerified_photo': 'SLF_3',
    'longitudinalRebarParallel_photo': 'SLF_4',
    'transverseRebarPerpendicular_photo': 'SLF_5',
    'hookLengthObserved_photo': 'SLF_6',
    'concreteCoverVerified_photo': 'SLF_7',
    
    // Materials & Testing photos
    'concreteStrengthMix_photo': 'SLF_M1',
    'slumpTestPerformed_photo': 'SLF_M2',
    'concreteTemperatureMeasured_photo': 'SLF_M3',
    'cylindricalSamplesTaken_photo': 'SLF_M4',
    'slopeMeasurementDevice_photo': 'SLF_M5',
    'vibrationMethodUsed_photo': 'SLF_M6'
  }
};