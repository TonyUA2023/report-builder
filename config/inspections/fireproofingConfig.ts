// config/inspections/fireproofingConfig.ts

import { InspectionConfig } from './types';

export const fireproofingConfig: InspectionConfig = {
  id: 'fireproofing-spray-intumescent',
  title: 'Fireproofing (Spray & Intumescent Coatings)',
  subtitle: 'Special Inspection - Fire Protection / Life Safety',
  defaultInspectionItem: 'Fireproofing (Spray & Intumescent Coatings)',
  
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
          placeholder: 'Spray-applied fireproofing & intumescent coatings installation',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Column lines A–F – Exposed Steel; Corridor slab edges – Intumescent',
          required: false
        },
        {
          id: 'fireproofingDrawingsVerified',
          type: 'text',
          label: 'Fireproofing drawings verified',
          placeholder: 'FP-501.00',
          required: false
        },
        {
          id: 'fireproofingApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'structuralDrawingsReferenced',
          type: 'text',
          label: 'Structural drawings referenced',
          placeholder: 'S-301.00',
          required: false
        },
        {
          id: 'structuralApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'codesStandardsReferenced',
          type: 'text',
          label: 'Codes & standards referenced',
          placeholder: 'IBC §704; ASTM E119/UL 263; UL 1709; AWCI-09-B',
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
        
        if (data.fireproofingDrawingsVerified) {
          narrative += `Fireproofing drawings verified: ${data.fireproofingDrawingsVerified}`;
          if (data.fireproofingApprovedDate) {
            narrative += ` approved on ${data.fireproofingApprovedDate}`;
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
        
        if (data.codesStandardsReferenced) {
          narrative += `Codes & standards referenced: ${data.codesStandardsReferenced}.`;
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
          id: 'floorAreas',
          type: 'repeatableGroup',
          label: 'Floor Areas',
          addButtonText: 'Add Floor/Area',
          minItems: 1,
          maxItems: 10,
          autoExpand: true,
          fieldTemplate: [
            {
              id: 'structureArea',
              type: 'text',
              label: 'Structure / Area',
              placeholder: 'Column lines A–F – Exposed Steel | Corridor slab edges – Intumescent',
              required: false
            },
            {
              id: 'applicationType',
              type: 'text',
              label: 'Application type: [spray-applied cementitious / intumescent]',
              placeholder: 'Enter application type and specifications',
              required: false,
              helperText: 'Thickness target ___ mil/mm'
            },
            {
              id: 'applicationType_photo',
              type: 'photo',
              label: 'FP1_1 - Spray Fireproofing Application – Beams',
              description: 'Document application type per thickness target ___ mil/mm'
            },
            {
              id: 'dryFilmThickness',
              type: 'text',
              label: 'Dry film thickness (DFT): ___ mil (±10%)',
              placeholder: 'Enter dry film thickness measurements',
              required: false,
              helperText: 'Measured at 3 locations'
            },
            {
              id: 'dryFilmThickness_photo',
              type: 'photo',
              label: 'FP1_2 - Dry Film Thickness Measurement',
              description: 'Document DFT per measured at 3 locations'
            },
            {
              id: 'primerTopcoat',
              type: 'text',
              label: 'Primer & topcoat: [manufacturer & product code]; batch # ___',
              placeholder: 'Enter primer and topcoat product details',
              required: false,
              helperText: 'Pot life ___ min'
            },
            {
              id: 'primerTopcoat_photo',
              type: 'photo',
              label: 'FP1_3 - Primer & Topcoat Product Detail',
              description: 'Document primer/topcoat per pot life ___ min'
            },
            {
              id: 'surfacePrep',
              type: 'text',
              label: 'Surface prep: SSPC-SP2/[SP3]; profile ___ mil',
              placeholder: 'Enter surface preparation specifications',
              required: false,
              helperText: 'Clean, dry, no mill scale'
            },
            {
              id: 'surfacePrep_photo',
              type: 'photo',
              label: 'FP1_4 - Surface Preparation Profile',
              description: 'Document surface preparation per clean, dry, no mill scale'
            },
            {
              id: 'intumescentStrip',
              type: 'text',
              label: 'Strip: width ___ in; depth ___ in; bond every ___ ft',
              placeholder: 'Enter intumescent strip specifications',
              required: false,
              helperText: 'Installed to soffit'
            },
            {
              id: 'intumescentStrip_photo',
              type: 'photo',
              label: 'FP1_5 - Intumescent Strip Installation – Slab Edges',
              description: 'Document strip installation per installed to soffit'
            },
            {
              id: 'jointSeal',
              type: 'text',
              label: 'Joint seal: fire-rated caulk; annular gap ___ in; backer rod ___ in',
              placeholder: 'Enter joint seal specifications',
              required: false,
              helperText: 'Tool-finished surface'
            },
            {
              id: 'jointSeal_photo',
              type: 'photo',
              label: 'FP1_6 - Joint Seal & Backer Rod',
              description: 'Document joint seal per tool-finished surface'
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.floorAreas && data.floorAreas.items) {
          data.floorAreas.items.forEach((item: any, index: number) => {
            const itemData = item.data;
            if (itemData.structureArea) {
              narrative += `${itemData.structureArea}: `;
              
              const details = [];
              if (itemData.applicationType) details.push(`Application: ${itemData.applicationType}`);
              if (itemData.dryFilmThickness) details.push(`DFT: ${itemData.dryFilmThickness}`);
              if (itemData.primerTopcoat) details.push(`Primer/topcoat: ${itemData.primerTopcoat}`);
              if (itemData.surfacePrep) details.push(`Surface prep: ${itemData.surfacePrep}`);
              if (itemData.intumescentStrip) details.push(`Strip: ${itemData.intumescentStrip}`);
              if (itemData.jointSeal) details.push(`Joint seal: ${itemData.jointSeal}`);
              
              narrative += details.join('; ') + '. ';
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
          id: 'exposedSteelBeamsTests',
          type: 'text',
          label: 'Exposed steel beams',
          placeholder: 'Exposed steel beams',
          required: false
        },
        {
          id: 'dftGaugeReadings',
          type: 'text',
          label: 'DFT gauge readings - ___ mil avg; all within ± 10%',
          placeholder: 'Enter DFT gauge reading results',
          required: false
        },
        {
          id: 'dftGaugeReadings_photo',
          type: 'photo',
          label: 'FP1_M1 - DFT Gauge Test Results',
          description: 'Document DFT gauge readings and averages'
        },
        {
          id: 'adhesionTest',
          type: 'text',
          label: 'Adhesion test (ASTM D4541) - ___ psi; Pass/Fail',
          placeholder: 'Enter adhesion test results',
          required: false
        },
        {
          id: 'adhesionTest_photo',
          type: 'photo',
          label: 'FP1_M2 - Adhesion Pull Test',
          description: 'Document adhesion test setup and results per ASTM D4541'
        },
        {
          id: 'corridorSlabEdgesTests',
          type: 'text',
          label: 'Corridor slab edges',
          placeholder: 'Corridor slab edges',
          required: false
        },
        {
          id: 'verticalAdhesion',
          type: 'text',
          label: 'Vertical adhesion (UL 1616) - Pass per assembly ID ___',
          placeholder: 'Enter vertical adhesion test results and assembly ID',
          required: false
        },
        {
          id: 'verticalAdhesion_photo',
          type: 'photo',
          label: 'FP1_M3 - Intumescent Assembly Verification',
          description: 'Document vertical adhesion per UL 1616 assembly ID'
        },
        {
          id: 'heatActivationTest',
          type: 'text',
          label: 'Heat activation test (NFPA 286) - Expansion ratio ___; no delamination',
          placeholder: 'Enter heat activation test results',
          required: false
        },
        {
          id: 'heatActivationTest_photo',
          type: 'photo',
          label: 'FP1_M4 - Heat Activation Test Result',
          description: 'Document heat activation test per NFPA 286'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        narrative += 'Fireproofing materials and application testing performed per applicable standards. ';
        
        const tests = [];
        if (data.dftGaugeReadings) tests.push(`DFT readings: ${data.dftGaugeReadings}`);
        if (data.adhesionTest) tests.push(`Adhesion test: ${data.adhesionTest}`);
        if (data.verticalAdhesion) tests.push(`Vertical adhesion: ${data.verticalAdhesion}`);
        if (data.heatActivationTest) tests.push(`Heat activation: ${data.heatActivationTest}`);
        
        if (tests.length > 0) {
          narrative += tests.join('; ') + '.';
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
    // Work Details photos (FP1_1 through FP1_6 for each floor/area)
    'applicationType_photo': 'FP1_1',
    'dryFilmThickness_photo': 'FP1_2',
    'primerTopcoat_photo': 'FP1_3',
    'surfacePrep_photo': 'FP1_4',
    'intumescentStrip_photo': 'FP1_5',
    'jointSeal_photo': 'FP1_6',
    
    // Materials & Testing photos (FP1_M1 through FP1_M4)
    'dftGaugeReadings_photo': 'FP1_M1',
    'adhesionTest_photo': 'FP1_M2',
    'verticalAdhesion_photo': 'FP1_M3',
    'heatActivationTest_photo': 'FP1_M4'
  }
};