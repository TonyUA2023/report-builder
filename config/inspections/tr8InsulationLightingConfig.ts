// config/inspections/tr8InsulationLightingConfig.ts

import { InspectionConfig } from './types';

export const tr8InsulationLightingConfig: InspectionConfig = {
  id: 'tr8-insulation-lighting-air-sealing',
  title: 'TR8: Insulation / Lighting / Air Sealing Inspection',
  subtitle: 'Energy Code - Thermal Insulation, High-Efficacy Lighting, and Air-Sealing',
  defaultInspectionItem: 'TR8 Energy Compliance',
  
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
          placeholder: 'Thermal insulation, high-efficacy lighting, and air-sealing',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: '(Roof; Corridors; Units; repeat as needed)',
          required: false
        },
        {
          id: 'energyCodeDrawingsVerified',
          type: 'text',
          label: 'Energy code drawings verified',
          placeholder: 'EC-101.00, EC-102.00',
          required: false
        },
        {
          id: 'energyCodeDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'mechanicalElectricalDrawings',
          type: 'text',
          label: 'Mechanical/Electrical drawings',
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
          id: 'codeStandardsReferenced',
          type: 'text',
          label: 'Code / standards referenced',
          placeholder: 'NYCECC 2020 §C402, §C405; ASHRAE 90.1-2019',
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
        
        if (data.energyCodeDrawingsVerified) {
          narrative += `Energy code drawings verified: ${data.energyCodeDrawingsVerified}`;
          if (data.energyCodeDrawingsApprovedDate) {
            narrative += ` approved on ${data.energyCodeDrawingsApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.mechanicalElectricalDrawings) {
          narrative += `Mechanical/Electrical drawings: ${data.mechanicalElectricalDrawings}`;
          if (data.mechanicalElectricalDrawingsApprovedDate) {
            narrative += ` approved on ${data.mechanicalElectricalDrawingsApprovedDate}`;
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
          id: 'tr8SystemsAreas',
          type: 'repeatableGroup',
          label: 'TR8 Systems by Area',
          description: 'Copy this block for each distinct area or system. Increment photo_TR8_## sequentially.',
          addButtonText: 'Add Area/System',
          minItems: 1,
          maxItems: 10,
          autoExpand: true,
          fieldTemplate: [
            {
              id: 'structureArea',
              type: 'text',
              label: 'Structure / Area',
              placeholder: 'e.g. Roof – Zone A',
              required: true
            },
            {
              id: 'insulationType',
              type: 'text',
              label: 'Insulation type & specifications',
              placeholder: 'Insulation type: [mineral wool / polyiso / spray foam]',
              required: false
            },
            {
              id: 'insulationType_photo',
              type: 'photo',
              label: 'Insulation Type & Thickness',
              description: 'Thickness ___ in; R-value ___'
            },
            {
              id: 'installation',
              type: 'text',
              label: 'Installation details',
              placeholder: 'Installation: seams taped; edges sealed with compatible sealant/foam',
              required: false
            },
            {
              id: 'installation_photo',
              type: 'photo',
              label: 'Insulation Seam & Edge Sealing',
              description: 'no voids or compression'
            },
            {
              id: 'airBarrierMaterial',
              type: 'text',
              label: 'Air barrier material',
              placeholder: 'Air barrier material: [membrane / spray]',
              required: false
            },
            {
              id: 'airBarrierMaterial_photo',
              type: 'photo',
              label: 'Air Barrier Continuity',
              description: 'continuity at penetrations'
            },
            {
              id: 'penetrationSealing',
              type: 'text',
              label: 'Penetration sealing',
              placeholder: 'Penetration sealing: [pipes, conduit, duct] sealed with fire-rated caulk/foam',
              required: false
            },
            {
              id: 'penetrationSealing_photo',
              type: 'photo',
              label: 'Penetration Sealing Detail',
              description: 'per manufacturer instructions'
            },
            {
              id: 'fixtureType',
              type: 'text',
              label: 'Fixture type & model',
              placeholder: 'Fixture type: [LED panel / troffer / downlight]',
              required: false
            },
            {
              id: 'fixtureType_photo',
              type: 'photo',
              label: 'Fixture Type & Model',
              description: 'Model ___; lumens ___'
            },
            {
              id: 'fixtureWattage',
              type: 'text',
              label: 'Fixture wattage & efficacy',
              placeholder: 'Fixture wattage: ___ W; efficacy ___ lm/W',
              required: false
            },
            {
              id: 'fixtureWattage_photo',
              type: 'photo',
              label: 'Fixture Wattage & Efficacy',
              description: 'per EL-301 spec'
            },
            {
              id: 'controls',
              type: 'text',
              label: 'Controls & sensors',
              placeholder: 'Controls: [occupancy sensor / photocell / daylight dimming]',
              required: false
            },
            {
              id: 'controls_photo',
              type: 'photo',
              label: 'Lighting Control Installation',
              description: 'wiring per EC-102'
            },
            {
              id: 'emergencyEgressLighting',
              type: 'text',
              label: 'Emergency egress lighting',
              placeholder: 'Emergency egress lighting sealed to barrier; gasket present',
              required: false
            },
            {
              id: 'emergencyEgressLighting_photo',
              type: 'photo',
              label: 'Egress Fixture Air-Seal Detail',
              description: 'smoke/CO detector air-seal OK'
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.tr8SystemsAreas && data.tr8SystemsAreas.items && data.tr8SystemsAreas.items.length > 0) {
          data.tr8SystemsAreas.items.forEach((item, index) => {
            const itemData = item.data;
            let areaDetails = [];
            
            if (itemData.structureArea) {
              if (itemData.insulationType) {
                areaDetails.push(`${itemData.structureArea}: ${itemData.insulationType}`);
              }
              if (itemData.installation) {
                areaDetails.push(`${itemData.installation}`);
              }
              if (itemData.airBarrierMaterial) {
                areaDetails.push(`${itemData.airBarrierMaterial}`);
              }
              if (itemData.penetrationSealing) {
                areaDetails.push(`${itemData.penetrationSealing}`);
              }
              if (itemData.fixtureType) {
                areaDetails.push(`${itemData.fixtureType}`);
              }
              if (itemData.fixtureWattage) {
                areaDetails.push(`${itemData.fixtureWattage}`);
              }
              if (itemData.controls) {
                areaDetails.push(`${itemData.controls}`);
              }
              if (itemData.emergencyEgressLighting) {
                areaDetails.push(`${itemData.emergencyEgressLighting}`);
              }
              
              if (areaDetails.length > 0) {
                narrative += `${areaDetails.join('; ')}. `;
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
          id: 'tr8TestingAreas',
          type: 'repeatableGroup',
          label: 'Materials & Testing by Area',
          description: 'Repeat for each area; increment photo_TR8_M# sequentially.',
          addButtonText: 'Add Testing Area',
          minItems: 1,
          maxItems: 10,
          autoExpand: true,
          fieldTemplate: [
            {
              id: 'testingStructureArea',
              type: 'text',
              label: 'Structure / Area',
              placeholder: 'e.g. Roof – Zone A',
              required: true
            },
            {
              id: 'insulationDensityRValue',
              type: 'text',
              label: 'Insulation density & R-value test',
              placeholder: 'R-value ___; density ___ pcf; Pass',
              required: false
            },
            {
              id: 'insulationDensityRValue_photo',
              type: 'photo',
              label: 'Insulation R-Value & Density Test',
              description: 'Test equipment and measurements'
            },
            {
              id: 'airtightnessTest',
              type: 'text',
              label: 'Airtightness test (ASTM E2797 / Blower Door)',
              placeholder: 'ACH50: ___; Pass/Fail',
              required: false
            },
            {
              id: 'airtightnessTest_photo',
              type: 'photo',
              label: 'Building Airtightness Test',
              description: 'Blower door setup and test results'
            },
            {
              id: 'penetrationSealAdhesion',
              type: 'text',
              label: 'Penetration seal adhesion (ASTM C923)',
              placeholder: 'Pass: no gaps',
              required: false
            },
            {
              id: 'penetrationSealAdhesion_photo',
              type: 'photo',
              label: 'Penetration Seal Adhesion Test',
              description: 'Adhesion test verification'
            },
            {
              id: 'lightPowerDensityCalc',
              type: 'text',
              label: 'Light power density calc. (per EC-102)',
              placeholder: 'W/ft²: ___; ≤ budget',
              required: false
            },
            {
              id: 'lightPowerDensityCalc_photo',
              type: 'photo',
              label: 'Light Power Density Calculation',
              description: 'Power density calculations and compliance'
            },
            {
              id: 'controlFunctionTest',
              type: 'text',
              label: 'Control function test',
              placeholder: 'Occupancy sensor activation; Pass',
              required: false
            },
            {
              id: 'controlFunctionTest_photo',
              type: 'photo',
              label: 'Control Function Test',
              description: 'Sensor operation and response verification'
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.tr8TestingAreas && data.tr8TestingAreas.items && data.tr8TestingAreas.items.length > 0) {
          narrative += 'Energy compliance testing and verification performed per applicable codes and standards. ';
          
          data.tr8TestingAreas.items.forEach((item, index) => {
            const itemData = item.data;
            let testDetails = [];
            
            if (itemData.testingStructureArea) {
              if (itemData.insulationDensityRValue) {
                testDetails.push(`${itemData.testingStructureArea} insulation density & R-value test: ${itemData.insulationDensityRValue}`);
              }
              if (itemData.airtightnessTest) {
                testDetails.push(`Airtightness test (ASTM E2797 / Blower Door): ${itemData.airtightnessTest}`);
              }
              if (itemData.penetrationSealAdhesion) {
                testDetails.push(`Penetration seal adhesion (ASTM C923): ${itemData.penetrationSealAdhesion}`);
              }
              if (itemData.lightPowerDensityCalc) {
                testDetails.push(`Light power density calc. (per EC-102): ${itemData.lightPowerDensityCalc}`);
              }
              if (itemData.controlFunctionTest) {
                testDetails.push(`Control function test: ${itemData.controlFunctionTest}`);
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
    'insulationType_photo': 'TR8_1',
    'installation_photo': 'TR8_2',
    'airBarrierMaterial_photo': 'TR8_3',
    'penetrationSealing_photo': 'TR8_4',
    'fixtureType_photo': 'TR8_5',
    'fixtureWattage_photo': 'TR8_6',
    'controls_photo': 'TR8_7',
    'emergencyEgressLighting_photo': 'TR8_8',
    
    // Materials & Testing photos (from repeatable groups)
    'insulationDensityRValue_photo': 'TR8_M1',
    'airtightnessTest_photo': 'TR8_M2',
    'penetrationSealAdhesion_photo': 'TR8_M3',
    'lightPowerDensityCalc_photo': 'TR8_M4',
    'controlFunctionTest_photo': 'TR8_M5'
  }
};