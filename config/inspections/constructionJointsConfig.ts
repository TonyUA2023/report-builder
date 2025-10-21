// config/inspections/constructionJointsConfig.ts

import { InspectionConfig } from './types';

export const constructionJointsConfig: InspectionConfig = {
  id: 'construction-joints',
  title: 'Construction Joints Inspection',
  subtitle: 'Special Inspection - Reinforced Concrete Placement',
  defaultInspectionItem: 'Construction Joints',
  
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
          placeholder: 'Joint preparation, embedded items, surface prep, concrete placement, sealant & curing',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Construction Joints CJ-1 through CJ-4 at Levels 1-3',
          required: false
        },
        {
          id: 'drawingsVerified',
          type: 'text',
          label: 'Drawings verified',
          placeholder: 'FO-120.00 (Joint Layout); FO-220.00 (Dowel & Waterstop Details)',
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
          placeholder: 'CJ-Sub001 (Keyways & Waterstops); CJ-Sub002 (Dowel Bars); CJ-Sub003 (Sealants)',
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
          placeholder: 'ACI 318; ACI 224; ASTM A615; ASTM C143; ASTM C390',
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
          id: 'jointTypeLocation',
          type: 'text',
          label: 'Joint type & location',
          placeholder: 'Construction joint w/ keyway & waterstop at CJ-1 (Slab S-101/Wall W-2)',
          required: false
        },
        {
          id: 'jointTypeLocation_photo',
          type: 'photo',
          label: 'CJ_1 - Joint CJ-1 Layout & Keyway Detail',
          description: 'Document joint type and location layout'
        },
        {
          id: 'keywayWaterstopInstallation',
          type: 'text',
          label: 'Keyway & waterstop installation',
          placeholder: 'PVC waterstop SW-10; 1" reveal; centered in slab thickness',
          required: false
        },
        {
          id: 'keywayWaterstopInstallation_photo',
          type: 'photo',
          label: 'CJ_2 - Waterstop Profile & Installation',
          description: 'Document keyway and waterstop installation details'
        },
        {
          id: 'dowelBarSizeCoatingAlignment',
          type: 'text',
          label: 'Dowel bar size, coating & alignment',
          placeholder: '1" x 18" A615-60 epoxy-coated; ±1° tolerance; 3½" cover',
          required: false
        },
        {
          id: 'dowelBarSizeCoatingAlignment_photo',
          type: 'photo',
          label: 'CJ_3 - Dowel Bar Coating & Alignment Check',
          description: 'Document dowel bar size, coating and alignment verification'
        },
        {
          id: 'bondBreakerTapeBedding',
          type: 'text',
          label: 'Bond breaker tape & bedding',
          placeholder: '6 mil polyethylene; full-length of dowel zone',
          required: false
        },
        {
          id: 'bondBreakerTapeBedding_photo',
          type: 'photo',
          label: 'CJ_4 - Bond Breaker Tape Placement',
          description: 'Document bond breaker tape and bedding placement'
        },
        {
          id: 'surfacePreparation',
          type: 'text',
          label: 'Surface preparation',
          placeholder: 'Shotblast to CSP 5; clean, dry, free of laitance',
          required: false
        },
        {
          id: 'surfacePreparation_photo',
          type: 'photo',
          label: 'CJ_5 - Surface Prep (Shotblast) & Cleanliness',
          description: 'Document surface preparation including shotblast and cleanliness'
        },
        {
          id: 'sealantBackingRod',
          type: 'text',
          label: 'Sealant & backing rod',
          placeholder: '½" x ½" neoprene rod; 1¼" sealant depth per CJ-Detail JS-12',
          required: false
        },
        {
          id: 'sealantBackingRod_photo',
          type: 'photo',
          label: 'CJ_6 - Backing Rod & Sealant Bead Installation',
          description: 'Document sealant and backing rod installation'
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
          label: 'CJ_7 - Concrete Slump & Mix Ticket',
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
          label: 'CJ_8 - Vibrator Use & Consolidation at Joint',
          description: 'Document concrete placement and consolidation at joint'
        },
        {
          id: 'curingAtJoint',
          type: 'text',
          label: 'Curing at joint',
          placeholder: 'Wet burlap & mist for 72 hrs before sealant application',
          required: false
        },
        {
          id: 'curingAtJoint_photo',
          type: 'photo',
          label: 'CJ_9 - Joint Curing Setup (Burlap & Mist)',
          description: 'Document joint curing setup including burlap and mist'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.jointTypeLocation) {
          narrative += `Joint type & location: ${data.jointTypeLocation}. `;
        }
        
        if (data.keywayWaterstopInstallation) {
          narrative += `Keyway & waterstop installation: ${data.keywayWaterstopInstallation}. `;
        }
        
        if (data.dowelBarSizeCoatingAlignment) {
          narrative += `Dowel bar size, coating & alignment: ${data.dowelBarSizeCoatingAlignment}. `;
        }
        
        if (data.bondBreakerTapeBedding) {
          narrative += `Bond breaker tape & bedding: ${data.bondBreakerTapeBedding}. `;
        }
        
        if (data.surfacePreparation) {
          narrative += `Surface preparation: ${data.surfacePreparation}. `;
        }
        
        if (data.sealantBackingRod) {
          narrative += `Sealant & backing rod: ${data.sealantBackingRod}. `;
        }
        
        if (data.concreteMixSlump) {
          narrative += `Concrete mix & slump: ${data.concreteMixSlump}. `;
        }
        
        if (data.placementConsolidation) {
          narrative += `Placement & consolidation: ${data.placementConsolidation}. `;
        }
        
        if (data.curingAtJoint) {
          narrative += `Curing at joint: ${data.curingAtJoint}.`;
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
          placeholder: 'Truck #03; Mix ID CJ-4K; 4,000 psi',
          required: false
        },
        {
          id: 'concreteDeliveryTicket_photo',
          type: 'photo',
          label: 'CJ_M1 - Concrete Delivery & Mix Ticket',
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
          label: 'CJ_M2 - Slump & Temperature Test Record',
          description: 'Document slump and temperature test measurements'
        },
        {
          id: 'dowelBarAlignmentEmbedmentDepthCheck',
          type: 'text',
          label: 'Dowel bar alignment & embedment depth check',
          placeholder: 'Measure embed ± ¼"; alignment ± 1°',
          required: false
        },
        {
          id: 'dowelBarAlignmentEmbedmentDepthCheck_photo',
          type: 'photo',
          label: 'CJ_M3 - Dowel Embedment Depth Report',
          description: 'Document dowel bar alignment and embedment depth verification'
        },
        {
          id: 'waterstopContinuityEmbedDepthVerification',
          type: 'text',
          label: 'Waterstop continuity & embed depth verification',
          placeholder: 'Full-length embed; no folds or voids',
          required: false
        },
        {
          id: 'waterstopContinuityEmbedDepthVerification_photo',
          type: 'photo',
          label: 'CJ_M4 - Waterstop Embedment Verification',
          description: 'Document waterstop continuity and embed depth verification'
        },
        {
          id: 'bondBreakerAdhesionTest',
          type: 'text',
          label: 'Bond breaker adhesion test',
          placeholder: 'Peel ≥ 2 lb/in; no delamination',
          required: false
        },
        {
          id: 'bondBreakerAdhesionTest_photo',
          type: 'photo',
          label: 'CJ_M5 - Bond Breaker Peel Test Record',
          description: 'Document bond breaker adhesion test results'
        },
        {
          id: 'sealantAdhesionDepthVerification',
          type: 'text',
          label: 'Sealant adhesion & depth verification',
          placeholder: 'Depth 1¼" ± ⅛"; adhesion per ASTM C390',
          required: false
        },
        {
          id: 'sealantAdhesionDepthVerification_photo',
          type: 'photo',
          label: 'CJ_M6 - Sealant Adhesion & Depth Verification Report',
          description: 'Document sealant adhesion and depth verification'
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
        
        if (data.dowelBarAlignmentEmbedmentDepthCheck) {
          narrative += `Dowel bar alignment & embedment depth check: ${data.dowelBarAlignmentEmbedmentDepthCheck}. `;
        }
        
        if (data.waterstopContinuityEmbedDepthVerification) {
          narrative += `Waterstop continuity & embed depth verification: ${data.waterstopContinuityEmbedDepthVerification}. `;
        }
        
        if (data.bondBreakerAdhesionTest) {
          narrative += `Bond breaker adhesion test: ${data.bondBreakerAdhesionTest}. `;
        }
        
        if (data.sealantAdhesionDepthVerification) {
          narrative += `Sealant adhesion & depth verification: ${data.sealantAdhesionDepthVerification}.`;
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
    'jointTypeLocation_photo': 'CJ_1',
    'keywayWaterstopInstallation_photo': 'CJ_2',
    'dowelBarSizeCoatingAlignment_photo': 'CJ_3',
    'bondBreakerTapeBedding_photo': 'CJ_4',
    'surfacePreparation_photo': 'CJ_5',
    'sealantBackingRod_photo': 'CJ_6',
    'concreteMixSlump_photo': 'CJ_7',
    'placementConsolidation_photo': 'CJ_8',
    'curingAtJoint_photo': 'CJ_9',
    
    // Materials & Testing photos
    'concreteDeliveryTicket_photo': 'CJ_M1',
    'slumpTemperatureTest_photo': 'CJ_M2',
    'dowelBarAlignmentEmbedmentDepthCheck_photo': 'CJ_M3',
    'waterstopContinuityEmbedDepthVerification_photo': 'CJ_M4',
    'bondBreakerAdhesionTest_photo': 'CJ_M5',
    'sealantAdhesionDepthVerification_photo': 'CJ_M6'
  }
};