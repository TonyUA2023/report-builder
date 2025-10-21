// config/inspections/slabOpeningsConfig.ts

import { InspectionConfig } from './types';

export const slabOpeningsConfig: InspectionConfig = {
  id: 'slab-openings',
  title: 'Slab Openings with Reinforced Edges Inspection',
  subtitle: 'Special Inspection - Reinforced Concrete Placement',
  defaultInspectionItem: 'Slab Openings with Reinforced Edges',
  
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
          placeholder: 'Formwork, reinforcement, embeds, sealant, placement & curing',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Openings O-1 through O-6 at Slab S-101',
          required: false
        },
        {
          id: 'drawingsDetailsVerified',
          type: 'text',
          label: 'Drawings & details verified per',
          placeholder: 'FO-119.20 (Opening Layout); FO-219.20 (Edge Beam Details)',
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
          placeholder: 'SOE-Sub001 (Formwork); SOE-Sub002 (Rebar); SOE-Sub003 (Embeds)',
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
          placeholder: 'ACI 318; ASTM A615; ASTM C94; ANSI/SCA A123.20',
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
        
        if (data.drawingsDetailsVerified) {
          narrative += `Drawings & details verified per ${data.drawingsDetailsVerified}`;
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
          id: 'openingDimensionPosition',
          type: 'text',
          label: 'Opening dimension & position',
          placeholder: '3\'×5\' at Grid D-2; center elev. 0"',
          required: false
        },
        {
          id: 'openingDimensionPosition_photo',
          type: 'photo',
          label: 'SOE_1 - Opening Layout & Dimension Detail',
          description: 'Document opening layout and dimension verification'
        },
        {
          id: 'edgeBeamReinforcementLayout',
          type: 'text',
          label: 'Edge beam reinforcement layout',
          placeholder: '#5 bars top & bottom @ 6" O.C.; 4-leg perimeter cage',
          required: false
        },
        {
          id: 'edgeBeamReinforcementLayout_photo',
          type: 'photo',
          label: 'SOE_2 - Edge Beam Rebar Cage Installation',
          description: 'Document edge beam rebar cage installation and configuration'
        },
        {
          id: 'formworkLinerSupport',
          type: 'text',
          label: 'Formwork & liner support',
          placeholder: 'Channel frame with ½" liner; shores @ 24" O.C.',
          required: false
        },
        {
          id: 'formworkLinerSupport_photo',
          type: 'photo',
          label: 'SOE_3 - Formwork & Liner Support Layout',
          description: 'Document formwork and liner support configuration'
        },
        {
          id: 'embedPlatesSleeveLocations',
          type: 'text',
          label: 'Embed plates & sleeve locations',
          placeholder: '4"×4"×½" plates; 1" pipe sleeves per detail',
          required: false
        },
        {
          id: 'embedPlatesSleeveLocations_photo',
          type: 'photo',
          label: 'SOE_4 - Embed Plates & Sleeve Position',
          description: 'Document embed plate and pipe sleeve positions'
        },
        {
          id: 'sealantJointDetail',
          type: 'text',
          label: 'Sealant & joint detail',
          placeholder: 'Backer rod + polyurethane sealant @ joint IS-10',
          required: false
        },
        {
          id: 'sealantJointDetail_photo',
          type: 'photo',
          label: 'SOE_5 - Sealant & Joint Detail',
          description: 'Document sealant and joint detail application'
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
          label: 'SOE_6 - Concrete Mix & Slump Documentation',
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
          label: 'SOE_7 - Vibrator Use & Consolidation',
          description: 'Document concrete placement and vibrator use around openings'
        },
        {
          id: 'surfaceFinishTolerances',
          type: 'text',
          label: 'Surface finish & tolerances',
          placeholder: 'Broom finish flush; tolerance ± ¼" over 10 ft',
          required: false
        },
        {
          id: 'surfaceFinishTolerances_photo',
          type: 'photo',
          label: 'SOE_8 - Surface Finish Verification',
          description: 'Document surface finish and tolerance verification'
        },
        {
          id: 'curingMethod',
          type: 'text',
          label: 'Curing method',
          placeholder: 'Liquid membrane cure + wet burlap; 7-day duration',
          required: false
        },
        {
          id: 'curingMethod_photo',
          type: 'photo',
          label: 'SOE_9 - Curing Setup & Coverage',
          description: 'Document curing method setup and coverage'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.openingDimensionPosition) {
          narrative += `Opening dimension & position: ${data.openingDimensionPosition}. `;
        }
        
        if (data.edgeBeamReinforcementLayout) {
          narrative += `Edge beam reinforcement layout: ${data.edgeBeamReinforcementLayout}. `;
        }
        
        if (data.formworkLinerSupport) {
          narrative += `Formwork & liner support: ${data.formworkLinerSupport}. `;
        }
        
        if (data.embedPlatesSleeveLocations) {
          narrative += `Embed plates & sleeve locations: ${data.embedPlatesSleeveLocations}. `;
        }
        
        if (data.sealantJointDetail) {
          narrative += `Sealant & joint detail: ${data.sealantJointDetail}. `;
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
          placeholder: 'Truck #11; Mix ID SOE-4K; 4,000 psi',
          required: false
        },
        {
          id: 'concreteDeliveryTicket_photo',
          type: 'photo',
          label: 'SOE_M1 - Concrete Delivery & Mix Ticket',
          description: 'Document concrete delivery ticket and mix information'
        },
        {
          id: 'slumpTemperatureTest',
          type: 'text',
          label: 'Slump & temperature test',
          placeholder: 'Slump 4"; Temp 68°F',
          required: false
        },
        {
          id: 'slumpTemperatureTest_photo',
          type: 'photo',
          label: 'SOE_M2 - Slump & Temperature Test Record',
          description: 'Document slump and temperature test measurements'
        },
        {
          id: 'rebarMillCertificates',
          type: 'text',
          label: 'Rebar mill certificates',
          placeholder: 'Cert #RB-3345; Grade 60',
          required: false
        },
        {
          id: 'rebarMillCertificates_photo',
          type: 'photo',
          label: 'SOE_M3 - Rebar Mill Certificate Sample',
          description: 'Document rebar mill certificate and grade verification'
        },
        {
          id: 'reinforcementGaugeCoverCheck',
          type: 'text',
          label: 'Reinforcement gauge & cover check',
          placeholder: 'Stud gauge = 0.625"; cover = 1½"',
          required: false
        },
        {
          id: 'reinforcementGaugeCoverCheck_photo',
          type: 'photo',
          label: 'SOE_M4 - Gauge & Cover Verification',
          description: 'Document reinforcement gauge and cover verification measurements'
        },
        {
          id: 'embedPlateDimensionWeldVerification',
          type: 'text',
          label: 'Embed plate dimension & weld verification',
          placeholder: 'Plate 4"×4"×½"; fillet weld per WPS-E12',
          required: false
        },
        {
          id: 'embedPlateDimensionWeldVerification_photo',
          type: 'photo',
          label: 'SOE_M5 - Embed Plate Weld WPS Documentation',
          description: 'Document embed plate dimension and weld verification'
        },
        {
          id: 'sealantAdhesionTest',
          type: 'text',
          label: 'Sealant adhesion test',
          placeholder: 'Peel ≥ 2 lb/in; no voids',
          required: false
        },
        {
          id: 'sealantAdhesionTest_photo',
          type: 'photo',
          label: 'SOE_M6 - Sealant Adhesion Test Record',
          description: 'Document sealant adhesion test per ANSI/SCA A123.20'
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
          label: 'SOE_M7 - Formwork Deflection Verification',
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
        
        if (data.reinforcementGaugeCoverCheck) {
          narrative += `Reinforcement gauge & cover check: ${data.reinforcementGaugeCoverCheck}. `;
        }
        
        if (data.embedPlateDimensionWeldVerification) {
          narrative += `Embed plate dimension & weld verification: ${data.embedPlateDimensionWeldVerification}. `;
        }
        
        if (data.sealantAdhesionTest) {
          narrative += `Sealant adhesion test: ${data.sealantAdhesionTest}. `;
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
    'openingDimensionPosition_photo': 'SOE_1',
    'edgeBeamReinforcementLayout_photo': 'SOE_2',
    'formworkLinerSupport_photo': 'SOE_3',
    'embedPlatesSleeveLocations_photo': 'SOE_4',
    'sealantJointDetail_photo': 'SOE_5',
    'concreteMixSlump_photo': 'SOE_6',
    'placementConsolidation_photo': 'SOE_7',
    'surfaceFinishTolerances_photo': 'SOE_8',
    'curingMethod_photo': 'SOE_9',
    
    // Materials & Testing photos
    'concreteDeliveryTicket_photo': 'SOE_M1',
    'slumpTemperatureTest_photo': 'SOE_M2',
    'rebarMillCertificates_photo': 'SOE_M3',
    'reinforcementGaugeCoverCheck_photo': 'SOE_M4',
    'embedPlateDimensionWeldVerification_photo': 'SOE_M5',
    'sealantAdhesionTest_photo': 'SOE_M6',
    'formworkDeflectionCheck_photo': 'SOE_M7'
  }
};