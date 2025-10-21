// config/inspections/energyMeteringSolarReadyConfig.ts

import { InspectionConfig } from './types';

export const energyMeteringSolarReadyConfig: InspectionConfig = {
  id: 'energy-metering-solar-ready',
  title: 'Energy Metering / Solar Ready Inspection',
  subtitle: 'Energy Code - Main Service Metering, Sub-meter Installation, Solar Sub-outs',
  defaultInspectionItem: 'Energy Metering / Solar Ready',
  
  sections: [
    // ============================================
    // SECTION 1: GENERAL INFORMATION (Standard)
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
          placeholder: 'Main service metering; sub-meter installation; solar sub-outs',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: '(Electrical Room; Roof Array Zone A)',
          required: false
        },
        {
          id: 'electricalDrawingsVerified',
          type: 'text',
          label: 'Electrical drawings verified',
          placeholder: 'EL-401.00, EL-402.00',
          required: false
        },
        {
          id: 'electricalDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'solarPvPlansReferenced',
          type: 'text',
          label: 'Solar PV plans referenced',
          placeholder: 'PV-300.00, PV-301.00',
          required: false
        },
        {
          id: 'solarPvPlansApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'codeStandardsReferenced',
          type: 'text',
          label: 'Code / standards referenced',
          placeholder: 'NYCECC 2020 §C408; NEC 230; NEC 690',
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
        
        if (data.electricalDrawingsVerified) {
          narrative += `Electrical drawings verified: ${data.electricalDrawingsVerified}`;
          if (data.electricalDrawingsApprovedDate) {
            narrative += ` approved on ${data.electricalDrawingsApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.solarPvPlansReferenced) {
          narrative += `Solar PV plans referenced: ${data.solarPvPlansReferenced}`;
          if (data.solarPvPlansApprovedDate) {
            narrative += ` approved on ${data.solarPvPlansApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.codeStandardsReferenced) {
          narrative += `Code / standards referenced: ${data.codeStandardsReferenced}.`;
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
          id: 'meteringInstallations',
          type: 'repeatableGroup',
          label: 'Metering & Solar Installations by Location',
          description: 'Copy this block for each distinct metering or solar location. Increment photo_EM_## sequentially.',
          addButtonText: 'Add Installation',
          minItems: 1,
          maxItems: 10,
          autoExpand: true,
          fieldTemplate: [
            {
              id: 'structureArea',
              type: 'text',
              label: 'Structure / Area',
              placeholder: 'e.g. Main Meter - Elec Room',
              required: true
            },
            {
              id: 'meterTypeModel',
              type: 'text',
              label: 'Meter type/model',
              placeholder: '[ANSI C12.1 Class 0.2; Manufacturer & Model ___]',
              required: false
            },
            {
              id: 'meterTypeModel_photo',
              type: 'photo',
              label: 'Main Service Meter Verification',
              description: 'three-phase, 4-wire per EL-402 spec'
            },
            {
              id: 'ctRatio',
              type: 'text',
              label: 'CT\'s: ratio',
              placeholder: '___:5 A; polarity arrow toward meter; secured on bus',
              required: false
            },
            {
              id: 'ctRatio_photo',
              type: 'photo',
              label: 'CT Installation & Polarity Check',
              description: 'per EL-402 spec'
            },
            {
              id: 'meterEnclosure',
              type: 'text',
              label: 'Meter enclosure',
              placeholder: 'NEMA ___; grounding conductor ___ AWG; bond lug installed',
              required: false
            },
            {
              id: 'meterEnclosure_photo',
              type: 'photo',
              label: 'Meter Enclosure Grounding',
              description: ''
            },
            {
              id: 'phaseIdentification',
              type: 'text',
              label: 'Phase identification',
              placeholder: 'L1, L2, L3 labeled; neutral tagged',
              required: false
            },
            {
              id: 'phaseIdentification_photo',
              type: 'photo',
              label: 'Phase & Neutral Labeling',
              description: 'per NEC 110.22'
            },
            {
              id: 'submeterLocation',
              type: 'text',
              label: 'Sub-meter location',
              placeholder: 'wall-mount panel; clearances 36 in min',
              required: false
            },
            {
              id: 'submeterLocation_photo',
              type: 'photo',
              label: 'Sub-meter Installation',
              description: ''
            },
            {
              id: 'wiringTermination',
              type: 'text',
              label: 'Wiring termination',
              placeholder: 'torque ___ in-lb; cable tray support',
              required: false
            },
            {
              id: 'wiringTermination_photo',
              type: 'photo',
              label: 'Terminal Torque & Support',
              description: ''
            },
            {
              id: 'combinerBox',
              type: 'text',
              label: 'Combiner box',
              placeholder: 'NEMA 3R; number of string inputs ___; fusing ___ A per string',
              required: false
            },
            {
              id: 'combinerBox_photo',
              type: 'photo',
              label: 'PV Combiner Box Detail',
              description: 'manufacturer\'s data'
            },
            {
              id: 'conduitSubOuts',
              type: 'text',
              label: 'Conduit sub-outs',
              placeholder: '2" PVC, schedule 40; sealed with foam; slope for drainage',
              required: false
            },
            {
              id: 'conduitSubOuts_photo',
              type: 'photo',
              label: 'Solar Conduit Sub-Outs',
              description: 'stub height ___ in above roof deck'
            },
            {
              id: 'labelingSignage',
              type: 'text',
              label: 'Labeling & signage',
              placeholder: '"PV DISCONNECT"; warning label per NEC 690.17',
              required: false
            },
            {
              id: 'labelingSignage_photo',
              type: 'photo',
              label: 'PV Disconnect Signage',
              description: ''
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.meteringInstallations && data.meteringInstallations.items && data.meteringInstallations.items.length > 0) {
          data.meteringInstallations.items.forEach((item, index) => {
            const itemData = item.data;
            let installationDetails = [];
            
            if (itemData.structureArea) {
              if (itemData.meterTypeModel) {
                installationDetails.push(`${itemData.structureArea}: ${itemData.meterTypeModel}`);
              }
              if (itemData.ctRatio) {
                installationDetails.push(`${itemData.ctRatio}`);
              }
              if (itemData.meterEnclosure) {
                installationDetails.push(`${itemData.meterEnclosure}`);
              }
              if (itemData.phaseIdentification) {
                installationDetails.push(`${itemData.phaseIdentification}`);
              }
              if (itemData.submeterLocation) {
                installationDetails.push(`${itemData.submeterLocation}`);
              }
              if (itemData.wiringTermination) {
                installationDetails.push(`${itemData.wiringTermination}`);
              }
              if (itemData.combinerBox) {
                installationDetails.push(`${itemData.combinerBox}`);
              }
              if (itemData.conduitSubOuts) {
                installationDetails.push(`${itemData.conduitSubOuts}`);
              }
              if (itemData.labelingSignage) {
                installationDetails.push(`${itemData.labelingSignage}`);
              }
              
              if (installationDetails.length > 0) {
                narrative += `${installationDetails.join('; ')}. `;
              }
            }
          });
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
          id: 'meteringTestingAreas',
          type: 'repeatableGroup',
          label: 'Materials & Testing by Location',
          description: 'Repeat per location; increment photo_EM_M# sequentially.',
          addButtonText: 'Add Testing Location',
          minItems: 1,
          maxItems: 10,
          autoExpand: true,
          fieldTemplate: [
            {
              id: 'testingStructureArea',
              type: 'text',
              label: 'Structure / Area',
              placeholder: 'Main Meter - Elec Room',
              required: true
            },
            {
              id: 'meterCalibrationTest',
              type: 'text',
              label: 'Meter calibration test (ANSI C12.20)',
              placeholder: 'Accuracy ± 0.2 %; Pass',
              required: false
            },
            {
              id: 'meterCalibrationTest_photo',
              type: 'photo',
              label: 'Meter Calibration Test Result',
              description: 'Test equipment and accuracy readings'
            },
            {
              id: 'ctRatioPolarityTest',
              type: 'text',
              label: 'CT ratio & polarity test (Factory calibrator)',
              placeholder: 'Ratio within ± 0.5 %; correct polarity',
              required: false
            },
            {
              id: 'ctRatioPolarityTest_photo',
              type: 'photo',
              label: 'CT Calibration & Polarity Test',
              description: ''
            },
            {
              id: 'panelBusbarInsulationResistance',
              type: 'text',
              label: 'Panel busbar insulation resistance (Megger)',
              placeholder: '≥ 500 MΩ; Pass',
              required: false
            },
            {
              id: 'panelBusbarInsulationResistance_photo',
              type: 'photo',
              label: 'Busbar Insulation Resistance',
              description: ''
            },
            {
              id: 'dcInsulationResistance',
              type: 'text',
              label: 'DC insulation resistance (IEEE 543)',
              placeholder: '≥ 100 MΩ; Pass',
              required: false
            },
            {
              id: 'dcInsulationResistance_photo',
              type: 'photo',
              label: 'DC Insulation Resistance Test',
              description: ''
            },
            {
              id: 'conduitFillSupportCheck',
              type: 'text',
              label: 'Conduit fill & support check (NEC 110.14)',
              placeholder: '< 40 % fill; supports @ 3 ft max span',
              required: false
            },
            {
              id: 'conduitFillSupportCheck_photo',
              type: 'photo',
              label: 'Conduit Fill & Support Verification',
              description: ''
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.meteringTestingAreas && data.meteringTestingAreas.items && data.meteringTestingAreas.items.length > 0) {
          narrative += 'Energy metering testing and verification performed per applicable codes and standards. ';
          
          data.meteringTestingAreas.items.forEach((item, index) => {
            const itemData = item.data;
            let testDetails = [];
            
            if (itemData.testingStructureArea) {
              if (itemData.meterCalibrationTest) {
                testDetails.push(`${itemData.testingStructureArea} meter calibration test (ANSI C12.20): ${itemData.meterCalibrationTest}`);
              }
              if (itemData.ctRatioPolarityTest) {
                testDetails.push(`CT ratio & polarity test (Factory calibrator): ${itemData.ctRatioPolarityTest}`);
              }
              if (itemData.panelBusbarInsulationResistance) {
                testDetails.push(`Panel busbar insulation resistance (Megger): ${itemData.panelBusbarInsulationResistance}`);
              }
              if (itemData.dcInsulationResistance) {
                testDetails.push(`DC insulation resistance (IEEE 543): ${itemData.dcInsulationResistance}`);
              }
              if (itemData.conduitFillSupportCheck) {
                testDetails.push(`Conduit fill & support check (NEC 110.14): ${itemData.conduitFillSupportCheck}`);
              }
              
              if (testDetails.length > 0) {
                narrative += `${testDetails.join('; ')}. `;
              }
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
          placeholder: 'Rev.1',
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
    // Work Details & Specs photos (from repeatable groups)
    'meterTypeModel_photo': 'EM_1',
    'ctRatio_photo': 'EM_2',
    'meterEnclosure_photo': 'EM_3',
    'phaseIdentification_photo': 'EM_4',
    'submeterLocation_photo': 'EM_5',
    'wiringTermination_photo': 'EM_6',
    'combinerBox_photo': 'EM_7',
    'conduitSubOuts_photo': 'EM_8',
    'labelingSignage_photo': 'EM_9',
    
    // Materials & Testing photos (from repeatable groups)
    'meterCalibrationTest_photo': 'EM_M1',
    'ctRatioPolarityTest_photo': 'EM_M2',
    'panelBusbarInsulationResistance_photo': 'EM_M3',
    'dcInsulationResistance_photo': 'EM_M4',
    'conduitFillSupportCheck_photo': 'EM_M5'
  }
};