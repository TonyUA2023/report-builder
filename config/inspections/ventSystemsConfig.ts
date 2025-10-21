// config/inspections/ventSystemsConfig.ts

import { InspectionConfig } from './types';

export const ventSystemsConfig: InspectionConfig = {
  id: 'vent-systems',
  title: 'Vent Systems in Ducts / Plenums Inspection',
  subtitle: 'MEP - Ventilation Systems Installation & Testing',
  defaultInspectionItem: 'Vent Systems',
  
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
          placeholder: 'Supply/exhaust ductwork, damper installation, sealing & control',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Floor 1 – Corridor plenums, shaft penetrations',
          required: false
        },
        {
          id: 'mechanicalDrawingsVerified',
          type: 'text',
          label: 'Mechanical drawings verified',
          placeholder: 'M-401.00, M-402.00',
          required: false
        },
        {
          id: 'mechanicalDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'sheetMetalSubmittalsReferenced',
          type: 'text',
          label: 'Sheet-metal submittals referenced',
          placeholder: 'DWG-SM3, DWG-SM4',
          required: false
        },
        {
          id: 'sheetMetalSubmittalsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'codesStandardsReferenced',
          type: 'text',
          label: 'Codes & standards referenced',
          placeholder: 'NYC Mechanical Code §810; NYC AC 1705.39',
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
        
        if (data.sheetMetalSubmittalsReferenced) {
          narrative += `Sheet-metal submittals referenced: ${data.sheetMetalSubmittalsReferenced}`;
          if (data.sheetMetalSubmittalsApprovedDate) {
            narrative += ` approved on ${data.sheetMetalSubmittalsApprovedDate}`;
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
          id: 'ventSystemsFloors',
          type: 'repeatableGroup',
          label: 'Vent Systems by Floor/Zone',
          description: 'Add vent system inspection data for each floor or zone (increment photo IDs: VS2_1 ... VS2_M5)',
          addButtonText: 'Add Floor/Zone',
          minItems: 1,
          maxItems: 10,
          autoExpand: true,
          fieldTemplate: [
            {
              id: 'plenumCorridor1A',
              type: 'text',
              label: 'Plenum – Corridor 1A',
              placeholder: 'Duct liner: 1" rigid fiberglass with FSK; seams sealed with foil tape',
              required: false
            },
            {
              id: 'plenumCorridor1A_photo',
              type: 'photo',
              label: 'Duct Liner Installation Detail',
              description: 'no voids or tears'
            },
            {
              id: 'plenumPenetrationShaftB',
              type: 'text',
              label: 'Plenum penetration – Shaft B',
              placeholder: 'Smoke damper: model SM-200; UL 555S rating; actuator mounted vertical',
              required: false
            },
            {
              id: 'plenumPenetrationShaftB_photo',
              type: 'photo',
              label: 'Smoke Damper & Actuator Mounting',
              description: 'tag visible; orientation correct'
            },
            {
              id: 'corridorCeilingShaftWall',
              type: 'text',
              label: 'Corridor ceiling – Shaft wall',
              placeholder: 'Fire damper: model FD-101; UL 555C; spring latch tested',
              required: false
            },
            {
              id: 'corridorCeilingShaftWall_photo',
              type: 'photo',
              label: 'Fire Damper & Tag Detail',
              description: 'housing flush with wall; tag legible'
            },
            {
              id: 'corridorSupplySleeve',
              type: 'text',
              label: 'Corridor – Supply sleeve',
              placeholder: 'Sleeve interface: foil tape & intumescent caulk; annular gap ≤ ½"',
              required: false
            },
            {
              id: 'corridorSupplySleeve_photo',
              type: 'photo',
              label: 'Sleeve Sealing Detail',
              description: 'continuous sealant bead'
            },
            {
              id: 'plenumAccessDoor',
              type: 'text',
              label: 'Plenum access door',
              placeholder: 'Access door: 24"×24"; gasketing intact; label "DAMPER ACCESS"',
              required: false
            },
            {
              id: 'plenumAccessDoor_photo',
              type: 'photo',
              label: 'Plenum Access Door & Label',
              description: 'clearance ≥ 24"'
            },
            {
              id: 'damperActuatorWiring',
              type: 'text',
              label: 'Damper actuator wiring',
              placeholder: 'Wiring in conduit; labels "SD-1" and "FD-1"; terminals tightened',
              required: false
            },
            {
              id: 'damperActuatorWiring_photo',
              type: 'photo',
              label: 'Damper Actuator Wiring & Labels',
              description: 'conduit supported @ 48" O.C.'
            },
            {
              id: 'damperFunctionalTest',
              type: 'text',
              label: 'Damper functional test',
              placeholder: 'Open-close cycle: 10 s; sequence verified',
              required: false
            },
            {
              id: 'damperFunctionalTest_photo',
              type: 'photo',
              label: 'Damper Functional Test Logging',
              description: 'log sheet ref. CS-502'
            },
            {
              id: 'damperLabelingSignage',
              type: 'text',
              label: 'Damper labeling & signage',
              placeholder: 'UL rating plate and system label installed',
              required: false
            },
            {
              id: 'damperLabelingSignage_photo',
              type: 'photo',
              label: 'UL Label & Rating Plate',
              description: 'matches shop drawings'
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.ventSystemsFloors && data.ventSystemsFloors.items && data.ventSystemsFloors.items.length > 0) {
          data.ventSystemsFloors.items.forEach((item, index) => {
            const itemData = item.data;
            let floorDetails = [];
            
            if (itemData.plenumCorridor1A) {
              floorDetails.push(`Plenum – Corridor 1A: ${itemData.plenumCorridor1A}`);
            }
            if (itemData.plenumPenetrationShaftB) {
              floorDetails.push(`Plenum penetration – Shaft B: ${itemData.plenumPenetrationShaftB}`);
            }
            if (itemData.corridorCeilingShaftWall) {
              floorDetails.push(`Corridor ceiling – Shaft wall: ${itemData.corridorCeilingShaftWall}`);
            }
            if (itemData.corridorSupplySleeve) {
              floorDetails.push(`Corridor – Supply sleeve: ${itemData.corridorSupplySleeve}`);
            }
            if (itemData.plenumAccessDoor) {
              floorDetails.push(`Plenum access door: ${itemData.plenumAccessDoor}`);
            }
            if (itemData.damperActuatorWiring) {
              floorDetails.push(`Damper actuator wiring: ${itemData.damperActuatorWiring}`);
            }
            if (itemData.damperFunctionalTest) {
              floorDetails.push(`Damper functional test: ${itemData.damperFunctionalTest}`);
            }
            if (itemData.damperLabelingSignage) {
              floorDetails.push(`Damper labeling & signage: ${itemData.damperLabelingSignage}`);
            }
            
            if (floorDetails.length > 0) {
              narrative += `Zone ${index + 1} vent systems: ${floorDetails.join('; ')}. `;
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
          id: 'smokeDamperShaftBSmokeTest',
          type: 'text',
          label: 'Smoke damper – Shaft B - Smoke test (NYC MC §810)',
          placeholder: 'No leakage during smoke injection; Pass',
          required: false
        },
        {
          id: 'smokeDamperShaftBSmokeTest_photo',
          type: 'photo',
          label: 'Smoke Test Result',
          description: 'Smoke test equipment and procedure documentation'
        },
        {
          id: 'fireDamperShaftWallOperabilityTest',
          type: 'text',
          label: 'Fire damper – Shaft wall - Operability test (UL 555C)',
          placeholder: 'Closes within 60 s; Pass',
          required: false
        },
        {
          id: 'fireDamperShaftWallOperabilityTest_photo',
          type: 'photo',
          label: 'Fire Damper Operability Test',
          description: 'Test setup and closure timing verification'
        },
        {
          id: 'ductworkInPlenumAirLeakageTest',
          type: 'text',
          label: 'Ductwork in plenum - Air-leakage test (SMACNA)',
          placeholder: '≤ 3 cfm/100 ft² @ 1" w.g.; Pass',
          required: false
        },
        {
          id: 'ductworkInPlenumAirLeakageTest_photo',
          type: 'photo',
          label: 'Duct Leakage Test Result',
          description: 'Test equipment setup and pressure readings'
        },
        {
          id: 'linerAdhesionTest',
          type: 'text',
          label: 'Liner adhesion - Adhesion test (ASTM C919)',
          placeholder: '≥ 100 psi; Pass',
          required: false
        },
        {
          id: 'linerAdhesionTest_photo',
          type: 'photo',
          label: 'Liner Adhesion Pull Test',
          description: 'Pull test setup and adhesion strength measurement'
        },
        {
          id: 'actuatorTorqueTest',
          type: 'text',
          label: 'Actuator torque - Actuator torque test',
          placeholder: '≥ rated torque; Pass',
          required: false
        },
        {
          id: 'actuatorTorqueTest_photo',
          type: 'photo',
          label: 'Actuator Torque Test',
          description: 'Torque measurement equipment and results'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.smokeDamperShaftBSmokeTest || data.fireDamperShaftWallOperabilityTest) {
          narrative += 'System testing and performance verification performed per applicable codes and standards. ';
          
          if (data.smokeDamperShaftBSmokeTest) {
            narrative += `Smoke damper smoke test (NYC MC §810): ${data.smokeDamperShaftBSmokeTest}. `;
          }
          
          if (data.fireDamperShaftWallOperabilityTest) {
            narrative += `Fire damper operability test (UL 555C): ${data.fireDamperShaftWallOperabilityTest}. `;
          }
        }
        
        if (data.ductworkInPlenumAirLeakageTest) {
          narrative += `Ductwork in plenum air-leakage test (SMACNA): ${data.ductworkInPlenumAirLeakageTest}. `;
        }
        
        if (data.linerAdhesionTest) {
          narrative += `Liner adhesion test (ASTM C919): ${data.linerAdhesionTest}. `;
        }
        
        if (data.actuatorTorqueTest) {
          narrative += `Actuator torque test: ${data.actuatorTorqueTest}.`;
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
    // Work Details & Specs photos (from repeatable groups)
    'plenumCorridor1A_photo': 'VS1_1',
    'plenumPenetrationShaftB_photo': 'VS1_2',
    'corridorCeilingShaftWall_photo': 'VS1_3',
    'corridorSupplySleeve_photo': 'VS1_4',
    'plenumAccessDoor_photo': 'VS1_5',
    'damperActuatorWiring_photo': 'VS1_6',
    'damperFunctionalTest_photo': 'VS1_7',
    'damperLabelingSignage_photo': 'VS1_8',
    
    // Materials & Testing photos
    'smokeDamperShaftBSmokeTest_photo': 'VS1_M1',
    'fireDamperShaftWallOperabilityTest_photo': 'VS1_M2',
    'ductworkInPlenumAirLeakageTest_photo': 'VS1_M3',
    'linerAdhesionTest_photo': 'VS1_M4',
    'actuatorTorqueTest_photo': 'VS1_M5'
  }
};