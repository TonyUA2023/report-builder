// config/inspections/spandrelBeamsConfig.ts

import { InspectionConfig } from './types';

export const spandrelBeamsConfig: InspectionConfig = {
  id: 'spandrel-beams',
  title: 'Spandrel Beams Inspection',
  subtitle: 'Special Inspection - Reinforced Concrete Placement',
  defaultInspectionItem: 'Spandrel Beams',
  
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
          placeholder: 'Formwork, reinforcement, embeds, concrete placement & curing of spandrel beams',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Spandrel Beams SB-1 through SB-6 at Level 2 and Level 4 facades',
          required: false
        },
        {
          id: 'drawingsVerified',
          type: 'text',
          label: 'Drawings verified',
          placeholder: 'FO-117.00 (Spandrel Beams); FO-217.00 (Rebar & Embed Details)',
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
          placeholder: 'SB-Sub001 (Formwork); SB-Sub002 (Rebar); SB-Sub003 (Embeds)',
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
          id: 'beamDimensionsElevation',
          type: 'text',
          label: 'Beam dimensions & elevation',
          placeholder: '10" x 18"; length 8\'; Elev. -12.00\'',
          required: false
        },
        {
          id: 'beamDimensionsElevation_photo',
          type: 'photo',
          label: 'SB_1 - Spandrel Beam SB-1 Dimensions & Elevation',
          description: 'Document spandrel beam dimensions and elevation verification'
        },
        {
          id: 'formworkTypeBracing',
          type: 'text',
          label: 'Formwork type & bracing',
          placeholder: 'Plywood-faced panels; wales 2×6×½" @ 24" O.C.; shores @ 4\' O.C.',
          required: false
        },
        {
          id: 'formworkTypeBracing_photo',
          type: 'photo',
          label: 'SB_2 - Formwork & Shoring Layout',
          description: 'Document formwork type and bracing configuration'
        },
        {
          id: 'longitudinalReinforcement',
          type: 'text',
          label: 'Longitudinal reinforcement',
          placeholder: '#6 bars: 2 top, 2 bottom; clear cover 1½"',
          required: false
        },
        {
          id: 'longitudinalReinforcement_photo',
          type: 'photo',
          label: 'SB_3 - Longitudinal Rebar Layout & Cover',
          description: 'Document longitudinal reinforcement layout and cover verification'
        },
        {
          id: 'transverseReinforcementStirrups',
          type: 'text',
          label: 'Transverse reinforcement (stirrups)',
          placeholder: '#4 @ 6" O.C. closed links',
          required: false
        },
        {
          id: 'transverseReinforcementStirrups_photo',
          type: 'photo',
          label: 'SB_4 - Stirrup Spacing & Detail',
          description: 'Document stirrup spacing and detail configuration'
        },
        {
          id: 'rebarSpliceLap',
          type: 'text',
          label: 'Rebar splice & lap',
          placeholder: '40 bar-diameter overlap per FO-217.00',
          required: false
        },
        {
          id: 'rebarSpliceLap_photo',
          type: 'photo',
          label: 'SB_5 - Rebar Splice & Lap Detail',
          description: 'Document rebar splice and lap detail verification'
        },
        {
          id: 'embedPlatesAnchorInserts',
          type: 'text',
          label: 'Embed plates & anchor inserts',
          placeholder: '4"×4"×½" plates; 1" conduit sleeves',
          required: false
        },
        {
          id: 'embedPlatesAnchorInserts_photo',
          type: 'photo',
          label: 'SB_6 - Embed Plate & Sleeve Position',
          description: 'Document embed plates and anchor insert positioning'
        },
        {
          id: 'concreteMixSlump',
          type: 'text',
          label: 'Concrete mix & slump',
          placeholder: '4,000 psi mix; Slump 4" ± 1"',
          required: false
        },
        {
          id: 'concreteMixSlump_photo',
          type: 'photo',
          label: 'SB_7 - Concrete Mix & Slump Test Ticket',
          description: 'Document concrete mix and slump test verification'
        },
        {
          id: 'placementConsolidation',
          type: 'text',
          label: 'Placement & consolidation',
          placeholder: 'Pump-placed; internal vibrator every 2 ft',
          required: false
        },
        {
          id: 'placementConsolidation_photo',
          type: 'photo',
          label: 'SB_8 - Vibrator Use & Consolidation',
          description: 'Document concrete placement and consolidation method'
        },
        {
          id: 'surfaceFinishTolerances',
          type: 'text',
          label: 'Surface finish & tolerances',
          placeholder: 'Broom finish; tolerance ≤ ¼" per 10 ft',
          required: false
        },
        {
          id: 'surfaceFinishTolerances_photo',
          type: 'photo',
          label: 'SB_9 - Surface Finish Verification',
          description: 'Document surface finish and tolerance verification'
        },
        {
          id: 'curingMethod',
          type: 'text',
          label: 'Curing method',
          placeholder: 'Liquid membrane cure; wet burlap & mist; 7 days',
          required: false
        },
        {
          id: 'curingMethod_photo',
          type: 'photo',
          label: 'SB_10 - Curing Setup & Method',
          description: 'Document curing method setup and application'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.beamDimensionsElevation) {
          narrative += `Beam dimensions & elevation: ${data.beamDimensionsElevation}. `;
        }
        
        if (data.formworkTypeBracing) {
          narrative += `Formwork type & bracing: ${data.formworkTypeBracing}. `;
        }
        
        if (data.longitudinalReinforcement) {
          narrative += `Longitudinal reinforcement: ${data.longitudinalReinforcement}. `;
        }
        
        if (data.transverseReinforcementStirrups) {
          narrative += `Transverse reinforcement (stirrups): ${data.transverseReinforcementStirrups}. `;
        }
        
        if (data.rebarSpliceLap) {
          narrative += `Rebar splice & lap: ${data.rebarSpliceLap}. `;
        }
        
        if (data.embedPlatesAnchorInserts) {
          narrative += `Embed plates & anchor inserts: ${data.embedPlatesAnchorInserts}. `;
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
          placeholder: 'Truck #20; Mix ID SB-4K; 4,000 psi',
          required: false
        },
        {
          id: 'concreteDeliveryTicket_photo',
          type: 'photo',
          label: 'SB_M1 - Concrete Mix & Slump Test Ticket',
          description: 'Document concrete delivery ticket and mix information'
        },
        {
          id: 'slumpTemperatureTest',
          type: 'text',
          label: 'Slump & temperature test',
          placeholder: 'Slump 4"; Temp 70°F',
          required: false
        },
        {
          id: 'slumpTemperatureTest_photo',
          type: 'photo',
          label: 'SB_M2 - Slump & Temperature Test Record',
          description: 'Document slump and temperature test measurements'
        },
        {
          id: 'rebarMillCertificates',
          type: 'text',
          label: 'Rebar mill certificates',
          placeholder: 'Cert #RB-7723; Grade 60',
          required: false
        },
        {
          id: 'rebarMillCertificates_photo',
          type: 'photo',
          label: 'SB_M3 - Rebar Certificate Sample',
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
          label: 'SB_M4 - Bar Bend & Tensile Test Report',
          description: 'Document bar bend and tensile test results'
        },
        {
          id: 'embedPlateWeldDimensionCheck',
          type: 'text',
          label: 'Embed plate weld & dimension check',
          placeholder: 'Fillet weld per WPS-E10; plate 4"×4"×½"',
          required: false
        },
        {
          id: 'embedPlateWeldDimensionCheck_photo',
          type: 'photo',
          label: 'SB_M5 - Embed Plate Weld WPS Document',
          description: 'Document embed plate weld and dimension verification'
        },
        {
          id: 'formworkPlumbLevelVerification',
          type: 'text',
          label: 'Formwork plumb & level verification',
          placeholder: 'Plumb ± 1/8" over 10 ft; level ± 1/4"',
          required: false
        },
        {
          id: 'formworkPlumbLevelVerification_photo',
          type: 'photo',
          label: 'SB_M6 - Formwork Plumb & Level Check',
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
        
        if (data.embedPlateWeldDimensionCheck) {
          narrative += `Embed plate weld & dimension check: ${data.embedPlateWeldDimensionCheck}. `;
        }
        
        if (data.formworkPlumbLevelVerification) {
          narrative += `Formwork plumb & level verification: ${data.formworkPlumbLevelVerification}.`;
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
    'beamDimensionsElevation_photo': 'SB_1',
    'formworkTypeBracing_photo': 'SB_2',
    'longitudinalReinforcement_photo': 'SB_3',
    'transverseReinforcementStirrups_photo': 'SB_4',
    'rebarSpliceLap_photo': 'SB_5',
    'embedPlatesAnchorInserts_photo': 'SB_6',
    'concreteMixSlump_photo': 'SB_7',
    'placementConsolidation_photo': 'SB_8',
    'surfaceFinishTolerances_photo': 'SB_9',
    'curingMethod_photo': 'SB_10',
    
    // Materials & Testing photos
    'concreteDeliveryTicket_photo': 'SB_M1',
    'slumpTemperatureTest_photo': 'SB_M2',
    'rebarMillCertificates_photo': 'SB_M3',
    'barBendTensileTest_photo': 'SB_M4',
    'embedPlateWeldDimensionCheck_photo': 'SB_M5',
    'formworkPlumbLevelVerification_photo': 'SB_M6'
  }
};