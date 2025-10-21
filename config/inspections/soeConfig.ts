// config/inspections/soeEnhancedConfig.ts

import { InspectionConfig } from './types';

export const soeEnhancedConfig: InspectionConfig = {
  id: 'soe-enhanced',
  title: 'Support of Excavation (SOE) Inspection',
  subtitle: 'Shoring, Lagging, Sheeting, Tiebacks; Anchors; Instrumentation',
  defaultInspectionItem: 'SOE; Shoring; Lagging; Sheeting; Tiebacks; Anchors',
  
  sections: [
    // ============================================
    // SECTION 1: GENERAL INFORMATION (CORRECTED)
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
    // SECTION 2: SCOPE & REFERENCES (Unchanged)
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
          label: 'Inspection performed for',
          placeholder: 'Shoring, Lagging, Sheeting, Tiebacks',
          required: false
        },
        {
          id: 'inSection',
          type: 'text',
          label: 'In',
          placeholder: 'Section / Area – e.g. South Side Excavation',
          required: false
        },
        {
          id: 'geotechDrawings',
          type: 'text',
          label: 'Geotech drawings verified',
          placeholder: 'G-101.00 – Approved [MM/DD/YY]'
        },
        {
          id: 'geotechApprovedDate',
          type: 'date',
          label: 'Geotech drawings approved on'
        },
        {
          id: 'structuralDrawings',
          type: 'text',
          label: 'Structural drawings referenced',
          placeholder: 'SOE-201.00, SOE-202.00, SOE-203.00 – Approved [MM/DD/YY]',
          helperText: 'Include SOE drawings and approval dates'
        },
        {
          id: 'structuralApprovedDate',
          type: 'date',
          label: 'Structural drawings approved on'
        },
        {
          id: 'trFiling',
          type: 'text',
          label: 'TR filing',
          placeholder: 'TR5S (Shoring), TR5G (Groundwater)'
        }
      ],
      narrativeTemplate: (data) => {
        const nonDateFields = [
          { key: 'inspectionPerformedFor', value: data.inspectionPerformedFor },
          { key: 'inSection', value: data.inSection },
          { key: 'geotechDrawings', value: data.geotechDrawings },
          { key: 'structuralDrawings', value: data.structuralDrawings },
          { key: 'trFiling', value: data.trFiling }
        ].filter(field => field.value && field.value.toString().trim() !== '');

        if (nonDateFields.length === 0) {
          return '';
        }

        let narrative = '';
        if (data.inspectionPerformedFor) {
          narrative += `Inspection performed for ${data.inspectionPerformedFor}`;  // Removed parentheses
          if (data.inSection) {
            narrative += ` in ${data.inSection}`;  // Removed parentheses
          }
          narrative += '. ';
        }
        
        if (data.geotechDrawings) {
          narrative += `Geotechnical drawings referenced include ${data.geotechDrawings} verified and approved on ${data.geotechApprovedDate || 'MM/DD/YY'}. `;
        }
        
        if (data.structuralDrawings) {
          narrative += `Structural drawings referenced include ${data.structuralDrawings}, approved on ${data.structuralApprovedDate || 'MM/DD/YY'}. `;
        }
        
        if (data.trFiling) {
          narrative += `TR filing confirmed under ${data.trFiling}.`;  // Removed parentheses
        }
        
        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 3: SHORING & SOLDIER PILES (CORRECTED)
    // ============================================
    {
      id: 'shoringPiles',
      title: 'Shoring & Soldier Piles',
      icon: 'construct',
      iconType: 'ion',
      isConditional: true,
      initiallyEnabled: false,
      enableWarning: 'Enable Shoring & Soldier Piles section to record pile installation data?',
      disableWarning: 'Disable Shoring & Soldier Piles section? Data will be saved but not included in the report.',
      fields: [
        {
          id: 'systemType',
          type: 'dropdown',
          label: 'System Type',
          options: ['Soldier Piles', 'Rakers', 'Struts', 'Pipe'],  // CORRECTED: Separated options
          required: false,
        },
        {
          id: 'systemType_photo',
          type: 'photo',
          label: 'SOE_03 - Shoring System Overview',
          description: 'Select all that apply',
        },
        {
          id: 'soldierPileSection',
          type: 'text',
          label: 'Soldier Pile Section (in)',
          placeholder: '[___" x ___"] H-beam',
          required: false,
        },
        {
          id: 'soldierPileSection_photo',
          type: 'photo',
          label: 'SOE_04 - Soldier Pile Section & Spacing',
          description: 'Per SOE drawings',
        },
        {
          id: 'centerSpacing',
          type: 'text',
          label: 'Center-to-Center Spacing (ft)',
          placeholder: '',
          required: false,
        },
        {
          id: 'embedmentDepth',
          type: 'text',
          label: 'Embedment Depth (ft)',
          placeholder: '',
          required: false,
        },
        {
          id: 'embedmentDepth_photo',
          type: 'photo',
          label: 'SOE_05 - Embedment Depth Verification',
          description: 'Match profile section',
        },
        {
          id: 'strutWalerConfig',
          type: 'text',
          label: 'Strut & Waler Configuration',
          placeholder: '[e.g. H-beam 8×8 @ 10 ft]',
          required: false,
        },
        {
          id: 'strutWalerConfig_photo',
          type: 'photo',
          label: 'SOE_06 - Strut & Waler Connection Details',
          description: 'Connection configuration documentation',
        },
        {
          id: 'alignmentTolerance',
          type: 'text',
          label: 'Alignment Tolerance (in)',
          placeholder: ' ± per contract',
          required: false,
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.systemType) {
          narrative += `Shoring system observed: ${data.systemType}, with pile section ${data.soldierPileSection || '[___" x ___"]'} H-beam, `;
        }
        
        if (data.centerSpacing) {
          narrative += `center-to-center spacing of ${data.centerSpacing} ft, embedment depth of ${data.embedmentDepth} ft, and strut/waler configuration `;
        }
        
        if (data.strutWalerConfig) {
          narrative += `${data.strutWalerConfig}. Alignment tolerance recorded at ${data.alignmentTolerance} in.`;
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 4: LAGGING & SHEETING (CORRECTED)
    // ============================================
    {
      id: 'laggingSheeting',
      title: 'Lagging & Sheeting',
      icon: 'layers',
      iconType: 'ion',
      isConditional: true,
      initiallyEnabled: false,
      enableWarning: 'Enable Lagging & Sheeting section to record material and installation data?',
      disableWarning: 'Disable Lagging & Sheeting section? Data will be saved but not included in the report.',
      fields: [
        {
          id: 'laggingMaterial',
          type: 'dropdown',
          label: 'Lagging Material',
          options: ['Timber', 'Steel', 'Composite'],  // CORRECTED: Separated options
          required: false,
        },
        {
          id: 'laggingThickness',
          type: 'text',
          label: 'Lagging Thickness (in)',
          placeholder: '',
          required: false,
        },
        {
          id: 'laggingSpacing',
          type: 'text',
          label: 'Lagging Spacing (in)',
          placeholder: '',
          required: false,
        },
        {
          id: 'laggingSheeting_photo',
          type: 'photo',
          label: 'SOE_07 - Lagging Material & Thickness',
          description: 'Document lagging material and spacing',
        },
        {
          id: 'sheetingType',
          type: 'dropdown',
          label: 'Sheeting Type',
          options: ['Z-pile', 'U-pile', 'Flat-sheet'],  // CORRECTED: Separated options
          required: false,
        },
        {
          id: 'sheetingType_photo',
          type: 'photo',
          label: 'SOE_08 - Sheeting Penetration & Interlock Condition',
          description: 'Per SOE-204.00',
        },
        {
          id: 'penetrationDepth',
          type: 'text',
          label: 'Penetration Depth (ft)',
          placeholder: '',
          required: false,
        },
        {
          id: 'interlockCondition',
          type: 'dropdown',
          label: 'Interlock Condition',
          options: ['Good', 'Damaged'],  // CORRECTED: Separated options
          required: false,
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.laggingMaterial) {
          narrative += `Lagging material identified as ${data.laggingMaterial}, with thickness ${data.laggingThickness} in, spacing `;
        }
        
        if (data.laggingSpacing) {
          narrative += `${data.laggingSpacing} in, and sheeting type ${data.sheetingType} per SOE-204.00. Penetration depth `;
        }
        
        if (data.penetrationDepth) {
          narrative += `measured at ${data.penetrationDepth} ft, and interlock condition noted as ${data.interlockCondition}.`;
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 5: ANCHORS & TIEBACKS (CORRECTED)
    // ============================================
    {
      id: 'anchorsTiebacks',
      title: 'Anchors & Tiebacks',
      icon: 'link',
      iconType: 'ion',
      isConditional: true,
      initiallyEnabled: false,
      enableWarning: 'Enable Anchors & Tiebacks section to record anchor installation data?',
      disableWarning: 'Disable Anchors & Tiebacks section? Data will be saved but not included in the report.',
      fields: [
        {
          id: 'anchorType',
          type: 'dropdown',
          label: 'Anchor Type',
          options: ['Soil Nail', 'Tie back'],  // CORRECTED: Separated "Tie back"
          required: false,
        },
        {
          id: 'anchorType_photo',
          type: 'photo',
          label: 'SOE_09 - Anchor Type & Placement',
          description: 'Document anchor type and installation',
        },
        {
          id: 'anchorSize',
          type: 'text',
          label: 'Anchor Size & Length',
          placeholder: 'in Ø x ft',  // CORRECTED: Removed brackets
          required: false,
        },
        {
          id: 'groutMixPSI',
          type: 'text',
          label: 'Grout Mix PSI',
          placeholder: '',
          required: false,
        },
        {
          id: 'groutMixPSI_photo',
          type: 'photo',
          label: 'SOE_10 - Grout Mix & Application',
          description: 'Tremie or pump-in grout per ACI/ASTM test standard',
        },
        {
          id: 'proofLoadTestRequired',
          type: 'text',
          label: 'Proof Load Test Required (kips)',
          placeholder: 'Required value',
          required: false,
        },
        {
          id: 'proofLoadTestProvided',
          type: 'text',
          label: 'Proof Load Test Provided (kips)',
          placeholder: 'Provided value',
          required: false,
        },
        {
          id: 'proofLoadTest_photo',
          type: 'photo',
          label: 'SOE_11 - Proof Load Test Setup & Results',
          description: 'Per ACI/ASTM test standard ≤ tolerance',
        },
        {
          id: 'observedMovement',
          type: 'text',
          label: 'Observed Movement (in)',
          placeholder: '',
          required: false,
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.anchorType) {
          narrative += `Anchor system includes ${data.anchorType}, size and length ${data.anchorSize || '___'} in Ø x ${data.anchorSize || '___'} ft, grout mix `;
        }
        
        if (data.groutMixPSI) {
          narrative += `strength ${data.groutMixPSI} psi, and proof load test status: Required ${data.proofLoadTestRequired || '___'} kips, Provided ${data.proofLoadTestProvided || '___'} kips. Observed movement `;
        }
        
        if (data.observedMovement) {
          narrative += `within tolerance at ${data.observedMovement} in.`;
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 6: INSTRUMENTATION & MONITORING (CORRECTED)
    // ============================================
    {
      id: 'instrumentation',
      title: 'Instrumentation & Monitoring',
      icon: 'analytics',
      iconType: 'ion',
      isConditional: true,
      initiallyEnabled: false,
      enableWarning: 'Enable Instrumentation & Monitoring section to record monitoring data?',
      disableWarning: 'Disable Instrumentation & Monitoring section? Data will be saved but not included in the report.',
      fields: [
        {
          id: 'instrumentType',
          type: 'dropdown',
          label: 'Instrument Type',
          options: ['Inclinometer', 'Piezometer'],  // CORRECTED: Separated options
          required: false,
        },
        {
          id: 'instrumentType_photo',
          type: 'photo',
          label: 'SOE_12 - Instrumentation Installation',
          description: 'Document instrument type and installation',
        },
        {
          id: 'installationDepth',
          type: 'text',
          label: 'Installation Depth (ft)',
          placeholder: '',  // CORRECTED: Removed placeholder value
          required: false,
        },
        {
          id: 'readingValue',
          type: 'text',
          label: 'Reading Value',
          placeholder: '',  // CORRECTED: Removed placeholder value
          required: false,
        },
        {
          id: 'readingValue_photo',
          type: 'photo',
          label: 'SOE_13 - Instrumentation Reading Snapshot',
          description: 'Date/Time stamped - Alarm level',
        },
        {
          id: 'thresholdLimit',
          type: 'text',
          label: 'Threshold Limit (in/psi)',
          placeholder: '',
          required: false,
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.instrumentType) {
          narrative += `Instrumentation setup includes ${data.instrumentType} installed to a depth of ${data.installationDepth} ft, `;
        }
        
        if (data.readingValue) {
          narrative += `with reading value ${data.readingValue} and threshold limit set at ${data.thresholdLimit} in or psi.`;
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 7: FINAL CONDITION BEFORE BACKFILL (Unchanged)
    // ============================================
    {
      id: 'finalCondition',
      title: 'Final Condition Before Backfill',
      icon: 'checkmark-circle',
      iconType: 'ion',
      isConditional: true,
      initiallyEnabled: false,
      enableWarning: 'Enable Final Condition section to record pre-backfill status?',
      disableWarning: 'Disable Final Condition section? Data will be saved but not included in the report.',
      fields: [
        {
          id: 'finalConditionPhoto',
          type: 'text',
          label: 'Final Condition Photo',
          placeholder: 'Capture before backfill',
          required: false,
        },
        {
          id: 'finalConditionPhoto_photo',
          type: 'photo',
          label: 'SOE_14 - Final Condition Before Backfill',
          description: 'Document final condition before backfill operations',
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.finalConditionPhoto) {
          narrative += `Final condition documented before backfill operations, with overall system integrity verified and ready for subsequent construction phases.`;
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 8: PHOTO REPORT (Unchanged)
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
    // SECTION 9: REVISION (Unchanged)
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
          placeholder: '[Name, Signature]',
          required: false
        },
        {
          id: 'date',
          type: 'date',
          label: 'Date',
          required: false,
          helperText: '[MM/DD/YYYY]'
        }
      ],
    }
  ],

  // ============================================
  // PHOTO MAPPINGS FOR PDF (Unchanged)
  // ============================================
  photoMappings: {
    // Pre-Construction and References
    'systemType_photo': 'SOE_03', // Shoring System Overview
    'soldierPileSection_photo': 'SOE_04', // Soldier Pile Section & Spacing
    'embedmentDepth_photo': 'SOE_05', // Embedment Depth Verification
    'strutWalerConfig_photo': 'SOE_06', // Strut & Waler Connection Details
    
    // Lagging & Sheeting
    'laggingSheeting_photo': 'SOE_07', // Lagging Material & Thickness
    'sheetingType_photo': 'SOE_08', // Sheeting Penetration & Interlock Condition
    
    // Anchors & Tiebacks
    'anchorType_photo': 'SOE_09', // Anchor Type & Placement
    'groutMixPSI_photo': 'SOE_10', // Grout Pumping Operation
    'proofLoadTest_photo': 'SOE_11', // Proof Load Test Setup & Results
    
    // Instrumentation & Monitoring
    'instrumentType_photo': 'SOE_12', // Instrumentation Installation
    'readingValue_photo': 'SOE_13', // Instrumentation Reading Snapshot
    
    // Final Condition
    'finalConditionPhoto_photo': 'SOE_14' // Final Condition Before Backfill
  }
};