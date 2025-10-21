// config/inspections/hvacSystemControlsConfig.ts

import { InspectionConfig } from './types';

export const hvacSystemControlsConfig: InspectionConfig = {
  id: 'hvac-system-controls',
  title: 'HVAC System Controls Inspection',
  subtitle: 'Energy Code - HVAC Controls Hardware, Wiring, Calibration and Programming',
  defaultInspectionItem: 'HVAC System Controls',
  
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
          placeholder: 'Verification of HVAC controls hardware, wiring, calibration and programming sequences',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: '(AHU Control Panel – Mech Room; VAV Boxes – Floor 2; RTU-1 Controls)',
          required: false
        },
        {
          id: 'mechanicalElectricalDrawingsVerified',
          type: 'text',
          label: 'Mechanical/Electrical drawings verified',
          placeholder: 'M-201.00, EL-301.00',
          required: false
        },
        {
          id: 'mechanicalElectricalDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'controlSequencesSubmittalsReferenced',
          type: 'text',
          label: 'Control sequences & submittals referenced',
          placeholder: 'CS-501, CS-502',
          required: false
        },
        {
          id: 'controlSequencesSubmittalsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'codeStandardsReferenced',
          type: 'text',
          label: 'Code / standards referenced',
          placeholder: 'NYCECC 2020 §C408; ASHRAE 90.1-2019; SMACNA BEC',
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
        
        if (data.mechanicalElectricalDrawingsVerified) {
          narrative += `Mechanical/Electrical drawings verified: ${data.mechanicalElectricalDrawingsVerified}`;
          if (data.mechanicalElectricalDrawingsApprovedDate) {
            narrative += ` approved on ${data.mechanicalElectricalDrawingsApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.controlSequencesSubmittalsReferenced) {
          narrative += `Control sequences & submittals referenced: ${data.controlSequencesSubmittalsReferenced}`;
          if (data.controlSequencesSubmittalsApprovedDate) {
            narrative += ` approved on ${data.controlSequencesSubmittalsApprovedDate}`;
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
          id: 'hvacControlsLocations',
          type: 'repeatableGroup',
          label: 'HVAC Controls by Location/Device',
          description: 'Copy this block for each control location or device. Increment photo_HC_## sequentially.',
          addButtonText: 'Add Control Location',
          minItems: 1,
          maxItems: 10,
          autoExpand: true,
          fieldTemplate: [
            {
              id: 'structureArea',
              type: 'text',
              label: 'Structure / Area',
              placeholder: 'e.g. AHU Control Panel – Room 101',
              required: true
            },
            {
              id: 'controllerType',
              type: 'text',
              label: 'Controller type & specifications',
              placeholder: 'Controller type: [DDC panel; model ___]; firmware version ___',
              required: false
            },
            {
              id: 'controllerType_photo',
              type: 'photo',
              label: 'AHU Controller Model & Location',
              description: 'per CS-501 spec'
            },
            {
              id: 'inputOutputWiring',
              type: 'text',
              label: 'Input/output wiring verification',
              placeholder: 'Input/output wiring: verified labeling and tightness',
              required: false
            },
            {
              id: 'inputOutputWiring_photo',
              type: 'photo',
              label: 'Control Panel Wiring Verification',
              description: 'no loose or miswired points'
            },
            {
              id: 'sensorCalibration',
              type: 'text',
              label: 'Sensor calibration details',
              placeholder: 'Sensor calibration: Temperature ___°F; CO₂ ___ ppm; Humidity ___%',
              required: false
            },
            {
              id: 'sensorCalibration_photo',
              type: 'photo',
              label: 'Sensor Calibration Details',
              description: 'calibration certificate #'
            },
            {
              id: 'sequenceTest',
              type: 'text',
              label: 'Sequence test results',
              placeholder: 'Sequence test: economizer staging; heating/cooling overrides; setback mode tested',
              required: false
            },
            {
              id: 'sequenceTest_photo',
              type: 'photo',
              label: 'Sequence Test Results',
              description: 'Pass/Fail'
            },
            {
              id: 'actuatorOperation',
              type: 'text',
              label: 'Actuator operation verification',
              placeholder: 'Actuator operation: damper travel 0–100 % verified',
              required: false
            },
            {
              id: 'actuatorOperation_photo',
              type: 'photo',
              label: 'VAV Actuator Operation',
              description: 'commissioning sheet ref.'
            },
            {
              id: 'pressureSensor',
              type: 'text',
              label: 'Pressure sensor verification',
              placeholder: 'Pressure sensor: differential ___ in.wg; within ± 10 % of setpoint',
              required: false
            },
            {
              id: 'pressureSensor_photo',
              type: 'photo',
              label: 'VAV Pressure Sensor Verification',
              description: 'sensor label and location'
            },
            {
              id: 'networkCommunication',
              type: 'text',
              label: 'Network communication test',
              placeholder: 'Network communication: BACnet polling; device reachable at address ___',
              required: false
            },
            {
              id: 'networkCommunication_photo',
              type: 'photo',
              label: 'Network Communication Test',
              description: 'test tool logs'
            },
            {
              id: 'emergencyShutdownFunction',
              type: 'text',
              label: 'Emergency shutdown function',
              placeholder: 'Emergency shutdown function: tested manual and automatic triggers',
              required: false
            },
            {
              id: 'emergencyShutdownFunction_photo',
              type: 'photo',
              label: 'Emergency Shutdown Test',
              description: 'Pass/Fail'
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.hvacControlsLocations && data.hvacControlsLocations.items && data.hvacControlsLocations.items.length > 0) {
          data.hvacControlsLocations.items.forEach((item, index) => {
            const itemData = item.data;
            let locationDetails = [];
            
            if (itemData.structureArea) {
              if (itemData.controllerType) {
                locationDetails.push(`${itemData.structureArea}: ${itemData.controllerType}`);
              }
              if (itemData.inputOutputWiring) {
                locationDetails.push(`${itemData.inputOutputWiring}`);
              }
              if (itemData.sensorCalibration) {
                locationDetails.push(`${itemData.sensorCalibration}`);
              }
              if (itemData.sequenceTest) {
                locationDetails.push(`${itemData.sequenceTest}`);
              }
              if (itemData.actuatorOperation) {
                locationDetails.push(`${itemData.actuatorOperation}`);
              }
              if (itemData.pressureSensor) {
                locationDetails.push(`${itemData.pressureSensor}`);
              }
              if (itemData.networkCommunication) {
                locationDetails.push(`${itemData.networkCommunication}`);
              }
              if (itemData.emergencyShutdownFunction) {
                locationDetails.push(`${itemData.emergencyShutdownFunction}`);
              }
              
              if (locationDetails.length > 0) {
                narrative += `${locationDetails.join('; ')}. `;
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
          id: 'hvacControlsTestingLocations',
          type: 'repeatableGroup',
          label: 'Materials & Testing by Location',
          description: 'Repeat per location; increment photo_HC_M# sequentially.',
          addButtonText: 'Add Testing Location',
          minItems: 1,
          maxItems: 10,
          autoExpand: true,
          fieldTemplate: [
            {
              id: 'testingStructureArea',
              type: 'text',
              label: 'Structure / Area',
              placeholder: 'e.g. AHU Control Panel – Room 101',
              required: true
            },
            {
              id: 'controllerIOPointTest',
              type: 'text',
              label: 'Controller I/O point test',
              placeholder: 'All inputs/outputs functional',
              required: false
            },
            {
              id: 'controllerIOPointTest_photo',
              type: 'photo',
              label: 'Controller I/O Function Test',
              description: 'Test results and verification'
            },
            {
              id: 'sensorAccuracyTest',
              type: 'text',
              label: 'Sensor accuracy test',
              placeholder: '± 2 °F; ± 50 ppm; ± 3 % RH',
              required: false
            },
            {
              id: 'sensorAccuracyTest_photo',
              type: 'photo',
              label: 'Sensor Accuracy Test',
              description: 'Calibration verification and readings'
            },
            {
              id: 'sequenceVerificationToolReport',
              type: 'text',
              label: 'Sequence verification tool report',
              placeholder: 'No faults during sequence run',
              required: false
            },
            {
              id: 'sequenceVerificationToolReport_photo',
              type: 'photo',
              label: 'Sequence Verification Report',
              description: 'Tool report and sequence compliance'
            },
            {
              id: 'actuatorStrokeTimeTorque',
              type: 'text',
              label: 'Actuator stroke time & torque',
              placeholder: '___ sec; ___ in-lb; Pass',
              required: false
            },
            {
              id: 'actuatorStrokeTimeTorque_photo',
              type: 'photo',
              label: 'Actuator Stroke & Torque Test',
              description: 'Stroke timing and torque measurements'
            },
            {
              id: 'bacnetDeviceDiagnostics',
              type: 'text',
              label: 'BACnet device diagnostics',
              placeholder: 'No errors; correct device name',
              required: false
            },
            {
              id: 'bacnetDeviceDiagnostics_photo',
              type: 'photo',
              label: 'BACnet Device Diagnostics',
              description: 'Network diagnostics and device status'
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.hvacControlsTestingLocations && data.hvacControlsTestingLocations.items && data.hvacControlsTestingLocations.items.length > 0) {
          narrative += 'HVAC controls testing and verification performed per applicable codes and standards. ';
          
          data.hvacControlsTestingLocations.items.forEach((item, index) => {
            const itemData = item.data;
            let testDetails = [];
            
            if (itemData.testingStructureArea) {
              if (itemData.controllerIOPointTest) {
                testDetails.push(`${itemData.testingStructureArea} controller I/O point test: ${itemData.controllerIOPointTest}`);
              }
              if (itemData.sensorAccuracyTest) {
                testDetails.push(`Sensor accuracy test: ${itemData.sensorAccuracyTest}`);
              }
              if (itemData.sequenceVerificationToolReport) {
                testDetails.push(`Sequence verification tool report: ${itemData.sequenceVerificationToolReport}`);
              }
              if (itemData.actuatorStrokeTimeTorque) {
                testDetails.push(`Actuator stroke time & torque: ${itemData.actuatorStrokeTimeTorque}`);
              }
              if (itemData.bacnetDeviceDiagnostics) {
                testDetails.push(`BACnet device diagnostics: ${itemData.bacnetDeviceDiagnostics}`);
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
    'controllerType_photo': 'HC_1',
    'inputOutputWiring_photo': 'HC_2',
    'sensorCalibration_photo': 'HC_3',
    'sequenceTest_photo': 'HC_4',
    'actuatorOperation_photo': 'HC_5',
    'pressureSensor_photo': 'HC_6',
    'networkCommunication_photo': 'HC_7',
    'emergencyShutdownFunction_photo': 'HC_8',
    
    // Materials & Testing photos (from repeatable groups)
    'controllerIOPointTest_photo': 'HC_M1',
    'sensorAccuracyTest_photo': 'HC_M2',
    'sequenceVerificationToolReport_photo': 'HC_M3',
    'actuatorStrokeTimeTorque_photo': 'HC_M4',
    'bacnetDeviceDiagnostics_photo': 'HC_M5'
  }
};