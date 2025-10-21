// config/inspections/dropPanelsConfig.ts

import { InspectionConfig } from './types';

export const dropPanelsConfig: InspectionConfig = {
  id: 'drop-panels',
  title: 'Drop Panels / Haunches Inspection',
  subtitle: 'Special Inspection - Reinforced Concrete Placement',
  defaultInspectionItem: 'Drop Panels / Haunches',
  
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
          placeholder: 'Formwork, reinforcement, shear links, embeds, concrete placement, finishing & curing of drop panels and haunches',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Drop Panels DP-1 to DP-6 at Slab S-101; Haunches H-1 to H-4 at Beams B4-B7',
          required: false
        },
        {
          id: 'drawingsVerified',
          type: 'text',
          label: 'Drawings verified',
          placeholder: 'FO-115.00 (Drop Panels); FO-215.00 (Haunch Details & Shear Links)',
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
          placeholder: 'DP-Sub001 (Formwork); DP-Sub002 (Rebar & Links); DP-Sub003 (Embeds/Inserts)',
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
          placeholder: 'ACI 318; ASTM A615; ASTM C94; ACI 301',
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
          id: 'panelHaunchDimensionsElevation',
          type: 'text',
          label: 'Panel/haunch dimensions & elevation',
          placeholder: 'Drop: 12" thick × 4\'×4\'; Elev. -10.50\'; Haunch: 8" deep × 6" wide',
          required: false
        },
        {
          id: 'panelHaunchDimensionsElevation_photo',
          type: 'photo',
          label: 'DP_1 - Drop Panel DP-1 Dimensions & Elevation',
          description: 'Document drop panel and haunch dimensions and elevation verification'
        },
        {
          id: 'formworkTypeBracing',
          type: 'text',
          label: 'Formwork type & bracing',
          placeholder: 'Plywood-faced panels; wales 3×8×½" @ 24" O.C.; diagonal shores',
          required: false
        },
        {
          id: 'formworkTypeBracing_photo',
          type: 'photo',
          label: 'DP_2 - Formwork & Bracing Detail',
          description: 'Document formwork type and diagonal bracing configuration'
        },
        {
          id: 'topBottomReinforcementLayout',
          type: 'text',
          label: 'Top & bottom reinforcement layout',
          placeholder: '#5 bars @ 6" O.C. continuous across panel; #6 bars @ 8" O.C. in haunch',
          required: false
        },
        {
          id: 'topBottomReinforcementLayout_photo',
          type: 'photo',
          label: 'DP_3 - Top & Bottom Rebar Layout',
          description: 'Document top and bottom reinforcement layout across panel and haunch'
        },
        {
          id: 'shearStirrupsLinks',
          type: 'text',
          label: 'Shear stirrups/links',
          placeholder: '#4 @ 4" O.C. in drop perimeter; confining links in haunch @ 6" O.C.',
          required: false
        },
        {
          id: 'shearStirrupsLinks_photo',
          type: 'photo',
          label: 'DP_4 - Shear Stirrup & Link Installation',
          description: 'Document shear stirrup and confining link installation in drop perimeter'
        },
        {
          id: 'rebarSpliceDevelopment',
          type: 'text',
          label: 'Rebar splice & development',
          placeholder: '40 bar-diameter overlap per FO-215.00',
          required: false
        },
        {
          id: 'rebarSpliceDevelopment_photo',
          type: 'photo',
          label: 'DP_5 - Rebar Splice & Development Length Detail',
          description: 'Document rebar splice and development length verification'
        },
        {
          id: 'embedPlatesBlockOutsSleeves',
          type: 'text',
          label: 'Embed plates, block-outs & sleeves',
          placeholder: '4"×4"×½" plates; ¾" anchor sleeves per DP-Sub003',
          required: false
        },
        {
          id: 'embedPlatesBlockOutsSleeves_photo',
          type: 'photo',
          label: 'DP_6 - Embed Plate & Sleeve Position',
          description: 'Document embed plate and anchor sleeve positions'
        },
        {
          id: 'concreteMixSlump',
          type: 'text',
          label: 'Concrete mix & slump',
          placeholder: '4,500 psi mix; Slump 3" ± 1"',
          required: false
        },
        {
          id: 'concreteMixSlump_photo',
          type: 'photo',
          label: 'DP_7 - Concrete Mix & Slump Test Documentation',
          description: 'Document concrete mix and slump test results'
        },
        {
          id: 'placementConsolidation',
          type: 'text',
          label: 'Placement & consolidation',
          placeholder: 'Pump-placed; internal vibrator at 18" intervals in drop and haunch',
          required: false
        },
        {
          id: 'placementConsolidation_photo',
          type: 'photo',
          label: 'DP_8 - Vibrator Use & Consolidation in Drop Panel',
          description: 'Document concrete placement and vibrator use in drop panel and haunch areas'
        },
        {
          id: 'surfaceFinishTolerances',
          type: 'text',
          label: 'Surface finish & tolerances',
          placeholder: 'Rule-floated soffit; tolerance ± ¼" over 10 ft',
          required: false
        },
        {
          id: 'surfaceFinishTolerances_photo',
          type: 'photo',
          label: 'DP_9 - Soffit Surface Finish Verification',
          description: 'Document soffit surface finish and tolerance verification'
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
          label: 'DP_10 - Curing Setup (Burlap & Mist)',
          description: 'Document curing method setup and coverage'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.panelHaunchDimensionsElevation) {
          narrative += `Panel/haunch dimensions & elevation: ${data.panelHaunchDimensionsElevation}. `;
        }
        
        if (data.formworkTypeBracing) {
          narrative += `Formwork type & bracing: ${data.formworkTypeBracing}. `;
        }
        
        if (data.topBottomReinforcementLayout) {
          narrative += `Top & bottom reinforcement layout: ${data.topBottomReinforcementLayout}. `;
        }
        
        if (data.shearStirrupsLinks) {
          narrative += `Shear stirrups/links: ${data.shearStirrupsLinks}. `;
        }
        
        if (data.rebarSpliceDevelopment) {
          narrative += `Rebar splice & development: ${data.rebarSpliceDevelopment}. `;
        }
        
        if (data.embedPlatesBlockOutsSleeves) {
          narrative += `Embed plates, block-outs & sleeves: ${data.embedPlatesBlockOutsSleeves}. `;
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
          placeholder: 'Truck #17; Mix ID DP-4H; 4,500 psi',
          required: false
        },
        {
          id: 'concreteDeliveryTicket_photo',
          type: 'photo',
          label: 'DP_M1 - Concrete Delivery & Mix Ticket',
          description: 'Document concrete delivery ticket and mix information'
        },
        {
          id: 'slumpTemperatureTest',
          type: 'text',
          label: 'Slump & temperature test',
          placeholder: 'Slump 3"; Temp 70°F',
          required: false
        },
        {
          id: 'slumpTemperatureTest_photo',
          type: 'photo',
          label: 'DP_M2 - Slump & Temperature Test Record',
          description: 'Document slump and temperature test measurements'
        },
        {
          id: 'rebarMillCertificates',
          type: 'text',
          label: 'Rebar mill certificates',
          placeholder: 'Cert #RB-8235; Grade 60',
          required: false
        },
        {
          id: 'rebarMillCertificates_photo',
          type: 'photo',
          label: 'DP_M3 - Rebar Certificate Sample',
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
          label: 'DP_M4 - Bar Bend/Tensile Test Report',
          description: 'Document bar bend and tensile test results'
        },
        {
          id: 'shearLinkTestASTM',
          type: 'text',
          label: 'Shear link test (ASTM A370)',
          placeholder: 'Ultimate > 50 ksi; no deformation',
          required: false
        },
        {
          id: 'shearLinkTestASTM_photo',
          type: 'photo',
          label: 'DP_M5 - Shear Link Test Sample',
          description: 'Document shear link test sample per ASTM A370'
        },
        {
          id: 'embedPlateWeldDimensionVerification',
          type: 'text',
          label: 'Embed plate weld & dimension verification',
          placeholder: 'Fillet weld per WPS-E9; plate 4"×4"×½"',
          required: false
        },
        {
          id: 'embedPlateWeldDimensionVerification_photo',
          type: 'photo',
          label: 'DP_M6 - Embed Plate Weld WPS Document',
          description: 'Document embed plate weld and dimension verification'
        },
        {
          id: 'formworkDeflectionCheck',
          type: 'text',
          label: 'Formwork deflection check',
          placeholder: 'Deflection < L/360 under 1 kip load',
          required: false
        },
        {
          id: 'formworkDeflectionCheck_photo',
          type: 'photo',
          label: 'DP_M7 - Formwork Deflection Verification',
          description: 'Document formwork deflection check under test load'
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
        
        if (data.shearLinkTestASTM) {
          narrative += `Shear link test (ASTM A370): ${data.shearLinkTestASTM}. `;
        }
        
        if (data.embedPlateWeldDimensionVerification) {
          narrative += `Embed plate weld & dimension verification: ${data.embedPlateWeldDimensionVerification}. `;
        }
        
        if (data.formworkDeflectionCheck) {
          narrative += `Formwork deflection check: ${data.formworkDeflectionCheck}.`;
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
    'panelHaunchDimensionsElevation_photo': 'DP_1',
    'formworkTypeBracing_photo': 'DP_2',
    'topBottomReinforcementLayout_photo': 'DP_3',
    'shearStirrupsLinks_photo': 'DP_4',
    'rebarSpliceDevelopment_photo': 'DP_5',
    'embedPlatesBlockOutsSleeves_photo': 'DP_6',
    'concreteMixSlump_photo': 'DP_7',
    'placementConsolidation_photo': 'DP_8',
    'surfaceFinishTolerances_photo': 'DP_9',
    'curingMethod_photo': 'DP_10',
    
    // Materials & Testing photos
    'concreteDeliveryTicket_photo': 'DP_M1',
    'slumpTemperatureTest_photo': 'DP_M2',
    'rebarMillCertificates_photo': 'DP_M3',
    'barBendTensileTest_photo': 'DP_M4',
    'shearLinkTestASTM_photo': 'DP_M5',
    'embedPlateWeldDimensionVerification_photo': 'DP_M6',
    'formworkDeflectionCheck_photo': 'DP_M7'
  }
};