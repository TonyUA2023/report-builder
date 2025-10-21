// config/inspections/tenantProtectionPlanConfig.ts

import { InspectionConfig } from './types';

export const tenantProtectionPlanConfig: InspectionConfig = {
  id: 'tenant-protection-plan',
  title: 'Tenant Protection Plan Inspection',
  subtitle: 'Special Inspection - Tenant Protection Measures',
  defaultInspectionItem: 'Tenant Protection Plan',
  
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
          placeholder: 'Installation & maintenance of tenant protection measures',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Level 1 Corridor; Residential Floors; multiple zones',
          required: false
        },
        {
          id: 'architecturalDrawingsVerified',
          type: 'text',
          label: 'Architectural drawings verified',
          placeholder: 'AE-410.01, AE-410.02',
          required: false
        },
        {
          id: 'architecturalDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'shopDrawings',
          type: 'text',
          label: 'Shop drawings',
          placeholder: 'TPP-101, TPP-102',
          required: false
        },
        {
          id: 'shopDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'codeStandardsReferenced',
          type: 'text',
          label: 'Code / standards referenced',
          placeholder: 'NYC BC §3303.3; OSHA 1926.20',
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
        
        if (data.architecturalDrawingsVerified) {
          narrative += `Architectural drawings verified: ${data.architecturalDrawingsVerified}`;
          if (data.architecturalDrawingsApprovedDate) {
            narrative += ` approved on ${data.architecturalDrawingsApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.shopDrawings) {
          narrative += `Shop drawings: ${data.shopDrawings}`;
          if (data.shopDrawingsApprovedDate) {
            narrative += ` approved on ${data.shopDrawingsApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.codeStandardsReferenced) {
          narrative += `Code / standards referenced: ${data.codeStandardsReferenced}.`;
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
          id: 'structureArea',
          type: 'text',
          label: 'Structure / Area',
          placeholder: 'e.g. Elevator Lobby – Level 1',
          required: false
        },
        {
          id: 'protectionType',
          type: 'text',
          label: 'Protection type',
          placeholder: '[dust curtain / floor cover / debris chute / canopy]',
          required: false
        },
        {
          id: 'protectionType_photo',
          type: 'photo',
          label: 'TPP_1 - Protection Type & Location',
          description: 'Document protection type and installation location'
        },
        {
          id: 'installationMethod',
          type: 'text',
          label: 'Installation method',
          placeholder: 'tension rods at ceiling; spacing ___ in',
          required: false
        },
        {
          id: 'installationMethod_photo',
          type: 'photo',
          label: 'TPP_2 - Partition / Curtain Installation',
          description: 'Document installation method and spacing per shop drawings'
        },
        {
          id: 'floorProtection',
          type: 'text',
          label: 'Floor protection',
          placeholder: '[plywood / ram board / membrane] thickness ___ in',
          required: false
        },
        {
          id: 'floorProtection_photo',
          type: 'photo',
          label: 'TPP_3 - Floor Protection Application',
          description: 'Document floor protection material and thickness with taped seams and sealed edges'
        },
        {
          id: 'debrisChute',
          type: 'text',
          label: 'Debris chute',
          placeholder: 'diameter ___ in; anchored at parapet; extension ___ ft',
          required: false
        },
        {
          id: 'debrisChute_photo',
          type: 'photo',
          label: 'TPP_4 - Debris Chute Setup',
          description: 'Document debris chute diameter, anchoring, and extension with chain and strap anchors'
        },
        {
          id: 'sidewalkShedCanopy',
          type: 'text',
          label: 'Sidewalk shed/canopy',
          placeholder: 'framing [steel / timber]; clear height ___ ft',
          required: false
        },
        {
          id: 'sidewalkShedCanopy_photo',
          type: 'photo',
          label: 'TPP_5 - Sidewalk Shed / Canopy Detail',
          description: 'Document sidewalk shed/canopy framing and clear height with guardrails and toeboards installed'
        },
        {
          id: 'signageLighting',
          type: 'text',
          label: 'Signage & lighting',
          placeholder: '[installed / incomplete]',
          required: false
        },
        {
          id: 'signageLighting_photo',
          type: 'photo',
          label: 'TPP_6 - Signage & Lighting Verification',
          description: 'Document signage and lighting installation per CS-150 and lighting specifications'
        },
        {
          id: 'additionalLocations',
          type: 'textArea',
          label: 'Additional Protection Locations (if applicable)',
          placeholder: 'Copy this block for each protection location. Increment photo_TPP_## sequentially.',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.structureArea) {
          narrative += `Inspection was performed verifying tenant protection measures at ${data.structureArea}. `;
        }
        
        if (data.protectionType) {
          narrative += `Protection type: ${data.protectionType}. `;
        }
        
        if (data.installationMethod) {
          narrative += `Installation: ${data.installationMethod}. `;
        }
        
        if (data.floorProtection) {
          narrative += `Floor protection: ${data.floorProtection}. `;
        }
        
        if (data.debrisChute) {
          narrative += `Debris chute: ${data.debrisChute}. `;
        }
        
        if (data.sidewalkShedCanopy) {
          narrative += `Sidewalk shed/canopy: ${data.sidewalkShedCanopy}. `;
        }
        
        if (data.signageLighting) {
          narrative += `Signage & lighting: ${data.signageLighting}. `;
        }
        
        if (data.additionalLocations) {
          narrative += `${data.additionalLocations}`;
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
          id: 'curtainAirInfiltration',
          type: 'text',
          label: 'Curtain air infiltration (AAMA 501.2)',
          placeholder: 'Pass/Fail at ___ psf',
          required: false
        },
        {
          id: 'curtainAirInfiltration_photo',
          type: 'photo',
          label: 'TPP_M1 - Air Infiltration Test Result',
          description: 'Document curtain air infiltration test per AAMA 501.2'
        },
        {
          id: 'floorProtectionSlipTest',
          type: 'text',
          label: 'Floor protection slip test (ASTM D2047)',
          placeholder: 'CoF ___; Pass/Fail',
          required: false
        },
        {
          id: 'floorProtectionSlipTest_photo',
          type: 'photo',
          label: 'TPP_M2 - Floor Slip Resistance Test',
          description: 'Document floor protection slip test per ASTM D2047'
        },
        {
          id: 'debrisChuteAnchorTest',
          type: 'text',
          label: 'Debris chute anchor pull test',
          placeholder: '___ lbf; Pass/Fail',
          required: false
        },
        {
          id: 'debrisChuteAnchorTest_photo',
          type: 'photo',
          label: 'TPP_M3 - Debris Chute Anchor Test',
          description: 'Document debris chute anchor pull test results'
        },
        {
          id: 'sidewalkShedLoadTest',
          type: 'text',
          label: 'Sidewalk shed load test (ASTM E72)',
          placeholder: '___ lbf; deflection ___ in',
          required: false
        },
        {
          id: 'sidewalkShedLoadTest_photo',
          type: 'photo',
          label: 'TPP_M4 - Sidewalk Shed Load Test',
          description: 'Document sidewalk shed load test per ASTM E72 with deflection measurements'
        },
        {
          id: 'additionalTesting',
          type: 'textArea',
          label: 'Additional Testing (if applicable)',
          placeholder: 'Repeat per location; increment photo_TPP_M# sequentially.',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.curtainAirInfiltration || data.floorProtectionSlipTest || data.debrisChuteAnchorTest || data.sidewalkShedLoadTest) {
          narrative += 'Field testing and quality control performed per applicable ASTM and AAMA standards. ';
          
          if (data.curtainAirInfiltration) {
            narrative += `Curtain air infiltration (AAMA 501.2): ${data.curtainAirInfiltration}. `;
          }
          
          if (data.floorProtectionSlipTest) {
            narrative += `Floor protection slip test (ASTM D2047): ${data.floorProtectionSlipTest}. `;
          }
          
          if (data.debrisChuteAnchorTest) {
            narrative += `Debris chute anchor pull test: ${data.debrisChuteAnchorTest}. `;
          }
          
          if (data.sidewalkShedLoadTest) {
            narrative += `Sidewalk shed load test (ASTM E72): ${data.sidewalkShedLoadTest}. `;
          }
        }
        
        if (data.additionalTesting) {
          narrative += `${data.additionalTesting}`;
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
    // Work Details & Specs photos
    'protectionType_photo': 'TPP_1',
    'installationMethod_photo': 'TPP_2',
    'floorProtection_photo': 'TPP_3',
    'debrisChute_photo': 'TPP_4',
    'sidewalkShedCanopy_photo': 'TPP_5',
    'signageLighting_photo': 'TPP_6',
    
    // Materials & Testing photos
    'curtainAirInfiltration_photo': 'TPP_M1',
    'floorProtectionSlipTest_photo': 'TPP_M2',
    'debrisChuteAnchorTest_photo': 'TPP_M3',
    'sidewalkShedLoadTest_photo': 'TPP_M4'
  }
};