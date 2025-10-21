// config/inspections/seismicAnchorageConfig.ts

import { InspectionConfig } from './types';

export const seismicAnchorageConfig: InspectionConfig = {
  id: 'seismic-anchorage',
  title: 'Seismic Anchorage Systems Inspection',
  subtitle: 'Special Inspection - Seismic Anchorage & Isolation Systems',
  defaultInspectionItem: 'Seismic Anchorage Systems',
  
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
          placeholder: 'Base-isolation pads & dampers; wall-to-foundation straps; overhead equipment bracing & strapping; non-structural ceiling & MEP anchorage',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Grid A-1 isolation zone; SW-2 shear walls; MECH-101 room; Level 5 corridors',
          required: false
        },
        {
          id: 'layoutDimensionsVerified',
          type: 'text',
          label: 'Layout and dimensions verified per',
          placeholder: 'Drawings: SW-300.00; SW-301.00; SW-302.00; SW-303.00',
          required: false
        },
        {
          id: 'layoutApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'shopDrawingsSubmittals',
          type: 'text',
          label: 'Shop drawings & submittals',
          placeholder: 'SWSUB-001 (Pads); SWSUB-002 (Straps); SWSUB-003 (Bracing); SWSUB-004 (Hangers)',
          required: false
        },
        {
          id: 'shopDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'codesStandardsReferenced',
          type: 'text',
          label: 'Codes & standards referenced',
          placeholder: 'ACI 318; AISC 360; ICC-ES AC156; ASCE 7; ASTM E488; ASTM F593',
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
        
        if (data.layoutDimensionsVerified) {
          narrative += `Layout and dimensions verified per ${data.layoutDimensionsVerified}`;
          if (data.layoutApprovedDate) {
            narrative += ` approved on ${data.layoutApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.shopDrawingsSubmittals) {
          narrative += `Shop drawings & submittals: ${data.shopDrawingsSubmittals}`;
          if (data.shopDrawingsApprovedDate) {
            narrative += ` approved on ${data.shopDrawingsApprovedDate}`;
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
          id: 'baseIsolationPadType',
          type: 'text',
          label: 'Base-isolation pad type & dimensions',
          placeholder: 'Lead-rubber 24"×24"×4"; Mfg: XYZ Seismic Pad-A2',
          required: false
        },
        {
          id: 'baseIsolationPadType_photo',
          type: 'photo',
          label: 'SAS_1 - Pad-A2 Type & Manufacturer Tag',
          description: 'Document base isolation pad type and manufacturer identification'
        },
        {
          id: 'padElevationAlignment',
          type: 'text',
          label: 'Pad elevation & alignment tolerance',
          placeholder: 'Loc: A-1; ±1/16" plan; ±1/8" elev',
          required: false
        },
        {
          id: 'padElevationAlignment_photo',
          type: 'photo',
          label: 'SAS_2 - Pad Elevation & Alignment Verification',
          description: 'Document pad elevation and alignment verification'
        },
        {
          id: 'damperModelStroke',
          type: 'text',
          label: 'Damper model & stroke capacity',
          placeholder: 'Damper FVD-200; stroke ±2"; orientation vertical',
          required: false
        },
        {
          id: 'damperModelStroke_photo',
          type: 'photo',
          label: 'SAS_3 - Damper Model & Stroke Detail',
          description: 'Document damper model and stroke capacity verification'
        },
        {
          id: 'wallFoundationStrap',
          type: 'text',
          label: 'Wall-to-foundation strap material & size',
          placeholder: 'SS316 strap 3"×0.25"; anchor bolt ½"×8" embed',
          required: false
        },
        {
          id: 'wallFoundationStrap_photo',
          type: 'photo',
          label: 'SAS_4 - Strap Anchor Material & Embedment',
          description: 'Document strap material and anchor bolt embedment'
        },
        {
          id: 'strapAnchorTorque',
          type: 'text',
          label: 'Strap anchor torque & tension verification',
          placeholder: 'Torque to 75 ft-lb; tension gauge reading: 10 kip',
          required: false
        },
        {
          id: 'strapAnchorTorque_photo',
          type: 'photo',
          label: 'SAS_5 - Strap Torque & Tension Gauge',
          description: 'Document strap anchor torque and tension verification'
        },
        {
          id: 'equipmentBracingRod',
          type: 'text',
          label: 'Equipment bracing rod & connector',
          placeholder: 'Rod ¾" A307; angle bracket AB-12; pre-tension 5 kip',
          required: false
        },
        {
          id: 'equipmentBracingRod_photo',
          type: 'photo',
          label: 'SAS_6 - Equipment Bracing Rod & Bracket',
          description: 'Document equipment bracing rod and connector details'
        },
        {
          id: 'vibrationIsolator',
          type: 'text',
          label: 'Vibration isolator under equipment',
          placeholder: 'Neoprene pad; deflection 0.25" @ 500 lb',
          required: false
        },
        {
          id: 'vibrationIsolator_photo',
          type: 'photo',
          label: 'SAS_7 - Equipment Isolator Pad Detail',
          description: 'Document vibration isolator pad details and deflection'
        },
        {
          id: 'ceilingChannelHanger',
          type: 'text',
          label: 'Ceiling channel & wire hanger spacing',
          placeholder: 'C25 channel @ 4\' O.C.; 3/8" wire hanger @ 48" O.C.',
          required: false
        },
        {
          id: 'ceilingChannelHanger_photo',
          type: 'photo',
          label: 'SAS_8 - Ceiling Channel & Hanger Layout',
          description: 'Document ceiling channel and wire hanger spacing'
        },
        {
          id: 'mepPipeSupport',
          type: 'text',
          label: 'MEP pipe support seismic clip & spacing',
          placeholder: 'Clip SC-100; 10\' spacing; rod ½" A307',
          required: false
        },
        {
          id: 'mepPipeSupport_photo',
          type: 'photo',
          label: 'SAS_9 - MEP Seismic Clip & Spacing',
          description: 'Document MEP pipe support seismic clip and spacing'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.baseIsolationPadType) {
          narrative += `Base-isolation pad type & dimensions: ${data.baseIsolationPadType}. `;
        }
        
        if (data.padElevationAlignment) {
          narrative += `Pad elevation & alignment: ${data.padElevationAlignment}. `;
        }
        
        if (data.damperModelStroke) {
          narrative += `Damper model & stroke: ${data.damperModelStroke}. `;
        }
        
        if (data.wallFoundationStrap) {
          narrative += `Wall-to-foundation strap: ${data.wallFoundationStrap}. `;
        }
        
        if (data.strapAnchorTorque) {
          narrative += `Strap anchor torque & tension: ${data.strapAnchorTorque}. `;
        }
        
        if (data.equipmentBracingRod) {
          narrative += `Equipment bracing: ${data.equipmentBracingRod}. `;
        }
        
        if (data.vibrationIsolator) {
          narrative += `Vibration isolator: ${data.vibrationIsolator}. `;
        }
        
        if (data.ceilingChannelHanger) {
          narrative += `Ceiling systems: ${data.ceilingChannelHanger}. `;
        }
        
        if (data.mepPipeSupport) {
          narrative += `MEP pipe support: ${data.mepPipeSupport}.`;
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
          id: 'padHardness',
          type: 'text',
          label: 'Pad hardness (ASTM D2240)',
          placeholder: 'Shore A 70 ± 5',
          required: false
        },
        {
          id: 'padHardness_photo',
          type: 'photo',
          label: 'SAS_M1 - Pad Hardness Test Cylinder',
          description: 'Document pad hardness test per ASTM D2240'
        },
        {
          id: 'damperStrokeTest',
          type: 'text',
          label: 'Damper stroke test',
          placeholder: '±2" stroke @ 10 kip load',
          required: false
        },
        {
          id: 'damperStrokeTest_photo',
          type: 'photo',
          label: 'SAS_M2 - Damper Stroke Test Setup',
          description: 'Document damper stroke test setup and results'
        },
        {
          id: 'strapTensileTest',
          type: 'text',
          label: 'Strap tensile test (ASTM A370)',
          placeholder: 'Ultimate 20 kip; yield 15 kip',
          required: false
        },
        {
          id: 'strapTensileTest_photo',
          type: 'photo',
          label: 'SAS_M3 - Strap Tensile Test Sample',
          description: 'Document strap tensile test sample and results'
        },
        {
          id: 'anchorPullOutTest',
          type: 'text',
          label: 'Anchor pull-out test (ASTM E488)',
          placeholder: 'Test load 1.5× design; no slippage',
          required: false
        },
        {
          id: 'anchorPullOutTest_photo',
          type: 'photo',
          label: 'SAS_M4 - Anchor Pull-Out Test Setup',
          description: 'Document anchor pull-out test setup per ASTM E488'
        },
        {
          id: 'bracingRodTension',
          type: 'text',
          label: 'Bracing rod tension verification',
          placeholder: 'Pre-tension 5 kip; gauge reading: 5 kip',
          required: false
        },
        {
          id: 'bracingRodTension_photo',
          type: 'photo',
          label: 'SAS_M5 - Bracing Rod Tension Verification',
          description: 'Document bracing rod tension verification and gauge reading'
        },
        {
          id: 'hangerLoadTest',
          type: 'text',
          label: 'Hanger load test',
          placeholder: '200 lb static; deflection < 0.25"',
          required: false
        },
        {
          id: 'hangerLoadTest_photo',
          type: 'photo',
          label: 'SAS_M6 - Hanger Load Test Configuration',
          description: 'Document hanger load test configuration and deflection measurement'
        },
        {
          id: 'torqueToolCalibration',
          type: 'text',
          label: 'Torque tool calibration',
          placeholder: 'Tool ID ___; Cal Date MM/DD/YY; Next Due MM/DD/YY',
          required: false
        },
        {
          id: 'torqueToolCalibration_photo',
          type: 'photo',
          label: 'SAS_M7 - Torque Tool Calibration Record',
          description: 'Document torque tool calibration record and certification'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.padHardness || data.damperStrokeTest) {
          narrative += 'Material testing and quality control performed per applicable ASTM standards. ';
          
          if (data.padHardness) {
            narrative += `Pad hardness testing: ${data.padHardness}. `;
          }
          
          if (data.damperStrokeTest) {
            narrative += `Damper stroke test: ${data.damperStrokeTest}. `;
          }
        }
        
        if (data.strapTensileTest) {
          narrative += `Strap tensile testing: ${data.strapTensileTest}. `;
        }
        
        if (data.anchorPullOutTest) {
          narrative += `Anchor pull-out testing: ${data.anchorPullOutTest}. `;
        }
        
        if (data.bracingRodTension) {
          narrative += `Bracing rod tension: ${data.bracingRodTension}. `;
        }
        
        if (data.hangerLoadTest) {
          narrative += `Hanger load testing: ${data.hangerLoadTest}. `;
        }
        
        if (data.torqueToolCalibration) {
          narrative += `Torque tool calibration: ${data.torqueToolCalibration}.`;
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
    // Work Details & Specs photos
    'baseIsolationPadType_photo': 'SAS_1',
    'padElevationAlignment_photo': 'SAS_2',
    'damperModelStroke_photo': 'SAS_3',
    'wallFoundationStrap_photo': 'SAS_4',
    'strapAnchorTorque_photo': 'SAS_5',
    'equipmentBracingRod_photo': 'SAS_6',
    'vibrationIsolator_photo': 'SAS_7',
    'ceilingChannelHanger_photo': 'SAS_8',
    'mepPipeSupport_photo': 'SAS_9',
    
    // Materials & Testing photos
    'padHardness_photo': 'SAS_M1',
    'damperStrokeTest_photo': 'SAS_M2',
    'strapTensileTest_photo': 'SAS_M3',
    'anchorPullOutTest_photo': 'SAS_M4',
    'bracingRodTension_photo': 'SAS_M5',
    'hangerLoadTest_photo': 'SAS_M6',
    'torqueToolCalibration_photo': 'SAS_M7'
  }
};