// config/inspections/basementWallsConfig.ts

import { InspectionConfig } from './types';

export const basementWallsConfig: InspectionConfig = {
  id: 'basement-walls',
  title: 'Basement Walls Inspection',
  subtitle: 'Special Inspection - Reinforced Concrete Placement',
  defaultInspectionItem: 'Basement Walls',
  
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
          placeholder: 'Formwork, reinforcement, embeds, waterproofing, drainage, insulation & curing',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Basement Walls BW-1 through BW-6 at Level B2',
          required: false
        },
        {
          id: 'drawingsVerified',
          type: 'text',
          label: 'Drawings verified',
          placeholder: 'FO-110.10 (Basement Wall Layout); FO-210.10 (Rebar & Waterproof Details)',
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
          placeholder: 'BW-Sub001 (Formwork); BW-Sub002 (Rebar); BW-Sub003 (Membrane & Drainage); BW-Sub004 (Insulation)',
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
          placeholder: 'ACI 318; ASTM A615; ICC-ES AC212; ASTM D6135; ASTM E96',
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
          placeholder: '12" thick; height 10\'; Elev. -8.00\'',
          required: false
        },
        {
          id: 'wallThicknessHeightElevation_photo',
          type: 'photo',
          label: 'BW_1 - Basement Wall Section & Elevation Detail',
          description: 'Document wall thickness, height and elevation verification'
        },
        {
          id: 'formworkTypeBracing',
          type: 'text',
          label: 'Formwork type & bracing',
          placeholder: 'Plywood-faced; wales 3×8×12\' @ 24" O.C.; diagonal shores',
          required: false
        },
        {
          id: 'formworkTypeBracing_photo',
          type: 'photo',
          label: 'BW_2 - Formwork & Bracing Layout',
          description: 'Document formwork type and bracing configuration'
        },
        {
          id: 'verticalReinforcement',
          type: 'text',
          label: 'Vertical reinforcement',
          placeholder: '#5 bars @ 12" O.C. continuous; 2" clear cover',
          required: false
        },
        {
          id: 'verticalReinforcement_photo',
          type: 'photo',
          label: 'BW_3 - Vertical Rebar Cage & Cover Verification',
          description: 'Document vertical reinforcement cage and cover verification'
        },
        {
          id: 'horizontalReinforcement',
          type: 'text',
          label: 'Horizontal reinforcement',
          placeholder: '#4 bars @ 8" O.C. in each face; perimeter ties',
          required: false
        },
        {
          id: 'horizontalReinforcement_photo',
          type: 'photo',
          label: 'BW_4 - Horizontal Rebar & Tie Detail',
          description: 'Document horizontal reinforcement and tie configuration'
        },
        {
          id: 'rebarLapSpliceDevelopment',
          type: 'text',
          label: 'Rebar lap splice & development',
          placeholder: '40 bar-diameters per FO-210.10',
          required: false
        },
        {
          id: 'rebarLapSpliceDevelopment_photo',
          type: 'photo',
          label: 'BW_5 - Rebar Splice & Development Length',
          description: 'Document rebar splice and development length verification'
        },
        {
          id: 'embedPlatesBlockOuts',
          type: 'text',
          label: 'Embed plates & block-outs',
          placeholder: '6"×6"×½" plates; ¾" anchor bolts; form sleeves per BW-Sub003',
          required: false
        },
        {
          id: 'embedPlatesBlockOuts_photo',
          type: 'photo',
          label: 'BW_6 - Embed Plate & Block-out Position',
          description: 'Document embed plates and block-out positions'
        },
        {
          id: 'waterproofingMembrane',
          type: 'text',
          label: 'Waterproofing membrane',
          placeholder: '60 mil HDPE; primer coat; lap sealed with heat weld',
          required: false
        },
        {
          id: 'waterproofingMembrane_photo',
          type: 'photo',
          label: 'BW_7 - Waterproofing Membrane Application',
          description: 'Document waterproofing membrane application and sealing'
        },
        {
          id: 'drainageBoardFilterFabric',
          type: 'text',
          label: 'Drainage board & filter fabric',
          placeholder: '½" dimpled board; non-woven geotextile wrapped',
          required: false
        },
        {
          id: 'drainageBoardFilterFabric_photo',
          type: 'photo',
          label: 'BW_8 - Drainage Board & Filter Fabric Installation',
          description: 'Document drainage board and filter fabric installation'
        },
        {
          id: 'weepHoleInstallation',
          type: 'text',
          label: 'Weep hole installation',
          placeholder: '2" PVC @ 24" O.C. with gravel sock',
          required: false
        },
        {
          id: 'weepHoleInstallation_photo',
          type: 'photo',
          label: 'BW_9 - Weep Hole & Gravel Sock Detail',
          description: 'Document weep hole installation and gravel sock detail'
        },
        {
          id: 'rigidInsulationVaporBarrier',
          type: 'text',
          label: 'Rigid insulation & vapor barrier',
          placeholder: 'Extruded polystyrene 2"; R-10; friction-fit between studs',
          required: false
        },
        {
          id: 'rigidInsulationVaporBarrier_photo',
          type: 'photo',
          label: 'BW_10 - Insulation & Vapor Barrier Installation',
          description: 'Document insulation and vapor barrier installation'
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
          label: 'BW_11 - Concrete Mix & Slump Test Documentation',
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
          label: 'BW_12 - Vibrator Use & Consolidation',
          description: 'Document concrete placement and consolidation method'
        },
        {
          id: 'curingMethod',
          type: 'text',
          label: 'Curing method',
          placeholder: 'Wet burlap & membrane; maintain 7 days',
          required: false
        },
        {
          id: 'curingMethod_photo',
          type: 'photo',
          label: 'BW_13 - Curing Setup (Burlap & Membrane)',
          description: 'Document curing method and membrane application'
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
        
        if (data.horizontalReinforcement) {
          narrative += `Horizontal reinforcement: ${data.horizontalReinforcement}. `;
        }
        
        if (data.rebarLapSpliceDevelopment) {
          narrative += `Rebar lap splice & development: ${data.rebarLapSpliceDevelopment}. `;
        }
        
        if (data.embedPlatesBlockOuts) {
          narrative += `Embed plates & block-outs: ${data.embedPlatesBlockOuts}. `;
        }
        
        if (data.waterproofingMembrane) {
          narrative += `Waterproofing membrane: ${data.waterproofingMembrane}. `;
        }
        
        if (data.drainageBoardFilterFabric) {
          narrative += `Drainage board & filter fabric: ${data.drainageBoardFilterFabric}. `;
        }
        
        if (data.weepHoleInstallation) {
          narrative += `Weep hole installation: ${data.weepHoleInstallation}. `;
        }
        
        if (data.rigidInsulationVaporBarrier) {
          narrative += `Rigid insulation & vapor barrier: ${data.rigidInsulationVaporBarrier}. `;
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
          placeholder: 'Truck #14; Mix ID BW-4K; 4,000 psi',
          required: false
        },
        {
          id: 'concreteDeliveryTicket_photo',
          type: 'photo',
          label: 'BW_M1 - Concrete Delivery & Slump Record',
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
          label: 'BW_M2 - Slump & Temperature Test Record',
          description: 'Document slump and temperature test measurements'
        },
        {
          id: 'rebarMillCertificates',
          type: 'text',
          label: 'Rebar mill certificates',
          placeholder: 'Cert #RB-6421; Grade 60',
          required: false
        },
        {
          id: 'rebarMillCertificates_photo',
          type: 'photo',
          label: 'BW_M3 - Rebar Certificate Sample',
          description: 'Document rebar mill certificate and grade verification'
        },
        {
          id: 'waterproofingAdhesionContinuityTest',
          type: 'text',
          label: 'Waterproofing adhesion & continuity test',
          placeholder: 'Peel test ≥ 5 lb/in; no leaks',
          required: false
        },
        {
          id: 'waterproofingAdhesionContinuityTest_photo',
          type: 'photo',
          label: 'BW_M4 - Waterproofing Peel Test Record',
          description: 'Document waterproofing adhesion and continuity test'
        },
        {
          id: 'drainMatFlowCompressionTest',
          type: 'text',
          label: 'Drain mat flow & compression test',
          placeholder: 'Flow ≥ 1 gal/min/ft²; compression < 0.1"',
          required: false
        },
        {
          id: 'drainMatFlowCompressionTest_photo',
          type: 'photo',
          label: 'BW_M5 - Drain Mat Flow & Compression Test',
          description: 'Document drain mat flow and compression test results'
        },
        {
          id: 'insulationRValueVerification',
          type: 'text',
          label: 'Insulation R-value verification',
          placeholder: 'R-Value tag; R-10 verified',
          required: false
        },
        {
          id: 'insulationRValueVerification_photo',
          type: 'photo',
          label: 'BW_M6 - Insulation R-Value Tag',
          description: 'Document insulation R-value verification'
        },
        {
          id: 'backfillCompactionTest',
          type: 'text',
          label: 'Backfill compaction test',
          placeholder: '95% Proctor density within 24" of wall',
          required: false
        },
        {
          id: 'backfillCompactionTest_photo',
          type: 'photo',
          label: 'BW_M7 - Backfill Compaction Test',
          description: 'Document backfill compaction test results'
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
        
        if (data.waterproofingAdhesionContinuityTest) {
          narrative += `Waterproofing adhesion & continuity test: ${data.waterproofingAdhesionContinuityTest}. `;
        }
        
        if (data.drainMatFlowCompressionTest) {
          narrative += `Drain mat flow & compression test: ${data.drainMatFlowCompressionTest}. `;
        }
        
        if (data.insulationRValueVerification) {
          narrative += `Insulation R-value verification: ${data.insulationRValueVerification}. `;
        }
        
        if (data.backfillCompactionTest) {
          narrative += `Backfill compaction test: ${data.backfillCompactionTest}.`;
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
    'wallThicknessHeightElevation_photo': 'BW_1',
    'formworkTypeBracing_photo': 'BW_2',
    'verticalReinforcement_photo': 'BW_3',
    'horizontalReinforcement_photo': 'BW_4',
    'rebarLapSpliceDevelopment_photo': 'BW_5',
    'embedPlatesBlockOuts_photo': 'BW_6',
    'waterproofingMembrane_photo': 'BW_7',
    'drainageBoardFilterFabric_photo': 'BW_8',
    'weepHoleInstallation_photo': 'BW_9',
    'rigidInsulationVaporBarrier_photo': 'BW_10',
    'concreteMixSlump_photo': 'BW_11',
    'placementConsolidation_photo': 'BW_12',
    'curingMethod_photo': 'BW_13',
    
    // Materials & Testing photos
    'concreteDeliveryTicket_photo': 'BW_M1',
    'slumpTemperatureTest_photo': 'BW_M2',
    'rebarMillCertificates_photo': 'BW_M3',
    'waterproofingAdhesionContinuityTest_photo': 'BW_M4',
    'drainMatFlowCompressionTest_photo': 'BW_M5',
    'insulationRValueVerification_photo': 'BW_M6',
    'backfillCompactionTest_photo': 'BW_M7'
  }
};