import { InspectionConfig } from './types';

// Complete configuration for Pile & Grouting - CORRECTED VERSION
export const pileGroutingConfig: InspectionConfig = {
  id: 'pile-grouting',
  title: 'Pile and Grouting Inspection',
  subtitle: 'Complete all fields for inspection report',
  defaultInspectionItem: 'Secant Piles; Lagging; Sheeting',
  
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
    // SECTION 2: SCOPE & REFERENCES (Unchanged)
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
          placeholder: 'Secant pile drilling; lagging & sheeting installation',
          required: false
        },
        {
          id: 'inSection',
          type: 'text',
          label: 'In Section/Area',
          placeholder: 'Section / Area – e.g. NE Wall Excavation',
          required: false
        },
        {
          id: 'geotechDrawings',
          type: 'text',
          label: 'Geotech drawings verified',
          placeholder: 'G-101.00'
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
          placeholder: 'SOE-201.00, SOE-202.00',
          helperText: 'Separate multiple references with commas'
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
          placeholder: 'TR5P (Piles); TR5S (Sheeting)'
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
          narrative += `Inspection performed for ${data.inspectionPerformedFor}`;
          if (data.inSection) {
            narrative += ` in ${data.inSection}`;
          }
          narrative += '.';
        }
        
        if (data.geotechDrawings) {
          narrative += ` Geotechnical drawing ${data.geotechDrawings} was verified`;
          if (data.geotechApprovedDate) {
            narrative += ` and approved on ${data.geotechApprovedDate}`;
          }
          narrative += '.';
        }
        
        if (data.structuralDrawings) {
          narrative += ` Structural drawings referenced include ${data.structuralDrawings}`;
          if (data.structuralApprovedDate) {
            narrative += `, approved on ${data.structuralApprovedDate}`;
          }
          narrative += '.';
        }
        
        if (data.trFiling) {
          narrative += ` TR filing confirmed under ${data.trFiling}.`;
        }
        
        return narrative.trim();
      }
    },

    // ============================================
    // SECTION 3: SECANT PILES INSTALLATION (CORRECTED)
    // ============================================
    {
      id: 'secantPiles',
      title: 'Secant Piles Installation',
      icon: 'construct',
      iconType: 'ion',
      isConditional: true,
      initiallyEnabled: false,
      enableWarning: 'Do you want to enable the Secant Piles section to record data?',
      disableWarning: 'There is data in this section. Are you sure you want to disable it? The data will be saved but will not be included in the final report.',
      
      fields: [
        {
          id: 'pileType',
          type: 'dropdown',
          label: 'Pile Type',
          options: ['Permanent', 'Temporary'],
          required: false,
        },
        {
          id: 'pileType_photo',
          type: 'photo',
          label: 'Pile General View',  // CORRECTED: Based on handwritten note
          description: 'Document the pile type installation (permanent/temporary)',
        },
        {
          id: 'pileDiameter',
          type: 'text',
          label: 'Pile Diameter (in)',
          placeholder: 'Enter diameter',
        },
        {
          id: 'pileDiameter_photo',
          type: 'photo',
          label: 'Pile Diameter Photo',
          description: 'Measure and capture the pile diameter',
        },
        {
          id: 'overcutDiameter',
          type: 'text',
          label: 'Overcut Diameter (in)',
          placeholder: 'Enter overcut diameter',
        },
        {
          id: 'overcutDiameter_photo',
          type: 'photo',
          label: 'Overcut Diameter Photo',
          description: 'Document the overcut diameter measurement',
        },
        {
          id: 'centerSpacing',
          type: 'text',
          label: 'Center to Center Spacing (ft)',
          placeholder: 'Enter spacing',
        },
        {
          id: 'centerSpacing_photo',
          type: 'photo',
          label: 'Center Spacing Photo',
          description: 'Show center-to-center spacing between piles',
        },
        // Drilling Depths - Sections A-F
        {
          id: 'drillingDepthSectionA',
          type: 'text',
          label: 'Drilling Depth Section A (ft)',
          placeholder: 'Enter depth',
        },
        {
          id: 'drillingDepthSectionA_photo',
          type: 'photo',
          label: 'Section A Depth Photo',
          description: 'Document drilling depth for Section A',
        },
        {
          id: 'drillingDepthSectionB',
          type: 'text',
          label: 'Drilling Depth Section B (ft)',
          placeholder: 'Enter depth',
        },
        {
          id: 'drillingDepthSectionB_photo',
          type: 'photo',
          label: 'Section B Depth Photo',
          description: 'Document drilling depth for Section B',
        },
        {
          id: 'drillingDepthSectionC',
          type: 'text',
          label: 'Drilling Depth Section C (ft)',
          placeholder: 'Enter depth',
        },
        {
          id: 'drillingDepthSectionC_photo',
          type: 'photo',
          label: 'Section C Depth Photo',
          description: 'Document drilling depth for Section C',
        },
        {
          id: 'drillingDepthSectionD',
          type: 'text',
          label: 'Drilling Depth Section D (ft)',
          placeholder: 'Enter depth',
        },
        {
          id: 'drillingDepthSectionD_photo',
          type: 'photo',
          label: 'Section D Depth Photo',
          description: 'Document drilling depth for Section D',
        },
        {
          id: 'drillingDepthSectionE',
          type: 'text',
          label: 'Drilling Depth Section E (ft)',
          placeholder: 'Enter depth',
        },
        {
          id: 'drillingDepthSectionE_photo',
          type: 'photo',
          label: 'Section E Depth Photo',
          description: 'Document drilling depth for Section E',
        },
        {
          id: 'drillingDepthSectionF',
          type: 'text',
          label: 'Drilling Depth Section F (ft)',
          placeholder: 'Enter depth',
        },
        {
          id: 'drillingDepthSectionF_photo',
          type: 'photo',
          label: 'Section F Depth Photo',
          description: 'Document drilling depth for Section F',
        },
        {
          id: 'drillingMethod',
          type: 'dropdown',
          label: 'Drilling Method',
          options: ['Dry', 'Slurry'],
          required: false,
        },
        {
          id: 'drillingMethod_photo',
          type: 'photo',
          label: 'Drilling Method Photo',
          description: 'Capture the drilling method being used',
        },
        {
          id: 'slurryType',
          type: 'text',
          label: 'Slurry Type Observed',
          placeholder: 'e.g. Bentonite',
          dependencies: [{
            field: 'drillingMethod',
            value: 'Slurry',
            action: 'show'
          }]
        },
        {
          id: 'slurryType_photo',
          type: 'photo',
          label: 'Slurry Type Photo',
          description: 'Document the slurry type and condition',
          dependencies: [{
            field: 'drillingMethod',
            value: 'Slurry',
            action: 'show'
          }]
        },
        {
          id: 'reinforcementCage',
          type: 'checkbox',
          label: 'Reinforcement Cage Installed?',
        },
        {
          id: 'reinforcementCage_photo',
          type: 'photo',
          label: 'Reinforcement Cage Photo',
          description: 'Show reinforcement cage placement',
          dependencies: [{
            field: 'reinforcementCage',
            value: true,
            action: 'show'
          }]
        },
        {
          id: 'reinforcementDetails',
          type: 'text',
          label: 'Reinforcement Details',
          placeholder: 'e.g. #8 grade 80',
          dependencies: [{
            field: 'reinforcementCage',
            value: true,
            action: 'show'
          }]
        },
        {
          id: 'groutMaterial',
          type: 'text',
          label: 'Grout Material',
          placeholder: 'Cement / Bentonite mix',
        },
        {
          id: 'groutMaterial_photo',
          type: 'photo',
          label: 'Grout Material Photo',
          description: 'Capture grout material being used',
        },
        {
          id: 'groutPressure',
          type: 'text',
          label: 'Grout Pressure (psi)',
          placeholder: 'Enter pressure',
        },
        {
          id: 'groutPressure_photo',
          type: 'photo',
          label: 'Grout Pressure Photo',
          description: 'Document grout pressure readings',
        },
        {
          id: 'verticalAlignment',
          type: 'text',
          label: 'Vertical Alignment Tolerance (in)',
          placeholder: 'Enter tolerance',
        },
        {
          id: 'verticalAlignment_photo',
          type: 'photo',
          label: 'Vertical Alignment Photo',
          description: 'Show vertical alignment check',
        },
        {
          id: 'temporaryCasing',
          type: 'checkbox',
          label: 'Temporary Casing Used?',
        },
        {
          id: 'temporaryCasing_photo',
          type: 'photo',
          label: 'Temporary Casing Photo',
          description: 'Document temporary casing status',
        }
      ],
      narrativeTemplate: (data) => {
        if (!data.section_secantPiles_enabled) {
          return '';
        }

        let narrative = '';
        if (data.pileType) {
          narrative += `Pile installation observed with pile type designated as [${data.pileType}].\n`;
        }
        if (data.pileDiameter) {
          narrative += `Pile diameter measured at [${data.pileDiameter}] inches\n`;
        }
        if (data.overcutDiameter) {
          narrative += `Diameter of [${data.overcutDiameter}] inches.\n`;
        }
        if (data.centerSpacing) {
          narrative += `Center-to-center spacing of [${data.centerSpacing}] feet.\n`;
        }
        const drillingDepths = [];
        if (data.drillingDepthSectionA) drillingDepths.push(`zone [A]: [${data.drillingDepthSectionA}] feet`);
        if (data.drillingDepthSectionB) drillingDepths.push(`zone [B]: [${data.drillingDepthSectionB}] feet`);
        if (data.drillingDepthSectionC) drillingDepths.push(`zone [C]: [${data.drillingDepthSectionC}] feet`);
        if (data.drillingDepthSectionD) drillingDepths.push(`zone [D]: [${data.drillingDepthSectionD}] feet`);
        if (data.drillingDepthSectionE) drillingDepths.push(`zone [E]: [${data.drillingDepthSectionE}] feet`);
        if (data.drillingDepthSectionF) drillingDepths.push(`zone [F]: [${data.drillingDepthSectionF}] feet`);
        
        if (drillingDepths.length > 0) {
          narrative += `- Drilling depth recorded at:\n`;
          drillingDepths.forEach(depth => {
            narrative += `${depth},\n`;
          });
        }
        if (data.drillingMethod) {
          narrative += `using [${data.drillingMethod}] method.\n`;
        }
        if (data.reinforcementCage) {
          narrative += `Reinforcement cage installed:\n`;
          if (data.reinforcementDetails) {
            narrative += `[Y/N]: [${data.reinforcementDetails}] inches.\n`;
          }
        }
        if (data.temporaryCasing) {
          narrative += `Temporary casing used: [Y/N].\n`;
        }
        if (data.drillingMethod === 'Slurry' && data.slurryType) {
          narrative += `Slurry type observed: [${data.slurryType}].\n`;
        }
        return narrative.trim();
      }
    },
    
    // ============================================
    // SECTION 4: LAGGING INSTALLATION (CORRECTED WITH NEW FIELDS)
    // ============================================
    {
      id: 'lagging',
      title: 'Lagging Installation',
      icon: 'layers',
      iconType: 'ion',
      isConditional: true,
      initiallyEnabled: false,
      fields: [
        {
          id: 'laggingMaterial',
          type: 'dropdown',
          label: 'Lagging Material',
          options: ['Timber', 'Steel', 'Composite'],
          required: false,
        },
        {
          id: 'laggingMaterial_photo',
          type: 'photo',
          label: 'Lagging General View',
          description: 'Document the lagging material type (timber/steel/composite)',
        },
        // NEW DIMENSION FIELDS - REPLACED SINGLE LAGGING DIMENSION
        {
          id: 'widthDimension',
          type: 'text',
          label: 'Width Dimension (in)',
          placeholder: 'Enter width',
        },
        {
          id: 'widthDimension_photo',
          type: 'photo',
          label: 'Width Dimension Photo',
          description: 'Measure and capture lagging width',
        },
        {
          id: 'thickDimension',
          type: 'text',
          label: 'Thick Dimension (in)',
          placeholder: 'Enter thickness',
        },
        {
          id: 'thickDimension_photo',
          type: 'photo',
          label: 'Thick Dimension Photo',
          description: 'Measure and capture lagging thickness',
        },
        {
          id: 'totalHeight',
          type: 'text',
          label: 'Total Height (ft & in)',
          placeholder: 'Enter height (e.g., 8ft 6in)',
        },
        {
          id: 'totalHeight_photo',
          type: 'photo',
          label: 'Total Height Photo',
          description: 'Measure and capture total height',
        },
        {
          id: 'spaceBetweenPiles',
          type: 'text',
          label: 'Space Between Piles (ft & in)',
          placeholder: 'Enter spacing (e.g., 4ft 2in)',
        },
        {
          id: 'spaceBetweenPiles_photo',
          type: 'photo',
          label: 'Space Between Piles Photo',
          description: 'Measure space between piles',
        },
        // CORRECTED FIELD LABEL
        {
          id: 'verticalSpacing',
          type: 'text',
          label: 'Space between timber lagging boards',  // CORRECTED: Removed duplicate "between"
          placeholder: 'Enter spacing',
        },
        {
          id: 'verticalSpacing_photo',
          type: 'photo',
          label: 'Space between timber lagging boards Photo',  // CORRECTED: Label consistency
          description: 'Show vertical spacing between lagging members',
        },
        {
          id: 'horizontalOverlap',
          type: 'text',
          label: 'Horizontal Overlap (in)',
          placeholder: 'Enter overlap',
        },
        {
          id: 'horizontalOverlap_photo',
          type: 'photo',
          label: 'Horizontal Overlap Photo',
          description: 'Document horizontal overlap of lagging pieces',
        },
        {
          id: 'walerSpacing',
          type: 'text',
          label: 'Waler Spacing (ft)',
          placeholder: 'Enter spacing',
        },
        {
          id: 'walerSpacing_photo',
          type: 'photo',
          label: 'Waler Spacing Photo',
          description: 'Capture waler spacing measurements',
        },
        {
          id: 'connectionToPiles',
          type: 'dropdown',
          label: 'Connection to Piles',
          options: ['Bolted', 'Clamped'],
          required: false,
        },
        {
          id: 'connectionToPiles_photo',
          type: 'photo',
          label: 'Connection Method Photo',
          description: 'Show connection method to piles (bolted/clamped)',
        },
        {
          id: 'drainageWeepHoles',
          type: 'checkbox',
          label: 'Drainage Weep Holes Installed?',
        },
        {
          id: 'drainageWeepHoles_photo',
          type: 'photo',
          label: 'Drainage Weep Holes Photo',
          description: 'Document drainage weep holes installation',
        }
      ],
      narrativeTemplate: (data) => {
        if (!data.section_lagging_enabled) {
          return '';
        }

        let narrative = '';
        
        if (data.laggingMaterial) {
          narrative += `Lagging installation observed with material identified as [${data.laggingMaterial}];\n`;
        }
        
        // Updated to handle new dimension fields
        const dimensions = [];
        if (data.widthDimension) dimensions.push(`width: ${data.widthDimension} inches`);
        if (data.thickDimension) dimensions.push(`thickness: ${data.thickDimension} inches`);
        if (data.totalHeight) dimensions.push(`total height: ${data.totalHeight}`);
        
        if (dimensions.length > 0) {
          narrative += `lagging timber dimensions recorded as ${dimensions.join(', ')}.\n`;
        }
        
        if (data.spaceBetweenPiles) {
          narrative += `Space between piles measured at ${data.spaceBetweenPiles}.\n`;
        }
        
        if (data.verticalSpacing) {
          narrative += `Vertical spacing between lagging members was [${data.verticalSpacing}] inches,\n`;
        }
        
        if (data.horizontalOverlap) {
          narrative += `with horizontal overlap of [${data.horizontalOverlap}] inches.\n`;
        }
        
        if (data.walerSpacing) {
          narrative += `Waler spacing documented at [${data.walerSpacing}] feet.\n`;
        }
        
        const connectionAndDrainage = [];
        if (data.connectionToPiles) {
          connectionAndDrainage.push(`Connection to piles utilized [${data.connectionToPiles}] methods`);
        }
        if (data.drainageWeepHoles) {
          connectionAndDrainage.push(`and drainage weep holes installation status was marked as [Y / N]`);
        }
        
        if (connectionAndDrainage.length > 0) {
          narrative += `${connectionAndDrainage.join(', ')}.`;
        }

        return narrative.trim();
      }
    },
    
    // ============================================
    // SECTION 5: SHEETING INSTALLATION (CORRECTED)
    // ============================================
    {
      id: 'sheeting',
      title: 'Sheeting Installation',
      icon: 'grid',
      iconType: 'ion',
      isConditional: true,
      initiallyEnabled: false,
      fields: [
        {
          id: 'sheetPileType',
          type: 'dropdown',
          label: 'Sheet Pile Type',
          options: ['Z-pile', 'U-pile', 'Flat-sheet'],
          required: false,
        },
        {
          id: 'sheetPileType_photo',
          type: 'photo',
          label: 'Sheet Pile General View',  // CORRECTED: Based on handwritten note
          description: 'Document the sheet pile type (Z/U/Flat sections)',
        },
        {
          id: 'sectionLength',
          type: 'text',
          label: 'Section Length (ft)',
          placeholder: 'Enter length',
        },
        {
          id: 'sectionLength_photo',
          type: 'photo',
          label: 'Section Length Photo',
          description: 'Measure and capture section length',
        },
        {
          id: 'penetrationDepth',
          type: 'text',
          label: 'Penetration Depth (ft)',
          placeholder: 'Enter depth',
        },
        {
          id: 'penetrationDepth_photo',
          type: 'photo',
          label: 'Penetration Depth Photo',
          description: 'Document penetration depth measurement',
        },
        {
          id: 'drivingMethod',
          type: 'dropdown',
          label: 'Driving Method',
          options: ['Vibratory', 'Impact'],
          required: false,
        },
        {
          id: 'drivingMethod_photo',
          type: 'photo',
          label: 'Driving Method Photo',
          description: 'Show driving method being used (vibratory/impact)',
        },
        {
          id: 'drivingResistance',
          type: 'text',
          label: 'Driving Resistance (blows/ft)',
          placeholder: 'Enter resistance',
        },
        {
          id: 'drivingResistance_photo',
          type: 'photo',
          label: 'Driving Resistance Photo',
          description: 'Document driving resistance measurements',
        },
        {
          id: 'interlockCondition',
          type: 'dropdown',
          label: 'Interlock Condition',
          options: ['Good', 'Damaged'],
          required: false,
        },
        {
          id: 'interlockCondition_photo',
          type: 'photo',
          label: 'Interlock Condition Photo',
          description: 'Capture interlock condition (good/damaged)',
        },
        {
          id: 'alignmentPlumbness',
          type: 'text',
          label: 'Alignment & Plumbness (in)',
          placeholder: 'Enter tolerance',
        },
        {
          id: 'alignmentPlumbness_photo',
          type: 'photo',
          label: 'Alignment & Plumbness Photo',
          description: 'Show alignment and plumbness check',
        },
        {
          id: 'backfillObserved',
          type: 'checkbox',
          label: 'Backfill Observed?',
        },
        {
          id: 'backfillObserved_photo',
          type: 'photo',
          label: 'Backfill Observation Photo',
          description: 'Document backfill observation status',
        }
      ],
      narrativeTemplate: (data) => {
        if (!data.section_sheeting_enabled) {
          return '';
        }

        let narrative = '';
        
        const firstLine = [];
        if (data.sheetPileType) {
          firstLine.push(`Sheet pile installation performed using [${data.sheetPileType}] sections`);
        }
        if (data.sectionLength) {
          firstLine.push(`with section length recorded at [${data.sectionLength}] feet`);
        }
        if (firstLine.length > 0) {
          narrative += `${firstLine.join(', ')} and\n`;
        }
        
        const secondLine = [];
        if (data.penetrationDepth) {
          secondLine.push(`penetration depth at [${data.penetrationDepth}] feet`);
        }
        if (data.drivingMethod) {
          secondLine.push(`Driving method applied: [${data.drivingMethod}]`);
        }
        if (data.drivingResistance) {
          secondLine.push(`with driving resistance measured at [${data.drivingResistance}]`);
        }
        if (secondLine.length > 0) {
          narrative += `${secondLine.join('. ')}.\n`;
        }
        
        const thirdLine = [];
        if (data.interlockCondition) {
          thirdLine.push(`blows per foot. Interlock condition was noted as [${data.interlockCondition}]`);
        }
        if (data.alignmentPlumbness) {
          thirdLine.push(`and alignment & plumbness tolerance`);
          narrative += `${thirdLine.join(', ')}\n`;
          narrative += `recorded at [${data.alignmentPlumbness}] inches.`;
        }
        
        if (data.backfillObserved) {
          narrative += ` Backfill installation status: [Y / N].`;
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
          placeholder: '[Name, Signature]',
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
  // PHOTO MAPPINGS FOR PDF (UPDATED WITH NEW FIELDS)
  // ============================================
  photoMappings: {
    'pileType_photo': 'SP_1',
    'pileDiameter_photo': 'SP_2',
    'overcutDiameter_photo': 'SP_3',
    'centerSpacing_photo': 'SP_4',
    'drillingDepthSectionA_photo': 'SP_5.1',
    'drillingDepthSectionB_photo': 'SP_5.2',
    'drillingDepthSectionC_photo': 'SP_5.3',
    'drillingDepthSectionD_photo': 'SP_5.4',
    'drillingDepthSectionE_photo': 'SP_5.5',
    'drillingDepthSectionF_photo': 'SP_5.6',
    'drillingMethod_photo': 'SP_6',
    'slurryType_photo': 'SP_7',
    'reinforcementCage_photo': 'SP_8',
    'groutMaterial_photo': 'SP_9',
    'groutPressure_photo': 'SP_10',
    'verticalAlignment_photo': 'SP_11',
    'temporaryCasing_photo': 'SP_12',
    'laggingMaterial_photo': 'LG_1',
    'widthDimension_photo': 'LG_2.1',  // NEW
    'thickDimension_photo': 'LG_2.2',  // NEW
    'totalHeight_photo': 'LG_2.3',     // NEW
    'spaceBetweenPiles_photo': 'LG_2.4', // NEW
    'verticalSpacing_photo': 'LG_3',
    'horizontalOverlap_photo': 'LG_4',
    'walerSpacing_photo': 'LG_5',
    'connectionToPiles_photo': 'LG_6',
    'drainageWeepHoles_photo': 'LG_7',
    'sheetPileType_photo': 'SC_1',
    'sectionLength_photo': 'SC_2',
    'penetrationDepth_photo': 'SC_3',
    'drivingMethod_photo': 'SC_4',
    'drivingResistance_photo': 'SC_5',
    'interlockCondition_photo': 'SC_6',
    'alignmentPlumbness_photo': 'SC_7',
    'backfillObserved_photo': 'SC_8'
  }
};