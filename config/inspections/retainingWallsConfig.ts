// config/inspections/retainingWallsConfig.ts

import { InspectionConfig } from './types';

export const retainingWallsConfig: InspectionConfig = {
  id: 'retaining-walls',
  title: 'Retaining Walls Inspection',
  subtitle: 'Special Inspection - Reinforced Concrete Placement',
  defaultInspectionItem: 'Retaining Walls',
  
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
          placeholder: 'Formwork, reinforcement, embeds, drainage system, concrete & curing',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Retaining Walls RW-1 through RW-4, West retaining structure',
          required: false
        },
        {
          id: 'drawingsVerified',
          type: 'text',
          label: 'Drawings verified',
          placeholder: 'FO-110.00 (Wall Layout); FO-210.00 (Rebar & Drainage Details)',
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
          placeholder: 'RW-Sub001 (Formwork); RW-Sub002 (Rebar); RW-Sub003 (Drainage)',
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
          placeholder: 'ACI 318; ASTM A615; ASTM C94; ACI 350R',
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
          id: 'wallDimensionsBatter',
          type: 'text',
          label: 'Wall dimensions & batter',
          placeholder: '8" thick; height 8\'; batter 1:12',
          required: false
        },
        {
          id: 'wallDimensionsBatter_photo',
          type: 'photo',
          label: 'RW_1 - Retaining Wall RW-1 Dimensions & Batter',
          description: 'Document wall dimensions and batter verification'
        },
        {
          id: 'formworkTypeBracing',
          type: 'text',
          label: 'Formwork type & bracing',
          placeholder: 'Plywood-faced; wales 3×8×14\' @ 24" O.C.; diagonal shores',
          required: false
        },
        {
          id: 'formworkTypeBracing_photo',
          type: 'photo',
          label: 'RW_2 - Formwork & Bracing Detail',
          description: 'Document formwork type and bracing configuration'
        },
        {
          id: 'verticalReinforcement',
          type: 'text',
          label: 'Vertical reinforcement',
          placeholder: '#6 bars @ 12" O.C.; continuous along elevation',
          required: false
        },
        {
          id: 'verticalReinforcement_photo',
          type: 'photo',
          label: 'RW_3 - Vertical Rebar Layout',
          description: 'Document vertical reinforcement placement and spacing'
        },
        {
          id: 'horizontalReinforcement',
          type: 'text',
          label: 'Horizontal reinforcement',
          placeholder: '#5 bars @ 8" O.C. in stem; #4 bars in toe & heel',
          required: false
        },
        {
          id: 'horizontalReinforcement_photo',
          type: 'photo',
          label: 'RW_4 - Horizontal Rebar & Toe/Heel Bars',
          description: 'Document horizontal reinforcement in stem, toe and heel'
        },
        {
          id: 'drainageMembrane',
          type: 'text',
          label: 'Drainage & membrane',
          placeholder: 'Geo-drain mat & 60 mil membrane; weep holes @ 24" O.C.',
          required: false
        },
        {
          id: 'drainageMembrane_photo',
          type: 'photo',
          label: 'RW_5 - Drainage Mat & Membrane Installation',
          description: 'Document drainage system and membrane installation'
        },
        {
          id: 'embedPlatesTieBacksDowels',
          type: 'text',
          label: 'Embed plates, tie-backs & dowels',
          placeholder: '4"×4"×½" plates; ¾" dowels per RW-Sub003',
          required: false
        },
        {
          id: 'embedPlatesTieBacksDowels_photo',
          type: 'photo',
          label: 'RW_6 - Embed Plate & Tie-Back Detail',
          description: 'Document embed plates and tie-back positions'
        },
        {
          id: 'rebarSpliceLap',
          type: 'text',
          label: 'Rebar splice & lap',
          placeholder: '40 bar-diameter overlap per FO-210.00',
          required: false
        },
        {
          id: 'rebarSpliceLap_photo',
          type: 'photo',
          label: 'RW_7 - Rebar Splice & Lap Detail',
          description: 'Document rebar splice and lap length verification'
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
          label: 'RW_8 - Concrete Slump & Mix Ticket',
          description: 'Document concrete mix and slump test verification'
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
          label: 'RW_9 - Vibrator Use & Consolidation',
          description: 'Document concrete placement and consolidation method'
        },
        {
          id: 'curingMethod',
          type: 'text',
          label: 'Curing method',
          placeholder: 'Wet burlap & membrane cure; 7-day duration',
          required: false
        },
        {
          id: 'curingMethod_photo',
          type: 'photo',
          label: 'RW_10 - Curing Setup (Burlap & Membrane)',
          description: 'Document curing method and membrane application'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.wallDimensionsBatter) {
          narrative += `Wall dimensions & batter: ${data.wallDimensionsBatter}. `;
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
        
        if (data.drainageMembrane) {
          narrative += `Drainage & membrane: ${data.drainageMembrane}. `;
        }
        
        if (data.embedPlatesTieBacksDowels) {
          narrative += `Embed plates, tie-backs & dowels: ${data.embedPlatesTieBacksDowels}. `;
        }
        
        if (data.rebarSpliceLap) {
          narrative += `Rebar splice & lap: ${data.rebarSpliceLap}. `;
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
          placeholder: 'Truck #19; Mix ID RW-4K; 4,000 psi',
          required: false
        },
        {
          id: 'concreteDeliveryTicket_photo',
          type: 'photo',
          label: 'RW_M1 - Concrete Delivery & Slump Record',
          description: 'Document concrete delivery ticket and mix information'
        },
        {
          id: 'slumpTemperatureTest',
          type: 'text',
          label: 'Slump & temperature test',
          placeholder: 'Slump 4"; Temp 62°F',
          required: false
        },
        {
          id: 'slumpTemperatureTest_photo',
          type: 'photo',
          label: 'RW_M2 - Slump & Temperature Test Documentation',
          description: 'Document slump and temperature test measurements'
        },
        {
          id: 'rebarMillCertificates',
          type: 'text',
          label: 'Rebar mill certificates',
          placeholder: 'Cert #RB-7245; Grade 60',
          required: false
        },
        {
          id: 'rebarMillCertificates_photo',
          type: 'photo',
          label: 'RW_M3 - Rebar Certificate Sample',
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
          label: 'RW_M4 - Bar Bend/Tensile Test Result',
          description: 'Document bar bend and tensile test results'
        },
        {
          id: 'membraneAdhesionContinuityCheck',
          type: 'text',
          label: 'Membrane adhesion & continuity check',
          placeholder: 'Peel test; no voids',
          required: false
        },
        {
          id: 'membraneAdhesionContinuityCheck_photo',
          type: 'photo',
          label: 'RW_M5 - Membrane Adhesion & Peel Test',
          description: 'Document membrane adhesion and continuity verification'
        },
        {
          id: 'drainMatCompressionFlowTest',
          type: 'text',
          label: 'Drain mat compression & flow test',
          placeholder: 'Flow > 1 gal/min/ft²; compression < 0.1"',
          required: false
        },
        {
          id: 'drainMatCompressionFlowTest_photo',
          type: 'photo',
          label: 'RW_M6 - Drain Mat Flow & Compression Test',
          description: 'Document drain mat flow and compression test results'
        },
        {
          id: 'formworkBracingPullOutTest',
          type: 'text',
          label: 'Formwork bracing pull-out test (if req\'d)',
          placeholder: 'Load 1 kip; deflection < ¼"',
          required: false
        },
        {
          id: 'formworkBracingPullOutTest_photo',
          type: 'photo',
          label: 'RW_M7 - Formwork Bracing Pull Test Setup',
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
        
        if (data.membraneAdhesionContinuityCheck) {
          narrative += `Membrane adhesion & continuity check: ${data.membraneAdhesionContinuityCheck}. `;
        }
        
        if (data.drainMatCompressionFlowTest) {
          narrative += `Drain mat compression & flow test: ${data.drainMatCompressionFlowTest}. `;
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
    'wallDimensionsBatter_photo': 'RW_1',
    'formworkTypeBracing_photo': 'RW_2',
    'verticalReinforcement_photo': 'RW_3',
    'horizontalReinforcement_photo': 'RW_4',
    'drainageMembrane_photo': 'RW_5',
    'embedPlatesTieBacksDowels_photo': 'RW_6',
    'rebarSpliceLap_photo': 'RW_7',
    'concreteMixSlump_photo': 'RW_8',
    'placementConsolidation_photo': 'RW_9',
    'curingMethod_photo': 'RW_10',
    
    // Materials & Testing photos
    'concreteDeliveryTicket_photo': 'RW_M1',
    'slumpTemperatureTest_photo': 'RW_M2',
    'rebarMillCertificates_photo': 'RW_M3',
    'barBendTensileTest_photo': 'RW_M4',
    'membraneAdhesionContinuityCheck_photo': 'RW_M5',
    'drainMatCompressionFlowTest_photo': 'RW_M6',
    'formworkBracingPullOutTest_photo': 'RW_M7'
  }
};