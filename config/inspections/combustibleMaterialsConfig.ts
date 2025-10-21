// config/inspections/combustibleMaterialsConfig.ts

import { InspectionConfig } from './types';

export const combustibleMaterialsConfig: InspectionConfig = {
  id: 'combustible-materials',
  title: 'Combustible Wall Materials Inspection',
  subtitle: 'Special Inspection - Combustible Wall Systems',
  defaultInspectionItem: 'Combustible Wall Materials',
  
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
          placeholder: 'Panel system, core material, attachment & joint seal',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'North Facade – Grid D-1 to D-5; repeat as needed',
          required: false
        },
        {
          id: 'architecturalDrawingsVerified',
          type: 'text',
          label: 'Architectural drawings verified',
          placeholder: 'AE-301.00, AE-302.00',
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
          placeholder: 'CWM-101, CWM-102',
          required: false
        },
        {
          id: 'shopDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'fireTestReports',
          type: 'text',
          label: 'Fire-test reports',
          placeholder: 'ASTM E84, NFPA 285',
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
        
        if (data.fireTestReports) {
          narrative += `Fire-test reports: ${data.fireTestReports}.`;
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
          placeholder: 'e.g. North Facade – Grid D-1',
          required: false
        },
        {
          id: 'panelSystem',
          type: 'text',
          label: 'Panel system',
          placeholder: '[ACP – polyethylene core / mineral core]',
          required: false
        },
        {
          id: 'panelSystem_photo',
          type: 'photo',
          label: 'CWM_1 - Panel System & Core Material',
          description: 'Document panel system type and core material specification'
        },
        {
          id: 'panelThickness',
          type: 'text',
          label: 'Panel thickness',
          placeholder: '___ mm (___")',
          required: false
        },
        {
          id: 'panelThickness_photo',
          type: 'photo',
          label: 'CWM_2 - Panel Thickness Verification',
          description: 'Verify panel thickness measurements and tolerance'
        },
        {
          id: 'attachmentSystem',
          type: 'text',
          label: 'Attachment system',
          placeholder: '[vertical rail / cassette]; fasteners: stainless ___@ ___ O.C.',
          required: false
        },
        {
          id: 'attachmentSystem_photo',
          type: 'photo',
          label: 'CWM_3 - Attachment Rail & Fasteners',
          description: 'Document attachment system and fastener specifications'
        },
        {
          id: 'sealantJoint',
          type: 'text',
          label: 'Sealant joint',
          placeholder: 'type ___; width ___"; depth ___"; backing rod ___"',
          required: false
        },
        {
          id: 'sealantJoint_photo',
          type: 'photo',
          label: 'CWM_4 - Sealant Joint Installation',
          description: 'Verify sealant joint dimensions and backing rod installation'
        },
        {
          id: 'fireStopCavityBarrier',
          type: 'text',
          label: 'Fire-stop/cavity barrier',
          placeholder: 'type ___; location at floor lines & openings',
          required: false
        },
        {
          id: 'fireStopCavityBarrier_photo',
          type: 'photo',
          label: 'CWM_5 - Fire-Stop / Cavity Barrier Detail',
          description: 'Document fire-stop/cavity barrier type and installation locations'
        },
        {
          id: 'alignmentPlumb',
          type: 'text',
          label: 'Alignment & plumb',
          placeholder: 'deviation ± ___ mm',
          required: false
        },
        {
          id: 'alignmentPlumb_photo',
          type: 'photo',
          label: 'CWM_6 - Panel Alignment & Plumb',
          description: 'Document panel alignment and plumb deviation measurements'
        },
        {
          id: 'additionalSegments',
          type: 'textArea',
          label: 'Additional Facade Segments (if applicable)',
          placeholder: 'Copy this block for each facade segment. Increment photo_CWM_## sequentially.',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.structureArea) {
          narrative += `Inspection was performed verifying combustible wall materials installation at ${data.structureArea}. `;
        }
        
        if (data.panelSystem) {
          narrative += `Panel system: ${data.panelSystem}. `;
        }
        
        if (data.panelThickness) {
          narrative += `Panel thickness: ${data.panelThickness}. `;
        }
        
        if (data.attachmentSystem) {
          narrative += `Attachment: ${data.attachmentSystem}. `;
        }
        
        if (data.sealantJoint) {
          narrative += `Sealant joint: ${data.sealantJoint}. `;
        }
        
        if (data.fireStopCavityBarrier) {
          narrative += `Fire-stop/cavity barrier: ${data.fireStopCavityBarrier}. `;
        }
        
        if (data.alignmentPlumb) {
          narrative += `Alignment & plumb: ${data.alignmentPlumb}. `;
        }
        
        if (data.additionalSegments) {
          narrative += `${data.additionalSegments}`;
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
          id: 'burnTestCertification',
          type: 'text',
          label: 'Burn-test certification (ASTM E84)',
          placeholder: 'Flame spread < ___; smoke ≤ ___',
          required: false
        },
        {
          id: 'burnTestCertification_photo',
          type: 'photo',
          label: 'CWM_M1 - Burn-Test Certification',
          description: 'Document burn-test certification and flame spread results'
        },
        {
          id: 'nfpaCompliance',
          type: 'text',
          label: 'NFPA 285 assembly compliance',
          placeholder: 'Pass/Fail',
          required: false
        },
        {
          id: 'nfpaCompliance_photo',
          type: 'photo',
          label: 'CWM_M2 - NFPA 285 Compliance Result',
          description: 'Document NFPA 285 assembly compliance test results'
        },
        {
          id: 'sealantAdhesion',
          type: 'text',
          label: 'Sealant adhesion (ASTM C1193)',
          placeholder: '___ lbf; Pass/Fail',
          required: false
        },
        {
          id: 'sealantAdhesion_photo',
          type: 'photo',
          label: 'CWM_M3 - Sealant Adhesion Test',
          description: 'Document sealant adhesion test setup and results'
        },
        {
          id: 'fastenerPulloutTest',
          type: 'text',
          label: 'Fastener pullout test (ASTM D1761)',
          placeholder: '___ lbf; Pass/Fail',
          required: false
        },
        {
          id: 'fastenerPulloutTest_photo',
          type: 'photo',
          label: 'CWM_M4 - Fastener Pullout Test',
          description: 'Document fastener pullout test procedure and results'
        },
        {
          id: 'cavityBarrierStrength',
          type: 'text',
          label: 'Cavity barrier compressive strength',
          placeholder: '___ psi; Pass/Fail',
          required: false
        },
        {
          id: 'cavityBarrierStrength_photo',
          type: 'photo',
          label: 'CWM_M5 - Cavity Barrier Strength Test',
          description: 'Document cavity barrier compressive strength test results'
        },
        {
          id: 'additionalTesting',
          type: 'textArea',
          label: 'Additional Testing (if applicable)',
          placeholder: 'Repeat per segment; increment photo_CWM_M# sequentially.',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.burnTestCertification || data.nfpaCompliance || data.sealantAdhesion || data.fastenerPulloutTest || data.cavityBarrierStrength) {
          narrative += 'Field testing and quality control performed per applicable ASTM standards and fire safety requirements. ';
          
          if (data.burnTestCertification) {
            narrative += `Burn-test certification (ASTM E84): ${data.burnTestCertification}. `;
          }
          
          if (data.nfpaCompliance) {
            narrative += `NFPA 285 assembly compliance: ${data.nfpaCompliance}. `;
          }
          
          if (data.sealantAdhesion) {
            narrative += `Sealant adhesion (ASTM C1193): ${data.sealantAdhesion}. `;
          }
          
          if (data.fastenerPulloutTest) {
            narrative += `Fastener pullout test (ASTM D1761): ${data.fastenerPulloutTest}. `;
          }
          
          if (data.cavityBarrierStrength) {
            narrative += `Cavity barrier compressive strength: ${data.cavityBarrierStrength}. `;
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
    'panelSystem_photo': 'CWM_1',
    'panelThickness_photo': 'CWM_2',
    'attachmentSystem_photo': 'CWM_3',
    'sealantJoint_photo': 'CWM_4',
    'fireStopCavityBarrier_photo': 'CWM_5',
    'alignmentPlumb_photo': 'CWM_6',
    
    // Materials & Testing photos
    'burnTestCertification_photo': 'CWM_M1',
    'nfpaCompliance_photo': 'CWM_M2',
    'sealantAdhesion_photo': 'CWM_M3',
    'fastenerPulloutTest_photo': 'CWM_M4',
    'cavityBarrierStrength_photo': 'CWM_M5'
  }
};