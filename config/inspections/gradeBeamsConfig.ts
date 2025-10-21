// config/inspections/gradeBeamsConfig.ts

import { InspectionConfig } from './types';

export const gradeBeamsConfig: InspectionConfig = {
  id: 'grade-beams',
  title: 'Grade Beams Inspection',
  subtitle: 'Special Inspection - Reinforced Concrete Placement',
  defaultInspectionItem: 'Grade Beams',
  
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
          placeholder: 'Formwork, reinforcement, embedments, concrete placement & curing',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Grade Beams GB-1 through GB-8 at Basement Level',
          required: false
        },
        {
          id: 'drawingsVerified',
          type: 'text',
          label: 'Drawings verified',
          placeholder: 'FD-103.01 (Grade Beams), FD-203.02 (Rebar Schedules)',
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
          placeholder: 'GB-Sub001 (Formwork), GB-Sub002 (Rebar), GB-Sub003 (Embedments)',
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
          placeholder: 'ACI 318, ACI AG-15, ASTM C94',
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
          placeholder: '12"×24", length 20\', Elev. -3.00',
          required: false
        },
        {
          id: 'beamDimensionsElevation_photo',
          type: 'photo',
          label: 'GB_1 - Grade Beam GB-1 Overall & Elevation',
          description: 'Document beam dimensions and elevation verification'
        },
        {
          id: 'formworkTypeBracing',
          type: 'text',
          label: 'Formwork type & bracing',
          placeholder: 'Steel panel, wales 2×8×4\' @ 24" O.C., cross-bracing installed',
          required: false
        },
        {
          id: 'formworkTypeBracing_photo',
          type: 'photo',
          label: 'GB_2 - Formwork & Bracing Detail',
          description: 'Document formwork type and bracing configuration'
        },
        {
          id: 'longitudinalReinforcementLayout',
          type: 'text',
          label: 'Longitudinal reinforcement layout',
          placeholder: '#8 bars top & bottom, clear cover 2"',
          required: false
        },
        {
          id: 'longitudinalReinforcementLayout_photo',
          type: 'photo',
          label: 'GB_3 - Longitudinal Rebar Layout',
          description: 'Document longitudinal reinforcement placement and cover'
        },
        {
          id: 'transverseReinforcementStirrups',
          type: 'text',
          label: 'Transverse reinforcement (stirrups)',
          placeholder: '#5 @ 12" O.C. continuous',
          required: false
        },
        {
          id: 'transverseReinforcementStirrups_photo',
          type: 'photo',
          label: 'GB_4 - Stirrup Spacing & Detail',
          description: 'Document stirrup spacing and configuration'
        },
        {
          id: 'rebarSpliceLap',
          type: 'text',
          label: 'Rebar splice & lap',
          placeholder: '40 bar-diameter overlap per FD-203.02',
          required: false
        },
        {
          id: 'rebarSpliceLap_photo',
          type: 'photo',
          label: 'GB_5 - Rebar Splice & Lap',
          description: 'Document rebar splice and lap length verification'
        },
        {
          id: 'blockPlatesBlockOuts',
          type: 'text',
          label: 'Block plates & block-outs',
          placeholder: '4"×4"×3/4" plate, block-outs per GB-Sub003',
          required: false
        },
        {
          id: 'blockPlatesBlockOuts_photo',
          type: 'photo',
          label: 'GB_6 - Embed Plate & Block-out Position',
          description: 'Document embed plates and block-out positions'
        },
        {
          id: 'concreteMixSlump',
          type: 'text',
          label: 'Concrete mix & slump',
          placeholder: '4,500 psi mix, Slump 3" ± 1"',
          required: false
        },
        {
          id: 'concreteMixSlump_photo',
          type: 'photo',
          label: 'GB_7 - Concrete Slump & Mix Documentation',
          description: 'Document concrete mix and slump test results'
        },
        {
          id: 'placementConsolidation',
          type: 'text',
          label: 'Placement & consolidation',
          placeholder: 'Pump-placed, internal vibrator at 2 ft intervals',
          required: false
        },
        {
          id: 'placementConsolidation_photo',
          type: 'photo',
          label: 'GB_8 - Vibrator Use & Consolidation',
          description: 'Document concrete placement and consolidation method'
        },
        {
          id: 'curingMethod',
          type: 'text',
          label: 'Curing method',
          placeholder: 'Wet burlap & mist, 7-day duration',
          required: false
        },
        {
          id: 'curingMethod_photo',
          type: 'photo',
          label: 'GB_9 - Curing Setup (Burlap & Mist)',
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
        
        if (data.rebarSpliceLap) {
          narrative += `Rebar splice & lap: ${data.rebarSpliceLap}. `;
        }
        
        if (data.blockPlatesBlockOuts) {
          narrative += `Block plates & block-outs: ${data.blockPlatesBlockOuts}. `;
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
          placeholder: 'Truck #08, Mix ID GB-4H, 4,500 psi',
          required: false
        },
        {
          id: 'concreteDeliveryTicket_photo',
          type: 'photo',
          label: 'GB_M1 - Concrete Delivery Slump Ticket',
          description: 'Document concrete delivery ticket and mix information'
        },
        {
          id: 'slumpTemperatureTest',
          type: 'text',
          label: 'Slump & temperature test',
          placeholder: 'Slump 3", Temp 70°F',
          required: false
        },
        {
          id: 'slumpTemperatureTest_photo',
          type: 'photo',
          label: 'GB_M2 - Slump & Temperature Test Record',
          description: 'Document slump and temperature test measurements'
        },
        {
          id: 'rebarMillCertificates',
          type: 'text',
          label: 'Rebar mill certificates',
          placeholder: 'Cert #RG-3102, Grade 60',
          required: false
        },
        {
          id: 'rebarMillCertificates_photo',
          type: 'photo',
          label: 'GB_M3 - Rebar Certificate Sample',
          description: 'Document rebar mill certificate and grade verification'
        },
        {
          id: 'barBendTensileTest',
          type: 'text',
          label: 'Bar bend & tensile test',
          placeholder: '90° hook, tensile 80 ksi',
          required: false
        },
        {
          id: 'barBendTensileTest_photo',
          type: 'photo',
          label: 'GB_M4 - Bar Bend/Tensile Test Record',
          description: 'Document bar bend and tensile test results'
        },
        {
          id: 'embedPlateDimensionWeldCheck',
          type: 'text',
          label: 'Embed plate dimension & weld check',
          placeholder: 'Plate 4"×4"×3/4", fillet weld per WPS-E2',
          required: false
        },
        {
          id: 'embedPlateDimensionWeldCheck_photo',
          type: 'photo',
          label: 'GB_M5 - Embed Plate Weld WPS Document',
          description: 'Document embed plate dimensions and weld procedure'
        },
        {
          id: 'formworkAlignmentVerification',
          type: 'text',
          label: 'Formwork alignment verification (plumb/level)',
          placeholder: 'Plumb ± 1/8", over 10 ft, level ± 1/8"',
          required: false
        },
        {
          id: 'formworkAlignmentVerification_photo',
          type: 'photo',
          label: 'GB_M6 - Formwork Plumb & Level Verification',
          description: 'Document formwork alignment and plumb/level verification'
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
        
        if (data.embedPlateDimensionWeldCheck) {
          narrative += `Embed plate dimension & weld check: ${data.embedPlateDimensionWeldCheck}. `;
        }
        
        if (data.formworkAlignmentVerification) {
          narrative += `Formwork alignment verification: ${data.formworkAlignmentVerification}.`;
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
    'beamDimensionsElevation_photo': 'GB_1',
    'formworkTypeBracing_photo': 'GB_2',
    'longitudinalReinforcementLayout_photo': 'GB_3',
    'transverseReinforcementStirrups_photo': 'GB_4',
    'rebarSpliceLap_photo': 'GB_5',
    'blockPlatesBlockOuts_photo': 'GB_6',
    'concreteMixSlump_photo': 'GB_7',
    'placementConsolidation_photo': 'GB_8',
    'curingMethod_photo': 'GB_9',
    
    // Materials & Testing photos
    'concreteDeliveryTicket_photo': 'GB_M1',
    'slumpTemperatureTest_photo': 'GB_M2',
    'rebarMillCertificates_photo': 'GB_M3',
    'barBendTensileTest_photo': 'GB_M4',
    'embedPlateDimensionWeldCheck_photo': 'GB_M5',
    'formworkAlignmentVerification_photo': 'GB_M6'
  }
};