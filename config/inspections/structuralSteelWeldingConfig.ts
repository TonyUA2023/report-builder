// config/inspections/structuralSteelWeldingConfig.ts

import { InspectionConfig } from './types';

export const structuralSteelWeldingConfig: InspectionConfig = {
  id: 'structural-steel-welding',
  title: 'Structural Steel & Welding Inspection',
  subtitle: 'Special Inspection - Structural Steel Welding & Bolting',
  defaultInspectionItem: 'Structural Steel & Welding',
  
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
          placeholder: 'Structural Steel – Welding & Bolting',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: '(Specify structural element and location)',
          required: false
        },
        {
          id: 'layoutVerifiedDrawings',
          type: 'text',
          label: 'Layout verified per drawings',
          placeholder: 'S-104.00, S-105.00, S-200.00, S-201.00, S-303.00',
          required: false
        },
        {
          id: 'layoutApprovedDate',
          type: 'date',
          label: 'Approved on',
          required: false
        },
        {
          id: 'shopDrawings',
          type: 'text',
          label: 'Shop drawings',
          placeholder: 'WPS-001, DWG-A1, Spec-B3',
          required: false
        },
        {
          id: 'shopDrawingsApprovedDate',
          type: 'date',
          label: 'Approved on',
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
        
        if (data.shopDrawings) {
          narrative += `Shop drawings ${data.shopDrawings}`;
          if (data.shopDrawingsApprovedDate) {
            narrative += ` approved on ${data.shopDrawingsApprovedDate}`;
          }
          narrative += '.';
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
          id: 'connectionVerification',
          type: 'text',
          label: 'Inspection was performed verifying column and beam connections at location',
          placeholder: '[Grid Location]; [Connection Type]',
          required: false
        },
        {
          id: 'connectionVerification_photo',
          type: 'photo',
          label: 'STL_1 - Overall Steel Installation – Columns & Beams',
          description: 'Document overall steel installation showing columns and beams'
        },
        {
          id: 'memberSizesVerified',
          type: 'text',
          label: 'Member sizes were verified: column __, beam __, girder __',
          placeholder: '[Member Sizes]',
          required: false
        },
        {
          id: 'memberSizesVerified_photo',
          type: 'photo',
          label: 'STL_2 - Verified Member Sizes',
          description: 'Document verified member sizes for columns, beams, and girders'
        },
        {
          id: 'boltSpecifications',
          type: 'text',
          label: 'Bolt specifications confirmed: ASTM __; diameter __; spacing __" O.C.',
          placeholder: '[Bolt Spec]; [Diameter]; [Spacing]',
          required: false
        },
        {
          id: 'boltSpecifications_photo',
          type: 'photo',
          label: 'STL_3 - Bolt Certificate & Spec',
          description: 'Document bolt specifications and certificate verification'
        },
        {
          id: 'boltInstallationMethod',
          type: 'text',
          label: 'Bolt installation method: __ with tension verified at __ ft-lbs',
          placeholder: '[Installation Method]; [Tension Verification]',
          required: false
        },
        {
          id: 'boltInstallationMethod_photo',
          type: 'photo',
          label: 'STL_4 - Bolt Installation & Tensioning',
          description: 'Document bolt installation method and tensioning process'
        },
        {
          id: 'nutWasherSpecs',
          type: 'text',
          label: 'Nut and washer specs: Nut * ", Washer OD*ID*Thk = * x __"',
          placeholder: '[Nut Spec]; [Washer Spec]',
          required: false
        },
        {
          id: 'nutWasherSpecs_photo',
          type: 'photo',
          label: 'STL_5 - Nut and Washer Configuration',
          description: 'Document nut and washer specifications and configuration'
        },
        {
          id: 'weldTypesObserved',
          type: 'text',
          label: 'Weld types observed: Groove [ ], Fillet [ ], Stud [ ] with size __" at __ location',
          placeholder: '[Weld Type]; [Weld Size]; [Location]',
          required: false
        },
        {
          id: 'weldTypesObserved_photo',
          type: 'photo',
          label: 'STL_6 - Weld Profile & Location',
          description: 'Document weld types observed and their profiles at specified locations'
        },
        {
          id: 'weldPrepVerified',
          type: 'text',
          label: 'Weld prep verified: bevel angle __°, root opening __"',
          placeholder: '[Bevel]; [Root Opening]',
          required: false
        },
        {
          id: 'weldPrepVerified_photo',
          type: 'photo',
          label: 'STL_7 - Joint Prep & Bevel / Root Detail',
          description: 'Document joint preparation showing bevel angle and root opening'
        },
        {
          id: 'studWelding',
          type: 'text',
          label: 'Stud welding: Spec __; spacing __; bend test result: __',
          placeholder: '[Stud Spec]; [Spacing]; [Bend Test Result]',
          required: false
        },
        {
          id: 'studWelding_photo',
          type: 'photo',
          label: 'STL_8 - Stud Weld Pattern & Bend Test',
          description: 'Document stud welding pattern and bend test results'
        },
        {
          id: 'ndtApplied',
          type: 'text',
          label: 'NDT applied where required: UT [ ], RT [ ], MT [ ], PT [ ]',
          placeholder: '[NDT Methods]; [Areas Tested]',
          required: false
        },
        {
          id: 'ndtApplied_photo',
          type: 'photo',
          label: 'STL_9 - NDT Methods Applied',
          description: 'Document NDT methods applied and testing areas'
        },
        {
          id: 'visualInspectionConfirmed',
          type: 'text',
          label: 'Visual inspection confirmed continuity, alignment, and reinforcement placement',
          placeholder: '[General Observations]',
          required: false
        },
        {
          id: 'visualInspectionConfirmed_photo',
          type: 'photo',
          label: 'STL_10 - General View of Connections',
          description: 'Document general view of connections showing continuity and alignment'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.connectionVerification) {
          narrative += `Inspection was performed verifying column and beam connections at location: ${data.connectionVerification}. `;
        }
        
        if (data.memberSizesVerified) {
          narrative += `Member sizes were verified: ${data.memberSizesVerified}. `;
        }
        
        if (data.boltSpecifications) {
          narrative += `Bolt specifications confirmed: ${data.boltSpecifications}. `;
        }
        
        if (data.boltInstallationMethod) {
          narrative += `Bolt installation method: ${data.boltInstallationMethod}. `;
        }
        
        if (data.nutWasherSpecs) {
          narrative += `Nut and washer specs: ${data.nutWasherSpecs}. `;
        }
        
        if (data.weldTypesObserved) {
          narrative += `Weld types observed: ${data.weldTypesObserved}. `;
        }
        
        if (data.weldPrepVerified) {
          narrative += `Weld prep verified: ${data.weldPrepVerified}. `;
        }
        
        if (data.studWelding) {
          narrative += `Stud welding: ${data.studWelding}. `;
        }
        
        if (data.ndtApplied) {
          narrative += `NDT applied where required: ${data.ndtApplied}. `;
        }
        
        if (data.visualInspectionConfirmed) {
          narrative += `Visual inspection confirmed continuity, alignment, and reinforcement placement: ${data.visualInspectionConfirmed}.`;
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
          id: 'wpsId',
          type: 'text',
          label: 'WPS ID',
          placeholder: '(e.g. WPS-001)',
          required: false
        },
        {
          id: 'wpsId_photo',
          type: 'photo',
          label: 'STL_M1 - WPS Document Sample',
          description: 'Document WPS identification and specification sample'
        },
        {
          id: 'welderQualification',
          type: 'text',
          label: 'Welder Qualification',
          placeholder: 'Welder ID __; Date __',
          required: false
        },
        {
          id: 'welderQualification_photo',
          type: 'photo',
          label: 'STL_M2 - Welder ID & Cert Date',
          description: 'Document welder qualification ID and certification date'
        },
        {
          id: 'fillerMetalElectrode',
          type: 'text',
          label: 'Filler Metal / Electrode',
          placeholder: 'AWS E7018 / Equivalent',
          required: false
        },
        {
          id: 'fillerMetalElectrode_photo',
          type: 'photo',
          label: 'STL_M3 - Filler Metal Sample',
          description: 'Document filler metal/electrode type and specification'
        },
        {
          id: 'boltMillCertificates',
          type: 'text',
          label: 'Bolt Mill Certificates',
          placeholder: 'Cert # __; Grade __',
          required: false
        },
        {
          id: 'boltMillCertificates_photo',
          type: 'photo',
          label: 'STL_M4 - Bolt Mill Cert',
          description: 'Document bolt mill certificates and grade verification'
        },
        {
          id: 'torqueToolCalibration',
          type: 'text',
          label: 'Torque Tool Calibration',
          placeholder: 'Cal Date: __; Next Due: __',
          required: false
        },
        {
          id: 'torqueToolCalibration_photo',
          type: 'photo',
          label: 'STL_M5 - Torque Tool Calibration Data',
          description: 'Document torque tool calibration data and due dates'
        },
        {
          id: 'ndtSetup',
          type: 'text',
          label: 'NDT Setup',
          placeholder: 'UT [ ] RT [ ] MT [ ] PT [ ]',
          required: false
        },
        {
          id: 'ndtSetup_photo',
          type: 'photo',
          label: 'STL_M6 - NDT Equipment Photo',
          description: 'Document NDT equipment setup and configuration'
        },
        {
          id: 'studBendTest',
          type: 'text',
          label: 'Stud Bend Test',
          placeholder: '30° Bend    Result: Pass / Fail',
          required: false
        },
        {
          id: 'studBendTest_photo',
          type: 'photo',
          label: 'STL_M7 - Bend Test Photo',
          description: 'Document stud bend test setup and results'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.wpsId || data.welderQualification) {
          narrative += 'Field testing and quality control performed per applicable standards. ';
          
          if (data.wpsId) {
            narrative += `WPS ID: ${data.wpsId}. `;
          }
          
          if (data.welderQualification) {
            narrative += `Welder Qualification: ${data.welderQualification}. `;
          }
        }
        
        if (data.fillerMetalElectrode) {
          narrative += `Filler Metal / Electrode: ${data.fillerMetalElectrode}. `;
        }
        
        if (data.boltMillCertificates) {
          narrative += `Bolt Mill Certificates: ${data.boltMillCertificates}. `;
        }
        
        if (data.torqueToolCalibration) {
          narrative += `Torque Tool Calibration: ${data.torqueToolCalibration}. `;
        }
        
        if (data.ndtSetup) {
          narrative += `NDT Setup: ${data.ndtSetup}. `;
        }
        
        if (data.studBendTest) {
          narrative += `Stud Bend Test: ${data.studBendTest}.`;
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
    'connectionVerification_photo': 'STL_1',
    'memberSizesVerified_photo': 'STL_2',
    'boltSpecifications_photo': 'STL_3',
    'boltInstallationMethod_photo': 'STL_4',
    'nutWasherSpecs_photo': 'STL_5',
    'weldTypesObserved_photo': 'STL_6',
    'weldPrepVerified_photo': 'STL_7',
    'studWelding_photo': 'STL_8',
    'ndtApplied_photo': 'STL_9',
    'visualInspectionConfirmed_photo': 'STL_10',
    
    // Materials & Testing photos
    'wpsId_photo': 'STL_M1',
    'welderQualification_photo': 'STL_M2',
    'fillerMetalElectrode_photo': 'STL_M3',
    'boltMillCertificates_photo': 'STL_M4',
    'torqueToolCalibration_photo': 'STL_M5',
    'ndtSetup_photo': 'STL_M6',
    'studBendTest_photo': 'STL_M7'
  }
};