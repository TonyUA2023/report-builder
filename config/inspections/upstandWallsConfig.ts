// config/inspections/upstandWallsConfig.ts

import { InspectionConfig } from './types';

export const upstandWallsConfig: InspectionConfig = {
  id: 'upstand-walls',
  title: 'Upstand Walls / Plinths Inspection',
  subtitle: 'Special Inspection - Reinforced Concrete Placement',
  defaultInspectionItem: 'Upstand Walls / Plinths',
  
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
          placeholder: 'Contractor Subcontractor Name',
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
          placeholder: 'Upstand Walls / Plinths',
          required: false
        },
        {
          id: 'structuralElementLocation',
          type: 'text',
          label: 'Structural Element Inspected & Location',
          placeholder: 'e.g. Plinth Walls PW-1 to PW-6 at Foundation Level; Upstands U-1',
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
        // Checkboxes específicos para Upstand Walls / Plinths
        {
          id: 'deviationsFromWallLayout',
          type: 'checkbox',
          label: 'Deviations from upstand/plinth wall layout or dimensions'
        },
        {
          id: 'formworkPlumbLevelIssues',
          type: 'checkbox',
          label: 'Formwork plumb/level issues or inadequate bracing'
        },
        {
          id: 'reinforcementMissing',
          type: 'checkbox',
          label: 'Reinforcement missing, mis-placed, or incorrect cover'
        },
        {
          id: 'transverseTieDeficiencies',
          type: 'checkbox',
          label: 'Transverse tie/stirrup deficiencies or spacing issues'
        },
        {
          id: 'embedPlateIssues',
          type: 'checkbox',
          label: 'Embed plate or sleeve placement issues'
        },
        {
          id: 'controlJointDefects',
          type: 'checkbox',
          label: 'Control joint insert or sealant defects'
        },
        {
          id: 'concreteMixSlumpTemperature',
          type: 'checkbox',
          label: 'Concrete mix, slump, or temperature out of spec'
        },
        {
          id: 'inadequateConsolidation',
          type: 'checkbox',
          label: 'Inadequate consolidation or honeycombing'
        },
        {
          id: 'improperCuring',
          type: 'checkbox',
          label: 'Improper curing or premature form removal'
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
          placeholder: 'Formwork, reinforcement, embeds, concrete placement & curing',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Plinth Walls PW-1 to PW-6 at Foundation Level; Upstands U-1',
          required: false
        },
        {
          id: 'drawingsVerified',
          type: 'text',
          label: 'Drawings verified',
          placeholder: 'FO-117.05 (Upstand Walls); FO-217.05 (Rebar & Embed Details)',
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
          placeholder: 'PW-Sub001 (Formwork); PW-Sub002 (Rebar); PW-Sub003 (Embeds)',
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
          id: 'wallThicknessHeightElevation',
          type: 'text',
          label: 'Wall thickness, height & elevation',
          placeholder: '8" thick; height 18"; Elev. +12.00\'',
          required: false
        },
        {
          id: 'wallThicknessHeightElevation_photo',
          type: 'photo',
          label: 'PW_1 - Upstand Wall PW-1 Section & Elevation Detail',
          description: 'Document upstand wall thickness, height and elevation verification'
        },
        {
          id: 'formworkTypeBracing',
          type: 'text',
          label: 'Formwork type & bracing',
          placeholder: 'Plywood-faced; wales 2×6×½" @ 24" O.C.; diagonal shores',
          required: false
        },
        {
          id: 'formworkTypeBracing_photo',
          type: 'photo',
          label: 'PW_2 - Formwork & Bracing Layout',
          description: 'Document formwork type and diagonal bracing configuration'
        },
        {
          id: 'verticalReinforcement',
          type: 'text',
          label: 'Vertical reinforcement',
          placeholder: '#5 bars @ 12" O.C.; clear cover 2"',
          required: false
        },
        {
          id: 'verticalReinforcement_photo',
          type: 'photo',
          label: 'PW_3 - Vertical Rebar & Cover Verification',
          description: 'Document vertical reinforcement placement and cover verification'
        },
        {
          id: 'transverseTiesStirrups',
          type: 'text',
          label: 'Transverse ties (stirrups)',
          placeholder: '#4 @ 8" O.C. continuous',
          required: false
        },
        {
          id: 'transverseTiesStirrups_photo',
          type: 'photo',
          label: 'PW_4 - Stirrup Spacing & Tie Detail',
          description: 'Document stirrup spacing and tie configuration'
        },
        {
          id: 'rebarSpliceDevelopmentLength',
          type: 'text',
          label: 'Rebar splice & development length',
          placeholder: '40 bar-diameters per FO-217.05',
          required: false
        },
        {
          id: 'rebarSpliceDevelopmentLength_photo',
          type: 'photo',
          label: 'PW_5 - Rebar Splice & Development Length Detail',
          description: 'Document rebar splice and development length verification'
        },
        {
          id: 'embedPlatesSleevestBlockOuts',
          type: 'text',
          label: 'Embed plates, sleeves & block-outs',
          placeholder: '4"×4"×½" plates; ¾" sleeves per PW-Sub003',
          required: false
        },
        {
          id: 'embedPlatesSleevestBlockOuts_photo',
          type: 'photo',
          label: 'PW_6 - Embed Plate & Sleeve Position',
          description: 'Document embed plate and sleeve positions'
        },
        {
          id: 'controlJointSealantInsert',
          type: 'text',
          label: 'Control joint / sealant insert',
          placeholder: 'PVC waterstop @ 20\' O.C.; sealant bead per detail CJ-20',
          required: false
        },
        {
          id: 'controlJointSealantInsert_photo',
          type: 'photo',
          label: 'PW_7 - Control Joint Insert & Sealant Application',
          description: 'Document control joint insert and sealant application'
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
          label: 'PW_8 - Concrete Mix & Slump Test Documentation',
          description: 'Document concrete mix and slump test results'
        },
        {
          id: 'placementConsolidation',
          type: 'text',
          label: 'Placement & consolidation',
          placeholder: 'Pump-placed; internal vibrator at 18" intervals',
          required: false
        },
        {
          id: 'placementConsolidation_photo',
          type: 'photo',
          label: 'PW_9 - Vibrator Use & Consolidation',
          description: 'Document concrete placement and vibrator use'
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
          label: 'PW_10 - Curing Setup (Burlap & Mist)',
          description: 'Document curing method setup and coverage'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.wallThicknessHeightElevation) {
          narrative += `Wall thickness, height & elevation: ${data.wallThicknessHeightElevation}. `;
        }
        
        if (data.formworkTypeBracing) {
          narrative += `Formwork type & bracing: ${data.formworkTypeBracing}. `;
        }
        
        if (data.verticalReinforcement) {
          narrative += `Vertical reinforcement: ${data.verticalReinforcement}. `;
        }
        
        if (data.transverseTiesStirrups) {
          narrative += `Transverse ties (stirrups): ${data.transverseTiesStirrups}. `;
        }
        
        if (data.rebarSpliceDevelopmentLength) {
          narrative += `Rebar splice & development length: ${data.rebarSpliceDevelopmentLength}. `;
        }
        
        if (data.embedPlatesSleevestBlockOuts) {
          narrative += `Embed plates, sleeves & block-outs: ${data.embedPlatesSleevestBlockOuts}. `;
        }
        
        if (data.controlJointSealantInsert) {
          narrative += `Control joint / sealant insert: ${data.controlJointSealantInsert}. `;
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
          placeholder: 'Truck #23; Mix ID PW-4K; 4,000 psi',
          required: false
        },
        {
          id: 'concreteDeliveryTicket_photo',
          type: 'photo',
          label: 'PW_M1 - Concrete Delivery & Mix Ticket',
          description: 'Document concrete delivery ticket and mix information'
        },
        {
          id: 'slumpTemperatureTest',
          type: 'text',
          label: 'Slump & temperature test',
          placeholder: 'Slump 4"; Temp 65°F',
          required: false
        },
        {
          id: 'slumpTemperatureTest_photo',
          type: 'photo',
          label: 'PW_M2 - Slump & Temperature Test Record',
          description: 'Document slump and temperature test measurements'
        },
        {
          id: 'rebarMillCertificates',
          type: 'text',
          label: 'Rebar mill certificates',
          placeholder: 'Cert #RB-9821; Grade 60',
          required: false
        },
        {
          id: 'rebarMillCertificates_photo',
          type: 'photo',
          label: 'PW_M3 - Rebar Certificate Sample',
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
          label: 'PW_M4 - Bar Bend & Tensile Test Report',
          description: 'Document bar bend and tensile test results'
        },
        {
          id: 'embedPlateWeldDimensionVerification',
          type: 'text',
          label: 'Embed plate weld & dimension verification',
          placeholder: 'Fillet weld per WPS-E11; plate 4"×4"×½"',
          required: false
        },
        {
          id: 'embedPlateWeldDimensionVerification_photo',
          type: 'photo',
          label: 'PW_M5 - Embed Plate Weld WPS Documentation',
          description: 'Document embed plate weld and dimension verification'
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
          label: 'PW_M6 - Formwork Plumb & Level Verification',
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
        
        if (data.embedPlateWeldDimensionVerification) {
          narrative += `Embed plate weld & dimension verification: ${data.embedPlateWeldDimensionVerification}. `;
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
    'wallThicknessHeightElevation_photo': 'PW_1',
    'formworkTypeBracing_photo': 'PW_2',
    'verticalReinforcement_photo': 'PW_3',
    'transverseTiesStirrups_photo': 'PW_4',
    'rebarSpliceDevelopmentLength_photo': 'PW_5',
    'embedPlatesSleevestBlockOuts_photo': 'PW_6',
    'controlJointSealantInsert_photo': 'PW_7',
    'concreteMixSlump_photo': 'PW_8',
    'placementConsolidation_photo': 'PW_9',
    'curingMethod_photo': 'PW_10',
    
    // Materials & Testing photos
    'concreteDeliveryTicket_photo': 'PW_M1',
    'slumpTemperatureTest_photo': 'PW_M2',
    'rebarMillCertificates_photo': 'PW_M3',
    'barBendTensileTest_photo': 'PW_M4',
    'embedPlateWeldDimensionVerification_photo': 'PW_M5',
    'formworkPlumbLevelCheck_photo': 'PW_M6'
  }
};