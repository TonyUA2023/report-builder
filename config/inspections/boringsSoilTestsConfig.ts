// config/inspections/boringsSoilTestsConfig.ts

import { InspectionConfig } from './types';

export const boringsSoilTestsConfig: InspectionConfig = {
  id: 'borings-soil-tests',
  title: 'Borings, Soil Tests (TR4)',
  subtitle: 'Special Inspection - Geotechnical / Foundations',
  defaultInspectionItem: 'Borings, Soil Tests (TR4)',
  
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
          placeholder: 'Soil borings, sampling & field tests – TR4',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Boring B-01 @ Grid A-B; B-02 @ Grid B-C; etc.',
          required: false
        },
        {
          id: 'geotechnicalDrawingsVerified',
          type: 'text',
          label: 'Geotechnical drawings verified',
          placeholder: 'GE-011.00, GE-011.01, GE-011.02',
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
          placeholder: 'LR-201 (Moisture), LR-202 (Atterberg), LR-203 (Gradation)',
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
          narrative += `Inspection was performed for ${data.inspectionPerformedFor}`;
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
          id: 'boringLocations',
          type: 'repeatableGroup',
          label: 'Boring Locations',
          addButtonText: 'Add Boring',
          minItems: 1,
          maxItems: 15,
          autoExpand: true,
          fieldTemplate: [
            {
              id: 'structureArea',
              type: 'text',
              label: 'Structure / Area',
              placeholder: 'e.g. B-01 @ Grid A-B',
              required: false
            },
            {
              id: 'drillingMethod',
              type: 'text',
              label: 'Drilling method: Hollow-stem auger',
              placeholder: 'Enter drilling method',
              required: false,
              helperText: 'per GE-011 specs'
            },
            {
              id: 'drillingMethod_photo',
              type: 'photo',
              label: 'BS_1 - Boring Location & Method',
              description: 'Document boring location and drilling method per GE-011 specs'
            },
            {
              id: 'totalDepth',
              type: 'text',
              label: 'Total depth: ___ ft',
              placeholder: 'Enter total depth in feet',
              required: false
            },
            {
              id: 'totalDepth_photo',
              type: 'photo',
              label: 'BS_2 - Boring Depth Verification',
              description: 'Document total boring depth verification'
            },
            {
              id: 'soilStrataLogged',
              type: 'text',
              label: 'Soil strata logged (ASTM D2487): 0-5 ft: SM; 5-10 ft: CL; etc.',
              placeholder: 'Enter soil strata classification by depth',
              required: false
            },
            {
              id: 'soilStrataLogged_photo',
              type: 'photo',
              label: 'BS_3 - Strata Logging',
              description: 'Document soil strata logging per ASTM D2487'
            },
            {
              id: 'sptBlowCount',
              type: 'text',
              label: 'SPT blow count N-value: ___ blows per 12 in (ASTM D1586)',
              placeholder: 'Enter SPT blow count values',
              required: false
            },
            {
              id: 'sptBlowCount_photo',
              type: 'photo',
              label: 'BS_4 - SPT Test Record',
              description: 'Document SPT blow count test per ASTM D1586'
            },
            {
              id: 'sampleType',
              type: 'text',
              label: 'Sample type: Split-spoon at ___ ft',
              placeholder: 'Enter sample type and depth',
              required: false
            },
            {
              id: 'sampleType_photo',
              type: 'photo',
              label: 'BS_5 - Sample Collection Detail',
              description: 'Document sample collection method and depth'
            },
            {
              id: 'groundwaterEncountered',
              type: 'text',
              label: 'Groundwater encountered at ___ ft',
              placeholder: 'Enter groundwater depth',
              required: false
            },
            {
              id: 'groundwaterEncountered_photo',
              type: 'photo',
              label: 'BS_6 - Groundwater Level Observation',
              description: 'Document groundwater level observation'
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.boringLocations && data.boringLocations.items) {
          data.boringLocations.items.forEach((item: any, index: number) => {
            const itemData = item.data;
            if (itemData.structureArea) {
              narrative += `${itemData.structureArea}: `;
              
              const details = [];
              if (itemData.drillingMethod) details.push(`Drilling method: ${itemData.drillingMethod}`);
              if (itemData.totalDepth) details.push(`Total depth: ${itemData.totalDepth} ft`);
              if (itemData.soilStrataLogged) details.push(`Soil strata: ${itemData.soilStrataLogged}`);
              if (itemData.sptBlowCount) details.push(`SPT N-value: ${itemData.sptBlowCount}`);
              if (itemData.sampleType) details.push(`Sample type: ${itemData.sampleType}`);
              if (itemData.groundwaterEncountered) details.push(`Groundwater at: ${itemData.groundwaterEncountered} ft`);
              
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
          id: 'materialsTestingBorings',
          type: 'repeatableGroup',
          label: 'Materials & Testing per Boring',
          addButtonText: 'Add Testing for Boring',
          minItems: 1,
          maxItems: 15,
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
              id: 'moistureContent',
              type: 'text',
              label: 'Moisture content (ASTM D2216) - ___%',
              placeholder: 'Enter moisture content percentage',
              required: false
            },
            {
              id: 'moistureContent_photo',
              type: 'photo',
              label: 'BS_M1 - Moisture Content Test',
              description: 'Document moisture content test per ASTM D2216'
            },
            {
              id: 'atterbergLimits',
              type: 'text',
              label: 'Atterberg limits (ASTM D4318) - LL ___%; PL ___%',
              placeholder: 'Enter liquid limit and plastic limit percentages',
              required: false
            },
            {
              id: 'atterbergLimits_photo',
              type: 'photo',
              label: 'BS_M2 - Atterberg Limits Test',
              description: 'Document Atterberg limits test per ASTM D4318'
            },
            {
              id: 'grainSizeAnalysis',
              type: 'text',
              label: 'Grain-size analysis (ASTM D422) - % passing #200 sieve ___%',
              placeholder: 'Enter grain-size analysis results',
              required: false
            },
            {
              id: 'grainSizeAnalysis_photo',
              type: 'photo',
              label: 'BS_M3 - Grain-Size Distribution Test',
              description: 'Document grain-size analysis per ASTM D422'
            },
            {
              id: 'organicContent',
              type: 'text',
              label: 'Organic content (ASTM D2974) - ___%',
              placeholder: 'Enter organic content percentage',
              required: false
            },
            {
              id: 'organicContent_photo',
              type: 'photo',
              label: 'BS_M4 - Organic Content Test',
              description: 'Document organic content test per ASTM D2974'
            },
            {
              id: 'consolidationTest',
              type: 'text',
              label: 'Consolidation test (ASTM D2435) - Coefficient Cv ___ (cm²/s)',
              placeholder: 'Enter consolidation test coefficient',
              required: false
            },
            {
              id: 'consolidationTest_photo',
              type: 'photo',
              label: 'BS_M5 - Consolidation Test Results',
              description: 'Document consolidation test per ASTM D2435'
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.materialsTestingBorings && data.materialsTestingBorings.items) {
          narrative += 'Laboratory testing and soil characterization performed per applicable ASTM standards. ';
          
          data.materialsTestingBorings.items.forEach((item: any) => {
            const itemData = item.data;
            if (itemData.materialStructureArea) {
              narrative += `${itemData.materialStructureArea}: `;
              
              const tests = [];
              if (itemData.moistureContent) tests.push(`Moisture content: ${itemData.moistureContent}%`);
              if (itemData.atterbergLimits) tests.push(`Atterberg limits: ${itemData.atterbergLimits}`);
              if (itemData.grainSizeAnalysis) tests.push(`Grain-size analysis: ${itemData.grainSizeAnalysis}`);
              if (itemData.organicContent) tests.push(`Organic content: ${itemData.organicContent}%`);
              if (itemData.consolidationTest) tests.push(`Consolidation test: ${itemData.consolidationTest}`);
              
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
    // Work Details photos (BS_1 through BS_6 for each boring)
    'drillingMethod_photo': 'BS_1',
    'totalDepth_photo': 'BS_2',
    'soilStrataLogged_photo': 'BS_3',
    'sptBlowCount_photo': 'BS_4',
    'sampleType_photo': 'BS_5',
    'groundwaterEncountered_photo': 'BS_6',
    
    // Materials & Testing photos (BS_M1 through BS_M5)
    'moistureContent_photo': 'BS_M1',
    'atterbergLimits_photo': 'BS_M2',
    'grainSizeAnalysis_photo': 'BS_M3',
    'organicContent_photo': 'BS_M4',
    'consolidationTest_photo': 'BS_M5'
  }
};