// config/inspections/rampSlabsConfig.ts

import { InspectionConfig } from './types';

export const rampSlabsConfig: InspectionConfig = {
  id: 'ramp-slabs',
  title: 'Ramp Slabs Inspection',
  subtitle: 'Special Inspection - Reinforced Concrete Placement',
  defaultInspectionItem: 'Ramp Slabs',
  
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
          placeholder: 'Formwork, reinforcement, embeds, concrete placement, finishing & curing of ramp slabs',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Ramp Slabs RS-1 through RS-4 at Building East and West Exits',
          required: false
        },
        {
          id: 'drawingsVerified',
          type: 'text',
          label: 'Drawings verified',
          placeholder: 'FO-112.00 (Ramp Slab Layout); FO-212.00 (Rebar & Joint Details)',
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
          placeholder: 'RS-Sub001 (Formwork); RS-Sub002 (Rebar/Mesh); RS-Sub003 (Embeds)',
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
          placeholder: 'ACI 318; ASTM A615; ASTM C94; ADA 2010 Standards',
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
          id: 'slabThicknessWidth',
          type: 'text',
          label: 'Slab thickness & width',
          placeholder: '6" thick; width 8\'',
          required: false
        },
        {
          id: 'slabThicknessWidth_photo',
          type: 'photo',
          label: 'RS_1 - Ramp Slab RS-1 Section & Thickness Detail',
          description: 'Document ramp slab thickness and width verification'
        },
        {
          id: 'rampSlopeTransition',
          type: 'text',
          label: 'Ramp slope & transition',
          placeholder: 'Slope 8.3% (1 V:12 H); top/bottom landings per detail',
          required: false
        },
        {
          id: 'rampSlopeTransition_photo',
          type: 'photo',
          label: 'RS_2 - Slope/Surface Slope Measurement',
          description: 'Document ramp slope and transition measurements for ADA compliance'
        },
        {
          id: 'formworkTypeShoring',
          type: 'text',
          label: 'Formwork type & shoring',
          placeholder: 'Plywood-faced; wales 2×8×4" @ 24" O.C.; shores per FO-112.00',
          required: false
        },
        {
          id: 'formworkTypeShoring_photo',
          type: 'photo',
          label: 'RS_3 - Formwork & Shoring Layout',
          description: 'Document formwork type and shoring configuration'
        },
        {
          id: 'reinforcementLayout',
          type: 'text',
          label: 'Reinforcement layout',
          placeholder: '#4 bars @ 12" O.C. both ways; chairs @ 4 O.C.; 1½" cover',
          required: false
        },
        {
          id: 'reinforcementLayout_photo',
          type: 'photo',
          label: 'RS_4 - Reinforcement Layout & Chair Placement',
          description: 'Document reinforcement layout and chair placement for proper cover'
        },
        {
          id: 'weldedWireMesh',
          type: 'text',
          label: 'Welded wire mesh (if specified)',
          placeholder: '6×6-W2.9×W2.9 @ mid-depth',
          required: false
        },
        {
          id: 'weldedWireMesh_photo',
          type: 'photo',
          label: 'RS_5 - Welded Mesh Installation',
          description: 'Document welded wire mesh installation at mid-depth'
        },
        {
          id: 'controlExpansionJoints',
          type: 'text',
          label: 'Control & expansion joints',
          placeholder: 'Saw-cut @ 10\' O.C.; sealant filler per detail CJ-12',
          required: false
        },
        {
          id: 'controlExpansionJoints_photo',
          type: 'photo',
          label: 'RS_6 - Control Joint Saw-Cut & Sealant Detail',
          description: 'Document control joint saw-cut and sealant installation'
        },
        {
          id: 'embedPlatesAnchorSleevesHandrailInserts',
          type: 'text',
          label: 'Embed plates, anchor sleeves & handrail inserts',
          placeholder: '4"×4"×½" plates; 1¼" sleeve for railing; per RS-Sub003',
          required: false
        },
        {
          id: 'embedPlatesAnchorSleevesHandrailInserts_photo',
          type: 'photo',
          label: 'RS_7 - Embed Plate & Handrail Sleeve Position',
          description: 'Document embed plate and handrail sleeve positions'
        },
        {
          id: 'edgeFormCurbDetail',
          type: 'text',
          label: 'Edge form & curb detail',
          placeholder: '4" high curb; chamfer ¼" × ¼"; per detail EF-5',
          required: false
        },
        {
          id: 'edgeFormCurbDetail_photo',
          type: 'photo',
          label: 'RS_8 - Edge Form & Curb Chamfer',
          description: 'Document edge form and curb chamfer detail'
        },
        {
          id: 'placementConsolidation',
          type: 'text',
          label: 'Placement & consolidation',
          placeholder: 'Pumped; internal vibrator every 2 ft',
          required: false
        },
        {
          id: 'placementConsolidation_photo',
          type: 'photo',
          label: 'RS_9 - Vibrator Use & Consolidation',
          description: 'Document concrete placement and consolidation method'
        },
        {
          id: 'finishTolerances',
          type: 'text',
          label: 'Finish & tolerances',
          placeholder: 'Broom finish; tolerance ≤ ¼" per 10 ft',
          required: false
        },
        {
          id: 'finishTolerances_photo',
          type: 'photo',
          label: 'RS_10 - Surface Finish Verification',
          description: 'Document surface finish and tolerance verification'
        },
        {
          id: 'curingMethod',
          type: 'text',
          label: 'Curing method',
          placeholder: 'Liquid membrane cure; wet burlap at edges; 7 days',
          required: false
        },
        {
          id: 'curingMethod_photo',
          type: 'photo',
          label: 'RS_11 - Curing Setup & Coverage',
          description: 'Document curing method and coverage setup'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.slabThicknessWidth) {
          narrative += `Slab thickness & width: ${data.slabThicknessWidth}. `;
        }
        
        if (data.rampSlopeTransition) {
          narrative += `Ramp slope & transition: ${data.rampSlopeTransition}. `;
        }
        
        if (data.formworkTypeShoring) {
          narrative += `Formwork type & shoring: ${data.formworkTypeShoring}. `;
        }
        
        if (data.reinforcementLayout) {
          narrative += `Reinforcement layout: ${data.reinforcementLayout}. `;
        }
        
        if (data.weldedWireMesh) {
          narrative += `Welded wire mesh: ${data.weldedWireMesh}. `;
        }
        
        if (data.controlExpansionJoints) {
          narrative += `Control & expansion joints: ${data.controlExpansionJoints}. `;
        }
        
        if (data.embedPlatesAnchorSleevesHandrailInserts) {
          narrative += `Embed plates, anchor sleeves & handrail inserts: ${data.embedPlatesAnchorSleevesHandrailInserts}. `;
        }
        
        if (data.edgeFormCurbDetail) {
          narrative += `Edge form & curb detail: ${data.edgeFormCurbDetail}. `;
        }
        
        if (data.placementConsolidation) {
          narrative += `Placement & consolidation: ${data.placementConsolidation}. `;
        }
        
        if (data.finishTolerances) {
          narrative += `Finish & tolerances: ${data.finishTolerances}. `;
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
          placeholder: 'Truck #21; Mix ID RS-4K; 4,000 psi',
          required: false
        },
        {
          id: 'concreteDeliveryTicket_photo',
          type: 'photo',
          label: 'RS_M1 - Concrete Delivery & Slump Test Ticket',
          description: 'Document concrete delivery ticket and mix information'
        },
        {
          id: 'slumpTemperatureTest',
          type: 'text',
          label: 'Slump & temperature test',
          placeholder: 'Slump 4" ± 1"; Temp 65°F',
          required: false
        },
        {
          id: 'slumpTemperatureTest_photo',
          type: 'photo',
          label: 'RS_M2 - Slump & Temperature Test Record',
          description: 'Document slump and temperature test measurements'
        },
        {
          id: 'rebarMillCertificates',
          type: 'text',
          label: 'Rebar mill certificates',
          placeholder: 'Cert #RB-8732; Grade 60',
          required: false
        },
        {
          id: 'rebarMillCertificates_photo',
          type: 'photo',
          label: 'RS_M3 - Rebar Certificate Sample',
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
          label: 'RS_M4 - Bar Bend/Tensile Test Result',
          description: 'Document bar bend and tensile test results'
        },
        {
          id: 'jointSealantMaterialCheck',
          type: 'text',
          label: 'Joint sealant material check',
          placeholder: 'Per CJ-12 spec; adhesive stick; bead dimensions',
          required: false
        },
        {
          id: 'jointSealantMaterialCheck_photo',
          type: 'photo',
          label: 'RS_M5 - Joint Sealant Bead Profile',
          description: 'Document joint sealant material check and bead profile'
        },
        {
          id: 'formworkPlumbLevelVerification',
          type: 'text',
          label: 'Formwork plumb & level verification',
          placeholder: 'Plumb ≤ 1/8" per 10 ft; level ≤ 1/4" per 10 ft',
          required: false
        },
        {
          id: 'formworkPlumbLevelVerification_photo',
          type: 'photo',
          label: 'RS_M6 - Formwork Plumb & Level Report',
          description: 'Document formwork plumb and level verification measurements'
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
        
        if (data.jointSealantMaterialCheck) {
          narrative += `Joint sealant material check: ${data.jointSealantMaterialCheck}. `;
        }
        
        if (data.formworkPlumbLevelVerification) {
          narrative += `Formwork plumb & level verification: ${data.formworkPlumbLevelVerification}.`;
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
    'slabThicknessWidth_photo': 'RS_1',
    'rampSlopeTransition_photo': 'RS_2',
    'formworkTypeShoring_photo': 'RS_3',
    'reinforcementLayout_photo': 'RS_4',
    'weldedWireMesh_photo': 'RS_5',
    'controlExpansionJoints_photo': 'RS_6',
    'embedPlatesAnchorSleevesHandrailInserts_photo': 'RS_7',
    'edgeFormCurbDetail_photo': 'RS_8',
    'placementConsolidation_photo': 'RS_9',
    'finishTolerances_photo': 'RS_10',
    'curingMethod_photo': 'RS_11',
    
    // Materials & Testing photos
    'concreteDeliveryTicket_photo': 'RS_M1',
    'slumpTemperatureTest_photo': 'RS_M2',
    'rebarMillCertificates_photo': 'RS_M3',
    'barBendTensileTest_photo': 'RS_M4',
    'jointSealantMaterialCheck_photo': 'RS_M5',
    'formworkPlumbLevelVerification_photo': 'RS_M6'
  }
};