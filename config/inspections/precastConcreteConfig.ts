// config/inspections/precastConcreteConfig.ts

import { InspectionConfig } from './types';

export const precastConcreteConfig: InspectionConfig = {
  id: 'precast-concrete',
  title: 'Precast Concrete Inspection',
  subtitle: 'Special Inspection - Precast Concrete Elements',
  defaultInspectionItem: 'Precast Concrete Elements',
  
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
          placeholder: 'Precast concrete fabrication, quality control, erection, connections, and joint sealing',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'At',
          placeholder: 'Precast Plant Facility and/or Job Site Erection',
          required: false
        },
        {
          id: 'structuralDrawingsVerified',
          type: 'text',
          label: 'Structural drawings verified',
          placeholder: 'S-301.00 (Precast Layout); S-401.00 (Connection Details)',
          required: false
        },
        {
          id: 'structuralDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'precastShopDrawings',
          type: 'text',
          label: 'Precast shop drawings',
          placeholder: 'PC-Sub001 (Fabrication Details); PC-Sub002 (Erection Sequence); PC-Sub003 (Connections)',
          required: false
        },
        {
          id: 'precastShopDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'codesStandardsReferenced',
          type: 'text',
          label: 'Codes & standards referenced',
          placeholder: 'PCI Design Handbook; ACI 318; ASTM C94; AISC 360',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.inspectionPerformedFor) {
          narrative += `Inspection was performed for ${data.inspectionPerformedFor}`;
          if (data.inspectionLocation) {
            narrative += ` at ${data.inspectionLocation}`;
          }
          narrative += '. ';
        }
        
        if (data.structuralDrawingsVerified) {
          narrative += `Structural drawings verified: ${data.structuralDrawingsVerified}`;
          if (data.structuralDrawingsApprovedDate) {
            narrative += ` approved on ${data.structuralDrawingsApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.precastShopDrawings) {
          narrative += `Precast shop drawings: ${data.precastShopDrawings}`;
          if (data.precastShopDrawingsApprovedDate) {
            narrative += ` approved on ${data.precastShopDrawingsApprovedDate}`;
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
    // SECTION 3: FABRICATION & WORK DETAILS
    // ============================================
    {
      id: 'fabricationDetails',
      title: 'Fabrication & Work Details',
      icon: 'construct',
      iconType: 'ion',
      fields: [
        {
          id: 'precastElementType',
          type: 'text',
          label: 'Precast element type & dimensions',
          placeholder: 'Double Tee 24DT32; L=60\', W=8\', H=32"',
          required: false
        },
        {
          id: 'precastElementType_photo',
          type: 'photo',
          label: 'PC_1 - Precast Element Type & Dimensions',
          description: 'Document precast element type and overall dimensions'
        },
        {
          id: 'fabricationMethod',
          type: 'text',
          label: 'Fabrication method & casting bed',
          placeholder: 'Steel forms; heated casting bed; 150\' long line',
          required: false
        },
        {
          id: 'fabricationMethod_photo',
          type: 'photo',
          label: 'PC_2 - Fabrication Method & Casting Setup',
          description: 'Document fabrication method and casting bed setup'
        },
        {
          id: 'reinforcementDetails',
          type: 'text',
          label: 'Reinforcement details & placement',
          placeholder: '#5 @ 6" O.C. top; #4 @ 12" O.C. bottom; 2" cover',
          required: false
        },
        {
          id: 'reinforcementDetails_photo',
          type: 'photo',
          label: 'PC_3 - Reinforcement Layout & Cover',
          description: 'Document reinforcement placement and concrete cover'
        },
        {
          id: 'embedmentItems',
          type: 'text',
          label: 'Embedded items & connections',
          placeholder: '6" x 6" x 1/2" embed plates; 3/4" anchor bolts @ 8" O.C.',
          required: false
        },
        {
          id: 'embedmentItems_photo',
          type: 'photo',
          label: 'PC_4 - Embedded Items & Connection Hardware',
          description: 'Document embedded items and connection hardware placement'
        },
        {
          id: 'concreteMixCasting',
          type: 'text',
          label: 'Concrete mix & casting conditions',
          placeholder: '5,000 psi mix; slump 4"; ambient temp 72°F',
          required: false
        },
        {
          id: 'concreteMixCasting_photo',
          type: 'photo',
          label: 'PC_5 - Concrete Mix & Casting Operation',
          description: 'Document concrete mix specifications and casting process'
        },
        {
          id: 'curingMethod',
          type: 'text',
          label: 'Curing method & schedule',
          placeholder: 'Steam curing; 160°F for 12 hrs; 70% humidity',
          required: false
        },
        {
          id: 'curingMethod_photo',
          type: 'photo',
          label: 'PC_6 - Curing Setup & Temperature Control',
          description: 'Document curing method and temperature/humidity control'
        },
        {
          id: 'surfaceFinish',
          type: 'text',
          label: 'Surface finish & architectural treatment',
          placeholder: 'Smooth steel-form finish; exposed aggregate bands',
          required: false
        },
        {
          id: 'surfaceFinish_photo',
          type: 'photo',
          label: 'PC_7 - Surface Finish & Architectural Details',
          description: 'Document surface finish quality and architectural treatments'
        },
        {
          id: 'dimensionalTolerances',
          type: 'text',
          label: 'Dimensional tolerances & measurements',
          placeholder: 'Length ±1/4"; Width ±1/8"; Camber +1/2", -0"',
          required: false
        },
        {
          id: 'dimensionalTolerances_photo',
          type: 'photo',
          label: 'PC_8 - Dimensional Verification & Tolerances',
          description: 'Document dimensional measurements and tolerance verification'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.precastElementType) {
          narrative += `Precast element type & dimensions: ${data.precastElementType}. `;
        }
        
        if (data.fabricationMethod) {
          narrative += `Fabrication method: ${data.fabricationMethod}. `;
        }
        
        if (data.reinforcementDetails) {
          narrative += `Reinforcement details: ${data.reinforcementDetails}. `;
        }
        
        if (data.embedmentItems) {
          narrative += `Embedded items & connections: ${data.embedmentItems}. `;
        }
        
        if (data.concreteMixCasting) {
          narrative += `Concrete mix & casting: ${data.concreteMixCasting}. `;
        }
        
        if (data.curingMethod) {
          narrative += `Curing method: ${data.curingMethod}. `;
        }
        
        if (data.surfaceFinish) {
          narrative += `Surface finish: ${data.surfaceFinish}. `;
        }
        
        if (data.dimensionalTolerances) {
          narrative += `Dimensional tolerances: ${data.dimensionalTolerances}.`;
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 4: ERECTION & CONNECTIONS
    // ============================================
    {
      id: 'erectionConnections',
      title: 'Erection & Connections',
      icon: 'construct-outline',
      iconType: 'ion',
      fields: [
        {
          id: 'erectionSequence',
          type: 'text',
          label: 'Erection sequence & method',
          placeholder: 'Mobile crane 300-ton; erection from south to north',
          required: false
        },
        {
          id: 'erectionSequence_photo',
          type: 'photo',
          label: 'PC_9 - Erection Sequence & Crane Setup',
          description: 'Document erection sequence and crane operations'
        },
        {
          id: 'liftingHandling',
          type: 'text',
          label: 'Lifting & handling procedures',
          placeholder: '4-point lift; 1/2" strand lifting loops; spreader beam',
          required: false
        },
        {
          id: 'liftingHandling_photo',
          type: 'photo',
          label: 'PC_10 - Lifting Procedures & Hardware',
          description: 'Document lifting procedures and lifting hardware'
        },
        {
          id: 'supportingStructure',
          type: 'text',
          label: 'Supporting structure & bearing',
          placeholder: 'Cast-in-place beam; 4" bearing length; elastomeric pads',
          required: false
        },
        {
          id: 'supportingStructure_photo',
          type: 'photo',
          label: 'PC_11 - Supporting Structure & Bearing Details',
          description: 'Document supporting structure and bearing conditions'
        },
        {
          id: 'connectionDetails',
          type: 'text',
          label: 'Connection details & installation',
          placeholder: 'Welded plate connections; 1/4" fillet welds; AWS D1.1',
          required: false
        },
        {
          id: 'connectionDetails_photo',
          type: 'photo',
          label: 'PC_12 - Connection Installation & Welding',
          description: 'Document connection installation and welding procedures'
        },
        {
          id: 'jointSealing',
          type: 'text',
          label: 'Joint sealing & weather protection',
          placeholder: 'Polyurethane sealant; backer rod; tooled finish',
          required: false
        },
        {
          id: 'jointSealing_photo',
          type: 'photo',
          label: 'PC_13 - Joint Sealing & Weather Protection',
          description: 'Document joint sealing and weather protection installation'
        },
        {
          id: 'alignmentLeveling',
          type: 'text',
          label: 'Alignment, leveling & plumbness',
          placeholder: 'Elevation ±1/4"; alignment ±1/8"; plumb ±1/4" in 10\'',
          required: false
        },
        {
          id: 'alignmentLeveling_photo',
          type: 'photo',
          label: 'PC_14 - Final Alignment & Leveling Verification',
          description: 'Document final alignment, leveling, and plumbness verification'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.erectionSequence) {
          narrative += `Erection sequence & method: ${data.erectionSequence}. `;
        }
        
        if (data.liftingHandling) {
          narrative += `Lifting & handling: ${data.liftingHandling}. `;
        }
        
        if (data.supportingStructure) {
          narrative += `Supporting structure: ${data.supportingStructure}. `;
        }
        
        if (data.connectionDetails) {
          narrative += `Connection details: ${data.connectionDetails}. `;
        }
        
        if (data.jointSealing) {
          narrative += `Joint sealing: ${data.jointSealing}. `;
        }
        
        if (data.alignmentLeveling) {
          narrative += `Alignment & leveling: ${data.alignmentLeveling}.`;
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 5: MATERIALS & TESTING
    // ============================================
    {
      id: 'materials',
      title: 'Materials & Testing',
      icon: 'flask',
      iconType: 'ion',
      fields: [
        {
          id: 'concreteStrengthCertification',
          type: 'text',
          label: 'Concrete strength certification',
          placeholder: '5,000 psi @ 28 days; test cylinder results attached',
          required: false
        },
        {
          id: 'concreteStrengthCertification_photo',
          type: 'photo',
          label: 'PC_M1 - Concrete Strength Certification',
          description: 'Document concrete strength test results and certifications'
        },
        {
          id: 'rebarMillCertificates',
          type: 'text',
          label: 'Reinforcement mill certificates',
          placeholder: 'ASTM A615 Grade 60; mill cert #RC-12345',
          required: false
        },
        {
          id: 'rebarMillCertificates_photo',
          type: 'photo',
          label: 'PC_M2 - Reinforcement Mill Certificates',
          description: 'Document reinforcement mill certificates and test reports'
        },
        {
          id: 'embedmentHardwareCertification',
          type: 'text',
          label: 'Embedment hardware certification',
          placeholder: 'ASTM A36 plates; A307 bolts; cert #EH-67890',
          required: false
        },
        {
          id: 'embedmentHardwareCertification_photo',
          type: 'photo',
          label: 'PC_M3 - Embedment Hardware Certification',
          description: 'Document embedment hardware certifications and test reports'
        },
        {
          id: 'weldingProcedures',
          type: 'text',
          label: 'Welding procedures & qualifications',
          placeholder: 'WPS-01; welder cert #W-123; AWS D1.1 qualified',
          required: false
        },
        {
          id: 'weldingProcedures_photo',
          type: 'photo',
          label: 'PC_M4 - Welding Procedures & Qualifications',
          description: 'Document welding procedure specifications and welder qualifications'
        },
        {
          id: 'qualityControlInspection',
          type: 'text',
          label: 'Quality control inspection records',
          placeholder: 'PCI QC checklist; dimensional inspection; visual inspection',
          required: false
        },
        {
          id: 'qualityControlInspection_photo',
          type: 'photo',
          label: 'PC_M5 - Quality Control Inspection Records',
          description: 'Document quality control inspection checklists and records'
        },
        {
          id: 'sealantCertification',
          type: 'text',
          label: 'Sealant & joint materials certification',
          placeholder: 'Polyurethane sealant; ASTM C920; adhesion test passed',
          required: false
        },
        {
          id: 'sealantCertification_photo',
          type: 'photo',
          label: 'PC_M6 - Sealant Certification & Test Results',
          description: 'Document sealant certifications and adhesion test results'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.unitCompressiveStrength || data.liftingAnchorPullOutTest) {
          narrative += 'Material testing and quality control performed per applicable standards. ';
          
          if (data.unitCompressiveStrength) {
            narrative += `Unit compressive strength: ${data.unitCompressiveStrength}. `;
          }
          
          if (data.liftingAnchorPullOutTest) {
            narrative += `Lifting anchor pull-out test: ${data.liftingAnchorPullOutTest}. `;
          }
        }
        
        if (data.bearingPadHardness) {
          narrative += `Bearing pad hardness: ${data.bearingPadHardness}. `;
        }
        
        if (data.sealantAdhesionTest) {
          narrative += `Sealant adhesion test: ${data.sealantAdhesionTest}.`;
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
          placeholder: 'J. Ramos',
          required: false
        }
      ],
    }
  ],

  // ============================================
  // PHOTO MAPPINGS FOR PDF
  // ============================================
  photoMappings: {
    // Repeatable Work Details photos (dynamic mapping for multiple units)
    'precastUnits_0_unitInspectionPerformed_photo': 'PC1_1',
    'precastUnits_0_unitDimensionsVerified_photo': 'PC1_2',
    'precastUnits_0_liftingAnchors_photo': 'PC1_3',
    'precastUnits_0_bearingPad_photo': 'PC1_4',
    'precastUnits_0_groutJoint_photo': 'PC1_5',
    'precastUnits_0_sealantJoint_photo': 'PC1_6',
    
    // Additional units would increment (PC2_1, PC2_2, etc.)
    'precastUnits_1_unitInspectionPerformed_photo': 'PC2_1',
    'precastUnits_1_unitDimensionsVerified_photo': 'PC2_2',
    'precastUnits_1_liftingAnchors_photo': 'PC2_3',
    'precastUnits_1_bearingPad_photo': 'PC2_4',
    'precastUnits_1_groutJoint_photo': 'PC2_5',
    'precastUnits_1_sealantJoint_photo': 'PC2_6',
    
    // Materials & Testing photos
    'unitCompressiveStrength_photo': 'PC1_M1',
    'liftingAnchorPullOutTest_photo': 'PC1_M2',
    'bearingPadHardness_photo': 'PC1_M3',
    'sealantAdhesionTest_photo': 'PC1_M4'
  }
};