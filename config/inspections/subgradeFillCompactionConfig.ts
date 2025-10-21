// config/inspections/subgradeFillCompactionConfig.ts

import { InspectionConfig } from './types';

export const subgradeFillCompactionConfig: InspectionConfig = {
  id: 'subgrade-fill-compaction',
  title: 'Subgrade, Fill & Compaction',
  subtitle: 'Special Inspection - Geotechnical / Foundations',
  defaultInspectionItem: 'Subgrade, Fill & Compaction',
  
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
          label: 'Inspection performed for',
          placeholder: 'Subgrade excavation, fill placement & compaction',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Subgrade @ Grid A-B, Zone 1; multiple locations as needed',
          required: false
        },
        {
          id: 'geotechnicalDrawingsVerified',
          type: 'text',
          label: 'Geotechnical drawings verified',
          placeholder: 'GE-001.00, GE-002.01, GE-010.00',
          required: false
        },
        {
          id: 'drawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'labReportsReferenced',
          type: 'text',
          label: 'Lab reports referenced',
          placeholder: 'LR-101 (Proctor), LR-102 (Particle Size)',
          required: false
        },
        {
          id: 'labReportsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.inspectionPerformedFor) {
          narrative += `Inspection performed for ${data.inspectionPerformedFor}`;
          if (data.inspectionLocation) {
            narrative += ` in ${data.inspectionLocation}`;
          }
          narrative += '. ';
        }
        
        if (data.geotechnicalDrawingsVerified) {
          narrative += `Geotechnical drawings verified: ${data.geotechnicalDrawingsVerified}`;
          if (data.drawingsApprovedDate) {
            narrative += ` approved on ${data.drawingsApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.labReportsReferenced) {
          narrative += `Lab reports referenced: ${data.labReportsReferenced}`;
          if (data.labReportsApprovedDate) {
            narrative += ` approved on ${data.labReportsApprovedDate}`;
          }
          narrative += '.';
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
          id: 'structureAreas',
          type: 'repeatableGroup',
          label: 'Structure / Area Details',
          addButtonText: 'Add Structure/Area',
          minItems: 1,
          maxItems: 10,
          autoExpand: true,
          fieldTemplate: [
            {
              id: 'structureAreaName',
              type: 'text',
              label: 'Structure / Area',
              placeholder: 'e.g. Bldg A – Zone 1 Subgrade',
              required: false
            },
            {
              id: 'excavationDepth',
              type: 'text',
              label: 'Excavation depth: ___ ft',
              placeholder: 'Enter depth in feet',
              required: false
            },
            {
              id: 'excavationDepth_photo',
              type: 'photo',
              label: 'SF_1 - Excavation Depth Verification',
              description: 'Document excavation depth per GE plans'
            },
            {
              id: 'nativeSoilClassification',
              type: 'text',
              label: 'Native soil classification: ___ (ASTM D2487)',
              placeholder: 'Enter soil classification',
              required: false
            },
            {
              id: 'nativeSoilClassification_photo',
              type: 'photo',
              label: 'SF_2 - Soil Classification',
              description: 'Document native soil classification'
            },
            {
              id: 'moistureContent',
              type: 'text',
              label: 'Moisture content: ___% (ASTM D2216)',
              placeholder: 'Enter moisture percentage',
              required: false
            },
            {
              id: 'moistureContent_photo',
              type: 'photo',
              label: 'SF_3 - Moisture Content Reading',
              description: 'Document moisture content measurement'
            },
            {
              id: 'fillGradation',
              type: 'text',
              label: 'Fill gradation: ___% passing #200 sieve',
              placeholder: 'Enter gradation percentage',
              required: false
            },
            {
              id: 'fillGradation_photo',
              type: 'photo',
              label: 'SF_4 - Fill Gradation Verification',
              description: 'Document fill gradation test results'
            },
            {
              id: 'fillLifts',
              type: 'text',
              label: 'Fill lifts: ___ in; compacted to ___% (ASTM D1557)',
              placeholder: 'Enter lift thickness and compaction percentage',
              required: false
            },
            {
              id: 'fillLifts_photo',
              type: 'photo',
              label: 'SF_5 - Fill Lift & Compaction',
              description: 'Document fill lift thickness and compaction process'
            },
            {
              id: 'insituDensity',
              type: 'text',
              label: 'In-situ density: ___% (ASTM D6938)',
              placeholder: 'Enter in-situ density percentage',
              required: false
            },
            {
              id: 'insituDensity_photo',
              type: 'photo',
              label: 'SF_6 - In-Situ Density Test',
              description: 'Document in-situ density testing'
            },
            {
              id: 'proofRollResult',
              type: 'text',
              label: 'Proof-roll result: [No deflection / Soft spots noted]',
              placeholder: 'Enter proof-roll observation',
              required: false
            },
            {
              id: 'proofRollResult_photo',
              type: 'photo',
              label: 'SF_7 - Proof-Roll Observation',
              description: 'Document proof-roll testing results'
            },
            {
              id: 'topOfSubgradeEL',
              type: 'text',
              label: 'Top of subgrade EL: ___ (NAVD88)',
              placeholder: 'Enter elevation',
              required: false
            },
            {
              id: 'topOfSubgradeEL_photo',
              type: 'photo',
              label: 'SF_8 - Subgrade Elevation',
              description: 'Document top of subgrade elevation verification'
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.structureAreas && data.structureAreas.items) {
          data.structureAreas.items.forEach((item: any, index: number) => {
            const itemData = item.data;
            if (itemData.structureAreaName) {
              narrative += `${itemData.structureAreaName}: `;
              
              const details = [];
              if (itemData.excavationDepth) details.push(`Excavation depth: ${itemData.excavationDepth} ft`);
              if (itemData.nativeSoilClassification) details.push(`Native soil: ${itemData.nativeSoilClassification}`);
              if (itemData.moistureContent) details.push(`Moisture content: ${itemData.moistureContent}%`);
              if (itemData.fillGradation) details.push(`Fill gradation: ${itemData.fillGradation}% passing #200 sieve`);
              if (itemData.fillLifts) details.push(`Fill lifts: ${itemData.fillLifts}`);
              if (itemData.insituDensity) details.push(`In-situ density: ${itemData.insituDensity}%`);
              if (itemData.proofRollResult) details.push(`Proof-roll: ${itemData.proofRollResult}`);
              if (itemData.topOfSubgradeEL) details.push(`Top of subgrade EL: ${itemData.topOfSubgradeEL}`);
              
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
          id: 'materialsTestingAreas',
          type: 'repeatableGroup',
          label: 'Materials & Testing by Structure/Area',
          addButtonText: 'Add Testing Area',
          minItems: 1,
          maxItems: 10,
          autoExpand: true,
          fieldTemplate: [
            {
              id: 'materialStructureArea',
              type: 'text',
              label: 'Structure / Area',
              placeholder: '(same as above)',
              required: false
            },
            {
              id: 'proctorTest',
              type: 'text',
              label: 'Proctor (ASTM D1557) - Max dry density ___ pcf; Opt. moisture ___%',
              placeholder: 'Enter proctor test results',
              required: false
            },
            {
              id: 'proctorTest_photo',
              type: 'photo',
              label: 'SF_M1 - Proctor Test Results',
              description: 'Document proctor test results and specifications'
            },
            {
              id: 'insituDensityTest',
              type: 'text',
              label: 'In-situ density (ASTM D6938) - ___% of lab density',
              placeholder: 'Enter in-situ density percentage',
              required: false
            },
            {
              id: 'insituDensityTest_photo',
              type: 'photo',
              label: 'SF_M2 - Field Density Confirmation',
              description: 'Document in-situ density test setup and results'
            },
            {
              id: 'moistureContentTest',
              type: 'text',
              label: 'Moisture content (ASTM D2216) - ___%',
              placeholder: 'Enter moisture content percentage',
              required: false
            },
            {
              id: 'moistureContentTest_photo',
              type: 'photo',
              label: 'SF_M3 - Moisture Content Lab Comparison',
              description: 'Document moisture content test and lab comparison'
            },
            {
              id: 'fieldInfiltrationRate',
              type: 'text',
              label: 'Field infiltration rate - ___ in/hr',
              placeholder: 'Enter infiltration rate',
              required: false
            },
            {
              id: 'fieldInfiltrationRate_photo',
              type: 'photo',
              label: 'SF_M4 - Field Infiltration Rate',
              description: 'Document field infiltration rate testing'
            },
            {
              id: 'grainSizeTest',
              type: 'text',
              label: 'Grain-size (ASTM D422) - ___% passing #200 sieve',
              placeholder: 'Enter grain-size analysis results',
              required: false
            },
            {
              id: 'grainSizeTest_photo',
              type: 'photo',
              label: 'SF_M5 - Grain-Size Distribution',
              description: 'Document grain-size analysis results'
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.materialsTestingAreas && data.materialsTestingAreas.items) {
          narrative += 'Field testing and quality control performed per applicable standards. ';
          
          data.materialsTestingAreas.items.forEach((item: any) => {
            const itemData = item.data;
            if (itemData.materialStructureArea) {
              narrative += `${itemData.materialStructureArea}: `;
              
              const tests = [];
              if (itemData.proctorTest) tests.push(`Proctor test: ${itemData.proctorTest}`);
              if (itemData.insituDensityTest) tests.push(`In-situ density: ${itemData.insituDensityTest}`);
              if (itemData.moistureContentTest) tests.push(`Moisture content: ${itemData.moistureContentTest}`);
              if (itemData.fieldInfiltrationRate) tests.push(`Infiltration rate: ${itemData.fieldInfiltrationRate}`);
              if (itemData.grainSizeTest) tests.push(`Grain-size: ${itemData.grainSizeTest}`);
              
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
    // Work Details photos (repeatable pattern SF_1 through SF_8, then SF_9, SF_10, etc.)
    'excavationDepth_photo': 'SF_1',
    'nativeSoilClassification_photo': 'SF_2',
    'moistureContent_photo': 'SF_3',
    'fillGradation_photo': 'SF_4',
    'fillLifts_photo': 'SF_5',
    'insituDensity_photo': 'SF_6',
    'proofRollResult_photo': 'SF_7',
    'topOfSubgradeEL_photo': 'SF_8',
    
    // Materials & Testing photos (SF_M1 through SF_M5)
    'proctorTest_photo': 'SF_M1',
    'insituDensityTest_photo': 'SF_M2',
    'moistureContentTest_photo': 'SF_M3',
    'fieldInfiltrationRate_photo': 'SF_M4',
    'grainSizeTest_photo': 'SF_M5'
  }
};