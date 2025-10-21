// config/inspections/mechanicalOutdoorUnitsConfig.ts

import { InspectionConfig } from './types';

export const mechanicalOutdoorUnitsConfig: InspectionConfig = {
  id: 'mechanical-outdoor-units',
  title: 'Mechanical Outdoor Units Inspection',
  subtitle: 'HVAC - RTUs, Condensers & Outdoor Equipment',
  defaultInspectionItem: 'Mechanical Outdoor Units',
  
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
          placeholder: 'RTU & condenser installation, anchorage, piping, wiring, controls',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Roof Zone 1 (RTU-1); Ground Pad A (Condenser #1)',
          required: false
        },
        {
          id: 'mechanicalDrawingsVerified',
          type: 'text',
          label: 'Mechanical drawings verified',
          placeholder: 'M-203.00, M-204.00',
          required: false
        },
        {
          id: 'mechanicalDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'equipmentSubmittalsReferenced',
          type: 'text',
          label: 'Equipment submittals referenced',
          placeholder: 'EQ-Sub 103 (RTU); EQ-Sub 104 (Condenser)',
          required: false
        },
        {
          id: 'equipmentSubmittalsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'codesStandardsReferenced',
          type: 'text',
          label: 'Codes & standards referenced',
          placeholder: 'ASHRAE 90.1-2019 §G; NYCECC §C403; Manufacturer\'s installation guide',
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
        
        if (data.mechanicalDrawingsVerified) {
          narrative += `Mechanical drawings verified: ${data.mechanicalDrawingsVerified}`;
          if (data.mechanicalDrawingsApprovedDate) {
            narrative += ` approved on ${data.mechanicalDrawingsApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.equipmentSubmittalsReferenced) {
          narrative += `Equipment submittals referenced: ${data.equipmentSubmittalsReferenced}`;
          if (data.equipmentSubmittalsApprovedDate) {
            narrative += ` approved on ${data.equipmentSubmittalsApprovedDate}`;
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
          id: 'outdoorUnitsRoof',
          type: 'repeatableGroup',
          label: 'Outdoor Units by Roof/Zone',
          description: 'Add outdoor equipment inspection data for each roof or zone (increment photo IDs e.g., MO3_1 → MO4_1)',
          addButtonText: 'Add Roof/Zone',
          minItems: 1,
          maxItems: 10,
          autoExpand: true,
          fieldTemplate: [
            {
              id: 'structureArea',
              type: 'text',
              label: 'Structure / Area',
              placeholder: 'e.g. RTU-1 – Roof Zone 1',
              required: true
            },
            {
              id: 'unitType',
              type: 'text',
              label: 'Unit type & model',
              placeholder: 'Unit type: rooftop unit; model RTU-ABC123; capacity 5 tons',
              required: false
            },
            {
              id: 'unitType_photo',
              type: 'photo',
              label: 'RTU/Condenser Nameplate & Model',
              description: 'nameplate visible'
            },
            {
              id: 'mounting',
              type: 'text',
              label: 'Mounting & anchorage',
              placeholder: 'Mounting: curb-mounted with neoprene isolators; anchor bolt torque ___ ft-lb',
              required: false
            },
            {
              id: 'mounting_photo',
              type: 'photo',
              label: 'RTU/Condenser Mounting & Isolator Detail',
              description: 'per manufacturer spec'
            },
            {
              id: 'refrigerantPiping',
              type: 'text',
              label: 'Refrigerant piping',
              placeholder: 'Refrigerant piping: 3/4" suction / 3/8" liquid; slope 1/4"/ft to trap',
              required: false
            },
            {
              id: 'refrigerantPiping_photo',
              type: 'photo',
              label: 'RTU/Condenser Refrigerant Piping Slope',
              description: 'traps installed'
            },
            {
              id: 'electrical',
              type: 'text',
              label: 'Electrical connections',
              placeholder: 'Electrical: fused disconnect; 480 V, 3-phase wiring; ground lug present',
              required: false
            },
            {
              id: 'electrical_photo',
              type: 'photo',
              label: 'RTU/Condenser Electrical Disconnect',
              description: 'wire labels match drawings'
            },
            {
              id: 'controls',
              type: 'text',
              label: 'Controls & communication',
              placeholder: 'Controls: DDC panel input wired; sensor loop tested',
              required: false
            },
            {
              id: 'controls_photo',
              type: 'photo',
              label: 'RTU/Condenser Controls Wiring',
              description: 'label "RTU-1"'
            }
          ]
        },
        {
          id: 'condenserUnits',
          type: 'repeatableGroup',
          label: 'Condenser Units by Location',
          description: 'Add condenser inspection data for each ground pad or location',
          addButtonText: 'Add Condenser Location',
          minItems: 0,
          maxItems: 10,
          fieldTemplate: [
            {
              id: 'condenserStructureArea',
              type: 'text',
              label: 'Structure / Area',
              placeholder: 'e.g. Condenser #1 – Ground Pad A',
              required: true
            },
            {
              id: 'condenserUnitType',
              type: 'text',
              label: 'Condenser unit type & model',
              placeholder: 'Unit type: condenser; model CON-XYZ789; airflow 2,000 cfm',
              required: false
            },
            {
              id: 'condenserUnitType_photo',
              type: 'photo',
              label: 'Condenser #1 Unit & Tag',
              description: 'serial & date stamped'
            },
            {
              id: 'padMounting',
              type: 'text',
              label: 'Pad mounting & isolation',
              placeholder: 'Pad mounting: level concrete pad; anti-vibration pads',
              required: false
            },
            {
              id: 'padMounting_photo',
              type: 'photo',
              label: 'Condenser Pad & Anti-Vibration Detail',
              description: 'pad elevation level'
            },
            {
              id: 'refrigerantConnection',
              type: 'text',
              label: 'Refrigerant connections',
              placeholder: 'Refrigerant connection: flare-type fittings; leak-checked',
              required: false
            },
            {
              id: 'refrigerantConnection_photo',
              type: 'photo',
              label: 'Condenser Refrigerant Connection',
              description: 'nitrogen pressure test note'
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        // Handle RTU/Outdoor units
        if (data.outdoorUnitsRoof && data.outdoorUnitsRoof.items && data.outdoorUnitsRoof.items.length > 0) {
          data.outdoorUnitsRoof.items.forEach((item) => {
            const itemData = item.data;
            if (itemData.structureArea) {
              narrative += `${itemData.structureArea}: `;
              
              const details = [];
              if (itemData.unitType) details.push(`${itemData.unitType}`);
              if (itemData.mounting) details.push(`${itemData.mounting}`);
              if (itemData.refrigerantPiping) details.push(`${itemData.refrigerantPiping}`);
              if (itemData.electrical) details.push(`${itemData.electrical}`);
              if (itemData.controls) details.push(`${itemData.controls}`);
              
              if (details.length > 0) {
                narrative += details.join('; ') + '. ';
              }
            }
          });
        }

        // Handle Condenser units
        if (data.condenserUnits && data.condenserUnits.items && data.condenserUnits.items.length > 0) {
          data.condenserUnits.items.forEach((item) => {
            const itemData = item.data;
            if (itemData.condenserStructureArea) {
              narrative += `${itemData.condenserStructureArea}: `;
              
              const details = [];
              if (itemData.condenserUnitType) details.push(`${itemData.condenserUnitType}`);
              if (itemData.padMounting) details.push(`${itemData.padMounting}`);
              if (itemData.refrigerantConnection) details.push(`${itemData.refrigerantConnection}`);
              
              if (details.length > 0) {
                narrative += details.join('; ') + '. ';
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
          id: 'rtuStartupTest',
          type: 'text',
          label: 'RTU-1 - Startup/run-up test',
          placeholder: 'Full-load amp draw ≤ nameplate; Pass',
          required: false
        },
        {
          id: 'rtuStartupTest_photo',
          type: 'photo',
          label: 'RTU-1 Startup Test Result',
          description: 'Amp meter readings and nameplate comparison'
        },
        {
          id: 'rtuVibrationTest',
          type: 'text',
          label: 'RTU-1 - Vibration test (ISO 10816)',
          placeholder: '≤ 3 mm/s; Pass',
          required: false
        },
        {
          id: 'rtuVibrationTest_photo',
          type: 'photo',
          label: 'RTU-1 Vibration Test',
          description: 'Vibration measurement equipment and readings'
        },
        {
          id: 'rtuRefrigerantLeakTest',
          type: 'text',
          label: 'RTU-1 - Refrigerant leak test (SNAP)',
          placeholder: 'No bubbles; Pass',
          required: false
        },
        {
          id: 'rtuRefrigerantLeakTest_photo',
          type: 'photo',
          label: 'RTU-1 Refrigerant Leak Test',
          description: 'Leak detection equipment and test points'
        },
        {
          id: 'condenserInsulationTest',
          type: 'text',
          label: 'Condenser #1 - Electrical insulation resistance (ASTM D257)',
          placeholder: '≥ 100 MΩ; Pass',
          required: false
        },
        {
          id: 'condenserInsulationTest_photo',
          type: 'photo',
          label: 'Condenser Insulation Resistance Test',
          description: 'Megger test results and connections'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.rtuStartupTest || data.rtuVibrationTest) {
          narrative += 'Equipment testing and commissioning performed per applicable standards. ';
          
          if (data.rtuStartupTest) {
            narrative += `RTU startup/run-up test: ${data.rtuStartupTest}. `;
          }
          
          if (data.rtuVibrationTest) {
            narrative += `RTU vibration test (ISO 10816): ${data.rtuVibrationTest}. `;
          }
        }
        
        if (data.rtuRefrigerantLeakTest) {
          narrative += `RTU refrigerant leak test (SNAP): ${data.rtuRefrigerantLeakTest}. `;
        }
        
        if (data.condenserInsulationTest) {
          narrative += `Condenser electrical insulation resistance (ASTM D257): ${data.condenserInsulationTest}.`;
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
    // Materials & Testing photos
    'rtuStartupTest_photo': 'MO3_M1',
    'rtuVibrationTest_photo': 'MO3_M2',
    'rtuRefrigerantLeakTest_photo': 'MO3_M3',
    'condenserInsulationTest_photo': 'MO3_M4'
  }
};