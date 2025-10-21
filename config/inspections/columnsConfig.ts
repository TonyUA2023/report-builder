// config/inspections/columnsConfig.ts

import { InspectionConfig } from './types';

export const columnsConfig: InspectionConfig = {
  id: 'columns',
  title: 'Columns Inspection',
  subtitle: 'Special Inspection - Reinforced Concrete Placement',
  defaultInspectionItem: 'Columns',
  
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
          placeholder: 'Formwork, reinforcement, embeds, concrete placement & curing',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Columns C1-C10 at Levels 1-3',
          required: false
        },
        {
          id: 'drawingsVerified',
          type: 'text',
          label: 'Drawings verified',
          placeholder: 'FO-104.00 (Column Layout); FO-204.01 (Rebar Details)',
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
          placeholder: 'COL-Sub001 (Formwork); COL-Sub002 (Rebar); COL-Sub003 (Embeds)',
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
          id: 'columnDimensionsElevation',
          type: 'text',
          label: 'Column dimensions & elevation',
          placeholder: '24"×24"; Height 10\'; Base Elev. -0.50\'; Top -10.50\'',
          required: false
        },
        {
          id: 'columnDimensionsElevation_photo',
          type: 'photo',
          label: 'COL_1 - Column C1 Overall & Elevation',
          description: 'Document column dimensions and elevation verification'
        },
        {
          id: 'formworkTypeBracing',
          type: 'text',
          label: 'Formwork type & bracing',
          placeholder: 'Plywood-faced; wales 2×8×12\' @ 24" O.C.; diagonal',
          required: false
        },
        {
          id: 'formworkTypeBracing_photo',
          type: 'photo',
          label: 'COL_2 - Formwork & Bracing Detail',
          description: 'Document formwork type and bracing configuration'
        },
        {
          id: 'longitudinalReinforcement',
          type: 'text',
          label: 'Longitudinal reinforcement',
          placeholder: '#8 bars (4 legs); clear cover 2"',
          required: false
        },
        {
          id: 'longitudinalReinforcement_photo',
          type: 'photo',
          label: 'COL_3 - Longitudinal Rebar Layout',
          description: 'Document longitudinal reinforcement placement and cover'
        },
        {
          id: 'transverseTiesStirrups',
          type: 'text',
          label: 'Transverse ties (stirrups)',
          placeholder: '#5 @ 8" O.C. continuous',
          required: false
        },
        {
          id: 'transverseTiesStirrups_photo',
          type: 'photo',
          label: 'COL_4 - Tie (Stirrup) Spacing & Detail',
          description: 'Document stirrup spacing and tie configuration'
        },
        {
          id: 'rebarSpliceLap',
          type: 'text',
          label: 'Rebar splice & lap',
          placeholder: '40 bar-diameter overlap per FO-204.01',
          required: false
        },
        {
          id: 'rebarSpliceLap_photo',
          type: 'photo',
          label: 'COL_5 - Rebar Splice & Lap',
          description: 'Document rebar splice and lap length verification'
        },
        {
          id: 'embedPlatesAnchorBolts',
          type: 'text',
          label: 'Embed plates & anchor bolts',
          placeholder: '6"×6"×½" plate; ¾" anchor bolts per COL-Sub003',
          required: false
        },
        {
          id: 'embedPlatesAnchorBolts_photo',
          type: 'photo',
          label: 'COL_6 - Embed Plate & Anchor Bolt Position',
          description: 'Document embed plates and anchor bolt positions'
        },
        {
          id: 'concreteMixSlump',
          type: 'text',
          label: 'Concrete mix & slump',
          placeholder: '4,000 psi; Slump 4" ± 1"',
          required: false
        },
        {
          id: 'concreteMixSlump_photo',
          type: 'photo',
          label: 'COL_7 - Concrete Slump & Mix Ticket',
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
          label: 'COL_8 - Vibrator Use & Consolidation',
          description: 'Document concrete placement and consolidation method'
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
          label: 'COL_9 - Curing Setup (Burlap & Mist)',
          description: 'Document curing method and setup'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.columnDimensionsElevation) {
          narrative += `Column dimensions & elevation: ${data.columnDimensionsElevation}. `;
        }
        
        if (data.formworkTypeBracing) {
          narrative += `Formwork type & bracing: ${data.formworkTypeBracing}. `;
        }
        
        if (data.longitudinalReinforcement) {
          narrative += `Longitudinal reinforcement: ${data.longitudinalReinforcement}. `;
        }
        
        if (data.transverseTiesStirrups) {
          narrative += `Transverse ties (stirrups): ${data.transverseTiesStirrups}. `;
        }
        
        if (data.rebarSpliceLap) {
          narrative += `Rebar splice & lap: ${data.rebarSpliceLap}. `;
        }
        
        if (data.embedPlatesAnchorBolts) {
          narrative += `Embed plates & anchor bolts: ${data.embedPlatesAnchorBolts}. `;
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
          placeholder: 'Truck #15; Mix ID C-4K; 4,000 psi',
          required: false
        },
        {
          id: 'concreteDeliveryTicket_photo',
          type: 'photo',
          label: 'COL_M1 - Concrete Delivery & Slump Ticket',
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
          label: 'COL_M2 - Slump & Temperature Test Record',
          description: 'Document slump and temperature test measurements'
        },
        {
          id: 'rebarMillCertificates',
          type: 'text',
          label: 'Rebar mill certificates',
          placeholder: 'Cert #RB-5501; Grade 60',
          required: false
        },
        {
          id: 'rebarMillCertificates_photo',
          type: 'photo',
          label: 'COL_M3 - Rebar Certificate Sample',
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
          label: 'COL_M4 - Bar Bend/Tensile Test Result',
          description: 'Document bar bend and tensile test results'
        },
        {
          id: 'embedPlateDimensionWeldCheck',
          type: 'text',
          label: 'Embed plate dimension & weld check',
          placeholder: 'Plate 6"×6"×½"; fillet weld per WPS-E4',
          required: false
        },
        {
          id: 'embedPlateDimensionWeldCheck_photo',
          type: 'photo',
          label: 'COL_M5 - Embed Plate & Weld WPS Document',
          description: 'Document embed plate dimensions and weld procedure'
        },
        {
          id: 'formworkPlumbLevelVerification',
          type: 'text',
          label: 'Formwork plumb & level verification',
          placeholder: 'Plumb ± 1/8"; 10 ft; Level ± 1/8"',
          required: false
        },
        {
          id: 'formworkPlumbLevelVerification_photo',
          type: 'photo',
          label: 'COL_M6 - Formwork Plumb & Level Verification',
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
        
        if (data.embedPlateDimensionWeldCheck) {
          narrative += `Embed plate dimension & weld check: ${data.embedPlateDimensionWeldCheck}. `;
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
    'columnDimensionsElevation_photo': 'COL_1',
    'formworkTypeBracing_photo': 'COL_2',
    'longitudinalReinforcement_photo': 'COL_3',
    'transverseTiesStirrups_photo': 'COL_4',
    'rebarSpliceLap_photo': 'COL_5',
    'embedPlatesAnchorBolts_photo': 'COL_6',
    'concreteMixSlump_photo': 'COL_7',
    'placementConsolidation_photo': 'COL_8',
    'curingMethod_photo': 'COL_9',
    
    // Materials & Testing photos
    'concreteDeliveryTicket_photo': 'COL_M1',
    'slumpTemperatureTest_photo': 'COL_M2',
    'rebarMillCertificates_photo': 'COL_M3',
    'barBendTensileTest_photo': 'COL_M4',
    'embedPlateDimensionWeldCheck_photo': 'COL_M5',
    'formworkPlumbLevelVerification_photo': 'COL_M6'
  }
};