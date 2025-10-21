// config/inspections/rebarPlacementConfig.ts

import { InspectionConfig } from './types';

export const rebarPlacementConfig: InspectionConfig = {
  id: 'rebar-placement',
  title: 'Rebar Placement Inspection',
  subtitle: 'Rebar placement in columns, foundation wall & shear wall',
  defaultInspectionItem: 'Rebar placement; Columns; Foundation walls; Shear walls',
  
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
          placeholder: 'Rebar placement in columns, foundation wall & shear wall',
          required: false
        },
        {
          id: 'structuralDrawings',
          type: 'text',
          label: 'Structural Drawings Referenced',
          placeholder: 'Columns: FO-101.00 / FW: F-100.01, F-200.01 / SW: SW-501.00'
        },
        {
          id: 'approvedOn',
          type: 'date',
          label: 'Approved On',
          placeholder: '[MM/DD/YY]'
        },
        {
          id: 'testReports',
          type: 'text',
          label: 'Test Reports (TR Filing)',
          placeholder: 'TR5R (Rebar), TR5C (Concrete)'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.inspectionPerformedFor) {
          narrative += `Inspection was performed for ${data.inspectionPerformedFor}, `;
        }
        
        if (data.structuralDrawings) {
          narrative += `referencing structural drawings ${data.structuralDrawings}. `;
        }
        
        if (data.approvedOn) {
          narrative += `The work was approved on [${data.approvedOn}], `;
        }
        
        if (data.testReports) {
          narrative += `with ${data.testReports} filed as test reports.`;
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 3: REBAR PLACEMENT ELEMENTS (🆕 WITH MULTIPLE SUBSECTIONS)
    // ============================================
    {
      id: 'rebarElements',
      title: 'Rebar Placement Elements',
      icon: 'grid',
      iconType: 'ion',
      fields: [
        {
          id: 'rebarElementsSubsections',
          type: 'repeatableSubsection',
          label: 'Rebar Placement Elements',
          description: 'Configure which structural elements to include in this rebar inspection',
          subsections: [
            // ============================================
            // SUBSECCIÓN: COLUMNS
            // ============================================
            {
              id: 'columns',
              title: 'Columns',
              initiallyEnabled: false,
              enableWarning: 'Enable Columns section to record column rebar placement data?',
              disableWarning: 'Disable Columns section? Data will be saved but not included in the report.',
              fields: [
                {
                  id: 'columnItems',
                  type: 'repeatableGroup',
                  label: 'Column Rebar Items',
                  addButtonText: 'ADD MORE',
                  minItems: 0,
                  maxItems: 15,
                  fieldTemplate: [
                    {
                      id: 'location',
                      type: 'text',
                      label: 'Location',
                      placeholder: 'Column grid intersection (e.g., A-5)',
                      required: false,
                    },
                    {
                      id: 'location_photo',
                      type: 'photo',
                      label: 'Column Location & Grid Markers', // Etiqueta modificada
                      description: 'Document column location and grid markers',
                    },
                    {
                      id: 'sectionSize',
                      type: 'text',
                      label: 'Section Size (W×D)',
                      placeholder: '24" × 24"',
                      required: false,
                    },
                    {
                      id: 'sectionSize_photo',
                      type: 'photo',
                      label: 'Column Section Dimensions', // Etiqueta modificada
                      description: 'Document column section dimensions',
                    },
                    {
                      id: 'concreteCover',
                      type: 'text',
                      label: 'Concrete Cover',
                      placeholder: '2"',
                      required: false,
                    },
                    {
                      id: 'concreteCover_photo',
                      type: 'photo',
                      label: 'Column Concrete Cover', // Etiqueta modificada
                      description: 'Verify concrete cover reinforcement',
                    },
                    {
                      id: 'longitudinalBars',
                      type: 'text',
                      label: 'Longitudinal Bars',
                      placeholder: '8 × #8',
                      required: false,
                    },
                    {
                      id: 'longitudinalBars_photo',
                      type: 'photo',
                      label: 'Column Longitudinal Bars', // Etiqueta modificada
                      description: 'Document longitudinal bars layout - top & bottom, alternating',
                    },
                    {
                      id: 'spiralTies',
                      type: 'text',
                      label: 'Spiral/Ties',
                      placeholder: '#4 @ 6" pitch',
                      required: false,
                    },
                    {
                      id: 'spiralTies_photo',
                      type: 'photo',
                      label: 'Column Spiral/Ties', // Etiqueta modificada
                      description: 'Document spiral ties or ties - full height',
                    },
                    {
                      id: 'lapSpliceLength',
                      type: 'text',
                      label: 'Lap Splice Length',
                      placeholder: '40 db',
                      required: false,
                    },
                    {
                      id: 'lapSpliceLength_photo',
                      type: 'photo',
                      label: 'Column Lap Splice Length', // Etiqueta modificada
                      description: 'Document lap splice length per ACI 318',
                    }
                  ]
                }
              ],
              narrativeTemplate: (data) => {
                let narrative = '';
                
                if (data.columnItems && Array.isArray(data.columnItems.items)) {
                  data.columnItems.items.forEach((item, index) => {
                    if (!item.data || Object.keys(item.data).length === 0) return;
                    
                    if (item.data.location) {
                      narrative += `Column grid intersection (e.g., ${item.data.location}), `;
                      
                      if (item.data.sectionSize) {
                        narrative += `columns measured ${item.data.sectionSize} with `;
                      }
                      
                      if (item.data.concreteCover) {
                        narrative += `${item.data.concreteCover} concrete cover, `;
                      }
                      
                      if (item.data.longitudinalBars) {
                        narrative += `reinforced with ${item.data.longitudinalBars} longitudinal bars and `;
                      }
                      
                      if (item.data.spiralTies) {
                        narrative += `${item.data.spiralTies} spiral ties at 6" pitch, `;
                      }
                      
                      if (item.data.lapSpliceLength) {
                        narrative += `and lap splices of ${item.data.lapSpliceLength}.`;
                      }
                      
                      narrative += '\n\n';
                    }
                  });
                }

                return narrative.trim();
              }
            },

            // ============================================
            // SUBSECCIÓN: FOUNDATION WALL
            // ============================================
            {
              id: 'foundationWall',
              title: 'Foundation Wall',
              initiallyEnabled: false,
              enableWarning: 'Enable Foundation Wall section to record foundation wall rebar data?',
              disableWarning: 'Disable Foundation Wall section? Data will be saved but not included in the report.',
              fields: [
                {
                  id: 'foundationWallItems',
                  type: 'repeatableGroup',
                  label: 'Foundation Wall Rebar Items',
                  addButtonText: 'ADD MORE',
                  minItems: 0,
                  maxItems: 15,
                  fieldTemplate: [
                    {
                      id: 'location',
                      type: 'text',
                      label: 'Location',
                      placeholder: 'Between Columns 3, 8, 11, 13 & 14',
                      required: false,
                    },
                    {
                      id: 'location_photo',
                      type: 'photo',
                      label: 'Foundation Wall Plan Location', // Etiqueta modificada
                      description: 'Document foundation wall location between columns',
                    },
                    {
                      id: 'wallThickness',
                      type: 'text',
                      label: 'Wall Thickness',
                      placeholder: '14"',
                      required: false,
                    },
                    {
                      id: 'wallThickness_photo',
                      type: 'photo',
                      label: 'Foundation Wall Thickness & Elevation', // Etiqueta modificada
                      description: 'Document wall thickness per F-100.01 / F-200.01 / F-201.01',
                    },
                    {
                      id: 'verticalReinforcement',
                      type: 'text',
                      label: 'Vertical Reinforcement',
                      placeholder: '#7 @ 8" O.C. (outside)/<br>#5 @ 9" O.C. (inside)',
                      required: false,
                    },
                    {
                      id: 'verticalReinforcement_photo',
                      type: 'photo',
                      label: 'Foundation Wall Vertical Bars Layout', // Etiqueta modificada
                      description: 'Document vertical reinforcement - Sections S1, S2, S7, S10',
                    },
                    {
                      id: 'horizontalReinforcement',
                      type: 'text',
                      label: 'Horizontal Reinforcement',
                      placeholder: '#4 #2 O.C. both faces',
                      required: false,
                    },
                    {
                      id: 'horizontalReinforcement_photo',
                      type: 'photo',
                      label: 'Foundation Wall Horizontal Bars Layout', // Etiqueta modificada
                      description: 'Document horizontal reinforcement - "O.C.E.F." on both faces',
                    },
                    {
                      id: 'crossTies',
                      type: 'text',
                      label: 'Cross-Ties',
                      placeholder: '#3 @ 6" O.C.',
                      required: false,
                    },
                    {
                      id: 'crossTies_photo',
                      type: 'photo',
                      label: 'Foundation Wall Cross-Ties Layout', // Etiqueta modificada
                      description: 'Document cross-ties layout per wall-mesh schedule',
                    },
                    {
                      id: 'lowerLongitudinal',
                      type: 'text',
                      label: 'Lower Longitudinal',
                      placeholder: '3#9',
                      required: false,
                    },
                    {
                      id: 'lowerLongitudinal_photo',
                      type: 'photo',
                      label: 'Lower Longitudinal Reinforcement', // Etiqueta modificada
                      description: 'Document lower longitudinal reinforcement',
                    },
                    {
                      id: 'upperLongitudinal',
                      type: 'text',
                      label: 'Upper Longitudinal',
                      placeholder: '3#9',
                      required: false,
                    },
                    {
                      id: 'upperLongitudinal_photo',
                      type: 'photo',
                      label: 'Upper Longitudinal Reinforcement', // Etiqueta modificada
                      description: 'Document upper longitudinal reinforcement',
                    }
                  ]
                }
              ],
              narrativeTemplate: (data) => {
                let narrative = '';
                
                if (data.foundationWallItems && Array.isArray(data.foundationWallItems.items)) {
                  data.foundationWallItems.items.forEach((item, index) => {
                    if (!item.data || Object.keys(item.data).length === 0) return;
                    
                    if (item.data.location) {
                      narrative += `Foundation walls located ${item.data.location} were `;
                      
                      if (item.data.wallThickness) {
                        narrative += `${item.data.wallThickness} thick, `;
                      }
                      
                      narrative += `reinforced with `;
                      
                      if (item.data.verticalReinforcement) {
                        narrative += `${item.data.verticalReinforcement} vertical bars, `;
                      }
                      
                      if (item.data.horizontalReinforcement) {
                        narrative += `${item.data.horizontalReinforcement} horizontal bars on both faces, `;
                      }
                      
                      if (item.data.crossTies) {
                        narrative += `${item.data.crossTies} cross-ties, and `;
                      }
                      
                      if (item.data.lowerLongitudinal && item.data.upperLongitudinal) {
                        narrative += `${item.data.lowerLongitudinal} longitudinal bars at both lower and upper levels.`;
                      }
                      
                      narrative += '\n\n';
                    }
                  });
                }

                return narrative.trim();
              }
            },

            // ============================================
            // SUBSECCIÓN: SHEAR WALL
            // ============================================
            {
              id: 'shearWall',
              title: 'Shear Wall',
              initiallyEnabled: false,
              enableWarning: 'Enable Shear Wall section to record shear wall rebar data?',
              disableWarning: 'Disable Shear Wall section? Data will be saved but not included in the report.',
              fields: [
                {
                  id: 'shearWallItems',
                  type: 'repeatableGroup',
                  label: 'Shear Wall Rebar Items',
                  addButtonText: 'ADD MORE',
                  minItems: 0,
                  maxItems: 15,
                  fieldTemplate: [
                    {
                      id: 'location',
                      type: 'text',
                      label: 'Location',
                      placeholder: 'Wall line B between Grid 2-5',
                      required: false,
                    },
                    {
                      id: 'location_photo',
                      type: 'photo',
                      label: 'Shear Wall Plan Marker', // Etiqueta modificada
                      description: 'Document shear wall location and plan marker',
                    },
                    {
                      id: 'wallThickness',
                      type: 'text',
                      label: 'Wall Thickness',
                      placeholder: '8"',
                      required: false,
                    },
                    {
                      id: 'wallThickness_photo',
                      type: 'photo',
                      label: 'Shear Wall Thickness & Formwork', // Etiqueta modificada
                      description: 'Document wall thickness and formwork setup',
                    },
                    {
                      id: 'boundaryElements',
                      type: 'text',
                      label: 'Boundary Elements',
                      placeholder: '#5 @ 12" O.C. both sides (zone 1,9)',
                      required: false,
                    },
                    {
                      id: 'boundaryElements_photo',
                      type: 'photo',
                      label: 'Boundary Elements', // Etiqueta modificada
                      description: 'Document boundary elements - top & bottom boundary bars',
                    },
                    {
                      id: 'lapSplice',
                      type: 'text',
                      label: 'Lap Splice',
                      placeholder: '50 db both sides (zone 1,9)',
                      required: false,
                    },
                    {
                      id: 'lapSplice_photo',
                      type: 'photo',
                      label: 'Lap Splice', // Etiqueta modificada
                      description: 'Document lap splice requirements - see structural notes',
                    },
                    {
                      id: 'tieBoundaryElements',
                      type: 'text',
                      label: 'Tie Boundary Elements',
                      placeholder: '#4 @ 10" O.C. both sides (zone 1,9)',
                      required: false,
                    },
                    {
                      id: 'tieBoundaryElements_photo',
                      type: 'photo',
                      label: 'Tie Boundary Elements', // Etiqueta modificada
                      description: 'Document tie boundary elements spacing and layout',
                    },
                    {
                      id: 'crossTiesBoundary',
                      type: 'text',
                      label: 'Cross-Ties Boundary Elements',
                      placeholder: '#4 @ 10" O.C. both sides (zone 1,9)',
                      required: false,
                    },
                    {
                      id: 'crossTiesBoundary_photo',
                      type: 'photo',
                      label: 'Cross-Ties Boundary Elements', // Etiqueta modificada
                      description: 'Document cross-ties boundary elements layout',
                    },
                    {
                      id: 'verticalBars',
                      type: 'text',
                      label: 'Vertical Bars',
                      placeholder: '#5 @ 6" O.C.',
                      required: false,
                    },
                    {
                      id: 'verticalBars_photo',
                      type: 'photo',
                      label: 'Vertical Bars', // Etiqueta modificada
                      description: 'Document vertical bars - continuous, both faces',
                    },
                    {
                      id: 'horizontalBars',
                      type: 'text',
                      label: 'Horizontal Bars',
                      placeholder: '#4 @ 12" O.C. (non zone)',
                      required: false,
                    },
                    {
                      id: 'horizontalBars_photo',
                      type: 'photo',
                      label: 'Horizontal Bars', // Etiqueta modificada
                      description: 'Document horizontal bars - both faces',
                    },
                    {
                      id: 'crossTies',
                      type: 'text',
                      label: 'Cross-Ties',
                      placeholder: '#4 @ 12" O.C. (non zone)',
                      required: false,
                    },
                    {
                      id: 'crossTies_photo',
                      type: 'photo',
                      label: 'Cross-Ties', // Etiqueta modificada
                      description: 'Document cross-ties spacing and installation',
                    },
                    {
                      id: 'lapSpliceGeneral',
                      type: 'text',
                      label: 'Lap Splice',
                      placeholder: '50 db',
                      required: false,
                    },
                    {
                      id: 'lapSpliceGeneral_photo',
                      type: 'photo',
                      label: 'Lap Splice', // Etiqueta modificada
                      description: 'Document general lap splice requirements - see structural notes',
                    }
                  ]
                }
              ],
              narrativeTemplate: (data) => {
                let narrative = '';
                
                if (data.shearWallItems && Array.isArray(data.shearWallItems.items)) {
                  data.shearWallItems.items.forEach((item, index) => {
                    if (!item.data || Object.keys(item.data).length === 0) return;
                    
                    if (item.data.location) {
                      narrative += `Shear walls along ${item.data.location} were `;
                      
                      if (item.data.wallThickness) {
                        narrative += `${item.data.wallThickness} thick, `;
                      }
                      
                      narrative += `with boundary elements reinforced using `;
                      
                      if (item.data.boundaryElements) {
                        narrative += `${item.data.boundaryElements} both sides (zones 1 and 9), `;
                      }
                      
                      if (item.data.lapSplice) {
                        narrative += `lap splices of ${item.data.lapSplice}, `;
                      }
                      
                      if (item.data.tieBoundaryElements) {
                        narrative += `and ties ${item.data.tieBoundaryElements} both sides (zones 1 and 9), `;
                      }
                      
                      if (item.data.crossTiesBoundary) {
                        narrative += `and cross-ties ${item.data.crossTiesBoundary} both sides. `;
                      }
                      
                      narrative += `Non-boundary zones included `;
                      
                      if (item.data.verticalBars) {
                        narrative += `vertical bars ${item.data.verticalBars}, `;
                      }
                      
                      if (item.data.horizontalBars) {
                        narrative += `horizontal bars ${item.data.horizontalBars}, `;
                      }
                      
                      if (item.data.crossTies) {
                        narrative += `and cross-ties ${item.data.crossTies} both sides, `;
                      }
                      
                      if (item.data.lapSpliceGeneral) {
                        narrative += `with lap splices also at ${item.data.lapSpliceGeneral}.`;
                      }
                      
                      narrative += '\n\n';
                    }
                  });
                }

                return narrative.trim();
              }
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let combinedNarrative = '';
        
        if (data.rebarElementsSubsections) {
          const subsections = data.rebarElementsSubsections;
          
          // Columns
          if (subsections.enabledSubsections?.columns && subsections.subsectionData?.columns) {
            const columnsNarrative = subsections.subsectionData.columns.narrativeTemplate ? 
              subsections.subsectionData.columns.narrativeTemplate(subsections.subsectionData.columns) : '';
            if (columnsNarrative.trim()) {
              combinedNarrative += columnsNarrative + '\n\n';
            }
          }
          
          // Foundation Wall
          if (subsections.enabledSubsections?.foundationWall && subsections.subsectionData?.foundationWall) {
            const foundationWallNarrative = subsections.subsectionData.foundationWall.narrativeTemplate ? 
              subsections.subsectionData.foundationWall.narrativeTemplate(subsections.subsectionData.foundationWall) : '';
            if (foundationWallNarrative.trim()) {
              combinedNarrative += foundationWallNarrative + '\n\n';
            }
          }
          
          // Shear Wall
          if (subsections.enabledSubsections?.shearWall && subsections.subsectionData?.shearWall) {
            const shearWallNarrative = subsections.subsectionData.shearWall.narrativeTemplate ? 
              subsections.subsectionData.shearWall.narrativeTemplate(subsections.subsectionData.shearWall) : '';
            if (shearWallNarrative.trim()) {
              combinedNarrative += shearWallNarrative + '\n\n';
            }
          }
        }

        return combinedNarrative.trim();
      }
    },

    // ============================================
    // SECTION 4: CONCRETE PLACEMENT & CONSOLIDATION
    // ============================================
    {
      id: 'concretePlacement',
      title: 'Concrete Placement & Consolidation',
      icon: 'hammer',
      iconType: 'ion',
      isConditional: true,
      initiallyEnabled: false,
      enableWarning: 'Enable Concrete Placement section to record concrete mix and consolidation data?',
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
          label: 'Concrete Mix Design Info', // Etiqueta modificada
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
          label: 'Slump Test Result', // Etiqueta modificada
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
          label: 'Concrete Temperature Reading', // Etiqueta modificada
          description: 'ASTM C1064',
        },
        {
          id: 'consolidationMethod',
          type: 'dropdown',
          label: 'Consolidation Method (Vibrator)',
          options: ['Y/N'],
          required: false,
        },
        {
          id: 'consolidationMethod_photo',
          type: 'photo',
          label: 'Consolidation with Vibrator', // Etiqueta modificada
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
          label: 'Pour Sequence & Joints', // Etiqueta modificada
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
          label: 'Finished Surface Condition', // Etiqueta modificada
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
  // PHOTO MAPPINGS FOR PDF (estos no cambian, ya que son IDs internos)
  // ============================================
  photoMappings: {
    // Column photos (dynamic mapping for repeatable items)
    'columnItems_0_location_photo': 'C_FW_SW1',
    'columnItems_0_sectionSize_photo': 'C_FW_SW2',
    'columnItems_0_concreteCover_photo': 'C_FW_SW3',
    'columnItems_0_longitudinalBars_photo': 'C_FW_SW4',
    'columnItems_0_spiralTies_photo': 'C_FW_SW5',
    'columnItems_0_lapSpliceLength_photo': 'C_FW_SW6',
    
    // Foundation Wall photos
    'foundationWallItems_0_location_photo': 'C_FW_SW7',
    'foundationWallItems_0_wallThickness_photo': 'C_FW_SW8',
    'foundationWallItems_0_verticalReinforcement_photo': 'C_FW_SW9',
    'foundationWallItems_0_horizontalReinforcement_photo': 'C_FW_SW10',
    'foundationWallItems_0_crossTies_photo': 'C_FW_SW11',
    'foundationWallItems_0_lowerLongitudinal_photo': 'C_FW_SW11.1',
    'foundationWallItems_0_upperLongitudinal_photo': 'C_FW_SW11.2',
    
    // Shear Wall photos
    'shearWallItems_0_location_photo': 'C_FW_SW12',
    'shearWallItems_0_wallThickness_photo': 'C_FW_SW13',
    'shearWallItems_0_boundaryElements_photo': 'C_FW_SW14',
    'shearWallItems_0_lapSplice_photo': 'C_FW_SW15',
    'shearWallItems_0_tieBoundaryElements_photo': 'C_FW_SW16',
    'shearWallItems_0_crossTiesBoundary_photo': 'C_FW_SW17',
    'shearWallItems_0_verticalBars_photo': 'C_FW_SW18',
    'shearWallItems_0_horizontalBars_photo': 'C_FW_SW19',
    'shearWallItems_0_crossTies_photo': 'C_FW_SW20',
    'shearWallItems_0_lapSpliceGeneral_photo': 'C_FW_SW21',
    
    // Concrete Placement photos
    'concreteMixDesign_photo': 'CP_01',
    'slumpTestResult_photo': 'CP_02',
    'concreteTemperature_photo': 'CP_03',
    'consolidationMethod_photo': 'CP_04',
    'pourSequence_photo': 'CP_05',
    'finishSurface_photo': 'CP_06'
  }
};