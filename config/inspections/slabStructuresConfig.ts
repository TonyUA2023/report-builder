// config/inspections/slabStructuresConfig.ts

import { InspectionConfig } from './types';

export const slabStructuresConfig: InspectionConfig = {
  id: 'slab-structures',
  title: 'Slab Structures Inspection',
  subtitle: 'Rebar placement in columns, foundation wall & shear wall; Slab; Girders; Beams; Stud Rails',
  defaultInspectionItem: 'Slab Structures; Rebar placement; Drop panels; Girders; Beams; Stud Rails',
  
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
          narrative += `Rebar placement inspection was performed in columns, foundation walls and shear walls, `;
        }
        
        if (data.structuralDrawings) {
          narrative += `referencing structural drawings ${data.structuralDrawings} for columns, F-100.01 and F-200.01 for foundation walls, and SW-501.00 for shear walls; `;
        }
        
        if (data.approvedOn) {
          narrative += `approved on [${data.approvedOn}]; `;
        }
        
        if (data.testReports) {
          narrative += `test reports filed: ${data.testReports}.`;
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 3: SLAB STRUCTURES (🆕 WITH MULTIPLE SUBSECTIONS)
    // ============================================
    {
      id: 'slabStructures',
      title: 'Slab Structures',
      icon: 'grid',
      iconType: 'ion',
      fields: [
        {
          id: 'slabStructuresSubsections',
          type: 'repeatableSubsection',
          label: 'Slab Structural Elements',
          description: 'Configure which slab structural elements to include in this inspection',
          subsections: [
            // ============================================
            // SUBSECCIÓN 7.1: SLAB (8" THICK)
            // ============================================
            {
              id: 'slab8inch',
              title: 'Slab (8" Thick)',
              initiallyEnabled: false,
              enableWarning: 'Enable Slab (8" Thick) section to record slab reinforcement data?',
              disableWarning: 'Disable Slab (8" Thick) section? Data will be saved but not included in the report.',
              fields: [
                {
                  id: 'slabItems',
                  type: 'repeatableGroup',
                  label: 'Slab (8" Thick) Items',
                  addButtonText: 'ADD MORE',
                  minItems: 0,
                  maxItems: 10,
                  fieldTemplate: [
                    {
                      id: 'bottomMat',
                      type: 'text',
                      label: 'Bottom Mat',
                      placeholder: '#4 @ 12" O.C. E-W',
                      required: false,
                    },
                    {
                      id: 'bottomMat_photo',
                      type: 'photo',
                      label: 'Slab Bottom Mat',
                      description: 'Document bottom mat #4 @ 12" O.C. E-W',
                    },
                    {
                      id: 'topMatMidStrip',
                      type: 'text',
                      label: 'Top Mat (Mid strip)',
                      placeholder: '#5 @ 12" O.C.',
                      required: false,
                    },
                    {
                      id: 'topMatMidStrip_photo',
                      type: 'photo',
                      label: 'Slab Top Mat #5 Mid Strip @ #4 Infill',
                      description: 'Document top mat mid strip #5 @ 12" O.C.',
                    },
                    {
                      id: 'topMatInfill',
                      type: 'text',
                      label: 'Top Mat (Infill)',
                      placeholder: '#4 @ 12" O.C.',
                      required: false,
                    },
                    {
                      id: 'topMatInfill_photo',
                      type: 'photo',
                      label: 'Slab Top Mat #5 Mid Strip @ #4 Infill',
                      description: 'Document top mat infill #4 @ 12" O.C.',
                    },
                    {
                      id: 'additionalBottomBars',
                      type: 'text',
                      label: 'Additional Bottom Bars',
                      placeholder: '#5 (per approved drawings)',
                      required: false,
                    },
                    {
                      id: 'additionalBottomBars_photo',
                      type: 'photo',
                      label: 'Additional Bottom Bars',
                      description: 'Document additional bottom bars #5 per approved drawings',
                    },
                    {
                      id: 'additionalTopBars',
                      type: 'text',
                      label: 'Additional Top Bars',
                      placeholder: '#5 & #6 (per approved drawings)',
                      required: false,
                    },
                    {
                      id: 'additionalTopBars_photo',
                      type: 'photo',
                      label: 'Additional Top Bars',
                      description: 'Document additional top bars #5 & #6 per approved drawings',
                    },
                    {
                      id: 'lapSpliceLength',
                      type: 'text',
                      label: 'Lap Splice Length',
                      placeholder: 'Per lap splice schedule',
                      required: false,
                    },
                    {
                      id: 'lapSpliceLength_photo',
                      type: 'photo',
                      label: 'Slab Lap Splice & Hook Lengths',
                      description: 'Document lap splice length per schedule',
                    },
                    {
                      id: 'hookBarLengths',
                      type: 'text',
                      label: 'Hook Bar Lengths',
                      placeholder: 'Per detail',
                      required: false,
                    },
                    {
                      id: 'hookBarLengths_photo',
                      type: 'photo',
                      label: 'Slab Lap Splice & Hook Lengths',
                      description: 'Document hook bar lengths per detail',
                    }
                  ]
                }
              ],
              narrativeTemplate: (data) => {
                let narrative = '';
                
                if (data.slabItems && Array.isArray(data.slabItems.items)) {
                  data.slabItems.items.forEach((item: any, index: number) => {
                    if (!item.data || Object.keys(item.data).length === 0) return;
                    
                    narrative += `Slab (8" thick) reinforcement comprised a bottom mat of #4 @ 12" O.C. E-W, a top mat mid-strip of #5 @ 12" O.C., a top mat infill of #4 @ 12" O.C., additional bottom bars #5 and additional top bars #5 & #6 per approved drawings, lap splice lengths per schedule, and hook bar lengths per detail`;
                    narrative += '\n\n';
                  });
                }

                return narrative.trim();
              }
            },

            // ============================================
            // SUBSECCIÓN 7.2: GIRDERS
            // ============================================
            {
              id: 'girders',
              title: 'Girders',
              initiallyEnabled: false,
              enableWarning: 'Enable Girders section to record girder reinforcement data?',
              disableWarning: 'Disable Girders section? Data will be saved but not included in the report.',
              fields: [
                // Girder 2TG1
                {
                  id: 'girder2TG1Items',
                  type: 'repeatableGroup',
                  label: 'Girder 2TG1',
                  addButtonText: 'ADD MORE',
                  minItems: 0,
                  maxItems: 10,
                  fieldTemplate: [
                    {
                      id: 'girderID',
                      type: 'text',
                      label: 'Girder ID',
                      placeholder: '2TG1',
                      required: false,
                    },
                    {
                      id: 'size',
                      type: 'text',
                      label: 'Size (W × D)',
                      placeholder: '42" × 48"',
                      required: false,
                    },
                    {
                      id: 'bottomBars',
                      type: 'text',
                      label: 'Bottom Bars',
                      placeholder: '22 #11 (2 legs)',
                      required: false,
                    },
                    {
                      id: 'bottomBars_photo',
                      type: 'photo',
                      label: 'Girder 2TG1 Bottom Bars',
                      description: 'Document girder 2TG1 bottom bars layout',
                    },
                    {
                      id: 'topBars',
                      type: 'text',
                      label: 'Top Bars',
                      placeholder: '18 #9 (2 legs)',
                      required: false,
                    },
                    {
                      id: 'topBars_photo',
                      type: 'photo',
                      label: 'Girder 2TG1 Top Bars',
                      description: 'Document girder 2TG1 top bars layout',
                    },
                    {
                      id: 'stirrups',
                      type: 'text',
                      label: 'Stirrups',
                      placeholder: '3 #4 @ 8" O.C.',
                      required: false,
                    },
                    {
                      id: 'stirrups_photo',
                      type: 'photo',
                      label: 'Girder 2TG1 Stirrups',
                      description: 'Document girder 2TG1 stirrups spacing and configuration',
                    }
                  ]
                },

                // Girder 2TG5
                {
                  id: 'girder2TG5Items',
                  type: 'repeatableGroup',
                  label: 'Girder 2TG5',
                  addButtonText: 'ADD MORE',
                  minItems: 0,
                  maxItems: 10,
                  fieldTemplate: [
                    {
                      id: 'girderID',
                      type: 'text',
                      label: 'Girder ID',
                      placeholder: '2TG5',
                      required: false,
                    },
                    {
                      id: 'size',
                      type: 'text',
                      label: 'Size (W × D)',
                      placeholder: '54" × 36"',
                      required: false,
                    },
                    {
                      id: 'bottomBars',
                      type: 'text',
                      label: 'Bottom Bars',
                      placeholder: '26 #11 (2 legs)',
                      required: false,
                    },
                    {
                      id: 'bottomBars_photo',
                      type: 'photo',
                      label: 'Girder 2TG5 Bottom Bars',
                      description: 'Document girder 2TG5 bottom bars layout',
                    },
                    {
                      id: 'topBars',
                      type: 'text',
                      label: 'Top Bars',
                      placeholder: '16 #10',
                      required: false,
                    },
                    {
                      id: 'topBars_photo',
                      type: 'photo',
                      label: 'Girder 2TG5 Top Bars',
                      description: 'Document girder 2TG5 top bars layout',
                    },
                    {
                      id: 'stirrups',
                      type: 'text',
                      label: 'Stirrups',
                      placeholder: '3 #5 @ 4" O.C.',
                      required: false,
                    },
                    {
                      id: 'stirrups_photo',
                      type: 'photo',
                      label: 'Girder 2TG5 Stirrups',
                      description: 'Document girder 2TG5 stirrups spacing and configuration',
                    }
                  ]
                }
              ],
              narrativeTemplate: (data) => {
                let narrative = '';
                
                // Girder 2TG1
                if (data.girder2TG1Items && Array.isArray(data.girder2TG1Items.items)) {
                  data.girder2TG1Items.items.forEach((item: any, index: number) => {
                    if (!item.data || Object.keys(item.data).length === 0) return;
                    
                    if (item.data.girderID && item.data.size) {
                      narrative += `Girder 2TG1 (42" × 48") was reinforced with 22 #11 (2 legs) bottom bars, 18 #9 (2 legs) top bars, and 3 #4 @ 8" O.C. stirrups, `;
                    }
                  });
                }
                
                // Girder 2TG5
                if (data.girder2TG5Items && Array.isArray(data.girder2TG5Items.items)) {
                  data.girder2TG5Items.items.forEach((item: any, index: number) => {
                    if (!item.data || Object.keys(item.data).length === 0) return;
                    
                    if (item.data.girderID && item.data.size) {
                      narrative += `while girder 2TG5 (54" × 36") had 26 #11 (2 legs) bottom bars, 16 #10 top bars, and 3 #5 @ 4" O.C. stirrups`;
                    }
                  });
                }

                return narrative.trim();
              }
            },

            // ============================================
            // SUBSECCIÓN 7.3: BEAMS
            // ============================================
            {
              id: 'beams',
              title: 'Beams',
              initiallyEnabled: false,
              enableWarning: 'Enable Beams section to record beam reinforcement data?',
              disableWarning: 'Disable Beams section? Data will be saved but not included in the report.',
              fields: [
                // Beam B1
                {
                  id: 'beamB1Items',
                  type: 'repeatableGroup',
                  label: 'Beam B1',
                  addButtonText: 'ADD MORE',
                  minItems: 0,
                  maxItems: 10,
                  fieldTemplate: [
                    {
                      id: 'beamID',
                      type: 'text',
                      label: 'Beam ID',
                      placeholder: 'B1',
                      required: false,
                    },
                    {
                      id: 'size',
                      type: 'text',
                      label: 'Size (W × D)',
                      placeholder: '14" × 18"',
                      required: false,
                    },
                    {
                      id: 'topBars',
                      type: 'text',
                      label: 'Top Bars',
                      placeholder: '4 #7',
                      required: false,
                    },
                    {
                      id: 'topBars_photo',
                      type: 'photo',
                      label: 'Beam B1 Top Bars',
                      description: 'Document beam B1 top bars layout',
                    },
                    {
                      id: 'bottomBars',
                      type: 'text',
                      label: 'Bottom Bars',
                      placeholder: '4 #7',
                      required: false,
                    },
                    {
                      id: 'bottomBars_photo',
                      type: 'photo',
                      label: 'Beam B1 Bottom Bars',
                      description: 'Document beam B1 bottom bars layout',
                    },
                    {
                      id: 'stirrups',
                      type: 'text',
                      label: 'Stirrups',
                      placeholder: '#4 @ 6" O.C. (2 legs)',
                      required: false,
                    },
                    {
                      id: 'stirrups_photo',
                      type: 'photo',
                      label: 'Beam B1 Stirrups',
                      description: 'Document beam B1 stirrups configuration',
                    }
                  ]
                },

                // Beam B2
                {
                  id: 'beamB2Items',
                  type: 'repeatableGroup',
                  label: 'Beam B2',
                  addButtonText: 'ADD MORE',
                  minItems: 0,
                  maxItems: 10,
                  fieldTemplate: [
                    {
                      id: 'beamID',
                      type: 'text',
                      label: 'Beam ID',
                      placeholder: 'B2',
                      required: false,
                    },
                    {
                      id: 'size',
                      type: 'text',
                      label: 'Size (W × D)',
                      placeholder: '14" × 18"',
                      required: false,
                    },
                    {
                      id: 'topBars2Layer',
                      type: 'text',
                      label: 'Top Bars 2 Layer',
                      placeholder: '4 #7',
                      required: false,
                    },
                    {
                      id: 'topBars2Layer_photo',
                      type: 'photo',
                      label: 'Beam B2 Top Bars 2 Layer',
                      description: 'Document beam B2 top bars 2 layer layout',
                    },
                    {
                      id: 'bottomBars',
                      type: 'text',
                      label: 'Bottom Bars',
                      placeholder: '4 #7',
                      required: false,
                    },
                    {
                      id: 'bottomBars_photo',
                      type: 'photo',
                      label: 'Beam B2 Bottom Bars',
                      description: 'Document beam B2 bottom bars layout',
                    },
                    {
                      id: 'stirrups',
                      type: 'text',
                      label: 'Stirrups',
                      placeholder: '#4 @ 6" O.C. (2 legs)',
                      required: false,
                    },
                    {
                      id: 'stirrups_photo',
                      type: 'photo',
                      label: 'Beam B2 Stirrups',
                      description: 'Document beam B2 stirrups configuration',
                    }
                  ]
                }
              ],
              narrativeTemplate: (data) => {
                let narrative = '';
                
                // Beam B1
                if (data.beamB1Items && Array.isArray(data.beamB1Items.items)) {
                  data.beamB1Items.items.forEach((item: any, index: number) => {
                    if (!item.data || Object.keys(item.data).length === 0) return;
                    
                    if (item.data.beamID && item.data.size) {
                      narrative += `Beam B1 (14" × 18") included 4 #7 top bars, 4 #7 bottom bars and #4 @ 6" O.C. (2 legs) stirrups, `;
                    }
                  });
                }
                
                // Beam B2
                if (data.beamB2Items && Array.isArray(data.beamB2Items.items)) {
                  data.beamB2Items.items.forEach((item: any, index: number) => {
                    if (!item.data || Object.keys(item.data).length === 0) return;
                    
                    if (item.data.beamID && item.data.size) {
                      narrative += `and beam B2 (14" × 18") featured two layers of 4 #7 top bars, 4 #7 bottom bars and #4 @ 6" O.C. (2 legs) stirrups`;
                    }
                  });
                }

                return narrative.trim();
              }
            },

            // ============================================
            // SUBSECCIÓN 7.4: STUD RAILS
            // ============================================
            {
              id: 'studRails',
              title: 'Stud Rails',
              initiallyEnabled: false,
              enableWarning: 'Enable Stud Rails section to record stud rail data?',
              disableWarning: 'Disable Stud Rails section? Data will be saved but not included in the report.',
              fields: [
                {
                  id: 'studRailItems',
                  type: 'repeatableGroup',
                  label: 'Stud Rail Items',
                  addButtonText: 'ADD MORE',
                  minItems: 0,
                  maxItems: 10,
                  fieldTemplate: [
                    {
                      id: 'studRail',
                      type: 'text',
                      label: 'Stud Rail',
                      placeholder: 'SR-5',
                      required: false,
                    },
                    {
                      id: 'studRail_photo',
                      type: 'photo',
                      label: 'Stud Rails SR-5',
                      description: 'Document stud rail SR-5',
                    },
                    {
                      id: 'spaceSR6',
                      type: 'text',
                      label: 'Space SR-6',
                      placeholder: 'Above Column 5',
                      required: false,
                    },
                    {
                      id: 'spaceSR6_photo',
                      type: 'photo',
                      label: 'Space SR-6',
                      description: 'Document space SR-6 above column 5',
                    },
                    {
                      id: 'diameterStud',
                      type: 'text',
                      label: 'Diameter Stud',
                      placeholder: 'Above Column 5',
                      required: false,
                    },
                    {
                      id: 'diameterStud_photo',
                      type: 'photo',
                      label: 'Diameter Stud',
                      description: 'Document diameter stud specifications',
                    },
                    {
                      id: 'lengthStud',
                      type: 'text',
                      label: 'Length Stud',
                      placeholder: 'Above Column 5',
                      required: false,
                    },
                    {
                      id: 'lengthStud_photo',
                      type: 'photo',
                      label: 'Length Stud',
                      description: 'Document length stud measurements',
                    },
                    {
                      id: 'typeStud',
                      type: 'text',
                      label: 'Type Stud',
                      placeholder: 'Above Column 5',
                      required: false,
                    },
                    {
                      id: 'typeStud_photo',
                      type: 'photo',
                      label: 'Type Stud',
                      description: 'Document type stud specifications',
                    }
                  ]
                }
              ],
              narrativeTemplate: (data) => {
                let narrative = '';
                
                if (data.studRailItems && Array.isArray(data.studRailItems.items)) {
                  data.studRailItems.items.forEach((item: any, index: number) => {
                    if (!item.data || Object.keys(item.data).length === 0) return;
                    
                    if (item.data.studRail) {
                      narrative += `Stud rails above column 5 consisted of SR-5, space SR-6, diameter stud, length stud and type stud.`;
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
        
        if (data.slabStructuresSubsections) {
          const subsections = data.slabStructuresSubsections;
          
          // Slab 8 inch
          if (subsections.enabledSubsections?.slab8inch && subsections.subsectionData?.slab8inch) {
            const slabNarrative = subsections.subsectionData.slab8inch.narrativeTemplate ? 
              subsections.subsectionData.slab8inch.narrativeTemplate(subsections.subsectionData.slab8inch) : '';
            if (slabNarrative.trim()) {
              combinedNarrative += slabNarrative + '\n\n';
            }
          }
          
          // Girders
          if (subsections.enabledSubsections?.girders && subsections.subsectionData?.girders) {
            const girdersNarrative = subsections.subsectionData.girders.narrativeTemplate ? 
              subsections.subsectionData.girders.narrativeTemplate(subsections.subsectionData.girders) : '';
            if (girdersNarrative.trim()) {
              combinedNarrative += girdersNarrative + '\n\n';
            }
          }
          
          // Beams
          if (subsections.enabledSubsections?.beams && subsections.subsectionData?.beams) {
            const beamsNarrative = subsections.subsectionData.beams.narrativeTemplate ? 
              subsections.subsectionData.beams.narrativeTemplate(subsections.subsectionData.beams) : '';
            if (beamsNarrative.trim()) {
              combinedNarrative += beamsNarrative + '\n\n';
            }
          }
          
          // Stud Rails
          if (subsections.enabledSubsections?.studRails && subsections.subsectionData?.studRails) {
            const studRailsNarrative = subsections.subsectionData.studRails.narrativeTemplate ? 
              subsections.subsectionData.studRails.narrativeTemplate(subsections.subsectionData.studRails) : '';
            if (studRailsNarrative.trim()) {
              combinedNarrative += studRailsNarrative + '\n\n';
            }
          }
        }

        return combinedNarrative.trim();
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
      isConditional: true,
      initiallyEnabled: false,
      enableWarning: 'Enable Materials & Testing section to record concrete and testing data?',
      disableWarning: 'Disable Materials & Testing section? Data will be saved but not included in the report.',
      fields: [
        {
          id: 'concreteMix',
          type: 'text',
          label: 'Concrete Mix',
          placeholder: '[e.g., 4000-5000 psi mix]',
        },
        {
          id: 'concreteMix_photo',
          type: 'photo',
          label: 'Concrete Mix',
          description: 'Document concrete mix specifications',
        },
        {
          id: 'slumpTest',
          type: 'text',
          label: 'Slump Test',
          placeholder: '["] recorded – within spec',
        },
        {
          id: 'slumpTest_photo',
          type: 'photo',
          label: 'Slump Test',
          description: 'Document slump test results',
        },
        {
          id: 'cylindricalSamples',
          type: 'text',
          label: 'Cylindrical Samples',
          placeholder: 'Taken & cured in thermo-box',
        },
        {
          id: 'cylindricalSamples_photo',
          type: 'photo',
          label: 'Cylindrical Samples',
          description: 'Document cylindrical samples and curing',
        },
        {
          id: 'concreteTemperature',
          type: 'text',
          label: 'Concrete Temperature',
          placeholder: '30 °F',
        },
        {
          id: 'concreteTemperature_photo',
          type: 'photo',
          label: 'Concrete Temperature',
          description: 'Record ambient & mix temps, note any deviations',
        },
        {
          id: 'samplingStandard',
          type: 'text',
          label: 'Sampling Standard',
          placeholder: '[ASTM references]',
        },
        {
          id: 'samplingStandard_photo',
          type: 'photo',
          label: 'Sampling Standard',
          description: 'Document sampling standard compliance',
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.concreteMix) {
          narrative += `Concrete mix: (5000 psi normal weight). `;
        }
        
        if (data.slumpTest || data.cylindricalSamples || data.concreteTemperature) {
          narrative += `Field testing and sampling performed by a certified lab technician per applicable ASTM standards; test results were within acceptable values. `;
          
          if (data.slumpTest) {
            narrative += `Slump test: (["] recorded – within spec). `;
          }
          
          if (data.cylindricalSamples) {
            narrative += `Cylindrical samples: (taken and placed into thermo-curing box). `;
          }
          
          if (data.concreteTemperature) {
            narrative += `Concrete temperature at placement: (["]°F). `;
          }
        }
        
        narrative += `Vibrator used during placement to consolidate concrete: ([Y/N]).`;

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
    // SECTION 6: SIGNATURES & REVISION
    // ============================================
    {
      id: 'revision',
      title: 'Signatures & Revision',
      icon: 'checkmark-done',
      iconType: 'ion',
      fields: [
        {
          id: 'inspector',
          type: 'text',
          label: 'Inspector',
          placeholder: 'J. Ramos',
          required: false
        },
        {
          id: 'revision',
          type: 'text',
          label: 'Revision',
          placeholder: 'Rev. 1',
          required: false
        }
      ],
    }
  ],

  // ============================================
  // PHOTO MAPPINGS FOR PDF
  // ============================================
  photoMappings: {
    // Slab (8" Thick) photos
    'slabItems_0_bottomMat_photo': 'SLAB_1',
    'slabItems_0_topMatMidStrip_photo': 'SLAB_2',
    'slabItems_0_topMatInfill_photo': 'SLAB_2.1',
    'slabItems_0_additionalBottomBars_photo': 'SLAB_3',
    'slabItems_0_additionalTopBars_photo': 'SLAB_3.1',
    'slabItems_0_lapSpliceLength_photo': 'SLAB_4',
    'slabItems_0_hookBarLengths_photo': 'SLAB_4.1',
    
    // Drop Panel photos (from DROP PANEL section in photo index)
    'dropPanel_thickness_photo': 'DP_1',
    'dropPanel_bottom_photo': 'DP_2',
    'dropPanel_topMat_photo': 'DP_2.1',
    'dropPanel_edgeBars_photo': 'DP_3',
    'dropPanel_stirrups_photo': 'DP_3.1',
    'dropPanel_lapSplice_photo': 'DP_4',
    
    // Girder 2TG1 photos
    'girder2TG1Items_0_bottomBars_photo': 'GIR_1.0',
    'girder2TG1Items_0_topBars_photo': 'GIR_1.1',
    'girder2TG1Items_0_stirrups_photo': 'GIR_1.2',
    
    // Girder 2TG5 photos
    'girder2TG5Items_0_bottomBars_photo': 'GIR_5.0',
    'girder2TG5Items_0_topBars_photo': 'GIR_5.1',
    'girder2TG5Items_0_stirrups_photo': 'GIR_5.2',
    
    // Beam B1 photos
    'beamB1Items_0_topBars_photo': 'BM_1.0',
    'beamB1Items_0_bottomBars_photo': 'BM_1.1',
    'beamB1Items_0_stirrups_photo': 'BM_1.2',
    
    // Beam B2 photos
    'beamB2Items_0_topBars2Layer_photo': 'BM_2.0',
    'beamB2Items_0_bottomBars_photo': 'BM_2.1',
    'beamB2Items_0_stirrups_photo': 'BM_2.2',
    
    // Stud Rails photos
    'studRailItems_0_studRail_photo': 'SR_1',
    'studRailItems_0_spaceSR6_photo': 'SR_2',
    'studRailItems_0_diameterStud_photo': 'SR_3',
    'studRailItems_0_lengthStud_photo': 'SR_4',
    'studRailItems_0_typeStud_photo': 'SR_5',
    
    // Materials & Testing photos
    'concreteMix_photo': 'MT_1',
    'slumpTest_photo': 'MT_2',
    'cylindricalSamples_photo': 'MT_3',
    'concreteTemperature_photo': 'MT_4',
    'samplingStandard_photo': 'MT_5'
  }
};