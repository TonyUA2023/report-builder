// config/inspections/cantileveredSlabsBeamsConfig.ts

import { InspectionConfig } from './types';

export const cantileveredSlabsBeamsConfig: InspectionConfig = {
  id: 'cantilevered-slabs-beams',
  title: 'Cantilevered Slabs / Beams Inspection',
  subtitle: 'Special Inspection - Reinforced Concrete Placement',
  defaultInspectionItem: 'Cantilevered Slabs / Beams',
  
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
          placeholder: 'Formwork, reinforcement, shear links, embeds, placement & curing of cantilever elements',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Cantilever Slabs CS-1 to CS-4; Cantilever Beams CB-1 to CB-3',
          required: false
        },
        {
          id: 'drawingsVerified',
          type: 'text',
          label: 'Drawings & details verified',
          placeholder: 'FO-115.00 (Cantilever Slabs); FO-216.00 (Cantilever Beams)',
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
          placeholder: 'C-Sub001 (Formwork); C-Sub002 (Rebar); C-Sub003 (Embeds/Sleeves)',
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
          placeholder: 'ACI 318; ASTM A615; ASTM C94; ACI 301',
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
          narrative += `Drawings & details verified: ${data.drawingsVerified}`;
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
          id: 'cantileverGeometryDimensions',
          type: 'text',
          label: 'Cantilever geometry & dimensions',
          placeholder: 'Slab 8" thick; projection 4\'; Beam 12" x 24"; length 6\'',
          required: false
        },
        {
          id: 'cantileverGeometryDimensions_photo',
          type: 'photo',
          label: 'CP_1 - Cantilever geometry & projection detail',
          description: 'Document cantilever geometry and dimension verification'
        },
        {
          id: 'formworkFalsework',
          type: 'text',
          label: 'Formwork & falsework',
          placeholder: 'Plywood-faced; camber per detail; shores @ 48" O.C.',
          required: false
        },
        {
          id: 'formworkFalsework_photo',
          type: 'photo',
          label: 'CP_2 - Formwork & falsework shoring',
          description: 'Document formwork type and falsework configuration'
        },
        {
          id: 'longitudinalReinforcementLayout',
          type: 'text',
          label: 'Longitudinal reinforcement layout',
          placeholder: 'Slab: #5 bars @ 8" O.C. top; Beam: #6 bars @ 12" O.C. bottom',
          required: false
        },
        {
          id: 'longitudinalReinforcementLayout_photo',
          type: 'photo',
          label: 'CP_3 - Longitudinal reinforcement layout',
          description: 'Document longitudinal reinforcement placement and spacing'
        },
        {
          id: 'shearReinforcementLinksStirrups',
          type: 'text',
          label: 'Shear reinforcement (links/stirrups)',
          placeholder: '#4 @ 6" O.C. in slab drop; Beam: #5 @ 8" O.C.',
          required: false
        },
        {
          id: 'shearReinforcementLinksStirrups_photo',
          type: 'photo',
          label: 'CP_4 - Shear links/stirrups installation',
          description: 'Document shear reinforcement links and stirrups installation'
        },
        {
          id: 'controlCrackControlJointInserts',
          type: 'text',
          label: 'Control/crack-control joint inserts',
          placeholder: 'PVC waterstop @ support line; saw-cut @ 12\' O.C.',
          required: false
        },
        {
          id: 'controlCrackControlJointInserts_photo',
          type: 'photo',
          label: 'CP_5 - Control joint insert at support',
          description: 'Document control joint inserts at support lines'
        },
        {
          id: 'embedPlatesSleevesBlockOuts',
          type: 'text',
          label: 'Embed plates, sleeves & block-outs',
          placeholder: '4"x4"x½" plates; 1" PVC sleeves per C-Sub003',
          required: false
        },
        {
          id: 'embedPlatesSleevesBlockOuts_photo',
          type: 'photo',
          label: 'CP_6 - Embed plates & sleeve positioning',
          description: 'Document embed plates and sleeve positioning'
        },
        {
          id: 'concreteMixSlump',
          type: 'text',
          label: 'Concrete mix & slump',
          placeholder: '4,500 psi; Slump 3" ± 1"',
          required: false
        },
        {
          id: 'concreteMixSlump_photo',
          type: 'photo',
          label: 'CP_7 - Concrete mix & slump test documentation',
          description: 'Document concrete mix and slump test results'
        },
        {
          id: 'placementConsolidation',
          type: 'text',
          label: 'Placement & consolidation',
          placeholder: 'Pump-placed; internal vibrator each 2 ft',
          required: false
        },
        {
          id: 'placementConsolidation_photo',
          type: 'photo',
          label: 'CP_8 - Vibrator use & consolidation in cantilever zone',
          description: 'Document concrete placement and consolidation method'
        },
        {
          id: 'curingMethod',
          type: 'text',
          label: 'Curing method',
          placeholder: 'Wet burlap at soffit; membrane cure on top; 7 days',
          required: false
        },
        {
          id: 'curingMethod_photo',
          type: 'photo',
          label: 'CP_9 - Curing setup (burlap & membrane)',
          description: 'Document curing method setup including burlap and membrane'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.cantileverGeometryDimensions) {
          narrative += `Cantilever geometry & dimensions: ${data.cantileverGeometryDimensions}. `;
        }
        
        if (data.formworkFalsework) {
          narrative += `Formwork & falsework: ${data.formworkFalsework}. `;
        }
        
        if (data.longitudinalReinforcementLayout) {
          narrative += `Longitudinal reinforcement layout: ${data.longitudinalReinforcementLayout}. `;
        }
        
        if (data.shearReinforcementLinksStirrups) {
          narrative += `Shear reinforcement (links/stirrups): ${data.shearReinforcementLinksStirrups}. `;
        }
        
        if (data.controlCrackControlJointInserts) {
          narrative += `Control/crack-control joint inserts: ${data.controlCrackControlJointInserts}. `;
        }
        
        if (data.embedPlatesSleevesBlockOuts) {
          narrative += `Embed plates, sleeves & block-outs: ${data.embedPlatesSleevesBlockOuts}. `;
        }
        
        if (data.concreteMixSlump) {
          narrative += `Concrete mix & slump: ${data.concreteMixSlump}. `;
        }
        
        if (data.placementConsolidation) {
          narrative += `Placement & consolidation: ${data.placementConsolidation}. `;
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
          placeholder: 'Truck #24; Mix ID C-4H; 4,500 psi',
          required: false
        },
        {
          id: 'concreteDeliveryTicket_photo',
          type: 'photo',
          label: 'CP_M1 - Concrete delivery & mix ticket',
          description: 'Document concrete delivery ticket and mix information'
        },
        {
          id: 'slumpTemperatureTest',
          type: 'text',
          label: 'Slump & temperature test',
          placeholder: 'Slump 3"; Temp 70°F',
          required: false
        },
        {
          id: 'slumpTemperatureTest_photo',
          type: 'photo',
          label: 'CP_M2 - Slump & temperature test record',
          description: 'Document slump and temperature test measurements'
        },
        {
          id: 'rebarMillCertificates',
          type: 'text',
          label: 'Rebar mill certificates',
          placeholder: 'Cert #RB-9682; Grade 60',
          required: false
        },
        {
          id: 'rebarMillCertificates_photo',
          type: 'photo',
          label: 'CP_M3 - Rebar certificate sample',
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
          label: 'CP_M4 - Bar bend/tensile test report',
          description: 'Document bar bend and tensile test results'
        },
        {
          id: 'embedPlateWeldDimensionVerification',
          type: 'text',
          label: 'Embed plate weld & dimension verification',
          placeholder: 'Plate 4"x4"x½"; weld per WPS-E10',
          required: false
        },
        {
          id: 'embedPlateWeldDimensionVerification_photo',
          type: 'photo',
          label: 'CP_M5 - Embed plate weld WPS document',
          description: 'Document embed plate weld and dimension verification'
        },
        {
          id: 'formworkDeflectionCheck',
          type: 'text',
          label: 'Formwork deflection check',
          placeholder: 'Deflection < L/360 under 1 kip load',
          required: false
        },
        {
          id: 'formworkDeflectionCheck_photo',
          type: 'photo',
          label: 'CP_M6 - Formwork deflection verification',
          description: 'Document formwork deflection verification measurements'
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
        
        if (data.embedPlateWeldDimensionVerification) {
          narrative += `Embed plate weld & dimension verification: ${data.embedPlateWeldDimensionVerification}. `;
        }
        
        if (data.formworkDeflectionCheck) {
          narrative += `Formwork deflection check: ${data.formworkDeflectionCheck}.`;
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
    'cantileverGeometryDimensions_photo': 'CP_1',
    'formworkFalsework_photo': 'CP_2',
    'longitudinalReinforcementLayout_photo': 'CP_3',
    'shearReinforcementLinksStirrups_photo': 'CP_4',
    'controlCrackControlJointInserts_photo': 'CP_5',
    'embedPlatesSleevesBlockOuts_photo': 'CP_6',
    'concreteMixSlump_photo': 'CP_7',
    'placementConsolidation_photo': 'CP_8',
    'curingMethod_photo': 'CP_9',
    
    // Materials & Testing photos
    'concreteDeliveryTicket_photo': 'CP_M1',
    'slumpTemperatureTest_photo': 'CP_M2',
    'rebarMillCertificates_photo': 'CP_M3',
    'barBendTensileTest_photo': 'CP_M4',
    'embedPlateWeldDimensionVerification_photo': 'CP_M5',
    'formworkDeflectionCheck_photo': 'CP_M6'
  }
};