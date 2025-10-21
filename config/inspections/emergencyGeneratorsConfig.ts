// config/inspections/emergencyGeneratorsConfig.ts

import { InspectionConfig } from './types';

export const emergencyGeneratorsConfig: InspectionConfig = {
  id: 'emergency-generators',
  title: 'Emergency Generators',
  subtitle: 'Special Inspection - Fire Protection / Life Safety',
  defaultInspectionItem: 'Emergency Generators',
  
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
          placeholder: 'Installation, wiring, piping, commissioning, and operational tests',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Generator #1 – Mechanical Room; Generator #2 – Roof',
          required: false
        },
        {
          id: 'electricalDrawingsVerified',
          type: 'text',
          label: 'Electrical drawings verified',
          placeholder: 'EL-501.00, EL-502.00',
          required: false
        },
        {
          id: 'electricalApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'fuelSystemDrawingsVerified',
          type: 'text',
          label: 'Fuel system drawings verified',
          placeholder: 'P-301.00',
          required: false
        },
        {
          id: 'fuelSystemApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'codesStandardsReferenced',
          type: 'text',
          label: 'Codes & standards referenced',
          placeholder: 'NFPA 110; NFPA 111; NEC Art. 700/701; NYC BC §909',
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
          if (data.electricalApprovedDate) {
            narrative += ` approved on ${data.electricalApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.fuelSystemDrawingsVerified) {
          narrative += `Fuel system drawings verified: ${data.fuelSystemDrawingsVerified}`;
          if (data.fuelSystemApprovedDate) {
            narrative += ` approved on ${data.fuelSystemApprovedDate}`;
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
          id: 'generatorUnits',
          type: 'repeatableGroup',
          label: 'Generator Units',
          addButtonText: 'Add Generator',
          minItems: 1,
          maxItems: 5,
          autoExpand: true,
          fieldTemplate: [
            {
              id: 'structureArea',
              type: 'text',
              label: 'Structure / Area',
              placeholder: 'e.g. Gen #1 – Mech Room',
              required: false
            },
            {
              id: 'generatorType',
              type: 'text',
              label: 'Generator type: diesel, air-cooled; Make/Model ___; Class X, Type 10, Level 1',
              placeholder: 'Enter generator type, make/model, and classification',
              required: false,
              helperText: 'per EL-501 specs'
            },
            {
              id: 'generatorType_photo',
              type: 'photo',
              label: 'EG_1 - Generator Make & Model',
              description: 'Document generator type per EL-501 specs'
            },
            {
              id: 'nameplate',
              type: 'text',
              label: 'Nameplate: ___ kW (___ kVA); Voltage ___V; Phase ___; Hz ___',
              placeholder: 'Enter nameplate specifications',
              required: false
            },
            {
              id: 'nameplate_photo',
              type: 'photo',
              label: 'EG_2 - Nameplate Capacity Detail',
              description: 'Document nameplate kW, kVA, voltage, phase, and frequency'
            },
            {
              id: 'mounting',
              type: 'text',
              label: 'Mounting: seismic isolators installed; torque ___ ft-lb',
              placeholder: 'Enter mounting and seismic isolation details',
              required: false
            },
            {
              id: 'mounting_photo',
              type: 'photo',
              label: 'EG_3 - Seismic Mount & Isolator Detail',
              description: 'Document seismic isolators and mounting torque'
            },
            {
              id: 'fuelPiping',
              type: 'text',
              label: 'Fuel piping: 1" steel with flexible connectors; leak-free',
              placeholder: 'Enter fuel piping specifications',
              required: false,
              helperText: 'per P-301'
            },
            {
              id: 'fuelPiping_photo',
              type: 'photo',
              label: 'EG_4 - Fuel Piping Connection',
              description: 'Document fuel piping per P-301 specifications'
            },
            {
              id: 'ventilation',
              type: 'text',
              label: 'Ventilation: inlet & exhaust ducts; clearances min 12"; weather louvers installed',
              placeholder: 'Enter ventilation system details',
              required: false
            },
            {
              id: 'ventilation_photo',
              type: 'photo',
              label: 'EG_5 - Ventilation & Exhaust Clearance',
              description: 'Document ventilation clearances and weather louvers'
            },
            {
              id: 'controlPanel',
              type: 'text',
              label: 'Control panel: ATS wiring verified; phase rotation correct; enclosure NEMA 3R',
              placeholder: 'Enter control panel and ATS details',
              required: false
            },
            {
              id: 'controlPanel_photo',
              type: 'photo',
              label: 'EG_6 - Control Panel & ATS Wiring',
              description: 'Document ATS wiring and phase rotation verification'
            },
            {
              id: 'startingSystem',
              type: 'text',
              label: 'Starting system: battery voltage ___V; charger present; terminals clean',
              placeholder: 'Enter starting system battery details',
              required: false
            },
            {
              id: 'startingSystem_photo',
              type: 'photo',
              label: 'EG_7 - Battery & Starting System',
              description: 'Document battery voltage, charger, and terminal condition'
            },
            {
              id: 'enclosure',
              type: 'text',
              label: 'Enclosure: rated IP 54; drainage/condensate traps installed',
              placeholder: 'Enter enclosure rating and drainage details',
              required: false
            },
            {
              id: 'enclosure_photo',
              type: 'photo',
              label: 'EG_8 - Enclosure Rating & Drainage',
              description: 'Document IP rating and condensate trap installation'
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.generatorUnits && data.generatorUnits.items) {
          data.generatorUnits.items.forEach((item: any, index: number) => {
            const itemData = item.data;
            if (itemData.structureArea) {
              narrative += `${itemData.structureArea}: `;
              
              const details = [];
              if (itemData.generatorType) details.push(`Type: ${itemData.generatorType}`);
              if (itemData.nameplate) details.push(`Nameplate: ${itemData.nameplate}`);
              if (itemData.mounting) details.push(`Mounting: ${itemData.mounting}`);
              if (itemData.fuelPiping) details.push(`Fuel piping: ${itemData.fuelPiping}`);
              if (itemData.ventilation) details.push(`Ventilation: ${itemData.ventilation}`);
              if (itemData.controlPanel) details.push(`Control panel: ${itemData.controlPanel}`);
              if (itemData.startingSystem) details.push(`Starting system: ${itemData.startingSystem}`);
              if (itemData.enclosure) details.push(`Enclosure: ${itemData.enclosure}`);
              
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
          id: 'materialsTestingGenerators',
          type: 'repeatableGroup',
          label: 'Materials & Testing per Generator',
          addButtonText: 'Add Testing for Generator',
          minItems: 1,
          maxItems: 5,
          autoExpand: true,
          fieldTemplate: [
            {
              id: 'materialStructureArea',
              type: 'text',
              label: 'Structure / Area',
              placeholder: 'e.g. Gen #1',
              required: false
            },
            {
              id: 'factoryAcceptanceTest',
              type: 'text',
              label: 'Factory acceptance test - kW/V/Hz within ±5%; Pass',
              placeholder: 'Enter factory acceptance test results',
              required: false
            },
            {
              id: 'factoryAcceptanceTest_photo',
              type: 'photo',
              label: 'EG_M1 - Factory Acceptance Report',
              description: 'Document factory acceptance test results'
            },
            {
              id: 'loadBankTest',
              type: 'text',
              label: 'Load bank test (NFPA 110) - 30% load x 30 min; temperature stable; Pass',
              placeholder: 'Enter load bank test results',
              required: false
            },
            {
              id: 'loadBankTest_photo',
              type: 'photo',
              label: 'EG_M2 - Load Bank Test Setup',
              description: 'Document load bank test setup and temperature monitoring'
            },
            {
              id: 'fuelSampleAnalysis',
              type: 'text',
              label: 'Fuel sample analysis (ASTM D975) - Sulfur < 15 ppm; water < 0.05%; Pass',
              placeholder: 'Enter fuel sample analysis results',
              required: false
            },
            {
              id: 'fuelSampleAnalysis_photo',
              type: 'photo',
              label: 'EG_M3 - Fuel Sample Analysis',
              description: 'Document fuel sample analysis per ASTM D975'
            },
            {
              id: 'noiseLevel',
              type: 'text',
              label: 'Noise level (ISO 3744) - < 75 dBA @ 1 m; Pass',
              placeholder: 'Enter noise level measurement results',
              required: false
            },
            {
              id: 'noiseLevel_photo',
              type: 'photo',
              label: 'EG_M4 - Noise Level Test Result',
              description: 'Document noise level measurement per ISO 3744'
            },
            {
              id: 'vibrationTest',
              type: 'text',
              label: 'Vibration test (ISO 10816) - ≤ 3 mm/s; Pass',
              placeholder: 'Enter vibration test results',
              required: false
            },
            {
              id: 'vibrationTest_photo',
              type: 'photo',
              label: 'EG_M5 - Vibration Test Result',
              description: 'Document vibration test per ISO 10816'
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.materialsTestingGenerators && data.materialsTestingGenerators.items) {
          narrative += 'Testing and commissioning performed per NFPA 110 and applicable standards. ';
          
          data.materialsTestingGenerators.items.forEach((item: any) => {
            const itemData = item.data;
            if (itemData.materialStructureArea) {
              narrative += `${itemData.materialStructureArea}: `;
              
              const tests = [];
              if (itemData.factoryAcceptanceTest) tests.push(`Factory test: ${itemData.factoryAcceptanceTest}`);
              if (itemData.loadBankTest) tests.push(`Load bank test: ${itemData.loadBankTest}`);
              if (itemData.fuelSampleAnalysis) tests.push(`Fuel analysis: ${itemData.fuelSampleAnalysis}`);
              if (itemData.noiseLevel) tests.push(`Noise level: ${itemData.noiseLevel}`);
              if (itemData.vibrationTest) tests.push(`Vibration test: ${itemData.vibrationTest}`);
              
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
    // Work Details photos (EG_1 through EG_8 for each generator)
    'generatorType_photo': 'EG_1',
    'nameplate_photo': 'EG_2',
    'mounting_photo': 'EG_3',
    'fuelPiping_photo': 'EG_4',
    'ventilation_photo': 'EG_5',
    'controlPanel_photo': 'EG_6',
    'startingSystem_photo': 'EG_7',
    'enclosure_photo': 'EG_8',
    
    // Materials & Testing photos (EG_M1 through EG_M5)
    'factoryAcceptanceTest_photo': 'EG_M1',
    'loadBankTest_photo': 'EG_M2',
    'fuelSampleAnalysis_photo': 'EG_M3',
    'noiseLevel_photo': 'EG_M4',
    'vibrationTest_photo': 'EG_M5'
  }
};