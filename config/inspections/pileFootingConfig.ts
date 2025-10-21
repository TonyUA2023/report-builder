// config/inspections/pileFootingConfig.ts

import { InspectionConfig } from './types';

export const pileFootingConfig: InspectionConfig = {
  id: 'pile-footing',
  title: 'Pile Footing Inspection',
  subtitle: 'Concrete rebar placement - Pile Footing',
  defaultInspectionItem: 'Concrete rebar placement - Pile Footing',
  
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
          placeholder: 'Rebar cage installation / concrete placement - Pile Footing',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Pile Group A @ Grid E-G (Drilled CFA Piles)',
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
          placeholder: 'FO1, FO2, FO9 (Pile Schedule & Details)',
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
          id: 'pileCagePlacement',
          type: 'text',
          label: 'Inspection was performed verifying pile cage placed at ___',
          placeholder: '[Pile Location / ID]',
          required: false
        },
        {
          id: 'pileCagePlacement_photo',
          type: 'photo',
          label: 'PF_1 - Pile Cage Placement Location',
          description: 'Document pile cage placement location and identification'
        },
        {
          id: 'pileType',
          type: 'text',
          label: 'Pile type: (Drilled CFA / Bored / Driven), diameter ___", length ___"',
          placeholder: '[Pile Type]; [Diameter]; [Length]',
          required: false
        },
        {
          id: 'pileType_photo',
          type: 'photo',
          label: 'PF_2 - Pile Type, Diameter & Length',
          description: 'Document pile type, diameter and length specifications'
        },
        {
          id: 'reinforcementCage',
          type: 'text',
          label: 'Reinforcement cage: longitudinal bars # ___ @ ___" O.C.',
          placeholder: '[Longitudinal Bar]; [Tie Bar]; [Tie Spacing]',
          required: false
        },
        {
          id: 'reinforcementCage_photo',
          type: 'photo',
          label: 'PF_3 - Reinforcement Cage - Bar & Tie Details',
          description: 'Document reinforcement cage configuration and spacing'
        },
        {
          id: 'spliceLocationCoupler',
          type: 'text',
          label: 'Splice location and coupler verified at ___"; dowel protrusion ___" above pile top',
          placeholder: '[Splice Elevation]; [Coupler Type]; [Protrusion]',
          required: false
        },
        {
          id: 'spliceLocationCoupler_photo',
          type: 'photo',
          label: 'PF_4 - Splice & Coupler Detail',
          description: 'Document splice location, coupler type and dowel protrusion'
        },
        {
          id: 'pileTipEmbedment',
          type: 'text',
          label: 'Pile tip embedment: ___" into bearing stratum (rock / dense sand)',
          placeholder: '[Embedment Depth]; [Strata Type]',
          required: false
        },
        {
          id: 'pileTipEmbedment_photo',
          type: 'photo',
          label: 'PF_5 - Pile Tip Embedment into Strata',
          description: 'Document pile tip embedment into bearing stratum'
        },
        {
          id: 'pileCapRebarCages',
          type: 'text',
          label: 'Pile cap rebar cages tied and located per plan: size # ___ @ ___" O.C.',
          placeholder: '[Cap Rebar Size]; [Spacing]',
          required: false
        },
        {
          id: 'pileCapRebarCages_photo',
          type: 'photo',
          label: 'PF_6 - Pile Cap Rebar Configuration',
          description: 'Document pile cap rebar cage configuration and placement'
        },
        {
          id: 'additionalPileFootings',
          type: 'textArea',
          label: 'Additional Pile Footings (if applicable)',
          placeholder: 'Repeat the same fields above for each pile; continue photo labels as photo_PF_7, photo_PF_8, etc.',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.pileCagePlacement) {
          narrative += `Inspection was performed verifying pile cage placed at ${data.pileCagePlacement}. `;
        }
        
        if (data.pileType) {
          narrative += `Pile type: ${data.pileType}, diameter ${data.pileType}, length ${data.pileType}. `;
        }
        
        if (data.reinforcementCage) {
          narrative += `Reinforcement cage: longitudinal bars ${data.reinforcementCage} O.C. `;
        }
        
        if (data.spliceLocationCoupler) {
          narrative += `Splice location and coupler verified at ${data.spliceLocationCoupler}" with dowel protrusion ${data.spliceLocationCoupler}" above pile top. `;
        }
        
        if (data.pileTipEmbedment) {
          narrative += `Pile tip embedment: ${data.pileTipEmbedment}" into bearing stratum (${data.pileTipEmbedment}). `;
        }
        
        if (data.pileCapRebarCages) {
          narrative += `Pile cap rebar cages tied and located per plan: size ${data.pileCapRebarCages} O.C. `;
        }
        
        if (data.additionalPileFootings) {
          narrative += `${data.additionalPileFootings}`;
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
          label: 'PF_M1 - Concrete Delivery - Mix Type',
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
          label: 'PF_M2 - Slump Test Verification',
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
          label: 'PF_M3 - Concrete Temperature Reading',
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
          label: 'PF_M4 - Cylindrical Sample & Curing Method',
          description: 'Document sampling process and curing method'
        },
        {
          id: 'placementMethod',
          type: 'text',
          label: 'Placement method',
          placeholder: '(Tremie / Pumped / Bucket)',
          required: false
        },
        {
          id: 'placementMethod_photo',
          type: 'photo',
          label: 'PF_M5 - Concrete Placement Method',
          description: 'Document concrete placement method for pile installation'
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
        
        if (data.placementMethod) {
          narrative += `Placement method: ${data.placementMethod}.`;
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
    'pileCagePlacement_photo': 'PF_1',
    'pileType_photo': 'PF_2',
    'reinforcementCage_photo': 'PF_3',
    'spliceLocationCoupler_photo': 'PF_4',
    'pileTipEmbedment_photo': 'PF_5',
    'pileCapRebarCages_photo': 'PF_6',
    
    // Materials & Testing photos
    'concreteStrengthMix_photo': 'PF_M1',
    'slumpTestPerformed_photo': 'PF_M2',
    'concreteTemperatureMeasured_photo': 'PF_M3',
    'cylindricalSamplesTaken_photo': 'PF_M4',
    'placementMethod_photo': 'PF_M5'
  }
};