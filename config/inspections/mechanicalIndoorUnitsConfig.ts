// config/inspections/mechanicalIndoorUnitsConfig.ts

import { InspectionConfig } from './types';

export const mechanicalIndoorUnitsConfig: InspectionConfig = {
  id: 'mechanical-indoor-units',
  title: 'Mechanical Indoor Units Inspection',
  subtitle: 'HVAC - FCUs, AHUs & Indoor Mechanical Equipment',
  defaultInspectionItem: 'Mechanical Indoor Units',
  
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
          placeholder: 'FCU & AHU supply/return connections, supports, controls, condensate piping',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Floor 1 Corridor (FCUs); Mech Room AHU 1',
          required: false
        },
        {
          id: 'mechanicalDrawingsVerified',
          type: 'text',
          label: 'Mechanical drawings verified',
          placeholder: 'M-201.00, M-202.00',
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
          placeholder: 'EQ-Sub 101 (FCU); EQ-Sub 102 (AHU)',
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
          placeholder: 'ASHRAE 90.1-2019 §G; NYCECC §C403',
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
          id: 'mechanicalUnitsFloors',
          type: 'repeatableGroup',
          label: 'Mechanical Units by Floor/Zone',
          description: 'Add mechanical equipment inspection data for each floor or zone (increment photo IDs e.g., MI2_1 → MI3_1)',
          addButtonText: 'Add Floor/Zone',
          minItems: 1,
          maxItems: 10,
          autoExpand: true,
          fieldTemplate: [
            {
              id: 'structureArea',
              type: 'text',
              label: 'Structure / Area',
              placeholder: 'e.g. FCU #1 – Corridor 1A',
              required: true
            },
            {
              id: 'unitType',
              type: 'text',
              label: 'Unit type & model',
              placeholder: 'Unit type: fan-coil; model ABC-123; capacity 3 ton',
              required: false
            },
            {
              id: 'unitType_photo',
              type: 'photo',
              label: 'FCU/AHU Nameplate & Model',
              description: 'nameplate visible'
            },
            {
              id: 'mounting',
              type: 'text',
              label: 'Mounting & supports',
              placeholder: 'Mounting: ceiling support brackets; vibration isolators installed',
              required: false
            },
            {
              id: 'mounting_photo',
              type: 'photo',
              label: 'FCU/AHU Support & Isolator',
              description: 'spacing per manufacturer'
            },
            {
              id: 'piping',
              type: 'text',
              label: 'Supply/return piping',
              placeholder: 'Supply/return piping: ¾" copper; slope ¼"/ft toward trap',
              required: false
            },
            {
              id: 'piping_photo',
              type: 'photo',
              label: 'FCU/AHU Piping Slope & Connections',
              description: 'P/T ports accessible'
            },
            {
              id: 'condensateDrain',
              type: 'text',
              label: 'Condensate drain',
              placeholder: 'Condensate drain: ½" PVC with trap, pitched toward floor drain',
              required: false
            },
            {
              id: 'condensateDrain_photo',
              type: 'photo',
              label: 'FCU/AHU Condensate Trap Detail',
              description: 'trap accessible for inspection'
            },
            {
              id: 'electrical',
              type: 'text',
              label: 'Electrical connections',
              placeholder: 'Electrical: fused disconnect; wiring per EL-202; grounding lug present',
              required: false
            },
            {
              id: 'electrical_photo',
              type: 'photo',
              label: 'FCU/AHU Electrical Disconnect',
              description: 'wire labels match drawing'
            },
            {
              id: 'controls',
              type: 'text',
              label: 'Controls & communication',
              placeholder: 'Controls: thermostat wired; communication cable to BAS',
              required: false
            },
            {
              id: 'controls_photo',
              type: 'photo',
              label: 'FCU/AHU Controls Wiring',
              description: 'label "FCU-1"'
            }
          ]
        },
        {
          id: 'ahuUnitsFloors',
          type: 'repeatableGroup',
          label: 'AHU Units by Location',
          description: 'Add AHU inspection data for each mechanical room or location',
          addButtonText: 'Add AHU Location',
          minItems: 0,
          maxItems: 10,
          fieldTemplate: [
            {
              id: 'ahuStructureArea',
              type: 'text',
              label: 'Structure / Area',
              placeholder: 'e.g. AHU #1 – Mechanical Room',
              required: true
            },
            {
              id: 'ahuUnitType',
              type: 'text',
              label: 'AHU unit type & model',
              placeholder: 'Unit type: AHU; model XYZ-789; airflow 5,000 cfm',
              required: false
            },
            {
              id: 'ahuUnitType_photo',
              type: 'photo',
              label: 'AHU Nameplate & Tag',
              description: 'static pressure taps installed'
            },
            {
              id: 'ahuSupportFrame',
              type: 'text',
              label: 'Support frame & isolation',
              placeholder: 'Support frame: seismic anchor bolts; isolation pads',
              required: false
            },
            {
              id: 'ahuSupportFrame_photo',
              type: 'photo',
              label: 'AHU Seismic Support & Isolation',
              description: 'torque values on bolt heads'
            },
            {
              id: 'ahuCoils',
              type: 'text',
              label: 'Coils & test ports',
              placeholder: 'Coils: heating & cooling; test ports present',
              required: false
            },
            {
              id: 'ahuCoils_photo',
              type: 'photo',
              label: 'AHU Coil & Test Port',
              description: 'coil serial # date stamped'
            },
            {
              id: 'ahuCondensatePan',
              type: 'text',
              label: 'Condensate pan & sensor',
              placeholder: 'Condensate pan: stainless steel, overflow sensor installed',
              required: false
            },
            {
              id: 'ahuCondensatePan_photo',
              type: 'photo',
              label: 'AHU Condensate Pan & Sensor',
              description: 'sensor wiring secured'
            },
            {
              id: 'ahuControls',
              type: 'text',
              label: 'Controls & DDC panel',
              placeholder: 'Controls: DDC panel mounted; sensors/T pre-wired',
              required: false
            },
            {
              id: 'ahuControls_photo',
              type: 'photo',
              label: 'AHU DDC Panel & Sensor Wiring',
              description: 'labeling per EL-501'
            },
            {
              id: 'ahuAccess',
              type: 'text',
              label: 'Access & clearances',
              placeholder: 'Access: 24 in clear around panels & filter access',
              required: false
            },
            {
              id: 'ahuAccess_photo',
              type: 'photo',
              label: 'AHU Access Clearance Verification',
              description: 'clearance measured'
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        // Handle FCU units
        if (data.mechanicalUnitsFloors && data.mechanicalUnitsFloors.items && data.mechanicalUnitsFloors.items.length > 0) {
          data.mechanicalUnitsFloors.items.forEach((item) => {
            const itemData = item.data;
            if (itemData.structureArea) {
              narrative += `${itemData.structureArea}: `;
              
              const details = [];
              if (itemData.unitType) details.push(`${itemData.unitType}`);
              if (itemData.mounting) details.push(`${itemData.mounting}`);
              if (itemData.piping) details.push(`${itemData.piping}`);
              if (itemData.condensateDrain) details.push(`${itemData.condensateDrain}`);
              if (itemData.electrical) details.push(`${itemData.electrical}`);
              if (itemData.controls) details.push(`${itemData.controls}`);
              
              if (details.length > 0) {
                narrative += details.join('; ') + '. ';
              }
            }
          });
        }

        // Handle AHU units
        if (data.ahuUnitsFloors && data.ahuUnitsFloors.items && data.ahuUnitsFloors.items.length > 0) {
          data.ahuUnitsFloors.items.forEach((item) => {
            const itemData = item.data;
            if (itemData.ahuStructureArea) {
              narrative += `${itemData.ahuStructureArea}: `;
              
              const details = [];
              if (itemData.ahuUnitType) details.push(`${itemData.ahuUnitType}`);
              if (itemData.ahuSupportFrame) details.push(`${itemData.ahuSupportFrame}`);
              if (itemData.ahuCoils) details.push(`${itemData.ahuCoils}`);
              if (itemData.ahuCondensatePan) details.push(`${itemData.ahuCondensatePan}`);
              if (itemData.ahuControls) details.push(`${itemData.ahuControls}`);
              if (itemData.ahuAccess) details.push(`${itemData.ahuAccess}`);
              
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
          id: 'fcuPipingLeakTest',
          type: 'text',
          label: 'FCU #1 - Piping leak test (hydrostatic)',
          placeholder: '150 psi × 15 min; no leaks',
          required: false
        },
        {
          id: 'fcuPipingLeakTest_photo',
          type: 'photo',
          label: 'FCU Leak Test Result',
          description: 'Test equipment and pressure readings'
        },
        {
          id: 'fcuAirflowMeasurement',
          type: 'text',
          label: 'FCU #1 - Airflow measurement (anemometer)',
          placeholder: 'Supply 350 cfm; return 300 cfm; ±5 %',
          required: false
        },
        {
          id: 'fcuAirflowMeasurement_photo',
          type: 'photo',
          label: 'FCU Airflow Test Result',
          description: 'Anemometer readings and calculations'
        },
        {
          id: 'ahuCoilPressureTest',
          type: 'text',
          label: 'AHU #1 - Coil pressure test',
          placeholder: '200 psi × 10 min; no drop',
          required: false
        },
        {
          id: 'ahuCoilPressureTest_photo',
          type: 'photo',
          label: 'AHU Coil Pressure Test Result',
          description: 'Pressure gauge readings'
        },
        {
          id: 'ahuBasCommunicationCheck',
          type: 'text',
          label: 'AHU #1 - BAS communication check',
          placeholder: 'Polling OK; no errors',
          required: false
        },
        {
          id: 'ahuBasCommunicationCheck_photo',
          type: 'photo',
          label: 'AHU BAS Communication Test',
          description: 'BAS screen showing unit status'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.fcuPipingLeakTest || data.fcuAirflowMeasurement) {
          narrative += 'Equipment testing and verification performed per applicable standards. ';
          
          if (data.fcuPipingLeakTest) {
            narrative += `FCU piping leak test (hydrostatic): ${data.fcuPipingLeakTest}. `;
          }
          
          if (data.fcuAirflowMeasurement) {
            narrative += `FCU airflow measurement (anemometer): ${data.fcuAirflowMeasurement}. `;
          }
        }
        
        if (data.ahuCoilPressureTest) {
          narrative += `AHU coil pressure test: ${data.ahuCoilPressureTest}. `;
        }
        
        if (data.ahuBasCommunicationCheck) {
          narrative += `AHU BAS communication check: ${data.ahuBasCommunicationCheck}.`;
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
    'fcuPipingLeakTest_photo': 'MI2_M1',
    'fcuAirflowMeasurement_photo': 'MI2_M2',
    'ahuCoilPressureTest_photo': 'MI2_M3',
    'ahuBasCommunicationCheck_photo': 'MI2_M4'
  }
};