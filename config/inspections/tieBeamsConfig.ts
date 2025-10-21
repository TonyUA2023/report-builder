// config/inspections/tieBeamsConfig.ts

import { InspectionConfig } from './types';

export const tieBeamsConfig: InspectionConfig = {
  id: 'tie-beams',
  title: 'Tie Beams Inspection',
  subtitle: 'Special Inspection - Reinforced Concrete Placement',
  defaultInspectionItem: 'Tie Beams',
  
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
          placeholder: 'Formwork, reinforcement, embeds, concrete placement & curing of tie beams',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Tie Beams TB-1 through TB-6 at Foundation Level B1',
          required: false
        },
        {
          id: 'drawingsVerified',
          type: 'text',
          label: 'Drawings verified',
          placeholder: 'FO-103.02 (Tie Beams); FO-203.03 (Rebar Schedules)',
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
          placeholder: 'TB-Sub001 (Formwork); TB-Sub002 (Rebar & Embeds)',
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
          placeholder: '12" × 18"; length 15\'; Elev. -9.50',
          required: false
        },
        {
          id: 'beamDimensionsElevation_photo',
          type: 'photo',
          label: 'TB_1 - Tie Beam TB-1 Overall & Elevation',
          description: 'Document tie beam dimensions and elevation verification'
        },
        {
          id: 'formworkTypeBracing',
          type: 'text',
          label: 'Formwork type & bracing',
          placeholder: 'Plywood-faced; wales 3×8×14\' @ 24" O.C.; diagonal bracing',
          required: false
        },
        {
          id: 'formworkTypeBracing_photo',
          type: 'photo',
          label: 'TB_2 - Formwork & Bracing Detail',
          description: 'Document formwork type and bracing configuration'
        },
        {
          id: 'longitudinalReinforcementLayout',
          type: 'text',
          label: 'Longitudinal reinforcement layout',
          placeholder: '#8 bars top & bottom; clear cover 1½"',
          required: false
        },
        {
          id: 'longitudinalReinforcementLayout_photo',
          type: 'photo',
          label: 'TB_3 - Longitudinal Rebar Layout',
          description: 'Document longitudinal reinforcement placement and cover'
        },
        {
          id: 'transverseReinforcementStirrups',
          type: 'text',
          label: 'Transverse reinforcement (stirrups)',
          placeholder: '#5 @ 8" O.C. continuous',
          required: false
        },
        {
          id: 'transverseReinforcementStirrups_photo',
          type: 'photo',
          label: 'TB_4 - Stirrup Spacing & Tie Detail',
          description: 'Document stirrup spacing and tie configuration'
        },
        {
          id: 'rebarSpliceLapDetails',
          type: 'text',
          label: 'Rebar splice & lap details',
          placeholder: '40 bar-diameters overlap per FO-203.03',
          required: false
        },
        {
          id: 'rebarSpliceLapDetails_photo',
          type: 'photo',
          label: 'TB_5 - Rebar Splice & Lap Detail',
          description: 'Document rebar splice and lap length verification'
        },
        {
          id: 'embedPlatesBlockOuts',
          type: 'text',
          label: 'Embed plates & block-outs',
          placeholder: '4"×4"×½" plates; ¾" anchor bolts per TB-Sub002',
          required: false
        },
        {
          id: 'embedPlatesBlockOuts_photo',
          type: 'photo',
          label: 'TB_6 - Embed Plate & Block-out Position',
          description: 'Document embed plates and block-out positions'
        },
        {
          id: 'concreteMixSlump',
          type: 'text',
          label: 'Concrete mix & slump',
          placeholder: '5,000 psi mix; Slump 3" ± 1"',
          required: false
        },
        {
          id: 'concreteMixSlump_photo',
          type: 'photo',
          label: 'TB_7 - Concrete Mix & Slump Test Documentation',
          description: 'Document concrete mix and slump test results'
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
          label: 'TB_8 - Vibrator Use & Consolidation',
          description: 'Document concrete placement and consolidation method'
        },
        {
          id: 'curingMethod',
          type: 'text',
          label: 'Curing method',
          placeholder: 'Wet burlap & mist; maintain 7 days',
          required: false
        },
        {
          id: 'curingMethod_photo',
          type: 'photo',
          label: 'TB_9 - Curing Setup (Burlap & Mist)',
          description: 'Document curing method and setup'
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
        
        if (data.longitudinalReinforcementLayout) {
          narrative += `Longitudinal reinforcement layout: ${data.longitudinalReinforcementLayout}. `;
        }
        
        if (data.transverseReinforcementStirrups) {
          narrative += `Transverse reinforcement (stirrups): ${data.transverseReinforcementStirrups}. `;
        }
        
        if (data.rebarSpliceLapDetails) {
          narrative += `Rebar splice & lap details: ${data.rebarSpliceLapDetails}. `;
        }
        
        if (data.embedPlatesBlockOuts) {
          narrative += `Embed plates & block-outs: ${data.embedPlatesBlockOuts}. `;
        }
        
        if (data.concreteMixSlump) {
          narrative += `Concrete mix & slump: ${data.concreteMixSlump}. `;
        }
        
        if (data.placementConsolidation) {
          narrative += `Placement & consolidation: ${data.placementConsolidation}. `;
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
          placeholder: 'Truck #05; Mix ID TB-5K; 5,000 psi',
          required: false
        },
        {
          id: 'concreteDeliveryTicket_photo',
          type: 'photo',
          label: 'TB_M1 - Concrete Delivery & Slump Ticket',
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
          label: 'TB_M2 - Slump & Temperature Test Record',
          description: 'Document slump and temperature test measurements'
        },
        {
          id: 'rebarMillCertificates',
          type: 'text',
          label: 'Rebar mill certificates',
          placeholder: 'Cert #RB-4123; Grade 60',
          required: false
        },
        {
          id: 'rebarMillCertificates_photo',
          type: 'photo',
          label: 'TB_M3 - Rebar Certificate Sample',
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
          label: 'TB_M4 - Bar Bend/Tensile Test Report',
          description: 'Document bar bend and tensile test results'
        },
        {
          id: 'embedPlateDimensionWeldInspection',
          type: 'text',
          label: 'Embed plate dimension & weld inspection',
          placeholder: 'Plate 4"×4"×½"; fillet weld per WPS-E3',
          required: false
        },
        {
          id: 'embedPlateDimensionWeldInspection_photo',
          type: 'photo',
          label: 'TB_M5 - Embed Plate Weld WPS Document',
          description: 'Document embed plate dimensions and weld procedure'
        },
        {
          id: 'formworkBracingPullOutTest',
          type: 'text',
          label: 'Formwork bracing pull-out test (if required)',
          placeholder: 'Load 1 kip; deflection < ¼"',
          required: false
        },
        {
          id: 'formworkBracingPullOutTest_photo',
          type: 'photo',
          label: 'TB_M6 - Formwork Bracing Pull Test Setup',
          description: 'Document formwork bracing pull-out test setup and results'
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
        
        if (data.embedPlateDimensionWeldInspection) {
          narrative += `Embed plate dimension & weld inspection: ${data.embedPlateDimensionWeldInspection}. `;
        }
        
        if (data.formworkBracingPullOutTest) {
          narrative += `Formwork bracing pull-out test: ${data.formworkBracingPullOutTest}.`;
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
    'beamDimensionsElevation_photo': 'TB_1',
    'formworkTypeBracing_photo': 'TB_2',
    'longitudinalReinforcementLayout_photo': 'TB_3',
    'transverseReinforcementStirrups_photo': 'TB_4',
    'rebarSpliceLapDetails_photo': 'TB_5',
    'embedPlatesBlockOuts_photo': 'TB_6',
    'concreteMixSlump_photo': 'TB_7',
    'placementConsolidation_photo': 'TB_8',
    'curingMethod_photo': 'TB_9',
    
    // Materials & Testing photos
    'concreteDeliveryTicket_photo': 'TB_M1',
    'slumpTemperatureTest_photo': 'TB_M2',
    'rebarMillCertificates_photo': 'TB_M3',
    'barBendTensileTest_photo': 'TB_M4',
    'embedPlateDimensionWeldInspection_photo': 'TB_M5',
    'formworkBracingPullOutTest_photo': 'TB_M6'
  }
};