// config/inspections/postInstalledAnchorsConfig.ts

import { InspectionConfig } from './types';

export const postInstalledAnchorsConfig: InspectionConfig = {
  id: 'post-installed-anchors',
  title: 'Post-Installed Anchors Inspection',
  subtitle: 'Special Inspection - Post-Installed Anchor Systems',
  defaultInspectionItem: 'Post-Installed Anchors',
  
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
          placeholder: 'Drill, clean, set, and torque epoxy & mechanical anchors',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Anchor IDs A1-A20 at Equipment Pads; Handrail Base Plates',
          required: false
        },
        {
          id: 'layoutVerifiedDrawings',
          type: 'text',
          label: 'Layout verified per drawings',
          placeholder: 'AN-300.00; S-502.00',
          required: false
        },
        {
          id: 'layoutApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'anchorSubmittalsReferenced',
          type: 'text',
          label: 'Anchor submittals referenced',
          placeholder: 'AN-Sub 010 (Epoxy Anchors); AN-Sub 020 (Mech. Anchors)',
          required: false
        },
        {
          id: 'anchorSubmittalsApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'codesStandardsReferenced',
          type: 'text',
          label: 'Codes & standards referenced',
          placeholder: 'ACI 318; ICC-ES AC308; ASTM E488; ASTM F593',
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
        
        if (data.layoutVerifiedDrawings) {
          narrative += `Layout verified per drawings ${data.layoutVerifiedDrawings}`;
          if (data.layoutApprovedDate) {
            narrative += ` approved on ${data.layoutApprovedDate}`;
          }
          narrative += '. ';
        }
        
        if (data.anchorSubmittalsReferenced) {
          narrative += `Anchor submittals referenced: ${data.anchorSubmittalsReferenced}`;
          if (data.anchorSubmittalsApprovedDate) {
            narrative += ` approved on ${data.anchorSubmittalsApprovedDate}`;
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
          id: 'anchorHolePrepSetting',
          type: 'text',
          label: 'Inspection of anchor hole prep & setting at [Location/Anchor ID]',
          placeholder: '[Anchor ID & Location]',
          required: false
        },
        {
          id: 'anchorHolePrepSetting_photo',
          type: 'photo',
          label: 'AN_1 - Anchor Hole Prep & Base Condition',
          description: 'Document anchor hole preparation and base condition'
        },
        {
          id: 'drillHoleDiameterDepth',
          type: 'text',
          label: 'Drill hole diameter __" & depth __"',
          placeholder: '[Diameter]; [Depth]',
          required: false
        },
        {
          id: 'drillHoleDiameterDepth_photo',
          type: 'photo',
          label: 'AN_2 - Drill Hole Diameter & Depth Verification',
          description: 'Document drill hole diameter and depth verification measurements'
        },
        {
          id: 'cleanHolePerSpec',
          type: 'text',
          label: 'Clean hole per spec: __ blow-out & __ brush cycles',
          placeholder: '[Blow-out Count]; [Brush Count]',
          required: false
        },
        {
          id: 'cleanHolePerSpec_photo',
          type: 'photo',
          label: 'AN_3 - Hole Cleaning (Blow-out & Brush Cycles)',
          description: 'Document hole cleaning procedure with blow-out and brush cycles'
        },
        {
          id: 'verifyHoleDryDebrisFree',
          type: 'text',
          label: 'Verify hole is dry & free of debris',
          placeholder: '[OK / Fail]',
          required: false
        },
        {
          id: 'verifyHoleDryDebrisFree_photo',
          type: 'photo',
          label: 'AN_4 - Hole Dryness & Debris Check',
          description: 'Document hole dryness and debris-free condition verification'
        },
        {
          id: 'injectAdhesiveType',
          type: 'text',
          label: 'Inject adhesive: type __; dispense volume __ mL',
          placeholder: '[Adhesive Type]; [Volume]',
          required: false
        },
        {
          id: 'injectAdhesiveType_photo',
          type: 'photo',
          label: 'AN_5 - Adhesive Application & Volume',
          description: 'Document adhesive application and volume dispensed'
        },
        {
          id: 'insertAdhesiveAnchor',
          type: 'text',
          label: 'Insert adhesive anchor to embedment depth __"; remove excess adhesive',
          placeholder: '[Embedment Depth]; [Excess Removed]',
          required: false
        },
        {
          id: 'insertAdhesiveAnchor_photo',
          type: 'photo',
          label: 'AN_6 - Anchor Embedment & Excess Adhesive Removal',
          description: 'Document anchor embedment depth and excess adhesive removal'
        },
        {
          id: 'torqueControlAnchor',
          type: 'text',
          label: 'Torque-control anchor: torque to __ ft-lb',
          placeholder: '[Torque Spec]; [Torque Achieved]',
          required: false
        },
        {
          id: 'torqueControlAnchor_photo',
          type: 'photo',
          label: 'AN_7 - Torque-Control Anchor Installation',
          description: 'Document torque-control anchor installation and torque achievement'
        },
        {
          id: 'installMechanicalExpansionAnchor',
          type: 'text',
          label: 'Install mechanical expansion anchor type __ per manufacturer',
          placeholder: '[Anchor Type]; [Setting Method]',
          required: false
        },
        {
          id: 'installMechanicalExpansionAnchor_photo',
          type: 'photo',
          label: 'AN_8 - Mechanical Expansion Anchor Setting',
          description: 'Document mechanical expansion anchor installation per manufacturer specs'
        },
        {
          id: 'additionalAnchorDetails',
          type: 'textArea',
          label: 'Add more anchor details as needed...',
          placeholder: 'Continue with additional anchor installations following same format above',
          required: false
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.anchorHolePrepSetting) {
          narrative += `Inspection of anchor hole prep & setting at: ${data.anchorHolePrepSetting}. `;
        }
        
        if (data.drillHoleDiameterDepth) {
          narrative += `Drill hole diameter & depth: ${data.drillHoleDiameterDepth}. `;
        }
        
        if (data.cleanHolePerSpec) {
          narrative += `Clean hole per spec: ${data.cleanHolePerSpec}. `;
        }
        
        if (data.verifyHoleDryDebrisFree) {
          narrative += `Verify hole is dry & free of debris: ${data.verifyHoleDryDebrisFree}. `;
        }
        
        if (data.injectAdhesiveType) {
          narrative += `Inject adhesive: ${data.injectAdhesiveType}. `;
        }
        
        if (data.insertAdhesiveAnchor) {
          narrative += `Insert adhesive anchor to embedment depth: ${data.insertAdhesiveAnchor}. `;
        }
        
        if (data.torqueControlAnchor) {
          narrative += `Torque-control anchor: ${data.torqueControlAnchor}. `;
        }
        
        if (data.installMechanicalExpansionAnchor) {
          narrative += `Install mechanical expansion anchor: ${data.installMechanicalExpansionAnchor}. `;
        }
        
        if (data.additionalAnchorDetails) {
          narrative += `${data.additionalAnchorDetails}`;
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
          id: 'drillHoleDimensionVerification',
          type: 'text',
          label: 'Drill hole dimension verification',
          placeholder: '± ⅛" tolerance; Pass / Fail',
          required: false
        },
        {
          id: 'drillHoleDimensionVerification_photo',
          type: 'photo',
          label: 'AN_M1 - Drill Hole Dimension Test Result',
          description: 'Document drill hole dimension verification test results'
        },
        {
          id: 'holeCleaningVerification',
          type: 'text',
          label: 'Hole cleaning verification',
          placeholder: 'No dust or slurry; Pass',
          required: false
        },
        {
          id: 'holeCleaningVerification_photo',
          type: 'photo',
          label: 'AN_M2 - Hole Cleaning Verification Photo',
          description: 'Document hole cleaning verification showing no dust or debris'
        },
        {
          id: 'adhesiveAnchorPullOutTest',
          type: 'text',
          label: 'Adhesive anchor pull-out test (ASTM E488)',
          placeholder: '≥ design load; no slippage',
          required: false
        },
        {
          id: 'adhesiveAnchorPullOutTest_photo',
          type: 'photo',
          label: 'AN_M3 - Adhesive Pull-Out Test Setup',
          description: 'Document adhesive anchor pull-out test setup and procedure'
        },
        {
          id: 'torqueToolCalibrationCheck',
          type: 'text',
          label: 'Torque tool calibration check',
          placeholder: 'Cal Date: __; Next Due: __',
          required: false
        },
        {
          id: 'torqueToolCalibrationCheck_photo',
          type: 'photo',
          label: 'AN_M4 - Torque Tool Calibration Record',
          description: 'Document torque tool calibration check and certification'
        },
        {
          id: 'mechanicalAnchorExpansionTest',
          type: 'text',
          label: 'Mechanical anchor expansion test',
          placeholder: 'Expansion per spec; no cracking',
          required: false
        },
        {
          id: 'mechanicalAnchorExpansionTest_photo',
          type: 'photo',
          label: 'AN_M5 - Mechanical Anchor Expansion Test',
          description: 'Document mechanical anchor expansion test and verification'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.drillHoleDimensionVerification || data.holeCleaningVerification) {
          narrative += 'Field testing and quality control performed per applicable standards. ';
          
          if (data.drillHoleDimensionVerification) {
            narrative += `Drill hole dimension verification: ${data.drillHoleDimensionVerification}. `;
          }
          
          if (data.holeCleaningVerification) {
            narrative += `Hole cleaning verification: ${data.holeCleaningVerification}. `;
          }
        }
        
        if (data.adhesiveAnchorPullOutTest) {
          narrative += `Adhesive anchor pull-out test (ASTM E488): ${data.adhesiveAnchorPullOutTest}. `;
        }
        
        if (data.torqueToolCalibrationCheck) {
          narrative += `Torque tool calibration check: ${data.torqueToolCalibrationCheck}. `;
        }
        
        if (data.mechanicalAnchorExpansionTest) {
          narrative += `Mechanical anchor expansion test: ${data.mechanicalAnchorExpansionTest}.`;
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
    'anchorHolePrepSetting_photo': 'AN_1',
    'drillHoleDiameterDepth_photo': 'AN_2',
    'cleanHolePerSpec_photo': 'AN_3',
    'verifyHoleDryDebrisFree_photo': 'AN_4',
    'injectAdhesiveType_photo': 'AN_5',
    'insertAdhesiveAnchor_photo': 'AN_6',
    'torqueControlAnchor_photo': 'AN_7',
    'installMechanicalExpansionAnchor_photo': 'AN_8',
    
    // Materials & Testing photos
    'drillHoleDimensionVerification_photo': 'AN_M1',
    'holeCleaningVerification_photo': 'AN_M2',
    'adhesiveAnchorPullOutTest_photo': 'AN_M3',
    'torqueToolCalibrationCheck_photo': 'AN_M4',
    'mechanicalAnchorExpansionTest_photo': 'AN_M5'
  }
};