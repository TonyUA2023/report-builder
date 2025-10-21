// config/inspections/slabsConfig.ts

import { InspectionConfig } from './types';

export const slabsConfig: InspectionConfig = {
  id: 'slabs',
  title: 'Slabs (One-Way, Two-Way, Flat, Waffle) Inspection',
  subtitle: 'Special Inspection - Reinforced Concrete Placement',
  defaultInspectionItem: 'Slabs (One-Way, Two-Way, Flat, Waffle)',
  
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
          placeholder: 'Formwork, reinforcement, embeds, concrete placement, finishing & curing of slab systems',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Slabs S-101 to S-110 (One-Way); Slabs S-201 to S-210 (Two-Way); Flat Slabs FS- UFS-2; Waffle Slabs W-201 to W-204',
          required: false
        },
        {
          id: 'drawingsVerified',
          type: 'text',
          label: 'Drawings verified',
          placeholder: 'FO-106.00 (Slab Layout); FO-206.00 (Rebar Schedules)',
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
          placeholder: 'SL-Sub001 (Formwork); SL-Sub002 (Rebar & Mesh); SL-Sub003 (Embeds & Inserts)',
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
          placeholder: 'ACI 318; ASTM A615; ASTM C94; ACI 302.1R',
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
          id: 'slabTypeThickness',
          type: 'text',
          label: 'Slab type & thickness',
          placeholder: 'One-Way 6"; Two-Way 8"; Flat 8"; Waffle 10" depth',
          required: false
        },
        {
          id: 'slabTypeThickness_photo',
          type: 'photo',
          label: 'SL_1 - Slab Section & Depth Detail',
          description: 'Document slab type and thickness verification'
        },
        {
          id: 'formworkShoring',
          type: 'text',
          label: 'Formwork & shoring',
          placeholder: 'Metal deck or plywood; shore spacing per FO-106.00',
          required: false
        },
        {
          id: 'formworkShoring_photo',
          type: 'photo',
          label: 'SL_2 - Formwork & Shoring Layout',
          description: 'Document formwork type and shoring configuration'
        },
        {
          id: 'mainReinforcementLayout',
          type: 'text',
          label: 'Main reinforcement layout',
          placeholder: '#4 bars @ 12" O.C. each way (one-way); #5 bars @ 8" O.C. each way (two-way)',
          required: false
        },
        {
          id: 'mainReinforcementLayout_photo',
          type: 'photo',
          label: 'SL_3 - Main Rebar Layout & Cover Verification',
          description: 'Document main reinforcement layout and cover verification'
        },
        {
          id: 'weldedWireMesh',
          type: 'text',
          label: 'Welded wire mesh (where used)',
          placeholder: '6×6-W2.9×W2.9 @ mid-depth',
          required: false
        },
        {
          id: 'weldedWireMesh_photo',
          type: 'photo',
          label: 'SL_4 - Welded Wire Mesh Installation',
          description: 'Document welded wire mesh installation and positioning'
        },
        {
          id: 'rebarSpliceLap',
          type: 'text',
          label: 'Rebar splice & lap',
          placeholder: '40 bar-diameters per FO-206.00',
          required: false
        },
        {
          id: 'rebarSpliceLap_photo',
          type: 'photo',
          label: 'SL_5 - Rebar Splice/Lap Detail',
          description: 'Document rebar splice and lap length verification'
        },
        {
          id: 'controlExpansionJoints',
          type: 'text',
          label: 'Control & expansion joints',
          placeholder: 'Saw-cut joints @ 20\' O.C.; filler per detail DJ-10',
          required: false
        },
        {
          id: 'controlExpansionJoints_photo',
          type: 'photo',
          label: 'SL_6 - Control/Expansion Joint Saw-Cut',
          description: 'Document control and expansion joint placement and cutting'
        },
        {
          id: 'embedPlatesSleevesBlockOuts',
          type: 'text',
          label: 'Embed plates, sleeves & block-outs',
          placeholder: 'Positions per SL-Sub003; cover ¾"',
          required: false
        },
        {
          id: 'embedPlatesSleevesBlockOuts_photo',
          type: 'photo',
          label: 'SL_7 - Embed Plate & Sleeve Position',
          description: 'Document embed plates, sleeves and block-out positions'
        },
        {
          id: 'concreteMixSlumpTemperature',
          type: 'text',
          label: 'Concrete mix, slump & temperature',
          placeholder: '4,000 psi; Slump 5" ± 1"; Temp 60–75°F',
          required: false
        },
        {
          id: 'concreteMixSlumpTemperature_photo',
          type: 'photo',
          label: 'SL_8 - Concrete Slump & Mix Ticket',
          description: 'Document concrete mix, slump and temperature verification'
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
          label: 'SL_9 - Vibrator Use & Consolidation Detail',
          description: 'Document concrete placement and consolidation method'
        },
        {
          id: 'surfaceFinishTolerances',
          type: 'text',
          label: 'Surface finish & tolerances',
          placeholder: 'Broom finish; tolerance ≤ ¼" in 10 ft',
          required: false
        },
        {
          id: 'surfaceFinishTolerances_photo',
          type: 'photo',
          label: 'SL_10 - Surface Finish Verification',
          description: 'Document surface finish and tolerance verification'
        },
        {
          id: 'curingMethod',
          type: 'text',
          label: 'Curing method',
          placeholder: 'Liquid membrane cure; 7-day duration',
          required: false
        },
        {
          id: 'curingMethod_photo',
          type: 'photo',
          label: 'SL_11 - Curing Application & Duration',
          description: 'Document curing method application and duration'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.slabTypeThickness) {
          narrative += `Slab type & thickness: ${data.slabTypeThickness}. `;
        }
        
        if (data.formworkShoring) {
          narrative += `Formwork & shoring: ${data.formworkShoring}. `;
        }
        
        if (data.mainReinforcementLayout) {
          narrative += `Main reinforcement layout: ${data.mainReinforcementLayout}. `;
        }
        
        if (data.weldedWireMesh) {
          narrative += `Welded wire mesh (where used): ${data.weldedWireMesh}. `;
        }
        
        if (data.rebarSpliceLap) {
          narrative += `Rebar splice & lap: ${data.rebarSpliceLap}. `;
        }
        
        if (data.controlExpansionJoints) {
          narrative += `Control & expansion joints: ${data.controlExpansionJoints}. `;
        }
        
        if (data.embedPlatesSleevesBlockOuts) {
          narrative += `Embed plates, sleeves & block-outs: ${data.embedPlatesSleevesBlockOuts}. `;
        }
        
        if (data.concreteMixSlumpTemperature) {
          narrative += `Concrete mix, slump & temperature: ${data.concreteMixSlumpTemperature}. `;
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
          placeholder: 'Truck #22; Mix ID SL-4K; 4,000 psi',
          required: false
        },
        {
          id: 'concreteDeliveryTicket_photo',
          type: 'photo',
          label: 'SL_M1 - Concrete Delivery & Slump Record',
          description: 'Document concrete delivery ticket and mix information'
        },
        {
          id: 'slumpTemperatureTest',
          type: 'text',
          label: 'Slump & temperature test',
          placeholder: 'Slump 5"; Temp 68°F',
          required: false
        },
        {
          id: 'slumpTemperatureTest_photo',
          type: 'photo',
          label: 'SL_M2 - Slump & Temperature Test Documentation',
          description: 'Document slump and temperature test measurements'
        },
        {
          id: 'rebarMillCertificates',
          type: 'text',
          label: 'Rebar mill certificates',
          placeholder: 'Cert #RB-7890; Grade 60',
          required: false
        },
        {
          id: 'rebarMillCertificates_photo',
          type: 'photo',
          label: 'SL_M3 - Rebar Certificate Sample',
          description: 'Document rebar mill certificate and grade verification'
        },
        {
          id: 'meshCertification',
          type: 'text',
          label: 'Mesh certification',
          placeholder: 'Mesh roll tag; W2.9×W2.9 spec',
          required: false
        },
        {
          id: 'meshCertification_photo',
          type: 'photo',
          label: 'SL_M4 - Mesh Roll Certification',
          description: 'Document mesh certification and specification verification'
        },
        {
          id: 'barBendTensileSampleTest',
          type: 'text',
          label: 'Bar bend & tensile sample test',
          placeholder: '6° hook; tensile > 60 ksi',
          required: false
        },
        {
          id: 'barBendTensileSampleTest_photo',
          type: 'photo',
          label: 'SL_M5 - Bar Bend/Tensile Test Result',
          description: 'Document bar bend and tensile test results'
        },
        {
          id: 'jointFillerSealantVerification',
          type: 'text',
          label: 'Joint filler & sealant verification',
          placeholder: 'Filler type CJ-10; bead dimensions per spec',
          required: false
        },
        {
          id: 'jointFillerSealantVerification_photo',
          type: 'photo',
          label: 'SL_M6 - Joint Filler Profile & Dimensions',
          description: 'Document joint filler and sealant verification'
        },
        {
          id: 'surfaceToleranceMeasurement',
          type: 'text',
          label: 'Surface tolerance measurement',
          placeholder: 'Laser level check; max deviation ¼" over 10 ft',
          required: false
        },
        {
          id: 'surfaceToleranceMeasurement_photo',
          type: 'photo',
          label: 'SL_M7 - Surface Tolerance Measurement',
          description: 'Document surface tolerance measurement verification'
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
        
        if (data.meshCertification) {
          narrative += `Mesh certification: ${data.meshCertification}. `;
        }
        
        if (data.barBendTensileSampleTest) {
          narrative += `Bar bend & tensile sample test: ${data.barBendTensileSampleTest}. `;
        }
        
        if (data.jointFillerSealantVerification) {
          narrative += `Joint filler & sealant verification: ${data.jointFillerSealantVerification}. `;
        }
        
        if (data.surfaceToleranceMeasurement) {
          narrative += `Surface tolerance measurement: ${data.surfaceToleranceMeasurement}.`;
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
    'slabTypeThickness_photo': 'SL_1',
    'formworkShoring_photo': 'SL_2',
    'mainReinforcementLayout_photo': 'SL_3',
    'weldedWireMesh_photo': 'SL_4',
    'rebarSpliceLap_photo': 'SL_5',
    'controlExpansionJoints_photo': 'SL_6',
    'embedPlatesSleevesBlockOuts_photo': 'SL_7',
    'concreteMixSlumpTemperature_photo': 'SL_8',
    'placementConsolidation_photo': 'SL_9',
    'surfaceFinishTolerances_photo': 'SL_10',
    'curingMethod_photo': 'SL_11',
    
    // Materials & Testing photos
    'concreteDeliveryTicket_photo': 'SL_M1',
    'slumpTemperatureTest_photo': 'SL_M2',
    'rebarMillCertificates_photo': 'SL_M3',
    'meshCertification_photo': 'SL_M4',
    'barBendTensileSampleTest_photo': 'SL_M5',
    'jointFillerSealantVerification_photo': 'SL_M6',
    'surfaceToleranceMeasurement_photo': 'SL_M7'
  }
};