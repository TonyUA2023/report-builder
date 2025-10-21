// config/inspections/concretePadsConfig.ts

import { InspectionConfig } from './types';

export const concretePadsConfig: InspectionConfig = {
  id: 'concrete-pads',
  title: 'Concrete Pads Inspection',
  subtitle: 'Special Inspection - Reinforced Concrete Placement',
  defaultInspectionItem: 'Concrete Pads',
  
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
          id: 'specialInspectionAgency',
          type: 'text',
          label: 'Special Inspection Agency',
          placeholder: 'Agency Name',
          required: false,
          autoSave: true
        },
        {
          id: 'projectData',
          type: 'textArea',
          label: 'Project Data',
          placeholder: 'Street Address, Borough, State, Zip',
          required: false
        },
        {
          id: 'siteInformation',
          type: 'textArea',
          label: 'Site Information',
          placeholder: 'Brief project description',
          required: false
        },
        {
          id: 'contractor',
          type: 'text',
          label: 'Contractor',
          placeholder: 'Contractor Name',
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
          type: 'dropdown',
          label: 'Time of Arrival',
          options: ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'],
          required: false
        },
        {
          id: 'timeOfDeparture',
          type: 'dropdown',
          label: 'Time of Departure',
          options: ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'],
          required: false
        },
        {
          id: 'weather',
          type: 'dropdown',
          label: 'Weather',
          options: ['Sunny', 'Cloudy', 'Rain'],
          required: false
        },
        {
          id: 'inspectionItem',
          type: 'text',
          label: 'Inspection Item',
          placeholder: 'Concrete Pads',
          required: false
        },
        {
          id: 'structuralElementLocation',
          type: 'text',
          label: 'Structural Element & Location',
          placeholder: 'e.g. Pads CPD-1 through CPD-6 at Equipment Level 1',
          required: false
        },
        {
          id: 'specialInspectionReportNumber',
          type: 'text',
          label: 'Special Inspection Report #',
          placeholder: 'Report No.',
          required: false
        },
        {
          id: 'dateOfIssuance',
          type: 'date',
          label: 'Date of Issuance',
          required: false
        },
        // 5 Checkboxes
        {
          id: 'deviationsFromDesign',
          type: 'checkbox',
          label: 'Deviations from design documents'
        },
        {
          id: 'observationsContradictingConditions',
          type: 'checkbox',
          label: 'Observations contradicting anticipated field conditions'
        },
        {
          id: 'workImproperlyExecuted',
          type: 'checkbox',
          label: 'Work improperly executed'
        },
        {
          id: 'unsafeJobConditions',
          type: 'checkbox',
          label: 'Unsafe job conditions'
        },
        {
          id: 'precautionsTaken',
          type: 'checkbox',
          label: 'Precautions taken if work was stopped'
        }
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
          placeholder: 'Subgrade prep, formwork, reinforcement, placement, finishing & curing of concrete pads',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Pads CPD-1 through CPD-6 at Equipment Level 1',
          required: false
        },
        {
          id: 'drawingsVerified',
          type: 'text',
          label: 'Drawings & details verified per',
          placeholder: 'FO-119.00 (Pad Layout); FO-219.00 (Rebar & Embed Details)',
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
          placeholder: 'CPD-Sub001 (Subgrade & Formwork); CPD-Sub002 (Rebar & Embeds)',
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
          narrative += `Drawings & details verified per ${data.drawingsVerified}`;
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
          id: 'padDimensionsElevation',
          type: 'text',
          label: 'Pad dimensions & elevation',
          placeholder: '4" slab on 6" compacted CR-6 subbase; Elev. 0.00\'',
          required: false
        },
        {
          id: 'padDimensionsElevation_photo',
          type: 'photo',
          label: 'PAD_1 - Pad Dimensions & Elevation Detail',
          description: 'Document pad dimensions and elevation verification'
        },
        {
          id: 'subgradePrepCompaction',
          type: 'text',
          label: 'Subgrade prep & compaction',
          placeholder: '95% Proctor density at 6" depth; moisture conditioned',
          required: false
        },
        {
          id: 'subgradePrepCompaction_photo',
          type: 'photo',
          label: 'PAD_2 - Subgrade Prep & Compaction',
          description: 'Document subgrade preparation and compaction process'
        },
        {
          id: 'formworkEdgeBoards',
          type: 'text',
          label: 'Formwork & edge boards',
          placeholder: '2×6 treated lumber; braced per FO-119.00',
          required: false
        },
        {
          id: 'formworkEdgeBoards_photo',
          type: 'photo',
          label: 'PAD_3 - Formwork & Edge Detail',
          description: 'Document formwork and edge board configuration'
        },
        {
          id: 'reinforcementLayout',
          type: 'text',
          label: 'Reinforcement layout',
          placeholder: '#4 bars @ 12" O.C. each way; clear cover 1½"',
          required: false
        },
        {
          id: 'reinforcementLayout_photo',
          type: 'photo',
          label: 'PAD_4 - Reinforcement Layout & Cover Verification',
          description: 'Document reinforcement layout and cover verification'
        },
        {
          id: 'rebarLapSpliceLengths',
          type: 'text',
          label: 'Rebar lap splice lengths',
          placeholder: '40 bar-diameters per FO-219.00',
          required: false
        },
        {
          id: 'rebarLapSpliceLengths_photo',
          type: 'photo',
          label: 'PAD_5 - Rebar Lap Splice Detail',
          description: 'Document rebar lap splice length verification'
        },
        {
          id: 'embedPlatesAnchorBolts',
          type: 'text',
          label: 'Embed plates & anchor bolts',
          placeholder: '6"×6"×½" A36 plates; ¾" anchor bolts per CPD-Sub002',
          required: false
        },
        {
          id: 'embedPlatesAnchorBolts_photo',
          type: 'photo',
          label: 'PAD_6 - Embed Plate & Anchor Bolt Position',
          description: 'Document embed plate and anchor bolt positioning'
        },
        {
          id: 'concreteMixSlump',
          type: 'text',
          label: 'Concrete mix & slump',
          placeholder: '4,000 psi mix; Slump 3" ± 1"',
          required: false
        },
        {
          id: 'concreteMixSlump_photo',
          type: 'photo',
          label: 'PAD_7 - Concrete Mix & Slump Documentation',
          description: 'Document concrete mix and slump test results'
        },
        {
          id: 'placementConsolidation',
          type: 'text',
          label: 'Placement & consolidation',
          placeholder: 'Pump-placed; hand-trowel finish; vibrator at 1 ft spacing',
          required: false
        },
        {
          id: 'placementConsolidation_photo',
          type: 'photo',
          label: 'PAD_8 - Placement & Consolidation Method',
          description: 'Document concrete placement and consolidation technique'
        },
        {
          id: 'surfaceFinishTolerance',
          type: 'text',
          label: 'Surface finish & tolerance',
          placeholder: 'Broom finish; tolerance ≤ ¼" over 10 ft',
          required: false
        },
        {
          id: 'surfaceFinishTolerance_photo',
          type: 'photo',
          label: 'PAD_9 - Surface Finish & Tolerance Verification',
          description: 'Document surface finish and tolerance verification'
        },
        {
          id: 'curingMethod',
          type: 'text',
          label: 'Curing method',
          placeholder: 'Liquid membrane cure & wet burlap; 7-day duration',
          required: false
        },
        {
          id: 'curingMethod_photo',
          type: 'photo',
          label: 'PAD_10 - Curing Method & Setup',
          description: 'Document curing method application and setup'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.padDimensionsElevation) {
          narrative += `Pad dimensions & elevation: ${data.padDimensionsElevation}. `;
        }
        
        if (data.subgradePrepCompaction) {
          narrative += `Subgrade prep & compaction: ${data.subgradePrepCompaction}. `;
        }
        
        if (data.formworkEdgeBoards) {
          narrative += `Formwork & edge boards: ${data.formworkEdgeBoards}. `;
        }
        
        if (data.reinforcementLayout) {
          narrative += `Reinforcement layout: ${data.reinforcementLayout}. `;
        }
        
        if (data.rebarLapSpliceLengths) {
          narrative += `Rebar lap splice lengths: ${data.rebarLapSpliceLengths}. `;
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
        
        if (data.surfaceFinishTolerance) {
          narrative += `Surface finish & tolerance: ${data.surfaceFinishTolerance}. `;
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
          placeholder: 'Truck #09; Mix ID CP-4K; 4,000 psi',
          required: false
        },
        {
          id: 'concreteDeliveryTicket_photo',
          type: 'photo',
          label: 'PAD_M1 - Concrete Delivery & Mix Ticket',
          description: 'Document concrete delivery ticket and mix information'
        },
        {
          id: 'slumpTemperatureTest',
          type: 'text',
          label: 'Slump & temperature test',
          placeholder: 'Slump 3"; Temp 72°F',
          required: false
        },
        {
          id: 'slumpTemperatureTest_photo',
          type: 'photo',
          label: 'PAD_M2 - Slump & Temperature Test Record',
          description: 'Document slump and temperature test measurements'
        },
        {
          id: 'rebarMillCertificates',
          type: 'text',
          label: 'Rebar mill certificates',
          placeholder: 'Cert #RB-1001; Grade 60',
          required: false
        },
        {
          id: 'rebarMillCertificates_photo',
          type: 'photo',
          label: 'PAD_M3 - Rebar Certificate Sample',
          description: 'Document rebar mill certificate and grade verification'
        },
        {
          id: 'barBendTensileTest',
          type: 'text',
          label: 'Bar bend & tensile test',
          placeholder: '6° hook; Tensile > 60 ksi',
          required: false
        },
        {
          id: 'barBendTensileTest_photo',
          type: 'photo',
          label: 'PAD_M4 - Bar Bend & Tensile Test Report',
          description: 'Document bar bend and tensile test results'
        },
        {
          id: 'subgradeCompactionTest',
          type: 'text',
          label: 'Subgrade compaction test',
          placeholder: '95% Proctor at 6" depth',
          required: false
        },
        {
          id: 'subgradeCompactionTest_photo',
          type: 'photo',
          label: 'PAD_M5 - Subgrade Compaction Test Setup',
          description: 'Document subgrade compaction test setup and results'
        },
        {
          id: 'embedPlateWeldDimensionVerification',
          type: 'text',
          label: 'Embed plate weld & dimension verification',
          placeholder: 'Fillet weld per WPS-E12; plate 6"×6"×½"',
          required: false
        },
        {
          id: 'embedPlateWeldDimensionVerification_photo',
          type: 'photo',
          label: 'PAD_M6 - Embed Plate Weld & WPS Documentation',
          description: 'Document embed plate weld and dimension verification'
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
        
        if (data.subgradeCompactionTest) {
          narrative += `Subgrade compaction test: ${data.subgradeCompactionTest}. `;
        }
        
        if (data.embedPlateWeldDimensionVerification) {
          narrative += `Embed plate weld & dimension verification: ${data.embedPlateWeldDimensionVerification}.`;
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
    'padDimensionsElevation_photo': 'PAD_1',
    'subgradePrepCompaction_photo': 'PAD_2',
    'formworkEdgeBoards_photo': 'PAD_3',
    'reinforcementLayout_photo': 'PAD_4',
    'rebarLapSpliceLengths_photo': 'PAD_5',
    'embedPlatesAnchorBolts_photo': 'PAD_6',
    'concreteMixSlump_photo': 'PAD_7',
    'placementConsolidation_photo': 'PAD_8',
    'surfaceFinishTolerance_photo': 'PAD_9',
    'curingMethod_photo': 'PAD_10',
    
    // Materials & Testing photos
    'concreteDeliveryTicket_photo': 'PAD_M1',
    'slumpTemperatureTest_photo': 'PAD_M2',
    'rebarMillCertificates_photo': 'PAD_M3',
    'barBendTensileTest_photo': 'PAD_M4',
    'subgradeCompactionTest_photo': 'PAD_M5',
    'embedPlateWeldDimensionVerification_photo': 'PAD_M6'
  }
};