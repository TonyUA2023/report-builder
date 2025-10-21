// config/inspections/woodFramingTrussesConfig.ts

import { InspectionConfig } from './types';

export const woodFramingTrussesConfig: InspectionConfig = {
  id: 'wood-framing-trusses',
  title: 'Wood Framing & Prefabricated Trusses Inspection',
  subtitle: 'Special Inspection - Wood Frame Construction',
  defaultInspectionItem: 'Wood Framing & Prefabricated Trusses',
  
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
          placeholder: 'Light-frame stud walls, floor & roof sheathing, truss delivery & set-up, connectors & bracing',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'East Wing – Levels 1-3; Roof Deck Areas',
          required: false
        },
        {
          id: 'layoutVerifiedDrawings',
          type: 'text',
          label: 'Layout verified per drawings',
          placeholder: 'W-201.00 (Stud Walls); W-202.00 (Sheathing); T-301.00 (Trusses)',
          required: false
        },
        {
          id: 'layoutApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'shopDrawingsTrussSubmittals',
          type: 'text',
          label: 'Shop drawings & truss submittals',
          placeholder: 'TR-Sub 001 (Trusses); FR-Sub 002 (Framing & Connectors)',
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
          placeholder: 'IRC 2018; AWC NDS; ANSI/TPI 1',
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
        
        if (data.layoutVerifiedDrawings) {
          narrative += `Layout verified per drawings: ${data.layoutVerifiedDrawings}`;
          if (data.layoutApprovedDate) {
            narrative += ` approved on ${data.layoutApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.shopDrawingsTrussSubmittals) {
          narrative += `Shop drawings & truss submittals: ${data.shopDrawingsTrussSubmittals}`;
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
          id: 'studWallAssembly',
          type: 'text',
          label: 'Stud wall assembly',
          placeholder: 'Stud size: 2×6 SPF #2 @ 16" O.C.; plates: 2×6 OSB top & bottom',
          required: false
        },
        {
          id: 'studWallAssembly_photo',
          type: 'photo',
          label: 'WF_1 - Light-frame stud wall general view',
          description: 'Document general view of light-frame stud wall assembly'
        },
        {
          id: 'floorSheathing',
          type: 'text',
          label: 'Floor sheathing',
          placeholder: 'OSB 3/4"; panel span rating 32/16; fasteners 8d @ 6" O.C. edges',
          required: false
        },
        {
          id: 'floorSheathing_photo',
          type: 'photo',
          label: 'WF_2 - Floor sheathing panel & fastener pattern',
          description: 'Document floor sheathing panel installation and fastener pattern'
        },
        {
          id: 'roofSheathing',
          type: 'text',
          label: 'Roof sheathing',
          placeholder: 'Plywood 5/8"; WFP Grade; fasteners 8d @ 4" O.C. field',
          required: false
        },
        {
          id: 'roofSheathing_photo',
          type: 'photo',
          label: 'WF_3 - Roof sheathing installation detail',
          description: 'Document roof sheathing installation detail and specifications'
        },
        {
          id: 'prefabTrussDelivery',
          type: 'text',
          label: 'Prefab truss delivery',
          placeholder: 'Truss type: Fink; span 30\'; camber 1/4"; tag #T-05',
          required: false
        },
        {
          id: 'prefabTrussDelivery_photo',
          type: 'photo',
          label: 'WF_4 - Prefab truss delivery tag & condition',
          description: 'Document prefab truss delivery including tag and condition verification'
        },
        {
          id: 'trussSetupBearing',
          type: 'text',
          label: 'Truss set-up & bearing',
          placeholder: 'Bearing pads: 1/2" neoprene; alignment per detail; temporary bracing installed',
          required: false
        },
        {
          id: 'trussSetupBearing_photo',
          type: 'photo',
          label: 'WF_5 - Truss set-up, bearing pad & bracing',
          description: 'Document truss set-up including bearing pad and bracing installation'
        },
        {
          id: 'nailingPatternsFastenerSchedules',
          type: 'text',
          label: 'Nailing patterns & fastener schedules',
          placeholder: 'Studs: 3-2" nails @ each stud; sheathing: 8d @ 6" edges, 12" field',
          required: false
        },
        {
          id: 'nailingPatternsFastenerSchedules_photo',
          type: 'photo',
          label: 'WF_6 - Nailing pattern on studs & sheathing',
          description: 'Document nailing pattern on studs and sheathing per schedule'
        },
        {
          id: 'metalConnectorsHangersAnchors',
          type: 'text',
          label: 'Metal connectors, hangers & anchors',
          placeholder: 'Hanger type: LU28; strap: 18 ga; anchor: 3/8" Wedge Stud',
          required: false
        },
        {
          id: 'metalConnectorsHangersAnchors_photo',
          type: 'photo',
          label: 'WF_7 - Metal hanger & strap installation',
          description: 'Document metal hanger and strap installation and specifications'
        },
        {
          id: 'fireMoistureProtection',
          type: 'text',
          label: 'Fire- and moisture-protection',
          placeholder: 'Fire blocks installed @ 10\'; WRB lapped 6"; flashing taped',
          required: false
        },
        {
          id: 'fireMoistureProtection_photo',
          type: 'photo',
          label: 'WF_8 - Fire block & WRB flashing detail',
          description: 'Document fire block and weather-resistant barrier flashing detail'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.studWallAssembly) {
          narrative += `Stud wall assembly: ${data.studWallAssembly}. `;
        }
        
        if (data.floorSheathing) {
          narrative += `Floor sheathing: ${data.floorSheathing}. `;
        }
        
        if (data.roofSheathing) {
          narrative += `Roof sheathing: ${data.roofSheathing}. `;
        }
        
        if (data.prefabTrussDelivery) {
          narrative += `Prefab truss delivery: ${data.prefabTrussDelivery}. `;
        }
        
        if (data.trussSetupBearing) {
          narrative += `Truss set-up & bearing: ${data.trussSetupBearing}. `;
        }
        
        if (data.nailingPatternsFastenerSchedules) {
          narrative += `Nailing patterns & fastener schedules: ${data.nailingPatternsFastenerSchedules}. `;
        }
        
        if (data.metalConnectorsHangersAnchors) {
          narrative += `Metal connectors, hangers & anchors: ${data.metalConnectorsHangersAnchors}. `;
        }
        
        if (data.fireMoistureProtection) {
          narrative += `Fire- and moisture-protection: ${data.fireMoistureProtection}.`;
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
          id: 'studGradeMoistureContent',
          type: 'text',
          label: 'Stud grade & moisture content',
          placeholder: 'SPF #2; 19% MC max',
          required: false
        },
        {
          id: 'studGradeMoistureContent_photo',
          type: 'photo',
          label: 'WF_M1 - Stud moisture content reading',
          description: 'Document stud grade and moisture content meter reading'
        },
        {
          id: 'sheathingPanelMoistureContent',
          type: 'text',
          label: 'Sheathing panel moisture content',
          placeholder: '<19% (meter reading: ___%)',
          required: false
        },
        {
          id: 'sheathingPanelMoistureContent_photo',
          type: 'photo',
          label: 'WF_M2 - Sheathing moisture meter reading',
          description: 'Document sheathing panel moisture content meter reading'
        },
        {
          id: 'trussGaugeCamber',
          type: 'text',
          label: 'Truss gauge & camber',
          placeholder: 'Camber: 1/4"; chord depth: 2×6',
          required: false
        },
        {
          id: 'trussGaugeCamber_photo',
          type: 'photo',
          label: 'WF_M3 - Truss camber & gauge verification',
          description: 'Document truss camber and gauge verification measurements'
        },
        {
          id: 'fastenerVerification',
          type: 'text',
          label: 'Fastener verification',
          placeholder: '8d sinker nails; spacing per schedule',
          required: false
        },
        {
          id: 'fastenerVerification_photo',
          type: 'photo',
          label: 'WF_M4 - Fastener type & spacing confirmation',
          description: 'Document fastener type and spacing confirmation per schedule'
        },
        {
          id: 'connectorLoadCapacityCheck',
          type: 'text',
          label: 'Connector load capacity check',
          placeholder: 'Hanger capacity: 1,200 lb; strap: 750 lb',
          required: false
        },
        {
          id: 'connectorLoadCapacityCheck_photo',
          type: 'photo',
          label: 'WF_M5 - Connector load test & label',
          description: 'Document connector load capacity test and manufacturer label'
        },
        {
          id: 'bracingInspection',
          type: 'text',
          label: 'Bracing inspection',
          placeholder: 'Temporary bracing per detail: installed at 8\' O.C.',
          required: false
        },
        {
          id: 'bracingInspection_photo',
          type: 'photo',
          label: 'WF_M6 - Temporary bracing detail',
          description: 'Document temporary bracing installation and spacing detail'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.studGradeMoistureContent || data.sheathingPanelMoistureContent) {
          narrative += 'Field testing and quality control performed per applicable standards. ';
          
          if (data.studGradeMoistureContent) {
            narrative += `Stud grade & moisture content: ${data.studGradeMoistureContent}. `;
          }
          
          if (data.sheathingPanelMoistureContent) {
            narrative += `Sheathing panel moisture content: ${data.sheathingPanelMoistureContent}. `;
          }
        }
        
        if (data.trussGaugeCamber) {
          narrative += `Truss gauge & camber: ${data.trussGaugeCamber}. `;
        }
        
        if (data.fastenerVerification) {
          narrative += `Fastener verification: ${data.fastenerVerification}. `;
        }
        
        if (data.connectorLoadCapacityCheck) {
          narrative += `Connector load capacity check: ${data.connectorLoadCapacityCheck}. `;
        }
        
        if (data.bracingInspection) {
          narrative += `Bracing inspection: ${data.bracingInspection}.`;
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
    'studWallAssembly_photo': 'WF_1',
    'floorSheathing_photo': 'WF_2',
    'roofSheathing_photo': 'WF_3',
    'prefabTrussDelivery_photo': 'WF_4',
    'trussSetupBearing_photo': 'WF_5',
    'nailingPatternsFastenerSchedules_photo': 'WF_6',
    'metalConnectorsHangersAnchors_photo': 'WF_7',
    'fireMoistureProtection_photo': 'WF_8',
    
    // Materials & Testing photos
    'studGradeMoistureContent_photo': 'WF_M1',
    'sheathingPanelMoistureContent_photo': 'WF_M2',
    'trussGaugeCamber_photo': 'WF_M3',
    'fastenerVerification_photo': 'WF_M4',
    'connectorLoadCapacityCheck_photo': 'WF_M5',
    'bracingInspection_photo': 'WF_M6'
  }
};