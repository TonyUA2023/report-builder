// config/inspections/elevatorPitConfig.ts

import { InspectionConfig } from './types';

export const elevatorPitConfig: InspectionConfig = {
  id: 'elevator-pit-walls',
  title: 'Elevator Pit Walls & Slabs Inspection',
  subtitle: 'Special Inspection - Reinforced Concrete Placement',
  defaultInspectionItem: 'Elevator Pit Walls & Slabs',
  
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
          placeholder: 'Formwork, reinforcement, embeds, drainage, concrete placement & curing',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Elevator Pits EP-1–EP-3 at Levels B2-B3',
          required: false
        },
        {
          id: 'drawingsVerified',
          type: 'text',
          label: 'Drawings verified',
          placeholder: 'FO-118.00 (Pit Layout); FO-218.00 (Rebar & Embed Details)',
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
          placeholder: 'EP-Sub001 (Formwork); EP-Sub002 (Rebar); EP-Sub003 (Waterproofing)',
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
          placeholder: 'ACI 318; ASTM A615; ASTM C94; ICC-ES AC212',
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
          id: 'pitDimensionsElevations',
          type: 'text',
          label: 'Pit dimensions & elevations',
          placeholder: 'Walls: 8" thick; height 6\'; slab: 10" thick; Elev. -12.00\'',
          required: false
        },
        {
          id: 'pitDimensionsElevations_photo',
          type: 'photo',
          label: 'EP_1 - Pit Wall & Slab Cross-Section & Elevation',
          description: 'Document pit wall and slab dimensions and elevation verification'
        },
        {
          id: 'excavationSupport',
          type: 'text',
          label: 'Excavation support',
          placeholder: 'Timber shores @ 4\' O.C.; steel soldier beams per detail FO-118.00',
          required: false
        },
        {
          id: 'excavationSupport_photo',
          type: 'photo',
          label: 'EP_2 - Excavation Support & Shore Detail',
          description: 'Document excavation support and timber shoring configuration'
        },
        {
          id: 'wallReinforcementLayout',
          type: 'text',
          label: 'Wall reinforcement layout',
          placeholder: '#5 bars @ 12" O.C. vert.; #4 ties @ 8" O.C. horiz.; 2" cover',
          required: false
        },
        {
          id: 'wallReinforcementLayout_photo',
          type: 'photo',
          label: 'EP_3 - Wall Reinforcement Layout & Cover',
          description: 'Document wall reinforcement layout and cover verification'
        },
        {
          id: 'slabReinforcementLayout',
          type: 'text',
          label: 'Slab reinforcement layout',
          placeholder: '#4 bars @ 8" O.C. both ways; welded wire mesh 6×6-W2.9×W2.9',
          required: false
        },
        {
          id: 'slabReinforcementLayout_photo',
          type: 'photo',
          label: 'EP_4 - Slab Mesh & Rebar Layout',
          description: 'Document slab mesh and rebar layout configuration'
        },
        {
          id: 'embedPlatesSleevestBlockOuts',
          type: 'text',
          label: 'Embed plates, sleeves & block-outs',
          placeholder: '4"×4"×½" plate embeds; 1" conduit sleeves per EP-Sub003',
          required: false
        },
        {
          id: 'embedPlatesSleevestBlockOuts_photo',
          type: 'photo',
          label: 'EP_5 - Embed Plate & Sleeve Position',
          description: 'Document embed plate and conduit sleeve positions'
        },
        {
          id: 'drainageMembrane',
          type: 'text',
          label: 'Drainage & membrane',
          placeholder: 'Geo-drain mat & 60 mil membrane; weep holes @ 12" O.C.',
          required: false
        },
        {
          id: 'drainageMembrane_photo',
          type: 'photo',
          label: 'EP_6 - Drainage Mat & Membrane Installation',
          description: 'Document drainage mat and waterproof membrane installation'
        },
        {
          id: 'jointDetailBetweenWallSlab',
          type: 'text',
          label: 'Joint detail between wall & slab',
          placeholder: 'Chamfered keyway 1"×1"; waterstop per FO-218.00',
          required: false
        },
        {
          id: 'jointDetailBetweenWallSlab_photo',
          type: 'photo',
          label: 'EP_7 - Wall-Slab Joint Keyway & Waterstop',
          description: 'Document wall-slab joint keyway and waterstop installation'
        },
        {
          id: 'concreteMixSlump',
          type: 'text',
          label: 'Concrete mix & slump',
          placeholder: '4,500 psi; Slump 3" ± 1"',
          required: false
        },
        {
          id: 'concreteMixSlump_photo',
          type: 'photo',
          label: 'EP_8 - Concrete Slump & Mix Ticket',
          description: 'Document concrete mix and slump test results'
        },
        {
          id: 'placementConsolidation',
          type: 'text',
          label: 'Placement & consolidation',
          placeholder: 'Pump-placed; internal vibrator @ 18" intervals',
          required: false
        },
        {
          id: 'placementConsolidation_photo',
          type: 'photo',
          label: 'EP_9 - Vibrator Use & Consolidation',
          description: 'Document concrete placement and vibrator use'
        },
        {
          id: 'curingMethod',
          type: 'text',
          label: 'Curing method',
          placeholder: 'Wet burlap on walls & membrane cure on slab; 7 days',
          required: false
        },
        {
          id: 'curingMethod_photo',
          type: 'photo',
          label: 'EP_10 - Curing Setup (Burlap & Membrane)',
          description: 'Document curing method setup for walls and slab'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.pitDimensionsElevations) {
          narrative += `Pit dimensions & elevations: ${data.pitDimensionsElevations}. `;
        }
        
        if (data.excavationSupport) {
          narrative += `Excavation support: ${data.excavationSupport}. `;
        }
        
        if (data.wallReinforcementLayout) {
          narrative += `Wall reinforcement layout: ${data.wallReinforcementLayout}. `;
        }
        
        if (data.slabReinforcementLayout) {
          narrative += `Slab reinforcement layout: ${data.slabReinforcementLayout}. `;
        }
        
        if (data.embedPlatesSleevestBlockOuts) {
          narrative += `Embed plates, sleeves & block-outs: ${data.embedPlatesSleevestBlockOuts}. `;
        }
        
        if (data.drainageMembrane) {
          narrative += `Drainage & membrane: ${data.drainageMembrane}. `;
        }
        
        if (data.jointDetailBetweenWallSlab) {
          narrative += `Joint detail between wall & slab: ${data.jointDetailBetweenWallSlab}. `;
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
          placeholder: 'Truck #02; Mix ID EP-4H; 4,500 psi',
          required: false
        },
        {
          id: 'concreteDeliveryTicket_photo',
          type: 'photo',
          label: 'EP_M1 - Concrete Delivery & Mix Ticket',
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
          label: 'EP_M2 - Slump & Temperature Test Record',
          description: 'Document slump and temperature test measurements'
        },
        {
          id: 'rebarMillCertificates',
          type: 'text',
          label: 'Rebar mill certificates',
          placeholder: 'Cert #RB-1015; Grade 60',
          required: false
        },
        {
          id: 'rebarMillCertificates_photo',
          type: 'photo',
          label: 'EP_M3 - Rebar Certificate Sample',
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
          label: 'EP_M4 - Bar Bend & Tensile Test Report',
          description: 'Document bar bend and tensile test results'
        },
        {
          id: 'waterproofingAdhesionTest',
          type: 'text',
          label: 'Waterproofing adhesion test',
          placeholder: 'Peel test ≥ 2 N/m to concrete',
          required: false
        },
        {
          id: 'waterproofingAdhesionTest_photo',
          type: 'photo',
          label: 'EP_M5 - Waterproofing Adhesion Test Detail',
          description: 'Document waterproofing adhesion test per ICC-ES AC212'
        },
        {
          id: 'excavationBracingPullOutTest',
          type: 'text',
          label: 'Excavation bracing pull-out test (if required)',
          placeholder: 'Load 1 kip; deflection < ¼"',
          required: false
        },
        {
          id: 'excavationBracingPullOutTest_photo',
          type: 'photo',
          label: 'EP_M6 - Bracing Pull-Out Test Setup',
          description: 'Document excavation bracing pull-out test setup and results'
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
        
        if (data.waterproofingAdhesionTest) {
          narrative += `Waterproofing adhesion test: ${data.waterproofingAdhesionTest}. `;
        }
        
        if (data.excavationBracingPullOutTest) {
          narrative += `Excavation bracing pull-out test: ${data.excavationBracingPullOutTest}.`;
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
    'pitDimensionsElevations_photo': 'EP_1',
    'excavationSupport_photo': 'EP_2',
    'wallReinforcementLayout_photo': 'EP_3',
    'slabReinforcementLayout_photo': 'EP_4',
    'embedPlatesSleevestBlockOuts_photo': 'EP_5',
    'drainageMembrane_photo': 'EP_6',
    'jointDetailBetweenWallSlab_photo': 'EP_7',
    'concreteMixSlump_photo': 'EP_8',
    'placementConsolidation_photo': 'EP_9',
    'curingMethod_photo': 'EP_10',
    
    // Materials & Testing photos
    'concreteDeliveryTicket_photo': 'EP_M1',
    'slumpTemperatureTest_photo': 'EP_M2',
    'rebarMillCertificates_photo': 'EP_M3',
    'barBendTensileTest_photo': 'EP_M4',
    'waterproofingAdhesionTest_photo': 'EP_M5',
    'excavationBracingPullOutTest_photo': 'EP_M6'
  }
};