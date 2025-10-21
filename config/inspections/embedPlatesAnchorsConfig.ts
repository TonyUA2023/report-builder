// config/inspections/embedPlatesAnchorsConfig.ts

import { InspectionConfig } from './types';

export const embedPlatesAnchorsConfig: InspectionConfig = {
  id: 'embed-plates-anchors',
  title: 'Embed Plates / Anchors Inspection',
  subtitle: 'Special Inspection - Reinforced Concrete Placement',
  defaultInspectionItem: 'Embed Plates / Anchors',
  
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
          id: 'specialInspectionAgency',
          type: 'text',
          label: 'Special Inspection Agency',
          placeholder: 'Agency Name',
          required: false,
          autoSave: true
        },
        {
          id: 'projectData',
          type: 'textArea',
          label: 'Project Data',
          placeholder: 'Street Address, Borough, State, Zip',
          required: false
        },
        {
          id: 'siteInformation',
          type: 'textArea',
          label: 'Site Information',
          placeholder: 'Brief project description',
          required: false
        },
        {
          id: 'contractor',
          type: 'text',
          label: 'Contractor',
          placeholder: 'Contractor Name',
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
          type: 'dropdown',
          label: 'Time of Arrival',
          options: ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'],
          required: false
        },
        {
          id: 'timeOfDeparture',
          type: 'dropdown',
          label: 'Time of Departure',
          options: ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'],
          required: false
        },
        {
          id: 'weather',
          type: 'dropdown',
          label: 'Weather',
          options: ['Sunny', 'Cloudy', 'Rain'],
          required: false
        },
        {
          id: 'inspectionItem',
          type: 'text',
          label: 'Inspection Item',
          placeholder: 'Embed Plates / Anchors',
          required: false
        },
        {
          id: 'structuralElementLocation',
          type: 'text',
          label: 'Structural Element & Location',
          placeholder: 'e.g. Plates EP-1 to EP-6 under Columns C1-C4; Anchors AG-1 to AG-4 at Footings F-1, F-3',
          required: false
        },
        {
          id: 'specialInspectionReportNumber',
          type: 'text',
          label: 'Special Inspection Report #',
          placeholder: 'Report No.',
          required: false
        },
        {
          id: 'dateOfIssuance',
          type: 'date',
          label: 'Date of Issuance',
          required: false
        },
        // 5 Checkboxes
        {
          id: 'deviationsFromDesign',
          type: 'checkbox',
          label: 'Deviations from design documents'
        },
        {
          id: 'observationsContradictingConditions',
          type: 'checkbox',
          label: 'Observations contradicting anticipated field conditions'
        },
        {
          id: 'workImproperlyExecuted',
          type: 'checkbox',
          label: 'Work improperly executed'
        },
        {
          id: 'unsafeJobConditions',
          type: 'checkbox',
          label: 'Unsafe job conditions'
        },
        {
          id: 'precautionsTaken',
          type: 'checkbox',
          label: 'Precautions taken if work was stopped'
        }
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
          placeholder: 'Embed plates, cast-in anchors, anchor rods, sleeves & grout placement',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Plates EP-1 to EP-6 under Columns C1-C4; Anchors AG-1 to AG-4 at Footings F-1, F-3',
          required: false
        },
        {
          id: 'drawingsVerified',
          type: 'text',
          label: 'Drawings verified',
          placeholder: 'FO-119.22 (Embed Plate Layout); FO-219.22 (Anchor Details)',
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
          placeholder: 'EMB-Sub001 (Plates); EMB-Sub002 (Anchor Rods); EMB-Sub003 (Epoxy Injections)',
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
          placeholder: 'ACI 318; ASTM A490/F1554; ACI 355.2; AWS D1.1; ACI 117',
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
          id: 'embedPlateSizeThickness',
          type: 'text',
          label: 'Embed plate size & thickness',
          placeholder: '8" × 8" × ½" A36 plate',
          required: false
        },
        {
          id: 'embedPlateSizeThickness_photo',
          type: 'photo',
          label: 'EMB_1 - Embed Plate EP-1 size & layout',
          description: 'Document embed plate size and layout verification'
        },
        {
          id: 'anchorRodTypeSizeEmbedment',
          type: 'text',
          label: 'Anchor rod type, size & embedment',
          placeholder: '¾"-10 A490 anchor rods; embed 7" into concrete',
          required: false
        },
        {
          id: 'anchorRodTypeSizeEmbedment_photo',
          type: 'photo',
          label: 'EMB_2 - Anchor rod installation & plate contact',
          description: 'Document anchor rod installation and plate contact'
        },
        {
          id: 'plateLocationElevation',
          type: 'text',
          label: 'Plate location & elevation',
          placeholder: 'EP-1 under Column C3; Elev. -1.00\'',
          required: false
        },
        {
          id: 'plateLocationElevation_photo',
          type: 'photo',
          label: 'EMB_3 - Plate elevation & formwork coordination',
          description: 'Document plate location and elevation with formwork coordination'
        },
        {
          id: 'alignmentTolerance',
          type: 'text',
          label: 'Alignment & tolerance',
          placeholder: 'Bolt center ± ¼"; plate level & plumb',
          required: false
        },
        {
          id: 'alignmentTolerance_photo',
          type: 'photo',
          label: 'EMB_4 - Bolt alignment & tolerance check',
          description: 'Document bolt alignment and tolerance verification'
        },
        {
          id: 'sleeveBlockOutCoordination',
          type: 'text',
          label: 'Sleeve & block-out coordination',
          placeholder: '2" PVC sleeve per rod; block-out depth 1"',
          required: false
        },
        {
          id: 'sleeveBlockOutCoordination_photo',
          type: 'photo',
          label: 'EMB_5 - Sleeve & block-out detail',
          description: 'Document sleeve and block-out coordination detail'
        },
        {
          id: 'weldedStudAnchors',
          type: 'text',
          label: 'Welded stud anchors',
          placeholder: '½" headed studs @ 4" O.C. on 12" grid',
          required: false
        },
        {
          id: 'weldedStudAnchors_photo',
          type: 'photo',
          label: 'EMB_6 - Welded stud anchor pattern & installation',
          description: 'Document welded stud anchor pattern and installation'
        },
        {
          id: 'epoxyAnchorInstallation',
          type: 'text',
          label: 'Epoxy anchor installation',
          placeholder: '⅜" hole; blow/brush/vacuum; inject epoxy; insert rod; cure 24 hr',
          required: false
        },
        {
          id: 'epoxyAnchorInstallation_photo',
          type: 'photo',
          label: 'EMB_7 - Epoxy anchor installation sequence',
          description: 'Document epoxy anchor installation sequence and process'
        },
        {
          id: 'groutUnderBasePlates',
          type: 'text',
          label: 'Grout under base plates',
          placeholder: 'Non-shrink grout; ¼" min thickness; full contact under plate',
          required: false
        },
        {
          id: 'groutUnderBasePlates_photo',
          type: 'photo',
          label: 'EMB_8 - Grout application under plate',
          description: 'Document grout application under base plates'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.embedPlateSizeThickness) {
          narrative += `Embed plate size & thickness: ${data.embedPlateSizeThickness}. `;
        }
        
        if (data.anchorRodTypeSizeEmbedment) {
          narrative += `Anchor rod type, size & embedment: ${data.anchorRodTypeSizeEmbedment}. `;
        }
        
        if (data.plateLocationElevation) {
          narrative += `Plate location & elevation: ${data.plateLocationElevation}. `;
        }
        
        if (data.alignmentTolerance) {
          narrative += `Alignment & tolerance: ${data.alignmentTolerance}. `;
        }
        
        if (data.sleeveBlockOutCoordination) {
          narrative += `Sleeve & block-out coordination: ${data.sleeveBlockOutCoordination}. `;
        }
        
        if (data.weldedStudAnchors) {
          narrative += `Welded stud anchors: ${data.weldedStudAnchors}. `;
        }
        
        if (data.epoxyAnchorInstallation) {
          narrative += `Epoxy anchor installation: ${data.epoxyAnchorInstallation}. `;
        }
        
        if (data.groutUnderBasePlates) {
          narrative += `Grout under base plates: ${data.groutUnderBasePlates}.`;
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
          id: 'anchorRodMillCertificates',
          type: 'text',
          label: 'Anchor rod mill certificates',
          placeholder: 'Cert #AR-1234; F1554 Grade 36',
          required: false
        },
        {
          id: 'anchorRodMillCertificates_photo',
          type: 'photo',
          label: 'EMB_M1 - Anchor rod mill certificate',
          description: 'Document anchor rod mill certificate and grade verification'
        },
        {
          id: 'plateDimensionCheck',
          type: 'text',
          label: 'Plate dimension check',
          placeholder: 'Plate 8" × 8" × ½" ± 1/16"',
          required: false
        },
        {
          id: 'plateDimensionCheck_photo',
          type: 'photo',
          label: 'EMB_M2 - Plate dimension verification report',
          description: 'Document plate dimension verification measurements'
        },
        {
          id: 'boltEmbedmentAlignmentCheck',
          type: 'text',
          label: 'Bolt embedment & alignment check',
          placeholder: 'Embed 7" ± ¼"; alignment within 2°',
          required: false
        },
        {
          id: 'boltEmbedmentAlignmentCheck_photo',
          type: 'photo',
          label: 'EMB_M3 - Bolt embedment & alignment documentation',
          description: 'Document bolt embedment and alignment verification'
        },
        {
          id: 'epoxyMaterialTensileTest',
          type: 'text',
          label: 'Epoxy material & tensile test',
          placeholder: 'Epoxy type XY; 2,000 psi tensile after 24 hr',
          required: false
        },
        {
          id: 'epoxyMaterialTensileTest_photo',
          type: 'photo',
          label: 'EMB_M4 - Epoxy tensile test record',
          description: 'Document epoxy material and tensile test results'
        },
        {
          id: 'weldStudPullOutTest',
          type: 'text',
          label: 'Weld stud pull-out test',
          placeholder: 'Pull-off 1,000 lb; no stud pull-out',
          required: false
        },
        {
          id: 'weldStudPullOutTest_photo',
          type: 'photo',
          label: 'EMB_M5 - Stud pull-out test setup',
          description: 'Document weld stud pull-out test setup and results'
        },
        {
          id: 'groutCompressiveStrength',
          type: 'text',
          label: 'Grout compressive strength',
          placeholder: '5,000 psi at 3 days',
          required: false
        },
        {
          id: 'groutCompressiveStrength_photo',
          type: 'photo',
          label: 'EMB_M6 - Grout compressive strength test',
          description: 'Document grout compressive strength test results'
        },
        {
          id: 'anchorTorqueVerification',
          type: 'text',
          label: 'Anchor torque verification',
          placeholder: '150 ft-lb per A490/F1554 spec',
          required: false
        },
        {
          id: 'anchorTorqueVerification_photo',
          type: 'photo',
          label: 'EMB_M7 - Anchor torque test documentation',
          description: 'Document anchor torque verification test and results'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.anchorRodMillCertificates || data.plateDimensionCheck) {
          narrative += 'Field testing and quality control performed per applicable standards. ';
          
          if (data.anchorRodMillCertificates) {
            narrative += `Anchor rod mill certificates: ${data.anchorRodMillCertificates}. `;
          }
          
          if (data.plateDimensionCheck) {
            narrative += `Plate dimension check: ${data.plateDimensionCheck}. `;
          }
        }
        
        if (data.boltEmbedmentAlignmentCheck) {
          narrative += `Bolt embedment & alignment check: ${data.boltEmbedmentAlignmentCheck}. `;
        }
        
        if (data.epoxyMaterialTensileTest) {
          narrative += `Epoxy material & tensile test: ${data.epoxyMaterialTensileTest}. `;
        }
        
        if (data.weldStudPullOutTest) {
          narrative += `Weld stud pull-out test: ${data.weldStudPullOutTest}. `;
        }
        
        if (data.groutCompressiveStrength) {
          narrative += `Grout compressive strength: ${data.groutCompressiveStrength}. `;
        }
        
        if (data.anchorTorqueVerification) {
          narrative += `Anchor torque verification: ${data.anchorTorqueVerification}.`;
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
    'embedPlateSizeThickness_photo': 'EMB_1',
    'anchorRodTypeSizeEmbedment_photo': 'EMB_2',
    'plateLocationElevation_photo': 'EMB_3',
    'alignmentTolerance_photo': 'EMB_4',
    'sleeveBlockOutCoordination_photo': 'EMB_5',
    'weldedStudAnchors_photo': 'EMB_6',
    'epoxyAnchorInstallation_photo': 'EMB_7',
    'groutUnderBasePlates_photo': 'EMB_8',
    
    // Materials & Testing photos
    'anchorRodMillCertificates_photo': 'EMB_M1',
    'plateDimensionCheck_photo': 'EMB_M2',
    'boltEmbedmentAlignmentCheck_photo': 'EMB_M3',
    'epoxyMaterialTensileTest_photo': 'EMB_M4',
    'weldStudPullOutTest_photo': 'EMB_M5',
    'groutCompressiveStrength_photo': 'EMB_M6',
    'anchorTorqueVerification_photo': 'EMB_M7'
  }
};