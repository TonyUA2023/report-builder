// config/inspections/staircasesConfig.ts

import { InspectionConfig } from './types';

export const staircasesConfig: InspectionConfig = {
  id: 'staircases',
  title: 'Staircases (Cast-in-Place) Inspection',
  subtitle: 'Special Inspection - Reinforced Concrete Placement',
  defaultInspectionItem: 'Staircases (Cast-in-Place)',
  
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
          placeholder: 'Formwork, reinforcement, embeds, concrete placement, finishing & curing of stair flights & landings',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Staircases ST-1 through ST-3; Landings L-1 & L-2',
          required: false
        },
        {
          id: 'drawingsVerified',
          type: 'text',
          label: 'Drawings verified',
          placeholder: 'FO-113.00 (Stair Layout); FO-213.00 (Rebar & Embed Details)',
          required: false
        },
        {
          id: 'drawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'shopDrawingsSubmittals',
          type: 'text',
          label: 'Shop drawings & submittals',
          placeholder: 'ST-Sub001 (Formwork); ST-Sub002 (Rebar & Inserts); ST-Sub003 (Embeds)',
          required: false
        },
        {
          id: 'shopDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'codesStandardsReferenced',
          type: 'text',
          label: 'Codes & standards referenced',
          placeholder: 'ACI 318; ASTM A615; ASTM C94; ACI 302.1R',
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
        
        if (data.drawingsVerified) {
          narrative += `Drawings verified: ${data.drawingsVerified}`;
          if (data.drawingsApprovedDate) {
            narrative += ` approved on ${data.drawingsApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.shopDrawingsSubmittals) {
          narrative += `Shop drawings & submittals: ${data.shopDrawingsSubmittals}`;
          if (data.shopDrawingsApprovedDate) {
            narrative += ` approved on ${data.shopDrawingsApprovedDate}`;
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
    // SECTION 3: WORK DETAILS & SPECS
    // ============================================
    {
      id: 'workDetails',
      title: 'Work Details & Specs',
      icon: 'construct',
      iconType: 'ion',
      fields: [
        {
          id: 'stairConfiguration',
          type: 'text',
          label: 'Stair configuration',
          placeholder: '12 risers @ 7"; tread 11"; width 4\'-0"; 2 flights & landing',
          required: false
        },
        {
          id: 'stairConfiguration_photo',
          type: 'photo',
          label: 'ST_1 - Staircase ST-1 overall & flight layout',
          description: 'Document staircase overall configuration and flight layout'
        },
        {
          id: 'formworkShoring',
          type: 'text',
          label: 'Formwork & shoring',
          placeholder: 'Plywood-faced stringers; chamfered nosing; wales 3×8×½" @ 24" O.C.',
          required: false
        },
        {
          id: 'formworkShoring_photo',
          type: 'photo',
          label: 'ST_2 - Stringer formwork & shoring detail',
          description: 'Document formwork stringers and shoring configuration'
        },
        {
          id: 'riserTreadDimensions',
          type: 'text',
          label: 'Riser & tread dimensions',
          placeholder: 'Riser 6½" - 7"; tread 10½" - 11½"; nosing chamfer ¼" × ¼"',
          required: false
        },
        {
          id: 'riserTreadDimensions_photo',
          type: 'photo',
          label: 'ST_3 - Step riser & tread dimension check',
          description: 'Document riser and tread dimension verification and nosing chamfer'
        },
        {
          id: 'riserRunReinforcement',
          type: 'text',
          label: 'Riser run reinforcement',
          placeholder: '#4 bars @ 8" O.C. continuous in riser; #5 bars @ 12" O.C. in tread',
          required: false
        },
        {
          id: 'riserRunReinforcement_photo',
          type: 'photo',
          label: 'ST_4 - Riser and tread reinforcement layout',
          description: 'Document riser and tread reinforcement placement and spacing'
        },
        {
          id: 'landingReinforcement',
          type: 'text',
          label: 'Landing reinforcement',
          placeholder: '6×6-W2.9×W2.9 welded wire mesh; cover 1½"',
          required: false
        },
        {
          id: 'landingReinforcement_photo',
          type: 'photo',
          label: 'ST_5 - Landing mesh & cover verification',
          description: 'Document landing welded wire mesh and cover verification'
        },
        {
          id: 'rebarSpliceDevelopment',
          type: 'text',
          label: 'Rebar splice & development',
          placeholder: '40 bar-diameter overlap per FO-213.00',
          required: false
        },
        {
          id: 'rebarSpliceDevelopment_photo',
          type: 'photo',
          label: 'ST_6 - Rebar splice & lap detail',
          description: 'Document rebar splice and development length verification'
        },
        {
          id: 'embedPlatesHandrailSleeves',
          type: 'text',
          label: 'Embed plates & handrail sleeves',
          placeholder: '4"×4"×½" plate embeds; 1¼" pipe sleeve every 8\' O.C.',
          required: false
        },
        {
          id: 'embedPlatesHandrailSleeves_photo',
          type: 'photo',
          label: 'ST_7 - Embed plate & handrail sleeve positioning',
          description: 'Document embed plate and handrail sleeve positions'
        },
        {
          id: 'concreteMixSlump',
          type: 'text',
          label: 'Concrete mix & slump',
          placeholder: '4,000 psi; Slump 3" ± 1"',
          required: false
        },
        {
          id: 'concreteMixSlump_photo',
          type: 'photo',
          label: 'ST_8 - Concrete mix & slump ticket',
          description: 'Document concrete mix and slump test results'
        },
        {
          id: 'placementConsolidation',
          type: 'text',
          label: 'Placement & consolidation',
          placeholder: 'Pump-placed; vibrator in risers & landings every 2 ft',
          required: false
        },
        {
          id: 'placementConsolidation_photo',
          type: 'photo',
          label: 'ST_9 - Vibrator use in risers & landings',
          description: 'Document concrete placement and vibrator use in risers and landings'
        },
        {
          id: 'surfaceFinishNosing',
          type: 'text',
          label: 'Surface finish & nosing',
          placeholder: 'Coarse broom finish; nosing edge rounded per ACI',
          required: false
        },
        {
          id: 'surfaceFinishNosing_photo',
          type: 'photo',
          label: 'ST_10 - Broom finish & nosing edge detail',
          description: 'Document surface finish and nosing edge detail per ACI standards'
        },
        {
          id: 'curingMethod',
          type: 'text',
          label: 'Curing method',
          placeholder: 'Wet burlap & mist; maintain for 7 days',
          required: false
        },
        {
          id: 'curingMethod_photo',
          type: 'photo',
          label: 'ST_11 - Curing setup (burlap & mist)',
          description: 'Document curing method setup and coverage'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.stairConfiguration) {
          narrative += `Stair configuration: ${data.stairConfiguration}. `;
        }
        
        if (data.formworkShoring) {
          narrative += `Formwork & shoring: ${data.formworkShoring}. `;
        }
        
        if (data.riserTreadDimensions) {
          narrative += `Riser & tread dimensions: ${data.riserTreadDimensions}. `;
        }
        
        if (data.riserRunReinforcement) {
          narrative += `Riser run reinforcement: ${data.riserRunReinforcement}. `;
        }
        
        if (data.landingReinforcement) {
          narrative += `Landing reinforcement: ${data.landingReinforcement}. `;
        }
        
        if (data.rebarSpliceDevelopment) {
          narrative += `Rebar splice & development: ${data.rebarSpliceDevelopment}. `;
        }
        
        if (data.embedPlatesHandrailSleeves) {
          narrative += `Embed plates & handrail sleeves: ${data.embedPlatesHandrailSleeves}. `;
        }
        
        if (data.concreteMixSlump) {
          narrative += `Concrete mix & slump: ${data.concreteMixSlump}. `;
        }
        
        if (data.placementConsolidation) {
          narrative += `Placement & consolidation: ${data.placementConsolidation}. `;
        }
        
        if (data.surfaceFinishNosing) {
          narrative += `Surface finish & nosing: ${data.surfaceFinishNosing}. `;
        }
        
        if (data.curingMethod) {
          narrative += `Curing method: ${data.curingMethod}.`;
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
          id: 'concreteDeliveryTicket',
          type: 'text',
          label: 'Concrete delivery ticket',
          placeholder: 'Truck #11; Mix ID ST-4K; 4,000 psi',
          required: false
        },
        {
          id: 'concreteDeliveryTicket_photo',
          type: 'photo',
          label: 'ST_M1 - Concrete delivery & slump record',
          description: 'Document concrete delivery ticket and mix information'
        },
        {
          id: 'slumpTemperatureTest',
          type: 'text',
          label: 'Slump & temperature test',
          placeholder: 'Slump 3"; Temp 65°F',
          required: false
        },
        {
          id: 'slumpTemperatureTest_photo',
          type: 'photo',
          label: 'ST_M2 - Slump & temperature test documentation',
          description: 'Document slump and temperature test measurements'
        },
        {
          id: 'rebarMillCertificates',
          type: 'text',
          label: 'Rebar mill certificates',
          placeholder: 'Cert #RB-9345; Grade 60',
          required: false
        },
        {
          id: 'rebarMillCertificates_photo',
          type: 'photo',
          label: 'ST_M3 - Rebar certificate sample',
          description: 'Document rebar mill certificate and grade verification'
        },
        {
          id: 'barBendTensileTest',
          type: 'text',
          label: 'Bar bend & tensile test',
          placeholder: '6° hook; tensile > 60 ksi',
          required: false
        },
        {
          id: 'barBendTensileTest_photo',
          type: 'photo',
          label: 'ST_M4 - Bar bend & tensile test report',
          description: 'Document bar bend and tensile test results'
        },
        {
          id: 'embedPlateDimensionWeldVerification',
          type: 'text',
          label: 'Embed plate dimension & weld verification',
          placeholder: 'Plate 4"×4"×½"; fillet weld per WPS-E8',
          required: false
        },
        {
          id: 'embedPlateDimensionWeldVerification_photo',
          type: 'photo',
          label: 'ST_M5 - Embed plate weld WPS documentation',
          description: 'Document embed plate dimension and weld verification'
        },
        {
          id: 'formworkPlumbLevelVerification',
          type: 'text',
          label: 'Formwork plumb & level verification',
          placeholder: 'Plumb ≤ 1/8" over 10 ft; level ≤ 1/8"',
          required: false
        },
        {
          id: 'formworkPlumbLevelVerification_photo',
          type: 'photo',
          label: 'ST_M6 - Formwork plumb & level report',
          description: 'Document formwork plumb and level verification measurements'
        },
        {
          id: 'riserTreadGaugeCheck',
          type: 'text',
          label: 'Riser & tread gauge check',
          placeholder: 'Random check of 3 risers/treads per flight',
          required: false
        },
        {
          id: 'riserTreadGaugeCheck_photo',
          type: 'photo',
          label: 'ST_M7 - Riser/tread gauge verification',
          description: 'Document riser and tread gauge verification measurements'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.concreteDeliveryTicket || data.slumpTemperatureTest) {
          narrative += 'Field testing and quality control performed per applicable standards. ';
          
          if (data.concreteDeliveryTicket) {
            narrative += `Concrete delivery: ${data.concreteDeliveryTicket}. `;
          }
          
          if (data.slumpTemperatureTest) {
            narrative += `Slump & temperature test: ${data.slumpTemperatureTest}. `;
          }
        }
        
        if (data.rebarMillCertificates) {
          narrative += `Rebar mill certificates: ${data.rebarMillCertificates}. `;
        }
        
        if (data.barBendTensileTest) {
          narrative += `Bar bend & tensile test: ${data.barBendTensileTest}. `;
        }
        
        if (data.embedPlateDimensionWeldVerification) {
          narrative += `Embed plate dimension & weld verification: ${data.embedPlateDimensionWeldVerification}. `;
        }
        
        if (data.formworkPlumbLevelVerification) {
          narrative += `Formwork plumb & level verification: ${data.formworkPlumbLevelVerification}. `;
        }
        
        if (data.riserTreadGaugeCheck) {
          narrative += `Riser & tread gauge check: ${data.riserTreadGaugeCheck}.`;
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
          placeholder: 'Inspector Name',
          required: false
        }
      ],
    }
  ],

  // ============================================
  // PHOTO MAPPINGS FOR PDF
  // ============================================
  photoMappings: {
    // Work Details & Specs photos
    'stairConfiguration_photo': 'ST_1',
    'formworkShoring_photo': 'ST_2',
    'riserTreadDimensions_photo': 'ST_3',
    'riserRunReinforcement_photo': 'ST_4',
    'landingReinforcement_photo': 'ST_5',
    'rebarSpliceDevelopment_photo': 'ST_6',
    'embedPlatesHandrailSleeves_photo': 'ST_7',
    'concreteMixSlump_photo': 'ST_8',
    'placementConsolidation_photo': 'ST_9',
    'surfaceFinishNosing_photo': 'ST_10',
    'curingMethod_photo': 'ST_11',
    
    // Materials & Testing photos
    'concreteDeliveryTicket_photo': 'ST_M1',
    'slumpTemperatureTest_photo': 'ST_M2',
    'rebarMillCertificates_photo': 'ST_M3',
    'barBendTensileTest_photo': 'ST_M4',
    'embedPlateDimensionWeldVerification_photo': 'ST_M5',
    'formworkPlumbLevelVerification_photo': 'ST_M6',
    'riserTreadGaugeCheck_photo': 'ST_M7'
  }
};