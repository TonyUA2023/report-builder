// config/inspections/footingConfig.ts

import { InspectionConfig } from './types';

export const footingConfig: InspectionConfig = {
  id: 'footing',
  title: 'Footing Inspection',
  subtitle: 'Subgrade, Fill & Compaction; Rebar & Concrete',
  defaultInspectionItem: 'Elements; Rebar Placement; Concrete',
  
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
    // SECTION 2: SCOPE & REFERENCES (CORRECTED)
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
          placeholder: 'Subgrade, Fill & Compaction; Rebar & Concrete',
          required: false
        },
        {
          id: 'inSection',
          type: 'text',
          label: 'In',
          placeholder: '[Element ID] – [Location]',
          required: false
        },
        {
          id: 'geotechDrawings',
          type: 'text',
          label: 'Geotech drawing(s) verified',
          placeholder: 'GE-020.00; Approved MM/DD/YY'
        },
        {
          id: 'geotechApprovedDate',
          type: 'date',
          label: 'Geotech drawings approved on'
        },
        {
          id: 'structuralDrawings',
          type: 'text',
          label: 'Structural drawing(s) refd',
          placeholder: 'FO-502.00, FO-505.00, FO-507.00, FO-508.00; MM/DD/YY'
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
          placeholder: 'TR5 (Structural); TR5H (Shallow Geotech)'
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
            narrative += ` in ${data.inSection}`;  // Removed brackets and parentheses
          }
          narrative += '.';
        }
        
        if (data.geotechDrawings) {
          narrative += ` Geotech drawing(s) verified ${data.geotechDrawings}`;  // Removed parentheses
          if (data.geotechApprovedDate) {
            narrative += ` approved on ${data.geotechApprovedDate}`;
          }
          narrative += '.';
        }
        
        if (data.structuralDrawings) {
          narrative += ` Structural drawing(s) referenced ${data.structuralDrawings}`;  // Removed parentheses
          if (data.structuralApprovedDate) {
            narrative += ` approved on ${data.structuralApprovedDate}`;
          }
          narrative += '.';
        }
        
        if (data.trFiling) {
          narrative += ` TR filing ${data.trFiling}.`;  // Removed parentheses
        }
        
        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 3: SUBGRADE, FILL & COMPACTION (CORRECTED PHOTO LABELS)
    // ============================================
    {
      id: 'subgrade',
      title: 'Subgrade, Fill & Compaction',
      icon: 'layers',
      iconType: 'ion',
      fields: [
        {
          id: 'excavationDepth',
          type: 'text',
          label: 'Excavation depth below slab',
          placeholder: 'Enter depth',
        },
        {
          id: 'excavationDepth_photo',
          type: 'photo',
          label: 'Excavation Depth Verification',  // CORRECTED: Removed "SG_1 - "
          description: 'Document excavation depth below slab measurement per GE-020',
        },
        {
          id: 'pitBottomCompacted',
          type: 'dropdown',
          label: 'Compacted? (Y/N); Water? (Y/N); Organics? (Y/N)',
          options: ['Y/Y/Y', 'Y/Y/N', 'Y/N/Y', 'Y/N/N', 'N/Y/Y', 'N/Y/N', 'N/N/Y', 'N/N/N'],
          required: false,
        },
        {
          id: 'pitBottomCompacted_photo',
          type: 'photo',
          label: 'Subgrade Compaction',  // CORRECTED: Removed "SG_2 - "
          description: 'Document compaction status and proof-roll OK',
        },
        {
          id: 'soilClassification',
          type: 'text',
          label: 'Soil classification (ASTM D2487)',
          placeholder: 'Enter classification',
        },
        {
          id: 'soilClassification_photo',
          type: 'photo',
          label: 'Soil Classification Sample',  // CORRECTED: Removed "SG_3 - "
          description: 'Capture soil classification sample',
        },
        {
          id: 'inSituDensity',
          type: 'text',
          label: 'In-situ density (% of ASTM D1557 max dry)',
          placeholder: 'Enter percentage',
        },
        {
          id: 'inSituDensity_photo',
          type: 'photo',
          label: 'In-Situ Density Test',  // CORRECTED: Removed "SG_4 - "
          description: 'Document in-situ density test results',
        },
        {
          id: 'moistureContent',
          type: 'text',
          label: 'Moisture content (ASTM D2216)',
          placeholder: 'Enter percentage',
        },
        {
          id: 'moistureContent_photo',
          type: 'photo',
          label: 'Moisture Content Reading',  // CORRECTED: Removed "SG_5 - "
          description: 'Capture moisture content measurement',
        },
        {
          id: 'designBearingCapacity',
          type: 'text',
          label: 'Design bearing capacity (per drawing)',
          placeholder: 'Enter capacity from drawing',
        },
        {
          id: 'penetrometerReading',
          type: 'text',
          label: 'Pocket penetrometer reading (soil strength, tsf)',
          placeholder: 'Enter tsf value',
        },
        {
          id: 'penetrometerReading_photo',
          type: 'photo',
          label: 'Pocket Penetrometer Reading',  // CORRECTED: Removed "SG_6 - "
          description: 'Show pocket penetrometer reading from drawing',
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.excavationDepth) {
          narrative += `Subgrade, Fill & Compaction Excavation depth below slab: ${data.excavationDepth} per GE-020. `;
        }
        
        if (data.pitBottomCompacted) {
          narrative += `Pit bottom compacted? ${data.pitBottomCompacted}; standing water? Y/N; organics? Y/N – proof-roll OK. `;
        }
        
        if (data.soilClassification) {
          narrative += `Soil classification (ASTM D2487): ${data.soilClassification}. `;
        }
        
        if (data.inSituDensity) {
          narrative += `In-situ density: ${data.inSituDensity}% of ASTM D1557 max dry. `;
        }
        
        if (data.moistureContent) {
          narrative += `Moisture content (ASTM D2216): ${data.moistureContent}%. `;
        }
        
        if (data.designBearingCapacity) {
          narrative += `Design bearing capacity: ${data.designBearingCapacity} tsf. `;
        }
        
        if (data.penetrometerReading) {
          narrative += `Pocket penetrometer reading: ${data.penetrometerReading} tsf.`;
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 4: ELEMENTS – REBAR & CONCRETE PLACEMENT (CORRECTED)
    // ============================================
    {
      id: 'elements',
      title: 'Elements – Rebar & Concrete Placement',
      icon: 'construct',
      iconType: 'ion',
      fields: [
        {
          id: 'elementsSubsections',
          type: 'repeatableSubsection',
          label: 'Elements & Rebar Placement',
          description: 'Configure which element types to include in this inspection',
          subsections: [
            // ============================================
            // SUBSECTION 4.1: GRADE BEAMS / TIE BEAMS
            // ============================================
            {
              id: 'gradeBeams',
              title: 'Grade Beams / Tie Beams',
              initiallyEnabled: false,
              enableWarning: 'Enable Grade Beams section to record rebar and concrete data?',
              disableWarning: 'Disable Grade Beams section? Data will be saved but not included in the report.',
              fields: [
                {
                  id: 'gradeBeamItems',
                  type: 'repeatableGroup',
                  label: 'Grade Beam Items',
                  addButtonText: 'ADD MORE',
                  minItems: 0,
                  maxItems: 10,
                  fieldTemplate: [
                    {
                      id: 'elementID',
                      type: 'text',
                      label: 'Element ID',
                      placeholder: 'GB4',
                      required: false,
                    },
                    {
                      id: 'longitudinalRebarTop',
                      type: 'text',
                      label: 'Longitudinal rebar – Top',
                      placeholder: '3 #9T.',
                      required: false,
                    },
                    {
                      id: 'longitudinalRebarTop_photo',
                      type: 'photo',
                      label: 'Grade Beam Top Rebar Layout',  // CORRECTED: Removed prefix
                      description: 'Document longitudinal rebar at top position',
                    },
                    {
                      id: 'longitudinalRebarBottom',
                      type: 'text',
                      label: 'Longitudinal rebar – Bottom',
                      placeholder: '3 #9 B.',
                      required: false,
                    },
                    {
                      id: 'longitudinalRebarBottom_photo',
                      type: 'photo',
                      label: 'Grade Beam Bottom Rebar Layout',  // CORRECTED: Removed prefix
                      description: 'Document longitudinal rebar at bottom position',
                    },
                    {
                      id: 'stirrups',
                      type: 'text',
                      label: 'Stirrups',
                      placeholder: '#4 @ 3" O.C. (2 legs)',
                      required: false,
                    },
                    {
                      id: 'stirrups_photo',
                      type: 'photo',
                      label: 'Grade Beam Stirrups',  // CORRECTED: Removed prefix
                      description: 'Document stirrup spacing and configuration',
                    },
                    {
                      id: 'size',
                      type: 'text',
                      label: 'Size',
                      placeholder: '16"×12"',
                      required: false,
                    }
                  ]
                }
              ],
              narrativeTemplate: (data) => {
                let narrative = '';
                
                if (data.gradeBeamItems && Array.isArray(data.gradeBeamItems.items)) {
                  data.gradeBeamItems.items.forEach((item, index) => {
                    if (!item.data || Object.keys(item.data).length === 0) return;
                    
                    if (item.data.elementID) {
                      narrative += `Grade Beams / Tie Beams Element ID: ${item.data.elementID}; `;
                      
                      if (item.data.size) {
                        narrative += `Size: ${item.data.size}. `;
                      }
                      
                      const rebarParts = [];
                      if (item.data.longitudinalRebarTop) {
                        rebarParts.push(`Top: ${item.data.longitudinalRebarTop} (Photo GB4_Top)`);
                      }
                      if (item.data.longitudinalRebarBottom) {
                        rebarParts.push(`Bottom: ${item.data.longitudinalRebarBottom}`);
                      }
                      
                      if (rebarParts.length > 0) {
                        narrative += `Longitudinal rebar – ${rebarParts.join('; ')}. `;
                      }
                      
                      if (item.data.stirrups) {
                        narrative += `Stirrups: ${item.data.stirrups}. `;
                      }
                      
                      narrative += '\n\n';
                    }
                  });
                }

                return narrative.trim();
              }
            },

            // ============================================
            // SUBSECTION 4.2: FOOTINGS
            // ============================================
            {
              id: 'footings',
              title: 'Footings',
              initiallyEnabled: false,
              enableWarning: 'Enable Footings section to record Foundation Wall, Isolated, and Mat Slab data?',
              disableWarning: 'Disable Footings section? All footing data will be saved but not included in the report.',
              fields: [
                // Foundation Wall Footing
                {
                  id: 'foundationWallFootingItems',
                  type: 'repeatableGroup',
                  label: 'Foundation Wall Footing',
                  addButtonText: 'ADD MORE',
                  minItems: 0,
                  maxItems: 10,
                  fieldTemplate: [
                    {
                      id: 'elementID',
                      type: 'text',
                      label: 'Element ID',
                      placeholder: '1.5WF26',
                      required: false,
                    },
                    {
                      id: 'longitudinalRebar',
                      type: 'text',
                      label: 'Longitudinal rebar',
                      placeholder: '4 #5',
                      required: false,
                    },
                    {
                      id: 'longitudinalRebar_photo',
                      type: 'photo',
                      label: 'Foundation Wall Longitudinal Rebar',  // CORRECTED: Removed prefix
                      description: 'Document longitudinal reinforcement layout',
                    },
                    {
                      id: 'transverseRebar',
                      type: 'text',
                      label: 'Transverse rebar',
                      placeholder: '#5 @ 12" O.C.',
                      required: false,
                    },
                    {
                      id: 'transverseRebar_photo',
                      type: 'photo',
                      label: 'Foundation Wall Transverse Rebar',  // CORRECTED: Removed prefix
                      description: 'Document transverse reinforcement spacing',
                    },
                    {
                      id: 'size',
                      type: 'text',
                      label: 'Size',
                      placeholder: '2\'-6"×1\'',
                      required: false,
                    }
                  ]
                },

                // Isolated Footing
                {
                  id: 'isolatedFootingItems',
                  type: 'repeatableGroup',
                  label: 'Isolated footing',
                  addButtonText: 'ADD MORE',
                  minItems: 0,
                  maxItems: 10,
                  fieldTemplate: [
                    {
                      id: 'elementID',
                      type: 'text',
                      label: 'Element ID',
                      placeholder: '1.5F50',
                      required: false,
                    },
                    {
                      id: 'longitudinalRebar',
                      type: 'text',
                      label: 'Longitudinal rebar',
                      placeholder: '5 #6',
                      required: false,
                    },
                    {
                      id: 'longitudinalRebar_photo',
                      type: 'photo',
                      label: 'Isolated Footing Longitudinal Rebar',  // CORRECTED: Removed prefix
                      description: 'Document longitudinal rebar in bottom layer',
                    },
                    {
                      id: 'transverseRebar',
                      type: 'text',
                      label: 'Transverse rebar',
                      placeholder: '5 #6',
                      required: false,
                    },
                    {
                      id: 'transverseRebar_photo',
                      type: 'photo',
                      label: 'Isolated Footing Transverse Rebar',  // CORRECTED: Removed prefix
                      description: 'Document transverse rebar in bottom layer',
                    },
                    {
                      id: 'size',
                      type: 'text',
                      label: 'Size',
                      placeholder: '5\'×5\'×1\'-6"',
                      required: false,
                    },
                    {
                      id: 'notes',
                      type: 'text',
                      label: 'Notes',
                      placeholder: 'Bottom layer',
                      required: false,
                    }
                  ]
                },

                // Mat Slab
                {
                  id: 'matSlabItems',
                  type: 'repeatableGroup',
                  label: 'Mat Slab',
                  addButtonText: 'ADD MORE',
                  minItems: 0,
                  maxItems: 10,
                  fieldTemplate: [
                    {
                      id: 'elementID',
                      type: 'text',
                      label: 'Element ID',
                      placeholder: 'MAT1',
                      required: false,
                    },
                    {
                      id: 'rebarGrid',
                      type: 'text',
                      label: 'Rebar grid',
                      placeholder: '#9 @ 12" O.C. each way, Top & Bottom w/ hook',
                      required: false,
                    },
                    {
                      id: 'rebarGrid_photo',
                      type: 'photo',
                      label: 'Mat Slab Rebar Grid w/ Hooks',  // CORRECTED: Removed prefix
                      description: 'Document rebar grid pattern and hook details',
                    },
                    {
                      id: 'additionalBottomRebar',
                      type: 'text',
                      label: 'Additional bottom rebar',
                      placeholder: '#9',
                      required: false,
                    },
                    {
                      id: 'additionalBottomRebar_photo',
                      type: 'photo',
                      label: 'Mat Slab Additional Bottom #9',  // CORRECTED: Removed prefix
                      description: 'Document additional bottom reinforcement',
                    },
                    {
                      id: 'additionalTopRebar',
                      type: 'text',
                      label: 'Additional top rebar',
                      placeholder: '#9',
                      required: false,
                    },
                    {
                      id: 'additionalTopRebar_photo',
                      type: 'photo',
                      label: 'Mat Slab Additional Top #9',  // CORRECTED: Removed prefix
                      description: 'Document additional top reinforcement',
                    },
                    {
                      id: 'additionalBottomRebar2',
                      type: 'text',
                      label: 'Additional bottom rebar',
                      placeholder: '#11',
                      required: false,
                    },
                    {
                      id: 'additionalBottomRebar2_photo',
                      type: 'photo',
                      label: 'Mat Slab Additional Bottom #11',  // CORRECTED: Removed prefix
                      description: 'Document additional bottom rebar #11',
                    },
                    {
                      id: 'thickness',
                      type: 'text',
                      label: 'Thickness',
                      placeholder: '36"',
                      required: false,
                    },
                    {
                      id: 'notes',
                      type: 'text',
                      label: 'Notes',
                      placeholder: 'grid & edge hooks',
                      required: false,
                    }
                  ]
                }
              ],
              narrativeTemplate: (data) => {
                let narrative = '';
                
                // Foundation Wall Footing
                if (data.foundationWallFootingItems && Array.isArray(data.foundationWallFootingItems.items)) {
                  data.foundationWallFootingItems.items.forEach((item, index) => {
                    if (!item.data || Object.keys(item.data).length === 0) return;
                    
                    if (item.data.elementID) {
                      narrative += `Foundation Wall Footing Element ID: ${item.data.elementID}; `;
                      
                      if (item.data.size) {
                        narrative += `Size: ${item.data.size}. `;
                      }
                      
                      if (item.data.longitudinalRebar) {
                        narrative += `Longitudinal rebar: ${item.data.longitudinalRebar}. `;
                      }
                      
                      if (item.data.transverseRebar) {
                        narrative += `Transverse rebar: ${item.data.transverseRebar}. `;
                      }
                      
                      narrative += '\n\n';
                    }
                  });
                }
                
                // Isolated Footing
                if (data.isolatedFootingItems && Array.isArray(data.isolatedFootingItems.items)) {
                  data.isolatedFootingItems.items.forEach((item, index) => {
                    if (!item.data || Object.keys(item.data).length === 0) return;
                    
                    if (item.data.elementID) {
                      narrative += `Isolated Footing Element ID: ${item.data.elementID}; `;
                      
                      if (item.data.size) {
                        narrative += `Size: ${item.data.size}. `;
                      }
                      
                      if (item.data.longitudinalRebar) {
                        narrative += `Longitudinal rebar: ${item.data.longitudinalRebar} `;
                      }
                      
                      if (item.data.notes) {
                        narrative += `${item.data.notes}. `;
                      }
                      
                      if (item.data.transverseRebar) {
                        narrative += `Transverse rebar: ${item.data.transverseRebar} ${item.data.notes || ''}.`;
                      }
                      
                      narrative += '\n\n';
                    }
                  });
                }
                
                // Mat Slab
                if (data.matSlabItems && Array.isArray(data.matSlabItems.items)) {
                  data.matSlabItems.items.forEach((item, index) => {
                    if (!item.data || Object.keys(item.data).length === 0) return;
                    
                    if (item.data.elementID) {
                      narrative += `Mat Slab Element ID: ${item.data.elementID}; `;
                      
                      if (item.data.thickness) {
                        narrative += `Thickness: ${item.data.thickness}. `;
                      }
                      
                      if (item.data.rebarGrid) {
                        narrative += `Rebar grid: ${item.data.rebarGrid}. `;
                      }
                      
                      const additionalRebar = [];
                      if (item.data.additionalBottomRebar) {
                        additionalRebar.push(`Additional bottom rebar ${item.data.additionalBottomRebar}`);
                      }
                      if (item.data.additionalTopRebar) {
                        additionalRebar.push(`Additional top rebar ${item.data.additionalTopRebar}`);
                      }
                      if (item.data.additionalBottomRebar2) {
                        additionalRebar.push(`Additional bottom rebar ${item.data.additionalBottomRebar2}`);
                      }
                      
                      if (additionalRebar.length > 0) {
                        narrative += `${additionalRebar.join(', ')}.`;
                      }
                      
                      narrative += '\n\n';
                    }
                  });
                }

                return narrative.trim();
              }
            },

            // ============================================
            // SUBSECTION 4.4: SHEAR SLAB
            // ============================================
            {
              id: 'shearSlab',
              title: 'Shear Slab',
              initiallyEnabled: false,
              enableWarning: 'Enable Shear Slab section to record longitudinal rebar and stirrups data?',
              disableWarning: 'Disable Shear Slab section? Data will be saved but not included in the report.',
              fields: [
                {
                  id: 'shearSlabItems',
                  type: 'repeatableGroup',
                  label: 'Shear Slab Items',
                  addButtonText: 'ADD MORE',
                  minItems: 0,
                  maxItems: 10,
                  fieldTemplate: [
                    {
                      id: 'elementID',
                      type: 'text',
                      label: 'Element ID',
                      placeholder: 'ShearSlab',
                      required: false,
                    },
                    {
                      id: 'longitudinalRebar',
                      type: 'text',
                      label: 'Longitudinal rebar',
                      placeholder: '4 #5',
                      required: false,
                    },
                    {
                      id: 'longitudinalRebar_photo',
                      type: 'photo',
                      label: 'Shear Slab Longitudinal Rebar',  // CORRECTED: Removed prefix
                      description: 'Document longitudinal reinforcement layout',
                    },
                    {
                      id: 'stirrups',
                      type: 'text',
                      label: 'Stirrups',
                      placeholder: '13 legs of #3',
                      required: false,
                    },
                    {
                      id: 'stirrups_photo',
                      type: 'photo',
                      label: 'Shear Slab Stirrups',  // CORRECTED: Removed prefix
                      description: 'Document stirrup configuration and legs',
                    }
                  ]
                }
              ],
              narrativeTemplate: (data) => {
                let narrative = '';
                
                if (data.shearSlabItems && Array.isArray(data.shearSlabItems.items)) {
                  data.shearSlabItems.items.forEach((item, index) => {
                    if (!item.data || Object.keys(item.data).length === 0) return;
                    
                    if (item.data.elementID) {
                      narrative += `Shear Slab Element ID: ${item.data.elementID}. `;
                      
                      if (item.data.longitudinalRebar) {
                        narrative += `Longitudinal rebar: ${item.data.longitudinalRebar} (Photo SS_Long). `;
                      }
                      
                      if (item.data.stirrups) {
                        narrative += `Stirrups: ${item.data.stirrups} (Photo SS_Stir).`;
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
        
        // Combine all narratives from enabled subsections
        if (data.elementsSubsections) {
          const subsections = data.elementsSubsections;
          
          // Grade Beams
          if (subsections.enabledSubsections?.gradeBeams && subsections.subsectionData?.gradeBeams) {
            const gradeBeamNarrative = subsections.subsectionData.gradeBeams.narrativeTemplate ? 
              subsections.subsectionData.gradeBeams.narrativeTemplate(subsections.subsectionData.gradeBeams) : '';
            if (gradeBeamNarrative.trim()) {
              combinedNarrative += gradeBeamNarrative + '\n\n';
            }
          }
          
          // Footings
          if (subsections.enabledSubsections?.footings && subsections.subsectionData?.footings) {
            const footingsNarrative = subsections.subsectionData.footings.narrativeTemplate ? 
              subsections.subsectionData.footings.narrativeTemplate(subsections.subsectionData.footings) : '';
            if (footingsNarrative.trim()) {
              combinedNarrative += footingsNarrative + '\n\n';
            }
          }
          
          // Shear Slab
          if (subsections.enabledSubsections?.shearSlab && subsections.subsectionData?.shearSlab) {
            const shearSlabNarrative = subsections.subsectionData.shearSlab.narrativeTemplate ? 
              subsections.subsectionData.shearSlab.narrativeTemplate(subsections.subsectionData.shearSlab) : '';
            if (shearSlabNarrative.trim()) {
              combinedNarrative += shearSlabNarrative + '\n\n';
            }
          }
        }

        return combinedNarrative.trim();
      }
    },

    // ============================================
    // SECTION 5: MATERIALS & TESTING (CORRECTED)
    // ============================================
    {
      id: 'materials',
      title: 'Materials & Testing',
      icon: 'flask',
      iconType: 'ion',
      fields: [
        {
          id: 'concreteMix',
          type: 'text',
          label: 'Concrete mix',
          placeholder: '[e.g., 4000-5000 psi mix]',
        },
        {
          id: 'concreteMix_photo',
          type: 'photo',
          label: 'Concrete Mix Verification',  // CORRECTED: Removed prefix
          description: 'Document concrete mix specifications and delivery ticket',
        },
        {
          id: 'slumpTest',
          type: 'text',
          label: 'Slump test',
          placeholder: '[__] recorded – within spec',
        },
        {
          id: 'slumpTest_photo',
          type: 'photo',
          label: 'Slump Test Result',  // CORRECTED: Removed prefix
          description: 'Capture slump test measurement and verification',
        },
        {
          id: 'cylindricalSamples',
          type: 'text',
          label: 'Cylindrical samples',
          placeholder: 'Taken & cured in thermo-box',
        },
        {
          id: 'cylindricalSamples_photo',
          type: 'photo',
          label: 'Cylinder Sample & Curing',  // CORRECTED: Removed prefix
          description: 'Show cylindrical samples and thermo-curing box',
        },
        {
          id: 'concreteTemperature',
          type: 'text',
          label: 'Concrete temperature',
          placeholder: '[__]°F',
        },
        {
          id: 'concreteTemperature_photo',
          type: 'photo',
          label: 'Concrete Temperature Reading',  // CORRECTED: Removed prefix
          description: 'Document concrete temperature at placement',
        },
        {
          id: 'samplingStandard',
          type: 'text',
          label: 'Sampling standard',
          placeholder: '[ASTM references]',
        },
        {
          id: 'samplingNotes',
          type: 'text',
          label: 'Sampling notes',
          placeholder: 'note any deviations',
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.concreteMix) {
          narrative += `Concrete mix: ${data.concreteMix}. `;
        }
        
        if (data.slumpTest || data.cylindricalSamples || data.concreteTemperature) {
          narrative += `Field testing and sampling performed by a certified lab technician per applicable ASTM standards; test results were within acceptable values. `;
          
          if (data.slumpTest) {
            narrative += `Slump test: ${data.slumpTest}. `;
          }
          
          if (data.cylindricalSamples) {
            narrative += `Cylindrical samples: ${data.cylindricalSamples}. `;
          }
          
          if (data.concreteTemperature) {
            narrative += `Concrete temperature at placement: ${data.concreteTemperature}. `;
          }
        }
        
        if (data.samplingNotes) {
          narrative += `Vibrator used during placement to consolidate concrete: Y/N.`;
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 6: PHOTO REPORT (Unchanged)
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
    // SECTION 7: REVISION (Unchanged)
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
          id: 'inspectorFooter',
          type: 'text',
          label: 'Inspector',
          placeholder: 'J. Ramos',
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
    // Subgrade photos
    'excavationDepth_photo': 'SG_1',
    'pitBottomCompacted_photo': 'SG_2',
    'soilClassification_photo': 'SG_3',
    'inSituDensity_photo': 'SG_4',
    'moistureContent_photo': 'SG_5',
    'penetrometerReading_photo': 'SG_6',
    
    // Grade Beams photos (dynamic mapping for repeatable items)
    'gradeBeamItems_0_longitudinalRebarTop_photo': 'GB4_Top',
    'gradeBeamItems_0_longitudinalRebarBottom_photo': 'GB4_Bot',
    'gradeBeamItems_0_stirrups_photo': 'GB4_Stir',
    
    // Foundation Wall Footing photos
    'foundationWallFootingItems_0_longitudinalRebar_photo': 'F26_Long',
    'foundationWallFootingItems_0_transverseRebar_photo': 'F26_Trans',
    
    // Isolated Footing photos
    'isolatedFootingItems_0_longitudinalRebar_photo': 'F50_Long',
    'isolatedFootingItems_0_transverseRebar_photo': 'F50_Trans',
    
    // Mat Slab photos
    'matSlabItems_0_rebarGrid_photo': 'MAT_Grid',
    'matSlabItems_0_additionalBottomRebar_photo': 'MAT_Bot9',
    'matSlabItems_0_additionalTopRebar_photo': 'MAT_Top9',
    'matSlabItems_0_additionalBottomRebar2_photo': 'MAT_Bot11',
    
    // Shear Slab photos
    'shearSlabItems_0_longitudinalRebar_photo': 'SS_Long',
    'shearSlabItems_0_stirrups_photo': 'SS_Stir',
    
    // Materials & Testing photos
    'concreteMix_photo': 'MT_1',
    'slumpTest_photo': 'MT_2',
    'cylindricalSamples_photo': 'MT_3',
    'concreteTemperature_photo': 'MT_4'
  }
};