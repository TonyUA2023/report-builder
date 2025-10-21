// config/inspections/shearWallsConfig.ts

import { InspectionConfig } from './types';

export const shearWallsConfig: InspectionConfig = {
  id: 'shear-walls',
  title: 'Shear Walls Inspection',
  subtitle: 'Special Inspection - Reinforced Concrete Placement',
  defaultInspectionItem: 'Shear Walls',
  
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
          placeholder: 'Formwork, reinforcement, embeds, concrete placement, finishing & curing',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Shear Walls SW-1 through SW-6 at Levels 1-3',
          required: false
        },
        {
          id: 'drawingsVerified',
          type: 'text',
          label: 'Drawings verified',
          placeholder: 'FO-107.00 (Wall Layout); FO-207.00 (Rebar Schedules)',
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
          placeholder: 'SW-Sub001 (Formwork); SW-Sub002 (Rebar & Anchors)',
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
          placeholder: 'ACI 318; ASTM A615; ASTM C94',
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
          id: 'wallThicknessHeight',
          type: 'text',
          label: 'Wall thickness & height',
          placeholder: '8" thick; height 12\'',
          required: false
        },
        {
          id: 'wallThicknessHeight_photo',
          type: 'photo',
          label: 'SW_1 - Shear Wall SW-1 Cross-Section & Thickness',
          description: 'Document wall thickness and height verification'
        },
        {
          id: 'formworkTypeBracing',
          type: 'text',
          label: 'Formwork type & bracing',
          placeholder: 'Steel panels; wales 3×8×½" @ 24" O.C.; diagonal shores',
          required: false
        },
        {
          id: 'formworkTypeBracing_photo',
          type: 'photo',
          label: 'SW_2 - Formwork & Bracing Detail',
          description: 'Document formwork type and bracing configuration'
        },
        {
          id: 'verticalReinforcement',
          type: 'text',
          label: 'Vertical reinforcement',
          placeholder: '#8 bars @ 12" O.C.; 4-leg boundary cages',
          required: false
        },
        {
          id: 'verticalReinforcement_photo',
          type: 'photo',
          label: 'SW_3 - Vertical Rebar Layout in Boundary Element',
          description: 'Document vertical reinforcement placement in boundary elements'
        },
        {
          id: 'horizontalReinforcement',
          type: 'text',
          label: 'Horizontal reinforcement',
          placeholder: '#5 bars @ 6" O.C. continuous',
          required: false
        },
        {
          id: 'horizontalReinforcement_photo',
          type: 'photo',
          label: 'SW_4 - Horizontal Rebar Spacing',
          description: 'Document horizontal reinforcement spacing and placement'
        },
        {
          id: 'rebarSpliceDevelopmentLength',
          type: 'text',
          label: 'Rebar splice/development length',
          placeholder: '40 bar-diameter per FO-207.00',
          required: false
        },
        {
          id: 'rebarSpliceDevelopmentLength_photo',
          type: 'photo',
          label: 'SW_5 - Rebar Splice/Development Length',
          description: 'Document rebar splice and development length verification'
        },
        {
          id: 'embedPlatesBlockOuts',
          type: 'text',
          label: 'Embed plates & block-outs',
          placeholder: '6"×6"×½" plates; sleeves per SW-Sub002',
          required: false
        },
        {
          id: 'embedPlatesBlockOuts_photo',
          type: 'photo',
          label: 'SW_6 - Embed Plate & Sleeve Position',
          description: 'Document embed plates and sleeve positions'
        },
        {
          id: 'controlJointInserts',
          type: 'text',
          label: 'Control joint inserts',
          placeholder: 'PVC waterstop @ 20\' O.C.; cover ¾"',
          required: false
        },
        {
          id: 'controlJointInserts_photo',
          type: 'photo',
          label: 'SW_7 - Control Joint Insert Installation',
          description: 'Document control joint insert installation and coverage'
        },
        {
          id: 'concreteMixSlump',
          type: 'text',
          label: 'Concrete mix & slump',
          placeholder: '5,000 psi; Slump 3" ± 1"',
          required: false
        },
        {
          id: 'concreteMixSlump_photo',
          type: 'photo',
          label: 'SW_8 - Concrete Slump & Mix Ticket',
          description: 'Document concrete mix and slump test results'
        },
        {
          id: 'placementConsolidation',
          type: 'text',
          label: 'Placement & consolidation',
          placeholder: 'Pumped; internal vibrator at 2 ft intervals',
          required: false
        },
        {
          id: 'placementConsolidation_photo',
          type: 'photo',
          label: 'SW_9 - Vibrator Use & Consolidation',
          description: 'Document concrete placement and consolidation method'
        },
        {
          id: 'surfaceFinishTolerances',
          type: 'text',
          label: 'Surface finish & tolerances',
          placeholder: 'Rule float; tolerance ± ¼" in 10 ft',
          required: false
        },
        {
          id: 'surfaceFinishTolerances_photo',
          type: 'photo',
          label: 'SW_10 - Surface Finish Verification',
          description: 'Document surface finish and tolerance verification'
        },
        {
          id: 'curingMethod',
          type: 'text',
          label: 'Curing method',
          placeholder: 'Wet burlap & mist; 7-day duration',
          required: false
        },
        {
          id: 'curingMethod_photo',
          type: 'photo',
          label: 'SW_11 - Curing Setup (Burlap & Mist)',
          description: 'Document curing method and setup'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.wallThicknessHeight) {
          narrative += `Wall thickness & height: ${data.wallThicknessHeight}. `;
        }
        
        if (data.formworkTypeBracing) {
          narrative += `Formwork type & bracing: ${data.formworkTypeBracing}. `;
        }
        
        if (data.verticalReinforcement) {
          narrative += `Vertical reinforcement: ${data.verticalReinforcement}. `;
        }
        
        if (data.horizontalReinforcement) {
          narrative += `Horizontal reinforcement: ${data.horizontalReinforcement}. `;
        }
        
        if (data.rebarSpliceDevelopmentLength) {
          narrative += `Rebar splice/development length: ${data.rebarSpliceDevelopmentLength}. `;
        }
        
        if (data.embedPlatesBlockOuts) {
          narrative += `Embed plates & block-outs: ${data.embedPlatesBlockOuts}. `;
        }
        
        if (data.controlJointInserts) {
          narrative += `Control joint inserts: ${data.controlJointInserts}. `;
        }
        
        if (data.concreteMixSlump) {
          narrative += `Concrete mix & slump: ${data.concreteMixSlump}. `;
        }
        
        if (data.placementConsolidation) {
          narrative += `Placement & consolidation: ${data.placementConsolidation}. `;
        }
        
        if (data.surfaceFinishTolerances) {
          narrative += `Surface finish & tolerances: ${data.surfaceFinishTolerances}. `;
        }
        
        if (data.curingMethod) {
          narrative += `Curing method: ${data.curingMethod}.`;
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
          id: 'concreteDeliveryTicket',
          type: 'text',
          label: 'Concrete delivery ticket',
          placeholder: 'Truck #18; Mix ID SW-5K; 5,000 psi',
          required: false
        },
        {
          id: 'concreteDeliveryTicket_photo',
          type: 'photo',
          label: 'SW_M1 - Concrete Delivery & Slump Record',
          description: 'Document concrete delivery ticket and mix information'
        },
        {
          id: 'slumpTemperatureTest',
          type: 'text',
          label: 'Slump & temperature test',
          placeholder: 'Slump 3"; Temp 68°F',
          required: false
        },
        {
          id: 'slumpTemperatureTest_photo',
          type: 'photo',
          label: 'SW_M2 - Slump & Temperature Test Documentation',
          description: 'Document slump and temperature test measurements'
        },
        {
          id: 'rebarMillCertificates',
          type: 'text',
          label: 'Rebar mill certificates',
          placeholder: 'Cert #RB-3342; Grade 60',
          required: false
        },
        {
          id: 'rebarMillCertificates_photo',
          type: 'photo',
          label: 'SW_M3 - Rebar Certificate Sample',
          description: 'Document rebar mill certificate and grade verification'
        },
        {
          id: 'barBendTensileTest',
          type: 'text',
          label: 'Bar bend & tensile test',
          placeholder: '6° hook; tensile > 60 ksi',
          required: false
        },
        {
          id: 'barBendTensileTest_photo',
          type: 'photo',
          label: 'SW_M4 - Bar Bend/Tensile Test Report',
          description: 'Document bar bend and tensile test results'
        },
        {
          id: 'embedPlateWeldVerification',
          type: 'text',
          label: 'Embed plate weld verification',
          placeholder: 'Fillet weld per WPS-E5',
          required: false
        },
        {
          id: 'embedPlateWeldVerification_photo',
          type: 'photo',
          label: 'SW_M5 - Embed Plate Weld WPS Document',
          description: 'Document embed plate weld procedure specification'
        },
        {
          id: 'formworkPlumbLevelCheck',
          type: 'text',
          label: 'Formwork plumb & level check',
          placeholder: 'Plumb ≤ 1/8" over 10 ft; level ≤ 1/8"',
          required: false
        },
        {
          id: 'formworkPlumbLevelCheck_photo',
          type: 'photo',
          label: 'SW_M6 - Formwork Plumb & Level Verification',
          description: 'Document formwork plumb and level verification measurements'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.concreteDeliveryTicket || data.slumpTemperatureTest) {
          narrative += 'Field testing and quality control performed per applicable standards. ';
          
          if (data.concreteDeliveryTicket) {
            narrative += `Concrete delivery: ${data.concreteDeliveryTicket}. `;
          }
          
          if (data.slumpTemperatureTest) {
            narrative += `Slump & temperature test: ${data.slumpTemperatureTest}. `;
          }
        }
        
        if (data.rebarMillCertificates) {
          narrative += `Rebar mill certificates: ${data.rebarMillCertificates}. `;
        }
        
        if (data.barBendTensileTest) {
          narrative += `Bar bend & tensile test: ${data.barBendTensileTest}. `;
        }
        
        if (data.embedPlateWeldVerification) {
          narrative += `Embed plate weld verification: ${data.embedPlateWeldVerification}. `;
        }
        
        if (data.formworkPlumbLevelCheck) {
          narrative += `Formwork plumb & level check: ${data.formworkPlumbLevelCheck}.`;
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
    'wallThicknessHeight_photo': 'SW_1',
    'formworkTypeBracing_photo': 'SW_2',
    'verticalReinforcement_photo': 'SW_3',
    'horizontalReinforcement_photo': 'SW_4',
    'rebarSpliceDevelopmentLength_photo': 'SW_5',
    'embedPlatesBlockOuts_photo': 'SW_6',
    'controlJointInserts_photo': 'SW_7',
    'concreteMixSlump_photo': 'SW_8',
    'placementConsolidation_photo': 'SW_9',
    'surfaceFinishTolerances_photo': 'SW_10',
    'curingMethod_photo': 'SW_11',
    
    // Materials & Testing photos
    'concreteDeliveryTicket_photo': 'SW_M1',
    'slumpTemperatureTest_photo': 'SW_M2',
    'rebarMillCertificates_photo': 'SW_M3',
    'barBendTensileTest_photo': 'SW_M4',
    'embedPlateWeldVerification_photo': 'SW_M5',
    'formworkPlumbLevelCheck_photo': 'SW_M6'
  }
};