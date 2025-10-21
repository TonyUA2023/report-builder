// config/inspections/pileCapConfig.ts

import { InspectionConfig } from './types';

export const pileCapConfig: InspectionConfig = {
  id: 'pile-cap',
  title: 'Pile Cap Inspection',
  subtitle: 'Subgrade; welding; pile-head plate; rebar; concrete; tie beam/grade beam',
  defaultInspectionItem: 'Pile Cap; Welding; Rebar; Concrete',
  
  sections: [
    // ============================================
    // SECTION 1: GENERAL INFORMATION (STANDARDIZED & CORRECTED)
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
          label: 'Inspection Performed For',
          placeholder: 'Subgrade; welding; pile-head plate; rebar; concrete; tie beam/grade beam',
          required: false
        },
        {
          id: 'geotechDrawings',
          type: 'text',
          label: 'Geotech Drawings Verified',
          placeholder: '[e.g. G-105.00]'
        },
        {
          id: 'geotechApprovedDate',
          type: 'date',
          label: 'Geotech Approval Date',
          placeholder: '[MM/DD/YY]'
        },
        {
          id: 'structuralDrawings',
          type: 'text',
          label: 'Structural Drawings Referenced',
          placeholder: '[e.g. FO-501.00, FO-602.00, FO-603.00 (plate), GB-102.00 (tie beam)]'
        },
        {
          id: 'structuralApprovedDate',
          type: 'date',
          label: 'Structural Approval Date',
          placeholder: '[MM/DD/YY]'
        },
        {
          id: 'testReports',
          type: 'text',
          label: 'Test Reports (TR Filing)',
          placeholder: 'TR5C (Concrete); TR5W (Welding)'
        }
      ],
      narrativeTemplate: (data: any) => {
        let narrative = '';
        
        if (data.inspectionPerformedFor) {
          narrative += `The inspection scope covered ${data.inspectionPerformedFor}. `;
        }
        
        if (data.geotechDrawings) {
          narrative += `Geotechnical drawing ${data.geotechDrawings} was verified and approved on [${data.geotechApprovedDate || 'MM/DD/YY'}], `;
        }
        
        if (data.structuralDrawings) {
          narrative += `while structural drawings ${data.structuralDrawings} were reviewed and approved on [${data.structuralApprovedDate || 'MM/DD/YY'}]. `;
        }
        
        if (data.testReports) {
          narrative += `Test reports ${data.testReports} were filed in the TR series for future reference.`;
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 3: SUBGRADE & FORMWORK
    // ============================================
    {
      id: 'subgrade',
      title: 'Subgrade & Formwork',
      icon: 'layers',
      iconType: 'ion',
      isConditional: true,
      initiallyEnabled: false,
      enableWarning: 'Enable Subgrade & Formwork section to record excavation and formwork data?',
      disableWarning: 'Disable Subgrade & Formwork section? Data will be saved but not included in the report.',
      fields: [
        {
          id: 'excavationBottomElevation',
          type: 'text',
          label: 'Excavation Bottom Elevation',
          placeholder: '[__] ft',
        },
        {
          id: 'excavationBottomElevation_photo',
          type: 'photo',
          label: 'PC_01 - Excavation Bottom Elevation',
          description: 'Per FO-601 section drawing',
        },
        {
          id: 'subgradeCompaction',
          type: 'dropdown',
          label: 'Subgrade Compaction (Y/N); Proof-roll Result',
          options: ['Y/OK', 'Y/FAIL', 'N/OK', 'N/FAIL'],
          required: false,
        },
        {
          id: 'subgradeCompaction_photo',
          type: 'photo',
          label: 'PC_02 - Subgrade Compaction',
          description: 'ASTM D698',
        },
        {
          id: 'subgradeBearingCapacity',
          type: 'text',
          label: 'Subgrade Bearing Capacity (Pocket Penetrometer)',
          placeholder: '[__] tsf',
        },
        {
          id: 'subgradeBearingCapacity_photo',
          type: 'photo',
          label: 'PC_03 - Subgrade Bearing Capacity',
          description: 'ASTM D1194',
        },
        {
          id: 'formworkType',
          type: 'dropdown',
          label: 'Formwork Type & Condition',
          options: ['Timber/Steel-Intact', 'Timber-Intact', 'Steel-Intact', 'Timber-Damaged', 'Steel-Damaged'],
          required: false,
        },
        {
          id: 'formworkType_photo',
          type: 'photo',
          label: 'PC_04 - Formwork Type & Condition',
          description: 'Alignment & bracing check',
        }
      ],
      narrativeTemplate: (data: any) => {
        let narrative = '';
        
        if (data.excavationBottomElevation) {
          narrative += `Excavation bottom elevation measured [${data.excavationBottomElevation}] ft, `;
        }
        
        if (data.subgradeCompaction) {
          narrative += `with subgrade compaction confirmed (proof-roll result OK). `;
        }
        
        if (data.subgradeBearingCapacity) {
          narrative += `Pocket penetrometer readings indicated a bearing capacity of [${data.subgradeBearingCapacity}] ksf. `;
        }
        
        if (data.formworkType) {
          narrative += `Formwork, comprising ${data.formworkType}, was intact, plumb, and free of notable defects, ready to receive concrete placement.`;
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 4: WELDING
    // ============================================
    {
      id: 'welding',
      title: 'Welding',
      icon: 'flame',
      iconType: 'ion',
      isConditional: true,
      initiallyEnabled: false,
      enableWarning: 'Enable Welding section to record weld joint types and specifications?',
      disableWarning: 'Disable Welding section? Data will be saved but not included in the report.',
      fields: [
        {
          id: 'weldingItems',
          type: 'repeatableGroup',
          label: 'Welding Operations',
          addButtonText: 'ADD MORE',
          minItems: 0,
          maxItems: 10,
          fieldTemplate: [
            {
              id: 'weldJointType',
              type: 'dropdown',
              label: 'Weld Joint Type',
              options: ['Fillet', 'Groove', 'Fillet/Groove'],
              required: false,
            },
            {
              id: 'weldJointType_photo',
              type: 'photo',
              label: 'WP_01 - Weld Joint Type',
              description: 'AWS D1.1',
            },
            {
              id: 'welderQualification',
              type: 'text',
              label: 'Welder ID / Qualification',
              placeholder: '[ID #] / Certified',
              required: false,
            },
            {
              id: 'welderQualification_photo',
              type: 'photo',
              label: 'WP_02 - Welder Qualification',
              description: 'Review WPS',
            },
            {
              id: 'weldSizeLength',
              type: 'text',
              label: 'Weld Size & Length',
              placeholder: '["] leg x ["] length',
              required: false,
            },
            {
              id: 'weldSizeLength_photo',
              type: 'photo',
              label: 'WP_03 - Weld Size & Length',
              description: 'Per WPS',
            }
          ]
        }
      ],
      narrativeTemplate: (data: any) => {
        let narrative = '';
        
        if (data.weldingItems && Array.isArray(data.weldingItems.items)) {
          data.weldingItems.items.forEach((item: any) => {
            if (!item.data || Object.keys(item.data).length === 0) return;
            
            if (item.data.weldJointType || item.data.welderQualification || item.data.weldSizeLength) {
              narrative += `Welding operations employed ${item.data.weldJointType || 'fillet and groove'} joint types, executed by a certified welder (ID ${item.data.welderQualification || '#'}), with each weld sized at [${item.data.weldSizeLength || '\" leg by \" length'}]. `;
            }
          });
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 5: PILE-HEAD PLATE
    // ============================================
    {
      id: 'pileHeadPlate',
      title: 'Pile-Head Plate',
      icon: 'square',
      iconType: 'ion',
      isConditional: true,
      initiallyEnabled: false,
      enableWarning: 'Enable Pile-Head Plate section to record plate specifications and installation?',
      disableWarning: 'Disable Pile-Head Plate section? Data will be saved but not included in the report.',
      fields: [
        {
          id: 'pileHeadPlateItems',
          type: 'repeatableGroup',
          label: 'Pile-Head Plate Items',
          addButtonText: 'ADD MORE',
          minItems: 0,
          maxItems: 10,
          fieldTemplate: [
            {
              id: 'plateSection',
              type: 'dropdown',
              label: 'Plate Section',
              options: ['Cup Plate', 'Bearing Plate'],
              required: false,
            },
            {
              id: 'plateSection_photo',
              type: 'photo',
              label: 'PP_01 - Plate Section',
              description: 'Topping pipe piles',
            },
            {
              id: 'plateID',
              type: 'text',
              label: 'Plate ID',
              placeholder: '[PP__]',
              required: false,
            },
            {
              id: 'plateID_photo',
              type: 'photo',
              label: 'PP_02 - Plate ID',
              description: 'Unique per pile',
            },
            {
              id: 'plateDimensions',
              type: 'text',
              label: 'Plate Dimensions (L×W×H)',
              placeholder: '["]×["]×["] ([××mm])',
              required: false,
            },
            {
              id: 'plateDimensions_photo',
              type: 'photo',
              label: 'PP_03 - Plate Dimensions',
              description: 'Per FO-603 detail',
            },
            {
              id: 'plateElevation',
              type: 'text',
              label: 'Plate Elevation Above Bottom',
              placeholder: '[H-["] in',
              required: false,
            },
            {
              id: 'plateElevation_photo',
              type: 'photo',
              label: 'PP_04 - Plate Elevation Setup',
              description: 'Controls grout thickness',
            },
            {
              id: 'weldTypeSize',
              type: 'text',
              label: 'Weld Type & Size',
              placeholder: 'Fillet ["] leg / Groove ["] depth',
              required: false,
            },
            {
              id: 'weldTypeSize_photo',
              type: 'photo',
              label: 'PP_05 - Initial Plate Weld Check',
              description: 'AWS D1.1',
            },
            {
              id: 'groutPack',
              type: 'text',
              label: 'Grout Pack & Bonding Agent',
              placeholder: '[Brand/Type; Batch/Lot #]',
              required: false,
            },
            {
              id: 'groutPack_photo',
              type: 'photo',
              label: 'PP_06 - Grout Pack & Bonding Agent',
              description: 'Per project spec',
            },
            {
              id: 'reinforcementSeat',
              type: 'text',
              label: 'Reinforcement Seat Check',
              placeholder: 'Level/Plumb; no gaps > [__]',
              required: false,
            },
            {
              id: 'reinforcementSeat_photo',
              type: 'photo',
              label: 'PP_07 - Reinforcement Seat Check',
              description: 'Ensures full grout cover',
            }
          ]
        }
      ],
      narrativeTemplate: (data: any) => {
        let narrative = '';
        
        if (data.pileHeadPlateItems && Array.isArray(data.pileHeadPlateItems.items)) {
          data.pileHeadPlateItems.items.forEach((item: any, index: number) => {
            if (!item.data || Object.keys(item.data).length === 0) return;
            
            if (item.data.plateSection) {
              narrative += `Pile-head plates (${item.data.plateSection}, ID [${item.data.plateID || 'CP_#'}]) measuring [${item.data.plateDimensions || '\"×\"×\"'}] ([××mm]) were set at [${item.data.plateElevation || 'H-\"'}] in above the excavation bottom and secured with welds of [${item.data.weldTypeSize || 'fillet \" leg and/or groove \" depth'}]; a grout pack and specified bonding agent (${item.data.groutPack || 'Brand/Type: Batch/Lot #'}) were applied beneath each plate, and reinforcement seating was verified level and plumb with no gaps exceeding [${item.data.reinforcementSeat || '\"'}]. `;
            }
          });
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 6: PILE CAP REINFORCEMENT
    // ============================================
    {
      id: 'pileCapReinforcement',
      title: 'Pile Cap Reinforcement',
      icon: 'grid',
      iconType: 'ion',
      isConditional: true,
      initiallyEnabled: false,
      enableWarning: 'Enable Pile Cap Reinforcement section to record rebar layout and details?',
      disableWarning: 'Disable Pile Cap Reinforcement section? Data will be saved but not included in the report.',
      fields: [
        {
          id: 'reinforcementItems',
          type: 'repeatableGroup',
          label: 'Pile Cap Reinforcement',
          addButtonText: 'ADD MORE',
          minItems: 0,
          maxItems: 10,
          fieldTemplate: [
            {
              id: 'reinforcementType',
              type: 'dropdown',
              label: 'Reinforcement',
              options: ['Bottom Mat', 'Top Mat', 'Lap Splice', 'Dowel Bars'],
              required: false,
            },
            {
              id: 'layoutSize',
              type: 'text',
              label: 'Layout & Size',
              placeholder: '#[__] @ [__]',
              required: false,
            },
            {
              id: 'spacing',
              type: 'text',
              label: 'Spacing',
              placeholder: '@ [__] O.C.',
              required: false,
            },
            {
              id: 'hooksEmbedment',
              type: 'text',
              label: 'Hooks & Embedment',
              placeholder: '90° hooks at ends, [__] long',
              required: false,
            },
            {
              id: 'reinforcement_photo',
              type: 'photo',
              label: 'PR_01-04 - Reinforcement Photo',
              description: 'Document reinforcement layout and details',
            },
            {
              id: 'notes',
              type: 'text',
              label: 'Notes',
              placeholder: 'Per FO-602 interior face / top face / For column/wall shear transfer',
              required: false,
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.reinforcementItems && Array.isArray(data.reinforcementItems.items)) {
          data.reinforcementItems.items.forEach((item, index) => {
            if (!item.data || Object.keys(item.data).length === 0) return;
            
            if (item.data.reinforcementType === 'Bottom Mat' && item.data.layoutSize && item.data.spacing) {
              narrative += `The bottom mat reinforcement consisted of #[${item.data.layoutSize}] bars at [${item.data.spacing}] O.C., `;
            }
            
            if (item.data.reinforcementType === 'Top Mat' && item.data.layoutSize && item.data.spacing) {
              narrative += `while the top mat used #[${item.data.layoutSize}] bars at [${item.data.spacing}] O.C. `;
            }
            
            if (item.data.hooksEmbedment) {
              narrative += `Required lap splice length was [${item.data.hooksEmbedment}], with provided length of ['] `;
            }
            
            if (item.data.reinforcementType === 'Dowel Bars') {
              narrative += `for column or wall were #[${item.data.layoutSize}] at [${item.data.spacing}] spacing, ensuring proper load transfer. `;
            }
          });
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 7: TIE BEAM / GRADE BEAM DIMENSIONS & REINFORCEMENT
    // ============================================
    {
      id: 'tieBeam',
      title: 'Tie Beam / Grade Beam Dimensions & Reinforcement',
      icon: 'resize',
      iconType: 'ion',
      isConditional: true,
      initiallyEnabled: false,
      enableWarning: 'Enable Tie Beam / Grade Beam section to record beam specifications?',
      disableWarning: 'Disable Tie Beam / Grade Beam section? Data will be saved but not included in the report.',
      fields: [
        {
          id: 'tieBeamItems',
          type: 'repeatableGroup',
          label: 'Tie Beam / Grade Beam Items',
          addButtonText: 'ADD MORE',
          minItems: 0,
          maxItems: 10,
          fieldTemplate: [
            {
              id: 'beamType',
              type: 'dropdown',
              label: 'Beam Type',
              options: ['Tie Beam', 'Grade Beam', 'Strap Beam'],
              required: false,
            },
            {
              id: 'beamType_photo',
              type: 'photo',
              label: 'TB_01 - Beam Type Identification',
              description: 'Document beam type and location',
            },
            {
              id: 'beamDimensions',
              type: 'text',
              label: 'Beam Dimensions (Depth × Width)',
              placeholder: '["] × ["]',
              required: false,
            },
            {
              id: 'beamDimensions_photo',
              type: 'photo',
              label: 'TB_02 - Beam Dimensions',
              description: 'Per GB-102 detail',
            },
            {
              id: 'beamLength',
              type: 'text',
              label: 'Beam Length (ft)',
              placeholder: '[__]',
              required: false,
            },
            {
              id: 'beamLength_photo',
              type: 'photo',
              label: 'TB_03 - Beam Length',
              description: 'Span between gridlines',
            },
            {
              id: 'concreteCover',
              type: 'text',
              label: 'Concrete Cover (Top / Bottom)',
              placeholder: 'Top ["] / Bottom ["]',
              required: false,
            },
            {
              id: 'concreteCover_photo',
              type: 'photo',
              label: 'TB_04 - Concrete Cover',
              description: 'FO-502 cover requirement',
            },
            {
              id: 'verticalRebar',
              type: 'text',
              label: 'Vertical Rebar',
              placeholder: '#[__] @ [__] O.C. I.F.',
              required: false,
            },
            {
              id: 'verticalRebar_photo',
              type: 'photo',
              label: 'TB_05 - Vertical Rebar Layout',
              description: 'GB-102 interior face',
            },
            {
              id: 'horizontalRebar',
              type: 'text',
              label: 'Horizontal Rebar',
              placeholder: '#[__] @ [__] O.C.',
              required: false,
            },
            {
              id: 'horizontalRebar_photo',
              type: 'photo',
              label: 'TB_06 - Horizontal Rebar Layout',
              description: 'GB-102 exterior face',
            },
            {
              id: 'lapSpliceLength',
              type: 'text',
              label: 'Lap Splice Length (Req./Prov.)',
              placeholder: 'Req. ["] / Prov. ["]',
              required: false,
            },
            {
              id: 'lapSpliceLength_photo',
              type: 'photo',
              label: 'TB_07 - Lap Splice Length Check',
              description: 'ACI 318 §12.14',
            },
            {
              id: 'weldedConnection',
              type: 'text',
              label: 'Welded Connection to Plate (Y/N)',
              placeholder: 'If Y = note weld type & size',
              required: false,
            },
            {
              id: 'weldedConnection_photo',
              type: 'photo',
              label: 'TB_08 - Welded Connection Detail',
              description: 'Connection detail documentation',
            },
            {
              id: 'boltedConnection',
              type: 'text',
              label: 'Bolted Connection to Plate (Y/N)',
              placeholder: 'If Y = bolt size & grade',
              required: false,
            },
            {
              id: 'boltedConnection_photo',
              type: 'photo',
              label: 'TB_09 - Bolted Connection Detail',
              description: 'Bolt specifications and installation',
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.tieBeamItems && Array.isArray(data.tieBeamItems.items)) {
          data.tieBeamItems.items.forEach((item, index) => {
            if (!item.data || Object.keys(item.data).length === 0) return;
            
            if (item.data.beamType && item.data.beamDimensions && item.data.beamLength) {
              narrative += `Tie beams (or grade beams) measured [${item.data.beamDimensions}] in depth by [${item.data.beamLength}] in width and extended [${item.data.beamLength}] ft in length. `;
            }
            
            if (item.data.concreteCover) {
              narrative += `Concrete cover was maintained at [${item.data.concreteCover}] top and [${item.data.concreteCover}] bottom. `;
            }
            
            if (item.data.verticalRebar && item.data.horizontalRebar) {
              narrative += `Vertical reinforcement comprised #[${item.data.verticalRebar}] bars at [${item.data.verticalRebar}] O.C. in the I-facing direction, with horizontal #[${item.data.horizontalRebar}] bars at [${item.data.horizontalRebar}] O.C. `;
            }
            
            if (item.data.lapSpliceLength) {
              narrative += `Lap splices met the required [${item.data.lapSpliceLength}] and provided [${item.data.lapSpliceLength}]. `;
            }
            
            if (item.data.weldedConnection || item.data.boltedConnection) {
              narrative += `Welded and bolted connections to plates were noted as [Y/N] accordingly. `;
            }
          });
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 8: CONCRETE PLACEMENT & CONSOLIDATION
    // ============================================
    {
      id: 'concretePlacement',
      title: 'Concrete Placement & Consolidation',
      icon: 'hammer',
      iconType: 'ion',
      isConditional: true,
      initiallyEnabled: false,
      enableWarning: 'Enable Concrete Placement section to record concrete mix and placement details?',
      disableWarning: 'Disable Concrete Placement section? Data will be saved but not included in the report.',
      fields: [
        {
          id: 'concreteMixDesign',
          type: 'text',
          label: 'Concrete Mix Design',
          placeholder: '[__] psi; Normal weight',
        },
        {
          id: 'concreteMixDesign_photo',
          type: 'photo',
          label: 'Concrete Mix Design Info',
          description: 'Per FO-601 spec',
        },
        {
          id: 'slumpTestResult',
          type: 'text',
          label: 'Slump Test Result',
          placeholder: '[__] recorded',
        },
        {
          id: 'slumpTestResult_photo',
          type: 'photo',
          label: 'Slump Test Result',
          description: 'ASTM C143',
        },
        {
          id: 'concreteTemperature',
          type: 'text',
          label: 'Concrete Temperature',
          placeholder: '[__]°F',
        },
        {
          id: 'concreteTemperature_photo',
          type: 'photo',
          label: 'Concrete Temperature Reading',
          description: 'ASTM C1064',
        },
        {
          id: 'consolidationMethod',
          type: 'dropdown',
          label: 'Consolidation Method (Vibrator)',
          options: ['Y', 'N'],
          required: false,
        },
        {
          id: 'consolidationMethod_photo',
          type: 'photo',
          label: 'Consolidation with Vibrator',
          description: 'Ensure no honeycombing',
        },
        {
          id: 'pourSequence',
          type: 'text',
          label: 'Pour Sequence',
          placeholder: 'Full depth / Layered',
        },
        {
          id: 'pourSequence_photo',
          type: 'photo',
          label: 'Pour Sequence & Joints',
          description: 'Note any construction joints',
        },
        {
          id: 'finishSurface',
          type: 'text',
          label: 'Finish & Surface Condition',
          placeholder: '[Describe]',
        },
        {
          id: 'finishSurface_photo',
          type: 'photo',
          label: 'Finished Surface Condition',
          description: 'Final surface quality',
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.concreteMixDesign) {
          narrative += `Concrete mix: (${data.concreteMixDesign}). `;
        }
        
        if (data.slumpTestResult || data.concreteTemperature) {
          narrative += `Field testing and sampling performed by a certified lab technician per applicable ASTM standards; test results were within acceptable values. `;
          
          if (data.slumpTestResult) {
            narrative += `Slump test: ([${data.slumpTestResult}] recorded – within spec). `;
          }
          
          if (data.concreteTemperature) {
            narrative += `Cylindrical samples: (taken and placed into thermo-curing box). `;
            narrative += `Concrete temperature at placement: ([${data.concreteTemperature}]). `;
          }
        }
        
        if (data.consolidationMethod) {
          narrative += `Vibrator used during placement to consolidate concrete: (${data.consolidationMethod}).`;
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 9: MATERIALS & TESTING
    // ============================================
    {
      id: 'materials',
      title: 'Materials & Testing',
      icon: 'flask',
      iconType: 'ion',
      isConditional: true,
      initiallyEnabled: false,
      enableWarning: 'Enable Materials & Testing section to record material certifications and test results?',
      disableWarning: 'Disable Materials & Testing section? Data will be saved but not included in the report.',
      fields: [
        {
          id: 'weldFillerMetal',
          type: 'text',
          label: 'Weld Filler Metal',
          placeholder: 'AWS ER70S-6',
        },
        {
          id: 'weldFillerNotes',
          type: 'text',
          label: 'Notes',
          placeholder: 'Mill certs on file',
        },
        {
          id: 'concreteCylinders',
          type: 'text',
          label: 'Concrete Cylinders',
          placeholder: '[__] psi at 7 and 28 days',
        },
        {
          id: 'concreteCylindersNotes',
          type: 'text',
          label: 'Notes',
          placeholder: 'Cured in thermo-box',
        },
        {
          id: 'fieldSampling',
          type: 'text',
          label: 'Field Sampling (ASTM)',
          placeholder: 'Slump, temp, air content',
        },
        {
          id: 'fieldSamplingNotes',
          type: 'text',
          label: 'Notes',
          placeholder: 'Record deviations',
        },
        {
          id: 'rebarCertificates',
          type: 'text',
          label: 'Rebar Certificates',
          placeholder: 'Mill test reports',
        },
        {
          id: 'rebarCertificatesNotes',
          type: 'text',
          label: 'Notes',
          placeholder: 'Match bar sizes & grades',
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.weldFillerMetal) {
          narrative += `Weld filler metal conformed to ${data.weldFillerMetal} with mill certification on file. `;
        }
        
        if (data.concreteCylinders) {
          narrative += `Concrete cylinders were tested at ${data.concreteCylinders}, cured in thermo-boxes. `;
        }
        
        if (data.fieldSampling) {
          narrative += `Field sampling per ASTM included ${data.fieldSampling}, with deviations recorded. `;
        }
        
        if (data.rebarCertificates) {
          narrative += `Rebar mill test reports verified bar sizes and grades before installation.`;
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 10: PHOTO REPORT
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
    // SECTION 11: REVISION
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
          placeholder: 'Rev. 3',
          required: false
        },
        {
          id: 'inspectorFooter',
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
  // PHOTO MAPPINGS FOR PDF
  // ============================================
  photoMappings: {
    // Subgrade & Formwork photos
    'excavationBottomElevation_photo': 'PC_01',
    'subgradeCompaction_photo': 'PC_02',
    'subgradeBearingCapacity_photo': 'PC_03',
    'formworkType_photo': 'PC_04',
    
    // Welding photos (dynamic mapping for repeatable items)
    'weldingItems_0_weldJointType_photo': 'WP_01',
    'weldingItems_0_welderQualification_photo': 'WP_02',
    'weldingItems_0_weldSizeLength_photo': 'WP_03',
    'weldingItems_1_weldJointType_photo': 'WP_04',
    'weldingItems_1_welderQualification_photo': 'WP_05',
    'weldingItems_1_weldSizeLength_photo': 'WP_06',
    
    // Pile-Head Plate photos
    'pileHeadPlateItems_0_plateSection_photo': 'PP_01',
    'pileHeadPlateItems_0_plateID_photo': 'PP_02',
    'pileHeadPlateItems_0_plateDimensions_photo': 'PP_03',
    'pileHeadPlateItems_0_plateElevation_photo': 'PP_04',
    'pileHeadPlateItems_0_weldTypeSize_photo': 'PP_05',
    'pileHeadPlateItems_0_groutPack_photo': 'PP_06',
    'pileHeadPlateItems_0_reinforcementSeat_photo': 'PP_07',
    'pileHeadPlateItems_1_plateSection_photo': 'PP_08',
    'pileHeadPlateItems_1_plateID_photo': 'PP_09',
    'pileHeadPlateItems_1_plateDimensions_photo': 'PP_10',
    
    // Pile Cap Reinforcement photos
    'reinforcementItems_0_reinforcement_photo': 'PR_01',
    'reinforcementItems_1_reinforcement_photo': 'PR_02',
    'reinforcementItems_2_reinforcement_photo': 'PR_03',
    'reinforcementItems_3_reinforcement_photo': 'PR_04',
    
    // Tie Beam photos
    'tieBeamItems_0_beamType_photo': 'TB_01',
    'tieBeamItems_0_beamDimensions_photo': 'TB_02',
    'tieBeamItems_0_beamLength_photo': 'TB_03',
    'tieBeamItems_0_concreteCover_photo': 'TB_04',
    'tieBeamItems_0_verticalRebar_photo': 'TB_05',
    'tieBeamItems_0_horizontalRebar_photo': 'TB_06',
    'tieBeamItems_0_lapSpliceLength_photo': 'TB_07',
    'tieBeamItems_0_weldedConnection_photo': 'TB_08',
    'tieBeamItems_0_boltedConnection_photo': 'TB_09',
    
    // Concrete Placement photos
    'concreteMixDesign_photo': 'CP_01',
    'slumpTestResult_photo': 'CP_02',
    'concreteTemperature_photo': 'CP_03',
    'consolidationMethod_photo': 'CP_04',
    'pourSequence_photo': 'CP_05',
    'finishSurface_photo': 'CP_06'
  }
};