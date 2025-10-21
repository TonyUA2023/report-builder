// config/inspections/masonryCmuSystemsConfig.ts

import { InspectionConfig } from './types';

export const masonryCmuSystemsConfig: InspectionConfig = {
  id: 'masonry-cmu-systems',
  title: 'Masonry/CMU Systems Inspection',
  subtitle: 'Special Inspection - Masonry Construction',
  defaultInspectionItem: 'Masonry/CMU Systems',
  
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
          placeholder: 'CMU unit installation, joint reinforcement, grout & dowel anchors',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'West Wing – Floors 1-9, North Elevation',
          required: false
        },
        {
          id: 'drawingsVerified',
          type: 'text',
          label: 'Drawings verified',
          placeholder: 'FO-100.01, FO-100C.00, FO-404.00, FO-211.00 (Sections 3, 6, 9)',
          required: false
        },
        {
          id: 'drawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'shopDrawings',
          type: 'text',
          label: 'Shop drawings',
          placeholder: 'FO1; FO2; FO9 (Sections 3, 6, 9)',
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
        
        if (data.drawingsVerified) {
          narrative += `Drawings verified: ${data.drawingsVerified}`;
          if (data.drawingsApprovedDate) {
            narrative += ` approved on ${data.drawingsApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.shopDrawings) {
          narrative += `Shop drawings: ${data.shopDrawings}`;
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
          id: 'generalWallView',
          type: 'text',
          label: 'General wall view',
          placeholder: 'Overall CMU wall, formwork, scaffolding',
          required: false
        },
        {
          id: 'generalWallView_photo',
          type: 'photo',
          label: 'MSY_1 - CMU wall reinforcement overview',
          description: 'Document general view of CMU wall showing overall construction'
        },
        {
          id: 'cmuUnitType',
          type: 'text',
          label: 'CMU Unit Type',
          placeholder: '8"×8"×16" standard; 4"×8"×16" split-face',
          required: false
        },
        {
          id: 'cmuUnitType_photo',
          type: 'photo',
          label: 'MSY_2 - CMU unit type & tag',
          description: 'Document CMU unit type and identification tag'
        },
        {
          id: 'wallThickness',
          type: 'text',
          label: 'Wall Thickness',
          placeholder: '___"',
          required: false
        },
        {
          id: 'wallThickness_photo',
          type: 'photo',
          label: 'MSY_3 - Wall thickness cross-section with ruler',
          description: 'Document wall thickness measurement with ruler verification'
        },
        {
          id: 'mortarTypeBatch',
          type: 'text',
          label: 'Mortar Type & Batch',
          placeholder: 'Type M/S/N; e.g. Type S, batch #12345',
          required: false
        },
        {
          id: 'mortarTypeBatch_photo',
          type: 'photo',
          label: 'MSY_4 - Mortar application (Type M/S/N & mixer)',
          description: 'Document mortar type and batch application process'
        },
        {
          id: 'jointReinforcement',
          type: 'text',
          label: 'Joint Reinforcement',
          placeholder: '#9 GA "TEE" @ 16" O.C. every two courses',
          required: false
        },
        {
          id: 'jointReinforcement_photo',
          type: 'photo',
          label: 'MSY_5 - Horizontal joint reinforcement detail',
          description: 'Document horizontal joint reinforcement installation and spacing'
        },
        {
          id: 'groutPlacement',
          type: 'text',
          label: 'Grout Placement',
          placeholder: 'Pre-packaged, 2,500 psi; all cells & bond beam',
          required: false
        },
        {
          id: 'groutPlacement_photo',
          type: 'photo',
          label: 'MSY_6 - Grout pour in cells & bond beam',
          description: 'Document grout placement in cells and bond beam areas'
        },
        {
          id: 'bondBeamLintelDetails',
          type: 'text',
          label: 'Bond Beam / Lintel Details',
          placeholder: '8" bond beam w/ #5 rebar @ 16" O.C.',
          required: false
        },
        {
          id: 'bondBeamLintelDetails_photo',
          type: 'photo',
          label: 'MSY_7 - Bond beam reinforcement layout',
          description: 'Document bond beam and lintel reinforcement layout'
        },
        {
          id: 'dowelAnchors',
          type: 'text',
          label: 'Dowel Anchors',
          placeholder: '#4 rebars @ 32" O.C.; epoxy Hilti HIT-HY 200-R V3; 6" embed',
          required: false
        },
        {
          id: 'dowelAnchors_photo',
          type: 'photo',
          label: 'MSY_8 - Epoxy dowel anchor template',
          description: 'Document dowel anchor installation and template positioning'
        },
        {
          id: 'controlJoints',
          type: 'text',
          label: 'Control Joints',
          placeholder: 'Saw-cut every 16\'; filled w/ sealant',
          required: false
        },
        {
          id: 'controlJoints_photo',
          type: 'photo',
          label: 'MSY_9 - Control joint saw-cut & sealant',
          description: 'Document control joint saw-cutting and sealant application'
        },
        {
          id: 'cleaningPrep',
          type: 'text',
          label: 'Cleaning/Prep',
          placeholder: 'Wire-brush & compressed-air pre-install',
          required: false
        },
        {
          id: 'cleaningPrep_photo',
          type: 'photo',
          label: 'MSY_10 - Pre-installation cleaning',
          description: 'Document pre-installation cleaning and preparation process'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.generalWallView) {
          narrative += `General wall view: ${data.generalWallView}. `;
        }
        
        if (data.cmuUnitType) {
          narrative += `CMU Unit Type: ${data.cmuUnitType}. `;
        }
        
        if (data.wallThickness) {
          narrative += `Wall Thickness: ${data.wallThickness}". `;
        }
        
        if (data.mortarTypeBatch) {
          narrative += `Mortar Type & Batch: ${data.mortarTypeBatch}. `;
        }
        
        if (data.jointReinforcement) {
          narrative += `Joint Reinforcement: ${data.jointReinforcement}. `;
        }
        
        if (data.groutPlacement) {
          narrative += `Grout Placement: ${data.groutPlacement}. `;
        }
        
        if (data.bondBeamLintelDetails) {
          narrative += `Bond Beam / Lintel Details: ${data.bondBeamLintelDetails}. `;
        }
        
        if (data.dowelAnchors) {
          narrative += `Dowel Anchors: ${data.dowelAnchors}. `;
        }
        
        if (data.controlJoints) {
          narrative += `Control Joints: ${data.controlJoints}. `;
        }
        
        if (data.cleaningPrep) {
          narrative += `Cleaning/Prep: ${data.cleaningPrep}.`;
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
          id: 'cmuUnitsDelivered',
          type: 'text',
          label: 'CMU Units Delivered',
          placeholder: 'Brixen 8"×8"×16" – 500 units on pallet',
          required: false
        },
        {
          id: 'cmuUnitsDelivered_photo',
          type: 'photo',
          label: 'MSY_M1 - CMU delivery ticket (manufacturer, quantity, batch)',
          description: 'Document CMU unit delivery including manufacturer, quantity and batch information'
        },
        {
          id: 'mortarMix',
          type: 'text',
          label: 'Mortar Mix',
          placeholder: 'Type S – Lehigh Heidelberg; batch #98765',
          required: false
        },
        {
          id: 'mortarMix_photo',
          type: 'photo',
          label: 'MSY_M2 - Mortar batch ticket (front & back)',
          description: 'Document mortar mix batch ticket showing front and back information'
        },
        {
          id: 'groutSamplesTaken',
          type: 'text',
          label: 'Grout Samples Taken',
          placeholder: '2 cylinders – thermocured field box',
          required: false
        },
        {
          id: 'groutSamplesTaken_photo',
          type: 'photo',
          label: 'MSY_M3 - Grout cylinders & tags (thermocured box)',
          description: 'Document grout sample cylinders and tags in thermocured field box'
        },
        {
          id: 'mortarGroutTemperature',
          type: 'text',
          label: 'Mortar/Grout Temperature',
          placeholder: '65°F at placement',
          required: false
        },
        {
          id: 'mortarGroutTemperature_photo',
          type: 'photo',
          label: 'MSY_M4 - Slump test & mortar/grout temperature',
          description: 'Document slump test and mortar/grout temperature measurement'
        },
        {
          id: 'reinforcementVerified',
          type: 'text',
          label: 'Reinforcement Verified',
          placeholder: '#9 GAT-tees & #4 dowels @ specified spacing',
          required: false
        },
        {
          id: 'reinforcementVerified_photo',
          type: 'photo',
          label: 'MSY_M5 - Rebar/dowel layout verification',
          description: 'Document reinforcement and dowel layout verification'
        },
        {
          id: 'consolidationMethod',
          type: 'text',
          label: 'Consolidation Method',
          placeholder: 'Rodding & mechanical vibration',
          required: false
        },
        {
          id: 'consolidationMethod_photo',
          type: 'photo',
          label: 'MSY_M6 - Grout consolidation (vibrator in use)',
          description: 'Document grout consolidation method showing vibrator in use'
        },
        {
          id: 'waterQuality',
          type: 'text',
          label: 'Water Quality',
          placeholder: 'Potable; pH 7.5',
          required: false
        },
        {
          id: 'waterQuality_photo',
          type: 'photo',
          label: 'MSY_M7 - Water quality test kit reading',
          description: 'Document water quality test kit reading and verification'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.cmuUnitsDelivered || data.mortarMix) {
          narrative += 'Field testing and quality control performed per applicable standards. ';
          
          if (data.cmuUnitsDelivered) {
            narrative += `CMU Units Delivered: ${data.cmuUnitsDelivered}. `;
          }
          
          if (data.mortarMix) {
            narrative += `Mortar Mix: ${data.mortarMix}. `;
          }
        }
        
        if (data.groutSamplesTaken) {
          narrative += `Grout Samples Taken: ${data.groutSamplesTaken}. `;
        }
        
        if (data.mortarGroutTemperature) {
          narrative += `Mortar/Grout Temperature: ${data.mortarGroutTemperature}. `;
        }
        
        if (data.reinforcementVerified) {
          narrative += `Reinforcement Verified: ${data.reinforcementVerified}. `;
        }
        
        if (data.consolidationMethod) {
          narrative += `Consolidation Method: ${data.consolidationMethod}. `;
        }
        
        if (data.waterQuality) {
          narrative += `Water Quality: ${data.waterQuality}.`;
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
    'generalWallView_photo': 'MSY_1',
    'cmuUnitType_photo': 'MSY_2',
    'wallThickness_photo': 'MSY_3',
    'mortarTypeBatch_photo': 'MSY_4',
    'jointReinforcement_photo': 'MSY_5',
    'groutPlacement_photo': 'MSY_6',
    'bondBeamLintelDetails_photo': 'MSY_7',
    'dowelAnchors_photo': 'MSY_8',
    'controlJoints_photo': 'MSY_9',
    'cleaningPrep_photo': 'MSY_10',
    
    // Materials & Testing photos
    'cmuUnitsDelivered_photo': 'MSY_M1',
    'mortarMix_photo': 'MSY_M2',
    'groutSamplesTaken_photo': 'MSY_M3',
    'mortarGroutTemperature_photo': 'MSY_M4',
    'reinforcementVerified_photo': 'MSY_M5',
    'consolidationMethod_photo': 'MSY_M6',
    'waterQuality_photo': 'MSY_M7'
  }
};