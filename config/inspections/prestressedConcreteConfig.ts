// config/inspections/prestressedConcreteConfig.ts

import { InspectionConfig } from './types';

export const prestressedConcreteConfig: InspectionConfig = {
  id: 'prestressed-concrete',
  title: 'Prestressed Concrete Inspection',
  subtitle: 'Special Inspection - Reinforced Concrete Placement',
  defaultInspectionItem: 'Prestressed Concrete',
  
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
          placeholder: 'Pre-tensioned planks, girders & post-tensioned slabs',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Floor 3 – Planks PT-1; Level 2 – Slab PS-1',
          required: false
        },
        {
          id: 'shopDrawingsVerified',
          type: 'text',
          label: 'Shop drawings verified',
          placeholder: 'PS-101.00 (Planks); PS-201.00 (Post-tensioned Slabs)',
          required: false
        },
        {
          id: 'shopDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'tendonSubmittalsReferenced',
          type: 'text',
          label: 'Tendon submittals referenced',
          placeholder: 'PT-Sub 001 (Strands); PT-Sub 002 (Grout)',
          required: false
        },
        {
          id: 'tendonSubmittalsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'codesStandardsReferenced',
          type: 'text',
          label: 'Codes & standards referenced',
          placeholder: 'ACI 318; PCI MNL-122; ASTM A416; AASHTO M 203',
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
        
        if (data.shopDrawingsVerified) {
          narrative += `Shop drawings verified: ${data.shopDrawingsVerified}`;
          if (data.shopDrawingsApprovedDate) {
            narrative += ` approved on ${data.shopDrawingsApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.tendonSubmittalsReferenced) {
          narrative += `Tendon submittals referenced: ${data.tendonSubmittalsReferenced}`;
          if (data.tendonSubmittalsApprovedDate) {
            narrative += ` approved on ${data.tendonSubmittalsApprovedDate}`;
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
          id: 'inspectionVerifyingPTPlank',
          type: 'text',
          label: 'Inspection verifying PT plank PT-1 strand layout at Grid D-4',
          placeholder: '[Unit Tag & Location]',
          required: false
        },
        {
          id: 'inspectionVerifyingPTPlank_photo',
          type: 'photo',
          label: 'PT1_1 - PT-1 Strand Layout & Tag',
          description: 'Document PT plank strand layout and unit tag verification'
        },
        {
          id: 'strandSizeCount',
          type: 'text',
          label: 'Strand size & count: 7-wire, 0.6" dia. * 4 strands',
          placeholder: '[Wire Dia]; [Strand Count]',
          required: false
        },
        {
          id: 'strandSizeCount_photo',
          type: 'photo',
          label: 'PT1_2 - Strand Size & Count Verification',
          description: 'Document strand size and count verification'
        },
        {
          id: 'debondingZones',
          type: 'text',
          label: 'Debonding zones applied per detail: 24" at each end',
          placeholder: '[Debond Lengths]',
          required: false
        },
        {
          id: 'debondingZones_photo',
          type: 'photo',
          label: 'PT1_3 - Debonding Zone Application',
          description: 'Document debonding zone application and lengths'
        },
        {
          id: 'jackingSequence',
          type: 'text',
          label: 'Jacking sequence: exterior strands → interior strands',
          placeholder: '[Sequence Log Ref]',
          required: false
        },
        {
          id: 'jackingSequence_photo',
          type: 'photo',
          label: 'PT1_4 - Jacking Sequence Documentation',
          description: 'Document jacking sequence and procedure'
        },
        {
          id: 'jackingForceElongation',
          type: 'text',
          label: 'Jacking force recorded: ___ kips; elongation ___"',
          placeholder: '[Force]; [Elongation]',
          required: false
        },
        {
          id: 'jackingForceElongation_photo',
          type: 'photo',
          label: 'PT1_5 - Jacking Force & Elongation Record',
          description: 'Document jacking force and elongation measurements'
        },
        {
          id: 'anchorageAssembly',
          type: 'text',
          label: 'Anchorage assembly: wedges seated & torque to ___ ft-lb',
          placeholder: '[Torque Spec]; [Torque Achieved]',
          required: false
        },
        {
          id: 'anchorageAssembly_photo',
          type: 'photo',
          label: 'PT1_6 - Anchorage Assembly Detail',
          description: 'Document anchorage assembly and wedge seating'
        },
        {
          id: 'additionalPrestressedUnits',
          type: 'textArea',
          label: 'Add more prestressed units...',
          placeholder: 'Continue with additional PT units following same format above',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.inspectionVerifyingPTPlank) {
          narrative += `Inspection verifying PT plank PT-1 strand layout at Grid D-4: ${data.inspectionVerifyingPTPlank}. `;
        }
        
        if (data.strandSizeCount) {
          narrative += `Strand size & count: 7-wire, 0.6" dia. * 4 strands: ${data.strandSizeCount}. `;
        }
        
        if (data.debondingZones) {
          narrative += `Debonding zones applied per detail: 24" at each end: ${data.debondingZones}. `;
        }
        
        if (data.jackingSequence) {
          narrative += `Jacking sequence: exterior strands → interior strands: ${data.jackingSequence}. `;
        }
        
        if (data.jackingForceElongation) {
          narrative += `Jacking force recorded: ${data.jackingForceElongation}. `;
        }
        
        if (data.anchorageAssembly) {
          narrative += `Anchorage assembly: wedges seated & torque: ${data.anchorageAssembly}. `;
        }
        
        if (data.additionalPrestressedUnits) {
          narrative += `${data.additionalPrestressedUnits}`;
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
          id: 'strandJackingTest',
          type: 'text',
          label: 'Strand jacking test',
          placeholder: 'Achieved ___ kips; no slippage',
          required: false
        },
        {
          id: 'strandJackingTest_photo',
          type: 'photo',
          label: 'PT1_M1 - Strand Jacking Test Result',
          description: 'Document strand jacking test results and verification'
        },
        {
          id: 'camberVerification',
          type: 'text',
          label: 'Camber verification',
          placeholder: '___" at mid-span; within ± 1/6"',
          required: false
        },
        {
          id: 'camberVerification_photo',
          type: 'photo',
          label: 'PT1_M2 - Camber Measurement',
          description: 'Document camber verification measurement at mid-span'
        },
        {
          id: 'ductGroutCompressiveStrength',
          type: 'text',
          label: 'Duct grout compressive strength (ASTM C109)',
          placeholder: '28-day ≥ 4,500 psi; no voids',
          required: false
        },
        {
          id: 'ductGroutCompressiveStrength_photo',
          type: 'photo',
          label: 'PT1_M3 - Duct Grout Test Cylinder',
          description: 'Document duct grout compressive strength test cylinder'
        },
        {
          id: 'tendonGroutSlumpFluidity',
          type: 'text',
          label: 'Tendon grout slump/fluidity',
          placeholder: '10-12" slump; fluidity acceptable',
          required: false
        },
        {
          id: 'tendonGroutSlumpFluidity_photo',
          type: 'photo',
          label: 'PT1_M4 - Grout Slump & Fluidity Test',
          description: 'Document tendon grout slump and fluidity test'
        },
        {
          id: 'groutBleedTest',
          type: 'text',
          label: 'Grout bleed test',
          placeholder: 'Bleed ≤ 5%; Pass',
          required: false
        },
        {
          id: 'groutBleedTest_photo',
          type: 'photo',
          label: 'PT1_M5 - Grout Bleed Test Result',
          description: 'Document grout bleed test results and verification'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.strandJackingTest || data.camberVerification) {
          narrative += 'Field testing and quality control performed per applicable standards. ';
          
          if (data.strandJackingTest) {
            narrative += `Strand jacking test: ${data.strandJackingTest}. `;
          }
          
          if (data.camberVerification) {
            narrative += `Camber verification: ${data.camberVerification}. `;
          }
        }
        
        if (data.ductGroutCompressiveStrength) {
          narrative += `Duct grout compressive strength (ASTM C109): ${data.ductGroutCompressiveStrength}. `;
        }
        
        if (data.tendonGroutSlumpFluidity) {
          narrative += `Tendon grout slump/fluidity: ${data.tendonGroutSlumpFluidity}. `;
        }
        
        if (data.groutBleedTest) {
          narrative += `Grout bleed test: ${data.groutBleedTest}.`;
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
    'inspectionVerifyingPTPlank_photo': 'PT1_1',
    'strandSizeCount_photo': 'PT1_2',
    'debondingZones_photo': 'PT1_3',
    'jackingSequence_photo': 'PT1_4',
    'jackingForceElongation_photo': 'PT1_5',
    'anchorageAssembly_photo': 'PT1_6',
    
    // Materials & Testing photos
    'strandJackingTest_photo': 'PT1_M1',
    'camberVerification_photo': 'PT1_M2',
    'ductGroutCompressiveStrength_photo': 'PT1_M3',
    'tendonGroutSlumpFluidity_photo': 'PT1_M4',
    'groutBleedTest_photo': 'PT1_M5'
  }
};