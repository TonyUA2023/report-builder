// config/inspections/sprinklersStandpipesConfig.ts

import { InspectionConfig } from './types';

export const sprinklersStandpipesConfig: InspectionConfig = {
  id: 'sprinklers-standpipes',
  title: 'Sprinklers & Standpipes',
  subtitle: 'Special Inspection - Fire Protection / Life Safety',
  defaultInspectionItem: 'Sprinklers & Standpipes',
  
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
          placeholder: 'Sprinkler system installation, hydrostatic test; Standpipe riser installation & main-drain test',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Zones 1-3; Standpipe Shafts A-C, Floors 1-5',
          required: false
        },
        {
          id: 'sprinklerDrawingsVerified',
          type: 'text',
          label: 'Sprinkler drawings verified',
          placeholder: 'FP-101.00, FP-102.00',
          required: false
        },
        {
          id: 'sprinklerApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'standpipeDrawingsVerified',
          type: 'text',
          label: 'Standpipe drawings verified',
          placeholder: 'FP-201.00, FP-202.00',
          required: false
        },
        {
          id: 'standpipeApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'codesStandardsReferenced',
          type: 'text',
          label: 'Codes & standards referenced',
          placeholder: 'NYC BC §903, §905; NFPA 13 (sprinkler); NFPA 14 (standpipe); NFPA 25 (ITM)',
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
        
        if (data.sprinklerDrawingsVerified) {
          narrative += `Sprinkler drawings verified: ${data.sprinklerDrawingsVerified}`;
          if (data.sprinklerApprovedDate) {
            narrative += ` approved on ${data.sprinklerApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.standpipeDrawingsVerified) {
          narrative += `Standpipe drawings verified: ${data.standpipeDrawingsVerified}`;
          if (data.standpipeApprovedDate) {
            narrative += ` approved on ${data.standpipeApprovedDate}`;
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
          id: 'systemAreas',
          type: 'repeatableGroup',
          label: 'System Areas/Types',
          addButtonText: 'Add Area/System Type',
          minItems: 1,
          maxItems: 10,
          autoExpand: true,
          fieldTemplate: [
            {
              id: 'structureArea',
              type: 'text',
              label: 'Structure / Area',
              placeholder: 'e.g. Level 3 – Zone 1 Corridor | Shaft A – Fl 2',
              required: false
            },
            {
              id: 'sprinklerType',
              type: 'text',
              label: 'Sprinkler type: [upright / pendent / sidewall]; model ___',
              placeholder: 'Enter sprinkler type and model',
              required: false,
              helperText: 'spacing ___ ft O.C.; coverage area ___ sf'
            },
            {
              id: 'sprinklerType_photo',
              type: 'photo',
              label: 'SP_1 - Sprinkler Head & Hanger Layout',
              description: 'Document sprinkler head type and hanger layout'
            },
            {
              id: 'hangerSpacing',
              type: 'text',
              label: 'Hanger spacing: ___ in; lateral bracing per NFPA 13',
              placeholder: 'Enter hanger spacing and bracing details',
              required: false,
              helperText: 'per FP-101 specs'
            },
            {
              id: 'hangerSpacing_photo',
              type: 'photo',
              label: 'SP_2 - Hanger & Lateral Bracing Detail',
              description: 'Document hanger spacing per FP-101 specs'
            },
            {
              id: 'reliefAlarmTestValve',
              type: 'text',
              label: 'Relief/alarm-test valve: location ___; orientation ___',
              placeholder: 'Enter valve location and orientation',
              required: false
            },
            {
              id: 'reliefAlarmTestValve_photo',
              type: 'photo',
              label: 'SP_3 - Relief/Alarm Test Valve Detail',
              description: 'Document relief/alarm test valve location and orientation'
            },
            {
              id: 'backflowPreventer',
              type: 'text',
              label: 'Backflow preventer: make/model ___; location verified',
              placeholder: 'Enter backflow preventer details',
              required: false
            },
            {
              id: 'backflowPreventer_photo',
              type: 'photo',
              label: 'SP_4 - Backflow Preventer Location',
              description: 'Document backflow preventer make/model and location'
            },
            {
              id: 'standpipeClass',
              type: 'text',
              label: 'Standpipe class: [I/II/III]; hose valve type ___; outlet size 2½ in',
              placeholder: 'Enter standpipe class and hose valve details',
              required: false,
              helperText: 'outlet height 42 in above floor'
            },
            {
              id: 'standpipeClass_photo',
              type: 'photo',
              label: 'SP_5 - Standpipe Outlet & Valve Detail',
              description: 'Document standpipe class and outlet height 42 in above floor'
            },
            {
              id: 'mainDrainValve',
              type: 'text',
              label: 'Main drain valve: location ___; swing bolt handle; corrosion-protected',
              placeholder: 'Enter main drain valve details',
              required: false
            },
            {
              id: 'mainDrainValve_photo',
              type: 'photo',
              label: 'SP_6 - Main Drain Valve & Handle',
              description: 'Document main drain valve location and swing bolt handle'
            },
            {
              id: 'pressureGauge',
              type: 'text',
              label: 'Pressure gauge: range 0–300 psi; test gauge attached',
              placeholder: 'Enter pressure gauge specifications',
              required: false,
              helperText: 'NFPA 25 annual gauge calibration'
            },
            {
              id: 'pressureGauge_photo',
              type: 'photo',
              label: 'SP_7 - Standpipe Pressure Gauge',
              description: 'Document pressure gauge range and NFPA 25 annual gauge calibration'
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.systemAreas && data.systemAreas.items) {
          data.systemAreas.items.forEach((item: any, index: number) => {
            const itemData = item.data;
            if (itemData.structureArea) {
              narrative += `${itemData.structureArea}: `;
              
              const details = [];
              if (itemData.sprinklerType) details.push(`Sprinkler type: ${itemData.sprinklerType}`);
              if (itemData.hangerSpacing) details.push(`Hanger spacing: ${itemData.hangerSpacing}`);
              if (itemData.reliefAlarmTestValve) details.push(`Relief/alarm valve: ${itemData.reliefAlarmTestValve}`);
              if (itemData.backflowPreventer) details.push(`Backflow preventer: ${itemData.backflowPreventer}`);
              if (itemData.standpipeClass) details.push(`Standpipe: ${itemData.standpipeClass}`);
              if (itemData.mainDrainValve) details.push(`Main drain valve: ${itemData.mainDrainValve}`);
              if (itemData.pressureGauge) details.push(`Pressure gauge: ${itemData.pressureGauge}`);
              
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
              placeholder: 'Sprinklers – Zone 1 | Standpipe – Shaft A',
              required: false
            },
            {
              id: 'hydrostaticTest',
              type: 'text',
              label: 'Hydrostatic test (NFPA 13) - 200 psi x 2 hr; no leaks',
              placeholder: 'Enter hydrostatic test results',
              required: false
            },
            {
              id: 'hydrostaticTest_photo',
              type: 'photo',
              label: 'SP_M1 - Hydrostatic Test Setup',
              description: 'Document hydrostatic test setup and results per NFPA 13'
            },
            {
              id: 'spareHeadsWrench',
              type: 'text',
              label: 'Spare heads & wrench - ___ heads; correct model',
              placeholder: 'Enter spare heads count and model verification',
              required: false
            },
            {
              id: 'spareHeadsWrench_photo',
              type: 'photo',
              label: 'SP_M2 - Spare Heads & Wrench Inventory',
              description: 'Document spare heads inventory and wrench availability'
            },
            {
              id: 'mainDrainFlowTest',
              type: 'text',
              label: 'Main-drain flow test (NFPA 14) - Pass: no pressure drop > 10%',
              placeholder: 'Enter main-drain flow test results',
              required: false
            },
            {
              id: 'mainDrainFlowTest_photo',
              type: 'photo',
              label: 'SP_M3 - Main-Drain Flow Test',
              description: 'Document main-drain flow test per NFPA 14'
            },
            {
              id: 'standpipeGaugeTest',
              type: 'text',
              label: 'Standpipe gauge test (NFPA 25) - Calibrated < 3% FS; tag dated',
              placeholder: 'Enter gauge calibration test results',
              required: false
            },
            {
              id: 'standpipeGaugeTest_photo',
              type: 'photo',
              label: 'SP_M4 - Gauge Calibration Tag',
              description: 'Document gauge calibration per NFPA 25 with calibration tag'
            },
            {
              id: 'fireDepartmentConnectionCapGasket',
              type: 'text',
              label: 'Fire-department connection cap & gasket check - Cap in place; gasket undamaged',
              placeholder: 'Enter FDC cap and gasket condition',
              required: false
            },
            {
              id: 'fireDepartmentConnectionCapGasket_photo',
              type: 'photo',
              label: 'SP_M5 - FDC Cap & Gasket Verification',
              description: 'Document FDC cap placement and gasket condition'
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.materialsTestingSystems && data.materialsTestingSystems.items) {
          narrative += 'Testing and commissioning performed per NFPA standards. ';
          
          data.materialsTestingSystems.items.forEach((item: any) => {
            const itemData = item.data;
            if (itemData.materialStructureArea) {
              narrative += `${itemData.materialStructureArea}: `;
              
              const tests = [];
              if (itemData.hydrostaticTest) tests.push(`Hydrostatic test: ${itemData.hydrostaticTest}`);
              if (itemData.spareHeadsWrench) tests.push(`Spare heads: ${itemData.spareHeadsWrench}`);
              if (itemData.mainDrainFlowTest) tests.push(`Main-drain flow test: ${itemData.mainDrainFlowTest}`);
              if (itemData.standpipeGaugeTest) tests.push(`Gauge test: ${itemData.standpipeGaugeTest}`);
              if (itemData.fireDepartmentConnectionCapGasket) tests.push(`FDC check: ${itemData.fireDepartmentConnectionCapGasket}`);
              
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
    // Work Details photos (SP_1 through SP_7 for each area/system)
    'sprinklerType_photo': 'SP_1',
    'hangerSpacing_photo': 'SP_2',
    'reliefAlarmTestValve_photo': 'SP_3',
    'backflowPreventer_photo': 'SP_4',
    'standpipeClass_photo': 'SP_5',
    'mainDrainValve_photo': 'SP_6',
    'pressureGauge_photo': 'SP_7',
    
    // Materials & Testing photos (SP_M1 through SP_M5)
    'hydrostaticTest_photo': 'SP_M1',
    'spareHeadsWrench_photo': 'SP_M2',
    'mainDrainFlowTest_photo': 'SP_M3',
    'standpipeGaugeTest_photo': 'SP_M4',
    'fireDepartmentConnectionCapGasket_photo': 'SP_M5'
  }
};