// config/inspections/coldFormedSteelFramingConfig.ts

import { InspectionConfig } from './types';

export const coldFormedSteelFramingConfig: InspectionConfig = {
  id: 'cold-formed-steel-framing',
  title: 'Cold-Formed Steel Framing Systems Inspection',
  subtitle: 'Special Inspection - Cold-Formed Steel Construction',
  defaultInspectionItem: 'Cold-Formed Steel Framing Systems',
  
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
          placeholder: 'Stud walls; floor & roof joists; purlins; prefab CFS trusses',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Zone 3 – Levels 1-3; Corridor C-East; Roof Deck Areas',
          required: false
        },
        {
          id: 'drawingsDetailsVerified',
          type: 'text',
          label: 'Drawings & details verified per',
          placeholder: 'CFS-200.00 (Walls); CFS-300.00 (Floors); CFS-400.00 (Roof)',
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
          placeholder: 'CFS-Sub 001 (Members); CFS-Sub 002 (Fasteners); CFS-Sub 003 (Bracing)',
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
          placeholder: 'AISI S100; ASTM C955; ASTM C1513; ASTM C1007',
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
          id: 'studTrackSizeGauge',
          type: 'text',
          label: 'Stud & track size & gauge',
          placeholder: '54 mil × 3½" stud; track 54 mil × 3½"; gauge 20',
          required: false
        },
        {
          id: 'studTrackSizeGauge_photo',
          type: 'photo',
          label: 'CFS_1 - Stud & Track Tag – Size & Gauge',
          description: 'Document stud and track identification showing size and gauge specifications'
        },
        {
          id: 'framingSpacingPlumb',
          type: 'text',
          label: 'Framing spacing & plumb',
          placeholder: '16" O.C.; plumb within ± ⅛" over 10 ft',
          required: false
        },
        {
          id: 'framingSpacingPlumb_photo',
          type: 'photo',
          label: 'CFS_2 - Stud Spacing & Plumb Check',
          description: 'Document framing spacing and plumb verification measurements'
        },
        {
          id: 'fastenerTypePattern',
          type: 'text',
          label: 'Fastener type & pattern',
          placeholder: '#12 self-drill screws; 2 per flange @ each stud connection',
          required: false
        },
        {
          id: 'fastenerTypePattern_photo',
          type: 'photo',
          label: 'CFS_3 - Fastener Pattern & Screw Type',
          description: 'Document fastener pattern and screw type per specifications'
        },
        {
          id: 'webStiffenersDeflectionClips',
          type: 'text',
          label: 'Web stiffeners & deflection clips',
          placeholder: 'Installed @ 48" O.C. per detail DS-10',
          required: false
        },
        {
          id: 'webStiffenersDeflectionClips_photo',
          type: 'photo',
          label: 'CFS_4 - Web Stiffener & Deflection Clip Detail',
          description: 'Document web stiffener and deflection clip installation detail'
        },
        {
          id: 'floorJoistRoofPurlinId',
          type: 'text',
          label: 'Floor joist & roof purlin ID',
          placeholder: 'Joist: 600S162-54; Purlin: 600T125-43',
          required: false
        },
        {
          id: 'floorJoistRoofPurlinId_photo',
          type: 'photo',
          label: 'CFS_5 - Floor Joist & Roof Purlin Identification',
          description: 'Document floor joist and roof purlin identification and specifications'
        },
        {
          id: 'prefabCfsTrussTagBearing',
          type: 'text',
          label: 'Prefab CFS truss tag & bearing',
          placeholder: 'Truss T-05; neoprene pad bearing; temporary bracing installed',
          required: false
        },
        {
          id: 'prefabCfsTrussTagBearing_photo',
          type: 'photo',
          label: 'CFS_6 - Prefab Truss Tag & Bearing Pad Setup',
          description: 'Document prefab CFS truss tag and bearing pad setup with bracing'
        },
        {
          id: 'moistureBarrierInsulationInterface',
          type: 'text',
          label: 'Moisture barrier & insulation interface',
          placeholder: 'WRB taped to track; insulation clips per manufacturer',
          required: false
        },
        {
          id: 'moistureBarrierInsulationInterface_photo',
          type: 'photo',
          label: 'CFS_7 - WRB & Insulation Interface Detail',
          description: 'Document weather-resistant barrier and insulation interface detail'
        },
        {
          id: 'joistBridgingInstallation',
          type: 'text',
          label: 'Joist bridging installation',
          placeholder: 'Continuous strap bridging @ mid-span per detail FB-20',
          required: false
        },
        {
          id: 'joistBridgingInstallation_photo',
          type: 'photo',
          label: 'CFS_8 - Joist Bridging Strap Installation',
          description: 'Document joist bridging strap installation at mid-span'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.studTrackSizeGauge) {
          narrative += `Stud & track size & gauge: ${data.studTrackSizeGauge}. `;
        }
        
        if (data.framingSpacingPlumb) {
          narrative += `Framing spacing & plumb: ${data.framingSpacingPlumb}. `;
        }
        
        if (data.fastenerTypePattern) {
          narrative += `Fastener type & pattern: ${data.fastenerTypePattern}. `;
        }
        
        if (data.webStiffenersDeflectionClips) {
          narrative += `Web stiffeners & deflection clips: ${data.webStiffenersDeflectionClips}. `;
        }
        
        if (data.floorJoistRoofPurlinId) {
          narrative += `Floor joist & roof purlin ID: ${data.floorJoistRoofPurlinId}. `;
        }
        
        if (data.prefabCfsTrussTagBearing) {
          narrative += `Prefab CFS truss tag & bearing: ${data.prefabCfsTrussTagBearing}. `;
        }
        
        if (data.moistureBarrierInsulationInterface) {
          narrative += `Moisture barrier & insulation interface: ${data.moistureBarrierInsulationInterface}. `;
        }
        
        if (data.joistBridgingInstallation) {
          narrative += `Joist bridging installation: ${data.joistBridgingInstallation}.`;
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
          id: 'memberGaugeVerification',
          type: 'text',
          label: 'Member gauge verification (micrometer)',
          placeholder: 'Stud gauge = 54 mil; Track gauge = 54 mil',
          required: false
        },
        {
          id: 'memberGaugeVerification_photo',
          type: 'photo',
          label: 'CFS_M1 - Gauge Verification Micrometer Reading',
          description: 'Document member gauge verification using micrometer readings'
        },
        {
          id: 'memberDimensionCheck',
          type: 'text',
          label: 'Member dimension check (tape/laser)',
          placeholder: 'Stud depth = 3½" ± 1/16"; track depth = 3½" ± 1/16"',
          required: false
        },
        {
          id: 'memberDimensionCheck_photo',
          type: 'photo',
          label: 'CFS_M2 - Member Dimension Verification Report',
          description: 'Document member dimension verification using tape or laser measurements'
        },
        {
          id: 'fastenerPullOutTest',
          type: 'text',
          label: 'Fastener pull-out test',
          placeholder: '#12 screw @ 100 lb pull @ 0 def',
          required: false
        },
        {
          id: 'fastenerPullOutTest_photo',
          type: 'photo',
          label: 'CFS_M3 - Screw Pull-out Test Setup',
          description: 'Document fastener pull-out test setup and results'
        },
        {
          id: 'webStiffenerShearTest',
          type: 'text',
          label: 'Web stiffener shear test (ASTM C1513)',
          placeholder: '750 lb × 2 cycles; no deformation',
          required: false
        },
        {
          id: 'webStiffenerShearTest_photo',
          type: 'photo',
          label: 'CFS_M4 - Web Stiffener Shear Test Detail',
          description: 'Document web stiffener shear test per ASTM C1513 standard'
        },
        {
          id: 'framingDeflectionMeasurement',
          type: 'text',
          label: 'Framing deflection measurement',
          placeholder: 'Floor joist Δ ≤ L/360',
          required: false
        },
        {
          id: 'framingDeflectionMeasurement_photo',
          type: 'photo',
          label: 'CFS_M5 - Joist Deflection Measurement',
          description: 'Document framing deflection measurement verification'
        },
        {
          id: 'joistBridgingStrapSpec',
          type: 'text',
          label: 'Joist bridging strap spec & continuity check',
          placeholder: '0.048" galv. strap; continuity @ mid-span',
          required: false
        },
        {
          id: 'joistBridgingStrapSpec_photo',
          type: 'photo',
          label: 'CFS_M6 - Bridging Strap Spec & Continuity Verification',
          description: 'Document joist bridging strap specifications and continuity check'
        },
        {
          id: 'gussetPlateMaterialFastenerVerification',
          type: 'text',
          label: 'Gusset plate material & fastener verification',
          placeholder: '0.060" A653 G90; #12 screws @ 4" O.C.',
          required: false
        },
        {
          id: 'gussetPlateMaterialFastenerVerification_photo',
          type: 'photo',
          label: 'CFS_M7 - Gusset Plate Fastener & Material Check',
          description: 'Document gusset plate material and fastener verification'
        },
        {
          id: 'bearingBootSeatBootPadCheck',
          type: 'text',
          label: 'Bearing boot & seat boot pad check',
          placeholder: 'Neoprene boot pad ½" thk; compressive load 1,000 lb',
          required: false
        },
        {
          id: 'bearingBootSeatBootPadCheck_photo',
          type: 'photo',
          label: 'CFS_M8 - Boot Pad & Grout Verification',
          description: 'Document bearing boot and seat boot pad verification check'
        },
        {
          id: 'shearWallVerticalBoxEmbedWeldTest',
          type: 'text',
          label: 'Shear wall vertical box embed & weld test',
          placeholder: 'Embed plate 3"×3"×0.25"; weld per WPS-VB1',
          required: false
        },
        {
          id: 'shearWallVerticalBoxEmbedWeldTest_photo',
          type: 'photo',
          label: 'CFS_M9 - Shear Wall Vertical Box Embed & Weld Test',
          description: 'Document shear wall vertical box embed and weld test verification'
        },
        {
          id: 'shearWallHorizontalBoxConnectorBoltTest',
          type: 'text',
          label: 'Shear wall horizontal box connector & bolt test',
          placeholder: 'Box channel C6×2½×½"; bolt pull-out @ 1.5× design load',
          required: false
        },
        {
          id: 'shearWallHorizontalBoxConnectorBoltTest_photo',
          type: 'photo',
          label: 'CFS_M10 - Shear Wall Horizontal Box Connector & Bolt Test',
          description: 'Document shear wall horizontal box connector and bolt test verification'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.memberGaugeVerification || data.memberDimensionCheck) {
          narrative += 'Field testing and quality control performed per applicable standards. ';
          
          if (data.memberGaugeVerification) {
            narrative += `Member gauge verification (micrometer): ${data.memberGaugeVerification}. `;
          }
          
          if (data.memberDimensionCheck) {
            narrative += `Member dimension check (tape/laser): ${data.memberDimensionCheck}. `;
          }
        }
        
        if (data.fastenerPullOutTest) {
          narrative += `Fastener pull-out test: ${data.fastenerPullOutTest}. `;
        }
        
        if (data.webStiffenerShearTest) {
          narrative += `Web stiffener shear test (ASTM C1513): ${data.webStiffenerShearTest}. `;
        }
        
        if (data.framingDeflectionMeasurement) {
          narrative += `Framing deflection measurement: ${data.framingDeflectionMeasurement}. `;
        }
        
        if (data.joistBridgingStrapSpec) {
          narrative += `Joist bridging strap spec & continuity check: ${data.joistBridgingStrapSpec}. `;
        }
        
        if (data.gussetPlateMaterialFastenerVerification) {
          narrative += `Gusset plate material & fastener verification: ${data.gussetPlateMaterialFastenerVerification}. `;
        }
        
        if (data.bearingBootSeatBootPadCheck) {
          narrative += `Bearing boot & seat boot pad check: ${data.bearingBootSeatBootPadCheck}. `;
        }
        
        if (data.shearWallVerticalBoxEmbedWeldTest) {
          narrative += `Shear wall vertical box embed & weld test: ${data.shearWallVerticalBoxEmbedWeldTest}. `;
        }
        
        if (data.shearWallHorizontalBoxConnectorBoltTest) {
          narrative += `Shear wall horizontal box connector & bolt test: ${data.shearWallHorizontalBoxConnectorBoltTest}.`;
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
    // Work Details & Specs photos
    'studTrackSizeGauge_photo': 'CFS_1',
    'framingSpacingPlumb_photo': 'CFS_2',
    'fastenerTypePattern_photo': 'CFS_3',
    'webStiffenersDeflectionClips_photo': 'CFS_4',
    'floorJoistRoofPurlinId_photo': 'CFS_5',
    'prefabCfsTrussTagBearing_photo': 'CFS_6',
    'moistureBarrierInsulationInterface_photo': 'CFS_7',
    'joistBridgingInstallation_photo': 'CFS_8',
    
    // Materials & Testing photos
    'memberGaugeVerification_photo': 'CFS_M1',
    'memberDimensionCheck_photo': 'CFS_M2',
    'fastenerPullOutTest_photo': 'CFS_M3',
    'webStiffenerShearTest_photo': 'CFS_M4',
    'framingDeflectionMeasurement_photo': 'CFS_M5',
    'joistBridgingStrapSpec_photo': 'CFS_M6',
    'gussetPlateMaterialFastenerVerification_photo': 'CFS_M7',
    'bearingBootSeatBootPadCheck_photo': 'CFS_M8',
    'shearWallVerticalBoxEmbedWeldTest_photo': 'CFS_M9',
    'shearWallHorizontalBoxConnectorBoltTest_photo': 'CFS_M10'
  }
};