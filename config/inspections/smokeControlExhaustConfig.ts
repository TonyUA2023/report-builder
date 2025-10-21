// config/inspections/smokeControlExhaustConfig.ts

import { InspectionConfig } from './types';

export const smokeControlExhaustConfig: InspectionConfig = {
  id: 'smoke-control-exhaust',
  title: 'Smoke Control / Exhaust',
  subtitle: 'Special Inspection - Fire Protection / Life Safety',
  defaultInspectionItem: 'Smoke Control / Exhaust',
  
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
          placeholder: 'Supply/exhaust fans, ductwork, dampers & control sequences',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Atrium Exhaust – Lobby C; Stair Pressurization – Cores B & D',
          required: false
        },
        {
          id: 'smokeControlDrawingsVerified',
          type: 'text',
          label: 'Smoke Control drawings verified',
          placeholder: 'FP-301.00, FP-302.00',
          required: false
        },
        {
          id: 'smokeControlApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'mechanicalDrawingsReferenced',
          type: 'text',
          label: 'Mechanical drawings referenced',
          placeholder: 'M-401.00, M-402.00',
          required: false
        },
        {
          id: 'mechanicalApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'codesStandardsReferenced',
          type: 'text',
          label: 'Codes & standards referenced',
          placeholder: 'NYC BC §909; NFPA 92 (Smoke Control Systems)',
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
        
        if (data.smokeControlDrawingsVerified) {
          narrative += `Smoke Control drawings verified: ${data.smokeControlDrawingsVerified}`;
          if (data.smokeControlApprovedDate) {
            narrative += ` approved on ${data.smokeControlApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.mechanicalDrawingsReferenced) {
          narrative += `Mechanical drawings referenced: ${data.mechanicalDrawingsReferenced}`;
          if (data.mechanicalApprovedDate) {
            narrative += ` approved on ${data.mechanicalApprovedDate}`;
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
    // SECTION 3: WORK DETAILS & SPECS (REPEATABLE)
    // ============================================
    {
      id: 'workDetails',
      title: 'Work Details & Specs',
      icon: 'construct',
      iconType: 'ion',
      fields: [
        {
          id: 'systemLocations',
          type: 'repeatableGroup',
          label: 'System/Location Details',
          addButtonText: 'Add System/Location',
          minItems: 1,
          maxItems: 10,
          autoExpand: true,
          fieldTemplate: [
            {
              id: 'structureArea',
              type: 'text',
              label: 'Structure / Area',
              placeholder: 'Atrium – Lobby C | Stairwell – Core B',
              required: false
            },
            {
              id: 'exhaustFan',
              type: 'text',
              label: 'Exhaust fan: centrifugal, belt-drive, model ___; capacity ___ cfm',
              placeholder: 'Enter exhaust fan specifications',
              required: false,
              helperText: 'per FP-301 specs'
            },
            {
              id: 'exhaustFan_photo',
              type: 'photo',
              label: 'SC_1 - Atrium Exhaust Fan Tag & Details',
              description: 'Document exhaust fan per FP-301 specs'
            },
            {
              id: 'fanStartup',
              type: 'text',
              label: 'Fan startup: rotation direction verified; speed ___ rpm',
              placeholder: 'Enter fan startup verification details',
              required: false,
              helperText: 'VFD parameters checked'
            },
            {
              id: 'fanStartup_photo',
              type: 'photo',
              label: 'SC_2 - Fan Rotation & RPM Check',
              description: 'Document VFD parameters checked'
            },
            {
              id: 'ductwork',
              type: 'text',
              label: 'Ductwork: motorized isolation damper; blade alignment & operation',
              placeholder: 'Enter ductwork and damper details',
              required: false,
              helperText: 'leakage ≤ ___ cfm @ test P'
            },
            {
              id: 'ductwork_photo',
              type: 'photo',
              label: 'SC_3 - Exhaust Damper Operation',
              description: 'Document damper blade alignment and operation'
            },
            {
              id: 'makeUpAirInlet',
              type: 'text',
              label: 'Make-up air inlet: diameter ___ in; location ___; velocity ___ fpm',
              placeholder: 'Enter make-up air inlet specifications',
              required: false,
              helperText: 'balanced airflow confirmed'
            },
            {
              id: 'makeUpAirInlet_photo',
              type: 'photo',
              label: 'SC_4 - Make-Up Air Inlet Installation',
              description: 'Document make-up air inlet and balanced airflow confirmed'
            },
            {
              id: 'controlSequence',
              type: 'text',
              label: 'Control sequence: fire alarm signal → fan run → damper interlock tested',
              placeholder: 'Enter control sequence test results',
              required: false,
              helperText: 'sequence sheet ref. CS-501'
            },
            {
              id: 'controlSequence_photo',
              type: 'photo',
              label: 'SC_5 - Control Sequence Verification',
              description: 'Document control sequence per sequence sheet ref. CS-501'
            },
            {
              id: 'supplyFan',
              type: 'text',
              label: 'Supply fan: direct-drive pressurization, model ___; capacity ___ cfm',
              placeholder: 'Enter supply fan specifications',
              required: false,
              helperText: 'per FP-302 specs'
            },
            {
              id: 'supplyFan_photo',
              type: 'photo',
              label: 'SC_6 - Stair Pressurization Fan & Tag',
              description: 'Document supply fan per FP-302 specs'
            },
            {
              id: 'reliefDamper',
              type: 'text',
              label: 'Relief damper: setpoint ___ Pa; actuation & reseat verified',
              placeholder: 'Enter relief damper setpoint and verification',
              required: false,
              helperText: 'actuator function OK'
            },
            {
              id: 'reliefDamper_photo',
              type: 'photo',
              label: 'SC_7 - Relief Damper Setpoint & Operation',
              description: 'Document relief damper and actuator function OK'
            },
            {
              id: 'doorSwitch',
              type: 'text',
              label: 'Door switch: location & wiring check; fan auto-start upon door opening',
              placeholder: 'Enter door switch location and test results',
              required: false,
              helperText: 'fail-safe test Pass'
            },
            {
              id: 'doorSwitch_photo',
              type: 'photo',
              label: 'SC_8 - Door Switch & Activation Sensor',
              description: 'Document door switch and fail-safe test Pass'
            },
            {
              id: 'pressureDifferential',
              type: 'text',
              label: 'Pressure differential: measured ___ Pa between stair & adjacent corridor',
              placeholder: 'Enter measured pressure differential',
              required: false,
              helperText: 'tolerance ± ___ Pa'
            },
            {
              id: 'pressureDifferential_photo',
              type: 'photo',
              label: 'SC_9 - Measured Pressure Differential',
              description: 'Document measured pressure differential and tolerance'
            },
            {
              id: 'pressureSensor',
              type: 'text',
              label: 'Pressure sensor: calibration date ___; tag # ___; reading ___ Pa',
              placeholder: 'Enter pressure sensor calibration and reading',
              required: false,
              helperText: 'sensor location noted'
            },
            {
              id: 'pressureSensor_photo',
              type: 'photo',
              label: 'SC_10 - Pressure Sensor Calibration Detail',
              description: 'Document pressure sensor location noted'
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.systemLocations && data.systemLocations.items) {
          data.systemLocations.items.forEach((item: any, index: number) => {
            const itemData = item.data;
            if (itemData.structureArea) {
              narrative += `${itemData.structureArea}: `;
              
              const details = [];
              if (itemData.exhaustFan) details.push(`Exhaust fan: ${itemData.exhaustFan}`);
              if (itemData.fanStartup) details.push(`Fan startup: ${itemData.fanStartup}`);
              if (itemData.ductwork) details.push(`Ductwork: ${itemData.ductwork}`);
              if (itemData.makeUpAirInlet) details.push(`Make-up air: ${itemData.makeUpAirInlet}`);
              if (itemData.controlSequence) details.push(`Control sequence: ${itemData.controlSequence}`);
              if (itemData.supplyFan) details.push(`Supply fan: ${itemData.supplyFan}`);
              if (itemData.reliefDamper) details.push(`Relief damper: ${itemData.reliefDamper}`);
              if (itemData.doorSwitch) details.push(`Door switch: ${itemData.doorSwitch}`);
              if (itemData.pressureDifferential) details.push(`Pressure differential: ${itemData.pressureDifferential}`);
              if (itemData.pressureSensor) details.push(`Pressure sensor: ${itemData.pressureSensor}`);
              
              narrative += details.join('; ') + '. ';
            }
          });
        }
        
        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 4: MATERIALS & TESTING (REPEATABLE)
    // ============================================
    {
      id: 'materials',
      title: 'Materials & Testing',
      icon: 'flask',
      iconType: 'ion',
      fields: [
        {
          id: 'materialsTestingSystems',
          type: 'repeatableGroup',
          label: 'Materials & Testing per System Component',
          addButtonText: 'Add Testing Component',
          minItems: 1,
          maxItems: 10,
          autoExpand: true,
          fieldTemplate: [
            {
              id: 'materialStructureArea',
              type: 'text',
              label: 'Structure / Area',
              placeholder: 'Atrium – Lobby C | Stairwell – Core B',
              required: false
            },
            {
              id: 'fanPerformance',
              type: 'text',
              label: 'Fan performance (AMCA 210) - Flow ___ cfm; Static ___ in.wg; Pass',
              placeholder: 'Enter fan performance test results',
              required: false
            },
            {
              id: 'fanPerformance_photo',
              type: 'photo',
              label: 'SC_M1 - Fan Performance Test Results',
              description: 'Document fan performance per AMCA 210'
            },
            {
              id: 'ductLeakageTest',
              type: 'text',
              label: 'Duct leakage test (SMACNA) - Leakage ≤ ___% & ≤ ___ cfm/1000 sq.ft',
              placeholder: 'Enter duct leakage test results',
              required: false
            },
            {
              id: 'ductLeakageTest_photo',
              type: 'photo',
              label: 'SC_M2 - Duct Leakage Test Results',
              description: 'Document duct leakage test per SMACNA standards'
            },
            {
              id: 'differentialPressureTest',
              type: 'text',
              label: 'Differential pressure test (NFPA 92) - ΔP ___ Pa; Pass',
              placeholder: 'Enter differential pressure test results',
              required: false
            },
            {
              id: 'differentialPressureTest_photo',
              type: 'photo',
              label: 'SC_M3 - Stair Pressurization ΔP Test',
              description: 'Document differential pressure test per NFPA 92'
            },
            {
              id: 'damperLeakage',
              type: 'text',
              label: 'Damper leakage (AMCA 500) - Leakage class ___; Pass',
              placeholder: 'Enter damper leakage test results',
              required: false
            },
            {
              id: 'damperLeakage_photo',
              type: 'photo',
              label: 'SC_M4 - Damper Leakage Test Results',
              description: 'Document damper leakage per AMCA 500'
            },
            {
              id: 'controlSequenceVerification',
              type: 'text',
              label: 'Control sequence verification - All steps executed & logged; Pass',
              placeholder: 'Enter control sequence verification results',
              required: false
            },
            {
              id: 'controlSequenceVerification_photo',
              type: 'photo',
              label: 'SC_M5 - Control Sequence Test Log',
              description: 'Document control sequence verification and test log'
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.materialsTestingSystems && data.materialsTestingSystems.items) {
          narrative += 'Testing and commissioning performed per NFPA 92 and applicable standards. ';
          
          data.materialsTestingSystems.items.forEach((item: any) => {
            const itemData = item.data;
            if (itemData.materialStructureArea) {
              narrative += `${itemData.materialStructureArea}: `;
              
              const tests = [];
              if (itemData.fanPerformance) tests.push(`Fan performance: ${itemData.fanPerformance}`);
              if (itemData.ductLeakageTest) tests.push(`Duct leakage: ${itemData.ductLeakageTest}`);
              if (itemData.differentialPressureTest) tests.push(`Pressure test: ${itemData.differentialPressureTest}`);
              if (itemData.damperLeakage) tests.push(`Damper leakage: ${itemData.damperLeakage}`);
              if (itemData.controlSequenceVerification) tests.push(`Control sequence: ${itemData.controlSequenceVerification}`);
              
              narrative += tests.join('; ') + '. ';
            }
          });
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
    // Work Details photos (SC_1 through SC_10 for each system/location)
    'exhaustFan_photo': 'SC_1',
    'fanStartup_photo': 'SC_2',
    'ductwork_photo': 'SC_3',
    'makeUpAirInlet_photo': 'SC_4',
    'controlSequence_photo': 'SC_5',
    'supplyFan_photo': 'SC_6',
    'reliefDamper_photo': 'SC_7',
    'doorSwitch_photo': 'SC_8',
    'pressureDifferential_photo': 'SC_9',
    'pressureSensor_photo': 'SC_10',
    
    // Materials & Testing photos (SC_M1 through SC_M5)
    'fanPerformance_photo': 'SC_M1',
    'ductLeakageTest_photo': 'SC_M2',
    'differentialPressureTest_photo': 'SC_M3',
    'damperLeakage_photo': 'SC_M4',
    'controlSequenceVerification_photo': 'SC_M5'
  }
};