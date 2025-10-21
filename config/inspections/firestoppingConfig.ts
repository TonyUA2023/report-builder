// config/inspections/firestoppingConfig.ts

import { InspectionConfig } from './types';

export const firestoppingConfig: InspectionConfig = {
  id: 'firestopping-penetrations-joints',
  title: 'Firestopping (Penetrations & Joints)',
  subtitle: 'Special Inspection - Fire Protection / Life Safety',
  defaultInspectionItem: 'Firestopping (Penetrations & Joints)',
  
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
          placeholder: 'Through-penetration & linear-joint firestop systems',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'Location',
          placeholder: 'Floor 1 – Corridor walls & slab edges',
          required: false
        },
        {
          id: 'penetrationDrawingsVerified',
          type: 'text',
          label: 'Penetration drawings verified',
          placeholder: 'FP-401.00',
          required: false
        },
        {
          id: 'penetrationApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'jointSystemDrawings',
          type: 'text',
          label: 'Joint system drawings',
          placeholder: 'FP-402.00',
          required: false
        },
        {
          id: 'jointSystemApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'codesStandards',
          type: 'text',
          label: 'Codes & standards',
          placeholder: 'IBC §714; ASTM E814/UL 1479; IBC §715; ASTM E1966/UL 2079',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.inspectionPerformedFor) {
          narrative += `Inspection performed for ${data.inspectionPerformedFor}`;
          if (data.inspectionLocation) {
            narrative += ` at ${data.inspectionLocation}`;
          }
          narrative += '. ';
        }
        
        if (data.penetrationDrawingsVerified) {
          narrative += `Penetration drawings verified: ${data.penetrationDrawingsVerified}`;
          if (data.penetrationApprovedDate) {
            narrative += ` approved on ${data.penetrationApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.jointSystemDrawings) {
          narrative += `Joint system drawings: ${data.jointSystemDrawings}`;
          if (data.jointSystemApprovedDate) {
            narrative += ` approved on ${data.jointSystemApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.codesStandards) {
          narrative += `Codes & standards: ${data.codesStandards}.`;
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
              placeholder: 'Wall Penetration – Corridor A | Head-of-Wall Joint – Corridor A',
              required: false
            },
            {
              id: 'penetrantDetails',
              type: 'text',
              label: 'Penetrant: 1" PVC conduit; UL System ID W-L-6185; F-rating 2 hr; T-rating 1.5 hr',
              placeholder: 'Enter penetrant specifications and UL system details',
              required: false,
              helperText: 'min annular 1/4", max 1"'
            },
            {
              id: 'penetrantDetails_photo',
              type: 'photo',
              label: 'FS1_TP_01 - Conduit Penetration & UL ID Label',
              description: 'Document penetrant details per min annular 1/4", max 1"'
            },
            {
              id: 'backerSealant',
              type: 'text',
              label: 'Backer: mineral wool; Sealant: intumescent caulk',
              placeholder: 'Enter backer and sealant materials',
              required: false,
              helperText: 'seat depth flush'
            },
            {
              id: 'backerSealant_photo',
              type: 'photo',
              label: 'FS1_TP_02 - Backer & Sealant Detail',
              description: 'Document backer and sealant installation per seat depth flush'
            },
            {
              id: 'jointDetails',
              type: 'text',
              label: 'UL Joint ID L-L-5879; fire-rating 2 hr',
              placeholder: 'Enter UL joint system identification and rating',
              required: false,
              helperText: 'nominal width 3/8"–5/8"'
            },
            {
              id: 'jointDetails_photo',
              type: 'photo',
              label: 'FS1_LJ_03 - Head-of-Wall Joint UL Label',
              description: 'Document joint system per nominal width 3/8"–5/8"'
            },
            {
              id: 'bondBreakerTape',
              type: 'text',
              label: 'Bond-breaker tape; Sealant: silicone; installed width 1/2"; depth 3/8"',
              placeholder: 'Enter bond-breaker and sealant installation details',
              required: false,
              helperText: '±20% movement capacity'
            },
            {
              id: 'bondBreakerTape_photo',
              type: 'photo',
              label: 'FS1_LJ_04 - Joint Sealant Width & Depth',
              description: 'Document sealant dimensions per ±20% movement capacity'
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
              if (itemData.penetrantDetails) details.push(`Penetrant: ${itemData.penetrantDetails}`);
              if (itemData.backerSealant) details.push(`Backer/Sealant: ${itemData.backerSealant}`);
              if (itemData.jointDetails) details.push(`Joint: ${itemData.jointDetails}`);
              if (itemData.bondBreakerTape) details.push(`Bond-breaker: ${itemData.bondBreakerTape}`);
              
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
          id: 'wallPenetrationTests',
          type: 'text',
          label: 'Wall Penetration Tests',
          placeholder: 'Wall Penetration',
          required: false
        },
        {
          id: 'annularSpaceDepthMeasurement',
          type: 'text',
          label: 'Annular space & depth measurement - width 1/2"; depth 3/8"; Pass',
          placeholder: 'Enter annular space measurements',
          required: false
        },
        {
          id: 'annularSpaceDepthMeasurement_photo',
          type: 'photo',
          label: 'FS1_M1 - Annular & Depth Measurement',
          description: 'Document annular space and depth measurements'
        },
        {
          id: 'sealantAdhesion',
          type: 'text',
          label: 'Sealant adhesion (ASTM C920) - ≥ 25 psi; Pass',
          placeholder: 'Enter sealant adhesion test results',
          required: false
        },
        {
          id: 'sealantAdhesion_photo',
          type: 'photo',
          label: 'FS1_M2 - Sealant Adhesion Test Result',
          description: 'Document sealant adhesion test per ASTM C920'
        },
        {
          id: 'linearJointTests',
          type: 'text',
          label: 'Linear Joint Tests',
          placeholder: 'Linear Joint',
          required: false
        },
        {
          id: 'jointMovementTest',
          type: 'text',
          label: 'Joint movement test (ASTM E1966) - ± 20% movement; Pass',
          placeholder: 'Enter joint movement test results',
          required: false
        },
        {
          id: 'jointMovementTest_photo',
          type: 'photo',
          label: 'FS1_M3 - Joint Movement Test Result',
          description: 'Document joint movement test per ASTM E1966'
        },
        {
          id: 'jointSealantAdhesion',
          type: 'text',
          label: 'Joint sealant adhesion (ASTM C794) - ≥ 5 lbf/in; Pass',
          placeholder: 'Enter joint sealant adhesion results',
          required: false
        },
        {
          id: 'jointSealantAdhesion_photo',
          type: 'photo',
          label: 'FS1_M4 - Joint Adhesion Test Result',
          description: 'Document joint sealant adhesion per ASTM C794'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        narrative += 'Firestopping materials and installation testing performed per applicable ASTM standards. ';
        
        const tests = [];
        if (data.annularSpaceDepthMeasurement) tests.push(`Annular measurements: ${data.annularSpaceDepthMeasurement}`);
        if (data.sealantAdhesion) tests.push(`Sealant adhesion: ${data.sealantAdhesion}`);
        if (data.jointMovementTest) tests.push(`Joint movement: ${data.jointMovementTest}`);
        if (data.jointSealantAdhesion) tests.push(`Joint adhesion: ${data.jointSealantAdhesion}`);
        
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
    // Work Details photos (FS1_TP_## for penetrations, FS1_LJ_## for joints)
    'penetrantDetails_photo': 'FS1_TP_01',
    'backerSealant_photo': 'FS1_TP_02',
    'jointDetails_photo': 'FS1_LJ_03',
    'bondBreakerTape_photo': 'FS1_LJ_04',
    
    // Materials & Testing photos (FS1_M1 through FS1_M4)
    'annularSpaceDepthMeasurement_photo': 'FS1_M1',
    'sealantAdhesion_photo': 'FS1_M2',
    'jointMovementTest_photo': 'FS1_M3',
    'jointSealantAdhesion_photo': 'FS1_M4'
  }
};