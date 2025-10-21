// config/inspections/coreWallsConfig.ts

import { InspectionConfig } from './types';

export const coreWallsConfig: InspectionConfig = {
  id: 'core-walls',
  title: 'Core Walls Inspection',
  subtitle: 'Special Inspection - Reinforced Concrete Placement',
  defaultInspectionItem: 'Core Walls',
  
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
          placeholder: 'Formwork, reinforcement, embeds/inserts, concrete placement & curing',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Core Walls CW-1 through CW-4 at Levels 1-5, Elevator & Stair Cores',
          required: false
        },
        {
          id: 'drawingsVerified',
          type: 'text',
          label: 'Drawings verified',
          placeholder: 'FO-108.00 (Core Wall Layout); FO-208.00 (Rebar & Boundary Cage Details)',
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
          placeholder: 'CW-Sub001 (Formwork); CW-Sub002 (Rebar & Cages); CW-Sub003 (Embeds/Inserts)',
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
          id: 'wallThicknessHeight',
          type: 'text',
          label: 'Wall thickness & height',
          placeholder: '8" thick; height 12\'',
          required: false
        },
        {
          id: 'wallThicknessHeight_photo',
          type: 'photo',
          label: 'CW_1 - Core Wall CW_1 Thickness & Height Detail',
          description: 'Document core wall thickness and height verification'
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
          label: 'CW_2 - Formwork & Bracing Layout',
          description: 'Document formwork type and diagonal bracing configuration'
        },
        {
          id: 'verticalReinforcement',
          type: 'text',
          label: 'Vertical reinforcement',
          placeholder: '#8 bars @ 12" O.C.; 4-leg boundary cages @ corners',
          required: false
        },
        {
          id: 'verticalReinforcement_photo',
          type: 'photo',
          label: 'CW_3 - Vertical Rebar & Boundary Cage Detail',
          description: 'Document vertical reinforcement and boundary cage placement at corners'
        },
        {
          id: 'horizontalTiesConfinementBars',
          type: 'text',
          label: 'Horizontal ties & confinement bars',
          placeholder: '#5 ties @ 8" O.C.; #3 bars @ 6" O.C. around perimeter',
          required: false
        },
        {
          id: 'horizontalTiesConfinementBars_photo',
          type: 'photo',
          label: 'CW_4 - Horizontal Tie & Confinement Bar Layout',
          description: 'Document horizontal ties and confinement bar placement around perimeter'
        },
        {
          id: 'lapSpliceDevelopmentLength',
          type: 'text',
          label: 'Lap splice & development length',
          placeholder: '40 bar-diameters per FO-208.00',
          required: false
        },
        {
          id: 'lapSpliceDevelopmentLength_photo',
          type: 'photo',
          label: 'CW_5 - Rebar Splice & Development Length',
          description: 'Document rebar splice and development length verification'
        },
        {
          id: 'embedPlatesBlockOutsSleeves',
          type: 'text',
          label: 'Embed plates, block-outs & sleeves',
          placeholder: '6"×6"×½" plates; conduit sleeves per CW-Sub003',
          required: false
        },
        {
          id: 'embedPlatesBlockOutsSleeves_photo',
          type: 'photo',
          label: 'CW_6 - Embed Plates & Conduit Sleeve Position',
          description: 'Document embed plates and conduit sleeve positions'
        },
        {
          id: 'controlCrackControlInserts',
          type: 'text',
          label: 'Control/crack-control inserts',
          placeholder: 'PVC waterstop @ 20\' O.C.; joint filler @ top',
          required: false
        },
        {
          id: 'controlCrackControlInserts_photo',
          type: 'photo',
          label: 'CW_7 - Control Insert & Joint Waterstop',
          description: 'Document control insert and joint waterstop installation'
        },
        {
          id: 'concreteMixSlumpTemperature',
          type: 'text',
          label: 'Concrete mix, slump & temperature',
          placeholder: '5,000 psi; Slump 3" ± 1"; Temp 60–75°F',
          required: false
        },
        {
          id: 'concreteMixSlumpTemperature_photo',
          type: 'photo',
          label: 'CW_8 - Concrete Mix & Slump Documentation',
          description: 'Document concrete mix and slump test results'
        },
        {
          id: 'placementConsolidation',
          type: 'text',
          label: 'Placement & consolidation',
          placeholder: 'Pump-placed; internal vibrator at 2 ft intervals',
          required: false
        },
        {
          id: 'placementConsolidation_photo',
          type: 'photo',
          label: 'CW_9 - Vibrator Use & Consolidation',
          description: 'Document concrete placement and consolidation method'
        },
        {
          id: 'formRemovalCuring',
          type: 'text',
          label: 'Form removal & curing',
          placeholder: 'Strip forms after 48 hrs; wet burlap & membrane cure 7 days',
          required: false
        },
        {
          id: 'formRemovalCuring_photo',
          type: 'photo',
          label: 'CW_10 - Form Removal & Curing Setup',
          description: 'Document form removal timing and curing setup'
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
        
        if (data.horizontalTiesConfinementBars) {
          narrative += `Horizontal ties & confinement bars: ${data.horizontalTiesConfinementBars}. `;
        }
        
        if (data.lapSpliceDevelopmentLength) {
          narrative += `Lap splice & development length: ${data.lapSpliceDevelopmentLength}. `;
        }
        
        if (data.embedPlatesBlockOutsSleeves) {
          narrative += `Embed plates, block-outs & sleeves: ${data.embedPlatesBlockOutsSleeves}. `;
        }
        
        if (data.controlCrackControlInserts) {
          narrative += `Control/crack-control inserts: ${data.controlCrackControlInserts}. `;
        }
        
        if (data.concreteMixSlumpTemperature) {
          narrative += `Concrete mix, slump & temperature: ${data.concreteMixSlumpTemperature}. `;
        }
        
        if (data.placementConsolidation) {
          narrative += `Placement & consolidation: ${data.placementConsolidation}. `;
        }
        
        if (data.formRemovalCuring) {
          narrative += `Form removal & curing: ${data.formRemovalCuring}.`;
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
          placeholder: 'Truck #14; Mix ID CW-5K; 5,000 psi',
          required: false
        },
        {
          id: 'concreteDeliveryTicket_photo',
          type: 'photo',
          label: 'CW_M1 - Concrete Delivery & Mix Ticket',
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
          label: 'CW_M2 - Slump & Temperature Test Record',
          description: 'Document slump and temperature test measurements'
        },
        {
          id: 'rebarMillCertificates',
          type: 'text',
          label: 'Rebar mill certificates',
          placeholder: 'Cert #RB-9012; Grade 60',
          required: false
        },
        {
          id: 'rebarMillCertificates_photo',
          type: 'photo',
          label: 'CW_M3 - Rebar Certificate Sample',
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
          label: 'CW_M4 - Bar Bend/Tensile Test Result',
          description: 'Document bar bend and tensile test results'
        },
        {
          id: 'confinementBarSpliceWeldCheck',
          type: 'text',
          label: 'Confinement bar splice & weld check',
          placeholder: 'Splice length & weld per WPS-E6',
          required: false
        },
        {
          id: 'confinementBarSpliceWeldCheck_photo',
          type: 'photo',
          label: 'CW_M5 - Confinement Splice/Weld Inspection',
          description: 'Document confinement bar splice and weld verification'
        },
        {
          id: 'embedPlateWeldDimensionVerification',
          type: 'text',
          label: 'Embed plate weld & dimension verification',
          placeholder: 'Fillet weld per WPS-E7; plate 6"×6"×½"',
          required: false
        },
        {
          id: 'embedPlateWeldDimensionVerification_photo',
          type: 'photo',
          label: 'CW_M6 - Embed Plate Weld & Dimension Verification',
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
          label: 'CW_M7 - Formwork Plumb & Level Verification',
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
        
        if (data.confinementBarSpliceWeldCheck) {
          narrative += `Confinement bar splice & weld check: ${data.confinementBarSpliceWeldCheck}. `;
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
    'wallThicknessHeight_photo': 'CW_1',
    'formworkTypeBracing_photo': 'CW_2',
    'verticalReinforcement_photo': 'CW_3',
    'horizontalTiesConfinementBars_photo': 'CW_4',
    'lapSpliceDevelopmentLength_photo': 'CW_5',
    'embedPlatesBlockOutsSleeves_photo': 'CW_6',
    'controlCrackControlInserts_photo': 'CW_7',
    'concreteMixSlumpTemperature_photo': 'CW_8',
    'placementConsolidation_photo': 'CW_9',
    'formRemovalCuring_photo': 'CW_10',
    
    // Materials & Testing photos
    'concreteDeliveryTicket_photo': 'CW_M1',
    'slumpTemperatureTest_photo': 'CW_M2',
    'rebarMillCertificates_photo': 'CW_M3',
    'barBendTensileTest_photo': 'CW_M4',
    'confinementBarSpliceWeldCheck_photo': 'CW_M5',
    'embedPlateWeldDimensionVerification_photo': 'CW_M6',
    'formworkPlumbLevelCheck_photo': 'CW_M7'
  }
};