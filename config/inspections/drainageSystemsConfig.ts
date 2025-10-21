// config/inspections/drainageSystemsConfig.ts

import { InspectionConfig } from './types';

export const drainageSystemsConfig: InspectionConfig = {
  id: 'drainage-systems',
  title: 'Sewage / Stormwater / Non-Potable Systems Inspection',
  subtitle: 'MEP - Drainage & Water Systems Installation & Testing',
  defaultInspectionItem: 'Drainage Systems',
  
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
          placeholder: 'Sewage ejector/sump installation; stormwater collection & reuse',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Floor 1 – Cellar Sump; Level 2 – Storm Drain Inlets',
          required: false
        },
        {
          id: 'plumbingDrawingsVerified',
          type: 'text',
          label: 'Plumbing drawings verified',
          placeholder: 'P-101.00, P-103.00',
          required: false
        },
        {
          id: 'plumbingDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'submittalsReferenced',
          type: 'text',
          label: 'Submittals referenced',
          placeholder: 'PL-Sub 301 (Pumps); PL-Sub 302 (Re-use Piping)',
          required: false
        },
        {
          id: 'submittalsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'codesStandardsReferenced',
          type: 'text',
          label: 'Codes & standards referenced',
          placeholder: 'NYC Plumbing Code Ch. 3, 10; ASME A112.3.4; ASTM F2306',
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
        
        if (data.plumbingDrawingsVerified) {
          narrative += `Plumbing drawings verified: ${data.plumbingDrawingsVerified}`;
          if (data.plumbingDrawingsApprovedDate) {
            narrative += ` approved on ${data.plumbingDrawingsApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.submittalsReferenced) {
          narrative += `Submittals referenced: ${data.submittalsReferenced}`;
          if (data.submittalsApprovedDate) {
            narrative += ` approved on ${data.submittalsApprovedDate}`;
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
          id: 'drainageSystemsFloors',
          type: 'repeatableGroup',
          label: 'Drainage Systems by Floor/Zone',
          description: 'Add drainage inspection data for each floor or zone (increment photo IDs: PIP3_1 → PIP4_1, PIP5_1, etc.)',
          addButtonText: 'Add Floor/Zone',
          minItems: 1,
          maxItems: 10,
          autoExpand: true,
          fieldTemplate: [
            {
              id: 'sewageEjectorCellar',
              type: 'text',
              label: 'Sewage ejector – Cellar',
              placeholder: 'Pump: submersible, model SE-500; capacity 50 gpm @ 20 ft TDH',
              required: false
            },
            {
              id: 'sewageEjectorCellar_photo',
              type: 'photo',
              label: 'Sewage Ejector Model & Nameplate',
              description: 'NPT connections, nameplate visible'
            },
            {
              id: 'ejectorBasin',
              type: 'text',
              label: 'Ejector basin cover & gasket',
              placeholder: 'Basin: 24 in Ø; invert elevation EL -5.00 ft; airtight cover',
              required: false
            },
            {
              id: 'ejectorBasin_photo',
              type: 'photo',
              label: 'Ejector Basin Cover & Gasket',
              description: 'gasket intact, lockable cover'
            },
            {
              id: 'dischargePiping',
              type: 'text',
              label: 'Discharge piping & valve arrangement',
              placeholder: 'Discharge piping: 2" PVC SCH 40; check valve & gate valve installed',
              required: false
            },
            {
              id: 'dischargePiping_photo',
              type: 'photo',
              label: 'Discharge Piping & Valve Arrangement',
              description: 'flow direction arrow toward header'
            },
            {
              id: 'ejectorControls',
              type: 'text',
              label: 'Ejector control wiring & float switch',
              placeholder: 'Controls: float switch high/low; alarm panel wired to BAS',
              required: false
            },
            {
              id: 'ejectorControls_photo',
              type: 'photo',
              label: 'Ejector Control Wiring & Float Switch',
              description: 'wiring in conduit, labelled "EJECTOR-1"'
            },
            {
              id: 'sumpPitLevel1',
              type: 'text',
              label: 'Sump pit – Level 1',
              placeholder: 'Pump: sewage-rated submersible, model SP-300; duplex arrangement',
              required: false
            },
            {
              id: 'sumpPitLevel1_photo',
              type: 'photo',
              label: 'Sump Pit Duplex Pump Arrangement',
              description: 'alternation control verified'
            },
            {
              id: 'inletPiping',
              type: 'text',
              label: 'Inlet piping & debris basket',
              placeholder: 'Inlet piping: 4" PVC; bracketed @ 4 ft O.C.; debris basket present',
              required: false
            },
            {
              id: 'inletPiping_photo',
              type: 'photo',
              label: 'Sump Pit Debris Basket Detail',
              description: 'basket free of debris'
            },
            {
              id: 'stormwaterInletFloor2',
              type: 'text',
              label: 'Stormwater inlet – Floor 2',
              placeholder: 'Grate: cast iron, curb inlet; frame anchored to slab',
              required: false
            },
            {
              id: 'stormwaterInletFloor2_photo',
              type: 'photo',
              label: 'Stormwater Curb Inlet & Grate Anchor Detail',
              description: 'P-trap depth ± 4 in; type A hood'
            },
            {
              id: 'stormwaterValve',
              type: 'text',
              label: 'Stormwater valve stub-out for metering',
              placeholder: 'Conduit: 6" O&Y valve for future metering; capped for solar-ready reuse',
              required: false
            },
            {
              id: 'stormwaterValve_photo',
              type: 'photo',
              label: 'Stormwater Valve Stub-Out for Metering',
              description: 'cap sealed with watertight cover'
            },
            {
              id: 'nonPotableReusePiping',
              type: 'text',
              label: 'Non-Potable reuse piping',
              placeholder: 'Piping: purple-ident PVC; size 1¼"; isolation valves every 20 ft',
              required: false
            },
            {
              id: 'nonPotableReusePiping_photo',
              type: 'photo',
              label: 'Non-Potable Reuse Purple-Pipe & Valves',
              description: 'cross-connection device installed per PC'
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.drainageSystemsFloors && data.drainageSystemsFloors.items && data.drainageSystemsFloors.items.length > 0) {
          data.drainageSystemsFloors.items.forEach((item, index) => {
            const itemData = item.data;
            let floorDetails = [];
            
            if (itemData.sewageEjectorCellar) {
              floorDetails.push(`Sewage ejector – Cellar: ${itemData.sewageEjectorCellar}`);
            }
            if (itemData.ejectorBasin) {
              floorDetails.push(`Ejector basin cover & gasket: ${itemData.ejectorBasin}`);
            }
            if (itemData.dischargePiping) {
              floorDetails.push(`Discharge piping & valve arrangement: ${itemData.dischargePiping}`);
            }
            if (itemData.ejectorControls) {
              floorDetails.push(`Ejector control wiring & float switch: ${itemData.ejectorControls}`);
            }
            if (itemData.sumpPitLevel1) {
              floorDetails.push(`Sump pit – Level 1: ${itemData.sumpPitLevel1}`);
            }
            if (itemData.inletPiping) {
              floorDetails.push(`Inlet piping & debris basket: ${itemData.inletPiping}`);
            }
            if (itemData.stormwaterInletFloor2) {
              floorDetails.push(`Stormwater inlet – Floor 2: ${itemData.stormwaterInletFloor2}`);
            }
            if (itemData.stormwaterValve) {
              floorDetails.push(`Stormwater valve stub-out for metering: ${itemData.stormwaterValve}`);
            }
            if (itemData.nonPotableReusePiping) {
              floorDetails.push(`Non-Potable reuse piping: ${itemData.nonPotableReusePiping}`);
            }
            
            if (floorDetails.length > 0) {
              narrative += `Zone ${index + 1} drainage systems: ${floorDetails.join('; ')}. `;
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
          id: 'sewageEjectorPumpPerformanceTest',
          type: 'text',
          label: 'Sewage ejector – Cellar - Pump performance test',
          placeholder: '50 gpm @ 20 ft TDH; Pass',
          required: false
        },
        {
          id: 'sewageEjectorPumpPerformanceTest_photo',
          type: 'photo',
          label: 'Pump Performance Test Result',
          description: 'Flow meter and pressure readings'
        },
        {
          id: 'sewageEjectorHydrostaticTest',
          type: 'text',
          label: 'Sewage ejector – Cellar - Hydrostatic piping test',
          placeholder: '150 psi × 15 min; no leaks',
          required: false
        },
        {
          id: 'sewageEjectorHydrostaticTest_photo',
          type: 'photo',
          label: 'Hydrostatic Test Setup & Result',
          description: 'Test gauge and final pressure reading'
        },
        {
          id: 'sumpPitAlternationTest',
          type: 'text',
          label: 'Sump pit – Level 1 - Alternation control cycle test',
          placeholder: '10 starts/hr; correct sequence',
          required: false
        },
        {
          id: 'sumpPitAlternationTest_photo',
          type: 'photo',
          label: 'Control Alternation Test Log',
          description: 'Control panel sequence verification'
        },
        {
          id: 'sumpPitDebrisBasketTest',
          type: 'text',
          label: 'Sump pit – Level 1 - Debris basket removal & re-installation',
          placeholder: 'Basket seated; no binding',
          required: false
        },
        {
          id: 'sumpPitDebrisBasketTest_photo',
          type: 'photo',
          label: 'Debris Basket Handling Verification',
          description: 'Basket removal and reinstallation process'
        },
        {
          id: 'stormwaterGrateLoadTest',
          type: 'text',
          label: 'Stormwater inlet - Grate load & anchor torque test',
          placeholder: '300 lbf load; anchors @ 50 ft-lb; Pass',
          required: false
        },
        {
          id: 'stormwaterGrateLoadTest_photo',
          type: 'photo',
          label: 'Grate Load & Anchor Torque Test',
          description: 'Load testing equipment and torque verification'
        },
        {
          id: 'stormwaterInletFlowTest',
          type: 'text',
          label: 'Stormwater inlet - Inlet flow test',
          placeholder: '100 gpm rating; no overflow',
          required: false
        },
        {
          id: 'stormwaterInletFlowTest_photo',
          type: 'photo',
          label: 'Inlet Flow Capacity Test',
          description: 'Flow testing setup and drainage verification'
        },
        {
          id: 'nonPotableCrossConnectionTest',
          type: 'text',
          label: 'Non-Potable reuse piping - Cross-connection device test',
          placeholder: 'Double check valve; Pass @ 150 psi',
          required: false
        },
        {
          id: 'nonPotableCrossConnectionTest_photo',
          type: 'photo',
          label: 'Backflow Prevention Device Test',
          description: 'Cross-connection test setup and results'
        },
        {
          id: 'nonPotableWaterQualityTest',
          type: 'text',
          label: 'Non-Potable reuse piping - Water quality sampling',
          placeholder: 'Turbidity < 1 NTU; bacterial test negative',
          required: false
        },
        {
          id: 'nonPotableWaterQualityTest_photo',
          type: 'photo',
          label: 'Non-Potable Water Quality Sample Result',
          description: 'Sample collection and test documentation'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.sewageEjectorPumpPerformanceTest || data.sewageEjectorHydrostaticTest) {
          narrative += 'System testing and performance verification performed per applicable codes and standards. ';
          
          if (data.sewageEjectorPumpPerformanceTest) {
            narrative += `Sewage ejector pump performance test: ${data.sewageEjectorPumpPerformanceTest}. `;
          }
          
          if (data.sewageEjectorHydrostaticTest) {
            narrative += `Sewage ejector hydrostatic piping test: ${data.sewageEjectorHydrostaticTest}. `;
          }
        }
        
        if (data.sumpPitAlternationTest) {
          narrative += `Sump pit alternation control cycle test: ${data.sumpPitAlternationTest}. `;
        }
        
        if (data.sumpPitDebrisBasketTest) {
          narrative += `Sump pit debris basket removal & re-installation: ${data.sumpPitDebrisBasketTest}. `;
        }
        
        if (data.stormwaterGrateLoadTest) {
          narrative += `Stormwater inlet grate load & anchor torque test: ${data.stormwaterGrateLoadTest}. `;
        }
        
        if (data.stormwaterInletFlowTest) {
          narrative += `Stormwater inlet flow test: ${data.stormwaterInletFlowTest}. `;
        }
        
        if (data.nonPotableCrossConnectionTest) {
          narrative += `Non-Potable reuse piping cross-connection device test: ${data.nonPotableCrossConnectionTest}. `;
        }
        
        if (data.nonPotableWaterQualityTest) {
          narrative += `Non-Potable reuse piping water quality sampling: ${data.nonPotableWaterQualityTest}.`;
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
    'sewageEjectorCellar_photo': 'PIP3_1',
    'ejectorBasin_photo': 'PIP3_2',
    'dischargePiping_photo': 'PIP3_3',
    'ejectorControls_photo': 'PIP3_4',
    'sumpPitLevel1_photo': 'PIP3_5',
    'inletPiping_photo': 'PIP3_6',
    'stormwaterInletFloor2_photo': 'PIP3_7',
    'stormwaterValve_photo': 'PIP3_8',
    'nonPotableReusePiping_photo': 'PIP3_9',
    
    // Materials & Testing photos
    'sewageEjectorPumpPerformanceTest_photo': 'PIP3_M1',
    'sewageEjectorHydrostaticTest_photo': 'PIP3_M2',
    'sumpPitAlternationTest_photo': 'PIP3_M3',
    'sumpPitDebrisBasketTest_photo': 'PIP3_M4',
    'stormwaterGrateLoadTest_photo': 'PIP3_M5',
    'stormwaterInletFlowTest_photo': 'PIP3_M6',
    'nonPotableCrossConnectionTest_photo': 'PIP3_M7',
    'nonPotableWaterQualityTest_photo': 'PIP3_M8'
  }
};