// config/inspections/sheetingShoringBracingConfig.ts

import { InspectionConfig } from './types';

export const sheetingShoringBracingConfig: InspectionConfig = {
  id: 'sheeting-shoring-bracing',
  title: 'Sheeting, Shoring & Bracing',
  subtitle: 'Special Inspection - Geotechnical / Foundations',
  defaultInspectionItem: 'Sheeting, Shoring & Bracing',
  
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
          placeholder: 'Sheeting, Shoring & Bracing install & monitor',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Sheet Pile @ Pit 1 – Grid A-B; multiple areas',
          required: false
        },
        {
          id: 'geotechDrawingsVerified',
          type: 'text',
          label: 'Geotech drawings verified',
          placeholder: 'GE-010.00, GE-012.01',
          required: false
        },
        {
          id: 'geotechApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'structuralDrawingsReferenced',
          type: 'text',
          label: 'Structural drawings referenced',
          placeholder: 'FO-300.00, FO-310.00',
          required: false
        },
        {
          id: 'structuralApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'shopDrawings',
          type: 'text',
          label: 'Shop drawings',
          placeholder: 'SH-001, SH-002',
          required: false
        },
        {
          id: 'shopDrawingsApprovedDate',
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
        
        if (data.geotechDrawingsVerified) {
          narrative += `Geotech drawings verified: ${data.geotechDrawingsVerified}`;
          if (data.geotechApprovedDate) {
            narrative += ` approved on ${data.geotechApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.structuralDrawingsReferenced) {
          narrative += `Structural drawings referenced: ${data.structuralDrawingsReferenced}`;
          if (data.structuralApprovedDate) {
            narrative += ` approved on ${data.structuralApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.shopDrawings) {
          narrative += `Shop drawings: ${data.shopDrawings}`;
          if (data.shopDrawingsApprovedDate) {
            narrative += ` approved on ${data.shopDrawingsApprovedDate}`;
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
          id: 'sheetingLocations',
          type: 'repeatableGroup',
          label: 'Sheeting, Shoring & Bracing Locations',
          addButtonText: 'Add Location',
          minItems: 1,
          maxItems: 10,
          autoExpand: true,
          fieldTemplate: [
            {
              id: 'structureArea',
              type: 'text',
              label: 'Structure / Area',
              placeholder: 'e.g. Pit 1 – Grid A-B',
              required: false
            },
            {
              id: 'sheetingType',
              type: 'text',
              label: 'Sheeting type: ___ (Steel H-pile / Sheet Pile)',
              placeholder: 'Enter sheeting type',
              required: false
            },
            {
              id: 'sheetingType_photo',
              type: 'photo',
              label: 'SS_1 - Sheeting Type & Location',
              description: 'Document sheeting type and location per GE & FO specs'
            },
            {
              id: 'embedmentDepth',
              type: 'text',
              label: 'Embedment depth verified at ___ ft',
              placeholder: 'Enter embedment depth',
              required: false
            },
            {
              id: 'embedmentDepth_photo',
              type: 'photo',
              label: 'SS_2 - Embedment Depth Verification',
              description: 'Document embedment depth verification'
            },
            {
              id: 'alignmentDeviation',
              type: 'text',
              label: 'Alignment deviation: ___ in from plumb (± ___ in tol.)',
              placeholder: 'Enter alignment deviation and tolerance',
              required: false
            },
            {
              id: 'alignmentDeviation_photo',
              type: 'photo',
              label: 'SS_3 - Alignment & Plumbness Check',
              description: 'Document alignment deviation check'
            },
            {
              id: 'rakerStrut',
              type: 'text',
              label: 'Raker strut: W-shape ___ @ ___ ° angle, anchor to ___',
              placeholder: 'Enter raker strut details',
              required: false,
              helperText: 'structural steel shape'
            },
            {
              id: 'rakerStrut_photo',
              type: 'photo',
              label: 'SS_4 - Raker Strut Details',
              description: 'Document structural steel shape'
            },
            {
              id: 'walerBeam',
              type: 'text',
              label: 'Waler beam: W-shape ___ @ ___ ft O.C., connection type ___',
              placeholder: 'Enter waler beam specifications',
              required: false,
              helperText: 'structural steel shape'
            },
            {
              id: 'walerBeam_photo',
              type: 'photo',
              label: 'SS_5 - Waler Beam Details',
              description: 'Document structural steel shape'
            },
            {
              id: 'lagging',
              type: 'text',
              label: 'Lagging: type ___ (Wood / Steel), thickness ___ in, spacing ___ in',
              placeholder: 'Enter lagging specifications',
              required: false
            },
            {
              id: 'lagging_photo',
              type: 'photo',
              label: 'SS_6 - Lagging Installation',
              description: 'Document lagging type and installation'
            },
            {
              id: 'elementCondition',
              type: 'text',
              label: 'Element condition: [No damage / Corrosion / Deformation]',
              placeholder: 'Enter element condition observation',
              required: false
            },
            {
              id: 'elementCondition_photo',
              type: 'photo',
              label: 'SS_7 - Structural Condition',
              description: 'Document overall structural condition'
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.sheetingLocations && data.sheetingLocations.items) {
          data.sheetingLocations.items.forEach((item: any, index: number) => {
            const itemData = item.data;
            if (itemData.structureArea) {
              narrative += `${itemData.structureArea}: `;
              
              const details = [];
              if (itemData.sheetingType) details.push(`Sheeting type: ${itemData.sheetingType}`);
              if (itemData.embedmentDepth) details.push(`Embedment depth: ${itemData.embedmentDepth} ft`);
              if (itemData.alignmentDeviation) details.push(`Alignment deviation: ${itemData.alignmentDeviation}`);
              if (itemData.rakerStrut) details.push(`Raker strut: ${itemData.rakerStrut}`);
              if (itemData.walerBeam) details.push(`Waler beam: ${itemData.walerBeam}`);
              if (itemData.lagging) details.push(`Lagging: ${itemData.lagging}`);
              if (itemData.elementCondition) details.push(`Condition: ${itemData.elementCondition}`);
              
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
              id: 'steelGrade',
              type: 'text',
              label: 'Steel grade (H-pile, Raker, Waler) - ASTM A___ Gr. ___; mill cert # ___',
              placeholder: 'Enter steel grade and mill certificate number',
              required: false
            },
            {
              id: 'steelGrade_photo',
              type: 'photo',
              label: 'SS_M1 - Steel Grade Certificates',
              description: 'Document steel grade and mill certificates'
            },
            {
              id: 'weldingInspection',
              type: 'text',
              label: 'Welding inspection (Ultrasonic/MPI) - [Pass / Fail]; notes ___',
              placeholder: 'Enter welding inspection results and notes',
              required: false
            },
            {
              id: 'weldingInspection_photo',
              type: 'photo',
              label: 'SS_M2 - Weld NDT Results',
              description: 'Document ultrasonic/MPI welding inspection results'
            },
            {
              id: 'laggingMaterialCheck',
              type: 'text',
              label: 'Lagging material check - Wood species / steel gauge; moisture content ___',
              placeholder: 'Enter lagging material specifications',
              required: false
            },
            {
              id: 'laggingMaterialCheck_photo',
              type: 'photo',
              label: 'SS_M3 - Lagging Material Verification',
              description: 'Document lagging material check and moisture content'
            },
            {
              id: 'corrosionProtection',
              type: 'text',
              label: 'Corrosion protection - Coating type ___; DFT ___ mils',
              placeholder: 'Enter corrosion protection details',
              required: false
            },
            {
              id: 'corrosionProtection_photo',
              type: 'photo',
              label: 'SS_M4 - Corrosion Protection Inspection',
              description: 'Document corrosion protection coating and DFT measurements'
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.materialsTestingAreas && data.materialsTestingAreas.items) {
          narrative += 'Materials testing and quality control performed per applicable standards. ';
          
          data.materialsTestingAreas.items.forEach((item: any) => {
            const itemData = item.data;
            if (itemData.materialStructureArea) {
              narrative += `${itemData.materialStructureArea}: `;
              
              const tests = [];
              if (itemData.steelGrade) tests.push(`Steel grade: ${itemData.steelGrade}`);
              if (itemData.weldingInspection) tests.push(`Welding inspection: ${itemData.weldingInspection}`);
              if (itemData.laggingMaterialCheck) tests.push(`Lagging material: ${itemData.laggingMaterialCheck}`);
              if (itemData.corrosionProtection) tests.push(`Corrosion protection: ${itemData.corrosionProtection}`);
              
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
    // Work Details photos (SS_1 through SS_7 for each location)
    'sheetingType_photo': 'SS_1',
    'embedmentDepth_photo': 'SS_2',
    'alignmentDeviation_photo': 'SS_3',
    'rakerStrut_photo': 'SS_4',
    'walerBeam_photo': 'SS_5',
    'lagging_photo': 'SS_6',
    'elementCondition_photo': 'SS_7',
    
    // Materials & Testing photos (SS_M1 through SS_M4)
    'steelGrade_photo': 'SS_M1',
    'weldingInspection_photo': 'SS_M2',
    'laggingMaterialCheck_photo': 'SS_M3',
    'corrosionProtection_photo': 'SS_M4'
  }
};