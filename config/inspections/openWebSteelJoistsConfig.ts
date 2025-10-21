// config/inspections/openWebSteelJoistsConfig.ts

import { InspectionConfig } from './types';

export const openWebSteelJoistsConfig: InspectionConfig = {
  id: 'open-web-steel-joists',
  title: 'Open-Web Steel Joists & Girders Inspection',
  subtitle: 'Special Inspection - Steel Frame Construction',
  defaultInspectionItem: 'Open-Web Steel Joists & Girders',
  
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
          placeholder: 'Delivery, storage, placement, bearing, welding & bolting of joists & girders',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Level 2 framing - Joists K1-K12; Girders G1-G4 spanning Grids D-H',
          required: false
        },
        {
          id: 'layoutDimensionsVerified',
          type: 'text',
          label: 'Layout and dimensions verified per',
          placeholder: 'Drawings: S-401.01; S-401.02; S-402.00',
          required: false
        },
        {
          id: 'layoutApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'manufacturerLoadTables',
          type: 'text',
          label: 'Manufacturer load tables referenced',
          placeholder: 'Steel Joist Institute SJI 1008; SJI 1010',
          required: false
        },
        {
          id: 'manufacturerLoadTablesApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'codesStandardsReferenced',
          type: 'text',
          label: 'Codes & standards referenced',
          placeholder: 'AISC 360; AWS D1.1; SJI Standards; ASTM A992; ASTM F3125',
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
        
        if (data.layoutDimensionsVerified) {
          narrative += `Layout and dimensions verified per ${data.layoutDimensionsVerified}`;
          if (data.layoutApprovedDate) {
            narrative += ` approved on ${data.layoutApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.manufacturerLoadTables) {
          narrative += `Manufacturer load tables referenced: ${data.manufacturerLoadTables}`;
          if (data.manufacturerLoadTablesApprovedDate) {
            narrative += ` approved on ${data.manufacturerLoadTablesApprovedDate}`;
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
          id: 'receivedJoistTag',
          type: 'text',
          label: 'Received joist tag, series & span',
          placeholder: 'K-Series K9; span 24\'; camber 1"',
          required: false
        },
        {
          id: 'receivedJoistTag_photo',
          type: 'photo',
          label: 'OWJG_1 - Joist tag, series & span',
          description: 'Document joist identification tag and series verification'
        },
        {
          id: 'joistBearingSeat',
          type: 'text',
          label: 'Joist bearing seat installation',
          placeholder: 'Seat angle L4×4×½"; shim plates per S-402.00',
          required: false
        },
        {
          id: 'joistBearingSeat_photo',
          type: 'photo',
          label: 'OWJG_2 - Bearing seat & shim plates',
          description: 'Document bearing seat installation and shim plate placement'
        },
        {
          id: 'girderChordWeb',
          type: 'text',
          label: 'Girder chord & web size verification',
          placeholder: 'Top chord W12×40; webs 1¼" dia. bars @ 6" O.C.',
          required: false
        },
        {
          id: 'girderChordWeb_photo',
          type: 'photo',
          label: 'OWJG_3 - Chord & web member size',
          description: 'Document girder chord and web member size verification'
        },
        {
          id: 'weldBearingPlate',
          type: 'text',
          label: 'Weld at bearing plate & splice',
          placeholder: 'Groove weld per WPS-G1; fillet weld per WPS-F1',
          required: false
        },
        {
          id: 'weldBearingPlate_photo',
          type: 'photo',
          label: 'OWJG_4 - Weld detail at splice & bearing',
          description: 'Document welding details at bearing plate and splices'
        },
        {
          id: 'boltSpliceSpecs',
          type: 'text',
          label: 'Bolt splice: size, grade & torque',
          placeholder: '⅝"-11 A325; torque 100 ft-lb',
          required: false
        },
        {
          id: 'boltSpliceSpecs_photo',
          type: 'photo',
          label: 'OWJG_5 - Bolt splice spec & torque',
          description: 'Document bolt specifications and torque verification'
        },
        {
          id: 'camberMeasurement',
          type: 'text',
          label: 'Camber measurement at mid-span',
          placeholder: 'Measured 1"; within ±⅛" tolerance',
          required: false
        },
        {
          id: 'camberMeasurement_photo',
          type: 'photo',
          label: 'OWJG_6 - Camber at mid-span',
          description: 'Document camber measurement at joist mid-span'
        },
        {
          id: 'temporaryBracing',
          type: 'text',
          label: 'Temporary lateral & torsional bracing',
          placeholder: 'Cross-bracing per detail; installed before release',
          required: false
        },
        {
          id: 'temporaryBracing_photo',
          type: 'photo',
          label: 'OWJG_7 - Temporary bracing installation',
          description: 'Document temporary bracing installation before release'
        },
        {
          id: 'finalBearingAlignment',
          type: 'text',
          label: 'Final bearing & alignment verification',
          placeholder: 'Top chord elev @ Grid D: 18\'-0" ± ¼"',
          required: false
        },
        {
          id: 'finalBearingAlignment_photo',
          type: 'photo',
          label: 'OWJG_8 - Final alignment & elevation check',
          description: 'Document final bearing alignment and elevation verification'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.receivedJoistTag) {
          narrative += `Received joist verification: ${data.receivedJoistTag}. `;
        }
        
        if (data.joistBearingSeat) {
          narrative += `Bearing seat installation: ${data.joistBearingSeat}. `;
        }
        
        if (data.girderChordWeb) {
          narrative += `Girder chord & web verification: ${data.girderChordWeb}. `;
        }
        
        if (data.weldBearingPlate) {
          narrative += `Welding at bearing & splice: ${data.weldBearingPlate}. `;
        }
        
        if (data.boltSpliceSpecs) {
          narrative += `Bolt splice specifications: ${data.boltSpliceSpecs}. `;
        }
        
        if (data.camberMeasurement) {
          narrative += `Camber measurement: ${data.camberMeasurement}. `;
        }
        
        if (data.temporaryBracing) {
          narrative += `Temporary bracing: ${data.temporaryBracing}. `;
        }
        
        if (data.finalBearingAlignment) {
          narrative += `Final alignment: ${data.finalBearingAlignment}.`;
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
          id: 'joistGirderMillCertificates',
          type: 'text',
          label: 'Joist & girder mill certificates',
          placeholder: 'Cert #12345; steel grade ASTM A992',
          required: false
        },
        {
          id: 'joistGirderMillCertificates_photo',
          type: 'photo',
          label: 'OWJG_M1 - Mill certificates sample',
          description: 'Document joist and girder mill certificates'
        },
        {
          id: 'dimensionCheck',
          type: 'text',
          label: 'Dimension check (tape / ultrasonic)',
          placeholder: 'Within ± 5% of nominal dimensions',
          required: false
        },
        {
          id: 'dimensionCheck_photo',
          type: 'photo',
          label: 'OWJG_M2 - Dimension verification report',
          description: 'Document dimensional verification measurements'
        },
        {
          id: 'weldProcedureQualification',
          type: 'text',
          label: 'Weld procedure qualification record',
          placeholder: 'WPS-G1; WQR-45; NDT per AWS D1.1 (MT)',
          required: false
        },
        {
          id: 'weldProcedureQualification_photo',
          type: 'photo',
          label: 'OWJG_M3 - Weld WPS/WQR documentation',
          description: 'Document weld procedure specification and qualification records'
        },
        {
          id: 'boltHardnessTensile',
          type: 'text',
          label: 'Bolt hardness & tensile test',
          placeholder: 'ASTM F606/F3125; meets A325 spec',
          required: false
        },
        {
          id: 'boltHardnessTensile_photo',
          type: 'photo',
          label: 'OWJG_M4 - Bolt test report',
          description: 'Document bolt hardness and tensile test results'
        },
        {
          id: 'camberVerification',
          type: 'text',
          label: 'Camber verification',
          placeholder: 'Measured camber 1"; tolerance ± ⅛"',
          required: false
        },
        {
          id: 'camberVerification_photo',
          type: 'photo',
          label: 'OWJG_M5 - Camber measurement record',
          description: 'Document camber measurement verification record'
        },
        {
          id: 'bracingLoadTest',
          type: 'text',
          label: 'Bracing load test (if required)',
          placeholder: '1 kip lateral load; deflection < ½"',
          required: false
        },
        {
          id: 'bracingLoadTest_photo',
          type: 'photo',
          label: 'OWJG_M6 - Bracing load test setup',
          description: 'Document bracing load test setup and results'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.joistGirderMillCertificates || data.dimensionCheck) {
          narrative += 'Material certifications and dimensional verification performed per applicable standards. ';
          
          if (data.joistGirderMillCertificates) {
            narrative += `Mill certificates: ${data.joistGirderMillCertificates}. `;
          }
          
          if (data.dimensionCheck) {
            narrative += `Dimension verification: ${data.dimensionCheck}. `;
          }
        }
        
        if (data.weldProcedureQualification) {
          narrative += `Weld procedure qualification: ${data.weldProcedureQualification}. `;
        }
        
        if (data.boltHardnessTensile) {
          narrative += `Bolt testing: ${data.boltHardnessTensile}. `;
        }
        
        if (data.camberVerification) {
          narrative += `Camber verification: ${data.camberVerification}. `;
        }
        
        if (data.bracingLoadTest) {
          narrative += `Bracing load test: ${data.bracingLoadTest}.`;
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
    'receivedJoistTag_photo': 'OWJG_1',
    'joistBearingSeat_photo': 'OWJG_2',
    'girderChordWeb_photo': 'OWJG_3',
    'weldBearingPlate_photo': 'OWJG_4',
    'boltSpliceSpecs_photo': 'OWJG_5',
    'camberMeasurement_photo': 'OWJG_6',
    'temporaryBracing_photo': 'OWJG_7',
    'finalBearingAlignment_photo': 'OWJG_8',
    
    // Materials & Testing photos
    'joistGirderMillCertificates_photo': 'OWJG_M1',
    'dimensionCheck_photo': 'OWJG_M2',
    'weldProcedureQualification_photo': 'OWJG_M3',
    'boltHardnessTensile_photo': 'OWJG_M4',
    'camberVerification_photo': 'OWJG_M5',
    'bracingLoadTest_photo': 'OWJG_M6'
  }
};