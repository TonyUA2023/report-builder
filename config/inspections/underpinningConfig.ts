// config/inspections/underpinningConfig.ts

import { InspectionConfig } from './types';

export const underpinningConfig: InspectionConfig = {
  id: 'underpinning',
  title: 'Underpinning Inspection',
  subtitle: 'Subgrade prep; Underpinning rebar & concrete placement',
  defaultInspectionItem: 'Underpinning; Rebar Placement; Concrete',
  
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
          placeholder: 'Subgrade prep; Underpinning rebar & concrete placement',
          required: false
        },
        {
          id: 'inSection',
          type: 'text',
          label: 'In Section/Area',
          placeholder: 'Underpinning 2B Section 2A - NE Cellar',
          required: false
        },
        {
          id: 'geotechDrawings',
          type: 'text',
          label: 'Geotech drawings verified',
          placeholder: 'GE-020.00'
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
          placeholder: 'FO-502.00, FO-505.00, FO-507.00, FO-508.00'
        },
        {
          id: 'structuralApprovedDate',
          type: 'date',
          label: 'Structural drawings approved on'
        },
        {
          id: 'trFiling',
          type: 'text',
          label: 'TR Filing',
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
          narrative += `Scope & References inspection performed for ${data.inspectionPerformedFor}`;  // Removed parentheses
          if (data.inSection) {
            narrative += ` in ${data.inSection}`;  // Removed parentheses
          }
          narrative += '.';
        }
        
        if (data.geotechDrawings) {
          narrative += ` Geotech drawings verified ${data.geotechDrawings}`;  // Removed parentheses
          if (data.geotechApprovedDate) {
            narrative += ` approved on ${data.geotechApprovedDate}`;
          }
          narrative += '.';
        }
        
        if (data.structuralDrawings) {
          narrative += ` Structural drawings referenced ${data.structuralDrawings}`;  // Removed parentheses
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
    // SECTION 3: SUBGRADE, FILL & COMPACTION (CORRECTED)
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
          label: 'Excavation depth below slab (ft-in)',  // CORRECTED: Added units
          placeholder: '5\'-10"',  // CORRECTED: Updated placeholder format
        },
        {
          id: 'excavationDepth_photo',
          type: 'photo',
          label: 'SG_1 - Excavation Depth Verification',
          description: 'Document excavation depth below slab measurement per GE-020 plans',
        },
        {
          id: 'pitBottomCompacted',
          type: 'dropdown',
          label: 'Pit bottom compacted? (Y/N); standing water?',
          options: ['Y', 'N'],
          required: false,
        },
        {
          id: 'pitBottomCompacted_photo',
          type: 'photo',
          label: 'SG_2 - Pit Bottom Compaction',
          description: 'Document pit compaction and proof-roll OK status',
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
          label: 'SG_3 - Soil Classification Sample',
          description: 'Capture soil classification sample',
        },
        {
          id: 'inSituDensity',
          type: 'text',
          label: 'In-situ density (% of ASTM D1557 max dry density)',
          placeholder: 'Enter percentage',
        },
        {
          id: 'inSituDensity_photo',
          type: 'photo',
          label: 'SG_4 - In-Situ Density Test',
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
          label: 'SG_5 - Moisture Content Reading',
          description: 'Capture moisture content measurement',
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
          label: 'SG_6 - Pocket Penetrometer Reading',
          description: 'Show pocket penetrometer reading for soil strength verification',
        },
        {
          id: 'verifiedBearingCapacity',
          type: 'text',
          label: 'Verified bearing capacity (tn/ft²)',
          placeholder: 'Enter capacity',
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.excavationDepth) {
          narrative += `Subgrade, Fill & Compaction Excavation depth below slab measured ${data.excavationDepth} (SG_1) per GE-020 plans. `;
        }
        
        if (data.pitBottomCompacted) {
          narrative += `Pit bottom compacted? ${data.pitBottomCompacted}; standing water? ${data.pitBottomCompacted}; organics? ${data.pitBottomCompacted} (SG_2) - proof-roll OK. `;
        }
        
        if (data.soilClassification) {
          narrative += `Soil classification (ASTM D2487): ${data.soilClassification} (SG_3). `;
        }
        
        if (data.inSituDensity) {
          narrative += `In-situ density ${data.inSituDensity}% of ASTM D1557 max dry density (SG_4). `;
        }
        
        if (data.moistureContent) {
          narrative += `Moisture content (ASTM D2216): ${data.moistureContent}% (SG_5). `;
        }
        
        if (data.penetrometerReading) {
          narrative += `Pocket penetrometer reading (soil strength): ${data.penetrometerReading} tsf (SG_6). `;
        }
        
        if (data.verifiedBearingCapacity) {
          narrative += `Verified bearing capacity: ${data.verifiedBearingCapacity} tn/ft² from penetrometer.`;
        }

        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 4: UNDERPINNING – REBAR & CONCRETE PLACEMENT
    // ============================================
    {
      id: 'underpinning',
      title: 'Underpinning – Rebar & Concrete Placement',
      icon: 'construct',
      iconType: 'ion',
      fields: [
        {
          id: 'underpinningItems',
          type: 'repeatableGroup',
          label: 'Underpinning Items',
          description: 'Add underpinning rebar and concrete placement records',
          addButtonText: 'ADD MORE',
          minItems: 1,
          maxItems: 10,
          fieldTemplate: [
            {
              id: 'tagUnderpinning',
              type: 'text',
              label: 'Tag underpinning',
              placeholder: 'eg. 1B or A',
              required: false,
            },
            {
              id: 'verticalReinforcement',
              type: 'text',
              label: 'Vertical reinforcement',
              placeholder: '#6 (0.75") @ [__] O.C.I.F. & O.F.',
              required: false,
            },
            {
              id: 'verticalReinforcement_photo',
              type: 'photo',
              label: 'Vertical Reinforcement Photo',
              description: 'Document vertical reinforcement placement and spacing',
            },
            {
              id: 'horizontalReinforcement',
              type: 'text',
              label: 'Horizontal reinforcement',
              placeholder: '#6 (0.75") @ [__] O.C.I.F. & O.F.',
              required: false,
            },
            {
              id: 'horizontalReinforcement_photo',
              type: 'photo',
              label: 'Horizontal Reinforcement Photo',
              description: 'Document horizontal reinforcement layout',
            },
            {
              id: 'lapSpliceLength',
              type: 'text',
              label: 'Lap splice length',
              placeholder: 'required [__]; provided [__]',
              required: false,
            },
            {
              id: 'lapSpliceLength_photo',
              type: 'photo',
              label: 'Lap Splice Photo',
              description: 'Show lap splice length verification',
            },
            {
              id: 'additionalRebar',
              type: 'text',
              label: 'Additional rebar verification photo',
              placeholder: '"#n rebar – verified"',
              required: false,
            },
            {
              id: 'additionalRebar_photo',
              type: 'photo',
              label: 'Additional Rebar Photo',
              description: 'Close-up of any additional rebar verification',
            },
            {
              id: 'shearKey',
              type: 'text',
              label: 'Shear key',
              placeholder: 'Styrofoam 4"×8" at base',
              required: false,
            },
            {
              id: 'shearKey_photo',
              type: 'photo',
              label: 'Shear Key Photo',
              description: 'Document shear key installation',
            },
            {
              id: 'underpinDimensions',
              type: 'text',
              label: 'Underpin dimensions',
              placeholder: 'depth [__]; width [__]; height [__]',
              required: false,
            },
            {
              id: 'underpinDimensions_photo',
              type: 'photo',
              label: 'Underpin Dimensions Photo',
              description: 'Measure and capture underpin dimensions',
            },
            {
              id: 'concreteCover',
              type: 'text',
              label: 'Concrete cover',
              placeholder: 'bottom [__]; lateral [__]',
              required: false,
            },
            {
              id: 'concreteCover_photo',
              type: 'photo',
              label: 'Concrete Cover Photo',
              description: 'Verify concrete cover measurements',
            },
            {
              id: 'concreteConsolidation',
              type: 'text',
              label: 'Concrete consolidation',
              placeholder: 'internal vibrator used (Y/N)',
              required: false,
            },
            {
              id: 'concreteConsolidation_photo',
              type: 'photo',
              label: 'Concrete Consolidation Photo',
              description: 'Document concrete consolidation process',
            }
          ]
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.underpinningItems && Array.isArray(data.underpinningItems)) {
          data.underpinningItems.forEach((item, index) => {
            if (!item || Object.keys(item).length === 0) return;
            
            if (item.tagUnderpinning) {
              narrative += `Underpinning– Rebar & Concrete Placement ${item.tagUnderpinning}. `;
            }
            
            const reinforcementInfo = [];
            if (item.verticalReinforcement) {
              reinforcementInfo.push(`Vertical reinforcement: #6 (0.75") @ ${item.verticalReinforcement} O.C.I.F. & O.F.`);
            }
            if (item.horizontalReinforcement) {
              reinforcementInfo.push(`Horizontal reinforcement: #6 (0.75") @ ${item.horizontalReinforcement} O.C.I.F. & O.F.`);
            }
            
            if (reinforcementInfo.length > 0) {
              narrative += `${reinforcementInfo.join(', ')}. `;
            }
            
            if (item.lapSpliceLength) {
              narrative += `Lap splice length: ${item.lapSpliceLength}. `;
            }
            
            if (item.additionalRebar) {
              narrative += `Additional rebar: ${item.additionalRebar} – verified. `;
            }
            
            if (item.shearKey) {
              narrative += `Shear key: ${item.shearKey}. `;
            }
            
            if (item.underpinDimensions) {
              narrative += `Underpin dimensions: ${item.underpinDimensions}. `;
            }
            
            if (item.concreteCover) {
              narrative += `Concrete cover: ${item.concreteCover}. `;
            }
            
            if (item.concreteConsolidation) {
              narrative += `Concrete consolidation: internal vibrator used ${item.concreteConsolidation}. `;
            }
            
            narrative += '\n\n';
          });
        }

        return narrative.trim();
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
          placeholder: '5000 psi normal weight',
        },
        {
          id: 'concreteMix_photo',
          type: 'photo',
          label: 'MT_1 - Concrete Mix Verification',
          description: 'Document concrete mix specifications and delivery',
        },
        {
          id: 'slumpTest',
          type: 'text',
          label: 'Slump test',
          placeholder: 'recorded – within spec',
        },
        {
          id: 'slumpTest_photo',
          type: 'photo',
          label: 'MT_2 - Slump Test Result',
          description: 'Capture slump test measurement and results',
        },
        {
          id: 'cylindricalSamples',
          type: 'text',
          label: 'Cylindrical samples',
          placeholder: 'Taken and placed in thermo-curing box',
        },
        {
          id: 'cylindricalSamples_photo',
          type: 'photo',
          label: 'MT_3 - Cylindrical Sample & Curing',
          description: 'Show cylindrical samples taken and curing box placement',
        },
        {
          id: 'concreteTemperature',
          type: 'text',
          label: 'Concrete temperature',
          placeholder: 'Enter temperature °F',
        },
        {
          id: 'concreteTemperature_photo',
          type: 'photo',
          label: 'MT_4 - Concrete Temperature Measurement',
          description: 'Document concrete temperature at placement',
        },
        {
          id: 'fieldSampling',
          type: 'text',
          label: 'Field sampling per ASTM',
          placeholder: 'Results within acceptable values',
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.concreteMix) {
          narrative += `Concrete mix: ${data.concreteMix}. `;
        }
        
        if (data.slumpTest) {
          narrative += `Field testing and sampling performed by a certified lab technician per applicable ASTM standards; test results were within acceptable values. Slump test: ${data.slumpTest}. `;
        }
        
        if (data.cylindricalSamples) {
          narrative += `Cylindrical samples: ${data.cylindricalSamples}. `;
        }
        
        if (data.concreteTemperature) {
          narrative += `Concrete temperature at placement: ${data.concreteTemperature}°F. `;
        }
        
        if (data.fieldSampling) {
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
          id: 'supervisorFooter',
          type: 'text',
          label: 'Supervisor\'s Signature',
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
    // Subgrade photos
    'excavationDepth_photo': 'SG_1',
    'pitBottomCompacted_photo': 'SG_2',
    'soilClassification_photo': 'SG_3',
    'inSituDensity_photo': 'SG_4',
    'moistureContent_photo': 'SG_5',
    'penetrometerReading_photo': 'SG_6',
    
    // Dynamic mapping for repeatable underpinning fields
    'underpinningItems_0_verticalReinforcement_photo': 'UN_4.1',
    'underpinningItems_0_horizontalReinforcement_photo': 'UN_5',
    'underpinningItems_0_lapSpliceLength_photo': 'UN_7',
    'underpinningItems_0_additionalRebar_photo': 'UN_Rfn',
    'underpinningItems_0_shearKey_photo': 'UN_1',
    'underpinningItems_0_underpinDimensions_photo': 'UN_2',
    'underpinningItems_0_concreteCover_photo': 'UN_3',
    'underpinningItems_0_concreteConsolidation_photo': 'UN_6',
    
    // Materials & Testing photos
    'concreteMix_photo': 'MT_1',
    'slumpTest_photo': 'MT_2',
    'cylindricalSamples_photo': 'MT_3',
    'concreteTemperature_photo': 'MT_4'
  }
};