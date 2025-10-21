// config/inspections/ductworkConfig.ts

import { InspectionConfig } from './types';

export const ductworkConfig: InspectionConfig = {
  id: 'ductwork',
  title: 'Ductwork Inspection',
  subtitle: 'HVAC - Supply, Return & Exhaust Ductwork Systems',
  defaultInspectionItem: 'Ductwork Systems',
  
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
          placeholder: 'Supply, return & exhaust ductwork installation, sealing, insulation & testing',
          required: false
        },
        {
          id: 'inspectionLocation',
          type: 'text',
          label: 'In',
          placeholder: 'Supply & Return Ducts - Floors 2-5, Mechanical Rooms',
          required: false
        },
        {
          id: 'drawingsVerified',
          type: 'text',
          label: 'Drawings verified',
          placeholder: 'M-101.00 (Duct Layout); M-201.00 (Details & Schedules)',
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
          placeholder: 'DW-Sub001 (Fabrication); DW-Sub002 (Insulation)',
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
          placeholder: 'SMACNA HVAC Duct Construction; NFPA 90A; IMC',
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
          id: 'ductMaterialGauge',
          type: 'text',
          label: 'Duct material & gauge',
          placeholder: 'Galvanized steel, 24 gauge supply, 26 gauge return',
          required: false
        },
        {
          id: 'ductMaterialGauge_photo',
          type: 'photo',
          label: 'DW_1 - Duct Material & Gauge Verification',
          description: 'Document duct material and gauge specifications'
        },
        {
          id: 'ductSizingLayout',
          type: 'text',
          label: 'Duct sizing & layout',
          placeholder: 'Main supply: 24"×12", branches per schedule DW-201.00',
          required: false
        },
        {
          id: 'ductSizingLayout_photo',
          type: 'photo',
          label: 'DW_2 - Duct Sizing & Layout Verification',
          description: 'Document duct sizes and routing per drawings'
        },
        {
          id: 'ductSupportsHangers',
          type: 'text',
          label: 'Duct supports & hangers',
          placeholder: 'Trapeze hangers @ 10\' O.C., duct strap @ 8\' O.C.',
          required: false
        },
        {
          id: 'ductSupportsHangers_photo',
          type: 'photo',
          label: 'DW_3 - Support & Hanger Installation',
          description: 'Document duct support and hanger installation'
        },
        {
          id: 'ductJointsSealing',
          type: 'text',
          label: 'Duct joints & sealing',
          placeholder: 'Transverse joints: Pittsburgh seam; Longitudinal: snap lock',
          required: false
        },
        {
          id: 'ductJointsSealing_photo',
          type: 'photo',
          label: 'DW_4 - Joint Sealing & Connection Detail',
          description: 'Document duct joint construction and sealing'
        },
        {
          id: 'insulationType',
          type: 'text',
          label: 'Insulation type & thickness',
          placeholder: 'Fiberglass duct wrap, 2" thick, R-8 rating',
          required: false
        },
        {
          id: 'insulationType_photo',
          type: 'photo',
          label: 'DW_5 - Insulation Installation',
          description: 'Document insulation type, thickness and installation'
        },
        {
          id: 'vaporBarrierInstallation',
          type: 'text',
          label: 'Vapor barrier installation',
          placeholder: 'FSK (Foil-Scrim-Kraft) facing, joints sealed with tape',
          required: false
        },
        {
          id: 'vaporBarrierInstallation_photo',
          type: 'photo',
          label: 'DW_6 - Vapor Barrier & Sealing',
          description: 'Document vapor barrier installation and sealing'
        },
        {
          id: 'dampersInstallation',
          type: 'text',
          label: 'Dampers & controls',
          placeholder: 'Volume dampers in branches, motorized dampers per schedule',
          required: false
        },
        {
          id: 'dampersInstallation_photo',
          type: 'photo',
          label: 'DW_7 - Damper Installation & Access',
          description: 'Document damper installation and accessibility'
        },
        {
          id: 'fireSmokeBarriers',
          type: 'text',
          label: 'Fire/smoke dampers',
          placeholder: 'Fire dampers at rated partitions, UL listed',
          required: false
        },
        {
          id: 'fireSmokeBarriers_photo',
          type: 'photo',
          label: 'DW_8 - Fire/Smoke Damper Installation',
          description: 'Document fire/smoke damper installation and rating'
        },
        {
          id: 'accessPanels',
          type: 'text',
          label: 'Access panels & cleanouts',
          placeholder: 'Access panels at dampers, cleanouts at direction changes',
          required: false
        },
        {
          id: 'accessPanels_photo',
          type: 'photo',
          label: 'DW_9 - Access Panel & Cleanout Installation',
          description: 'Document access panel and cleanout locations'
        },
        {
          id: 'testingBalancing',
          type: 'text',
          label: 'Testing & balancing',
          placeholder: 'Duct leakage test: <6 CFM/100 ft² @ 1" WG',
          required: false
        },
        {
          id: 'testingBalancing_photo',
          type: 'photo',
          label: 'DW_10 - Duct Leakage Test Setup',
          description: 'Document duct leakage testing equipment and results'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.ductMaterialGauge) {
          narrative += `Duct material & gauge: ${data.ductMaterialGauge}. `;
        }
        
        if (data.ductSizingLayout) {
          narrative += `Duct sizing & layout: ${data.ductSizingLayout}. `;
        }
        
        if (data.ductSupportsHangers) {
          narrative += `Duct supports & hangers: ${data.ductSupportsHangers}. `;
        }
        
        if (data.ductJointsSealing) {
          narrative += `Duct joints & sealing: ${data.ductJointsSealing}. `;
        }
        
        if (data.insulationType) {
          narrative += `Insulation type & thickness: ${data.insulationType}. `;
        }
        
        if (data.vaporBarrierInstallation) {
          narrative += `Vapor barrier installation: ${data.vaporBarrierInstallation}. `;
        }
        
        if (data.dampersInstallation) {
          narrative += `Dampers & controls: ${data.dampersInstallation}. `;
        }
        
        if (data.fireSmokeBarriers) {
          narrative += `Fire/smoke dampers: ${data.fireSmokeBarriers}. `;
        }
        
        if (data.accessPanels) {
          narrative += `Access panels & cleanouts: ${data.accessPanels}. `;
        }
        
        if (data.testingBalancing) {
          narrative += `Testing & balancing: ${data.testingBalancing}.`;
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
          id: 'ductMaterialCertificates',
          type: 'text',
          label: 'Duct material certificates',
          placeholder: 'Galvanized steel per ASTM A653/A924',
          required: false
        },
        {
          id: 'ductMaterialCertificates_photo',
          type: 'photo',
          label: 'DW_M1 - Material Certificate & Specifications',
          description: 'Document material certificates and specifications'
        },
        {
          id: 'insulationMaterialData',
          type: 'text',
          label: 'Insulation material data',
          placeholder: 'Fiberglass: R-8, flame spread index <25',
          required: false
        },
        {
          id: 'insulationMaterialData_photo',
          type: 'photo',
          label: 'DW_M2 - Insulation Material Data Sheet',
          description: 'Document insulation material properties and ratings'
        },
        {
          id: 'sealantAdhesiveData',
          type: 'text',
          label: 'Sealant & adhesive data',
          placeholder: 'Duct sealant: UL 181A/B listed, -40°F to +200°F',
          required: false
        },
        {
          id: 'sealantAdhesiveData_photo',
          type: 'photo',
          label: 'DW_M3 - Sealant & Adhesive Specifications',
          description: 'Document sealant and adhesive product data'
        },
        {
          id: 'damperCertificates',
          type: 'text',
          label: 'Damper certificates',
          placeholder: 'Fire dampers: UL 555, smoke dampers: UL 555S',
          required: false
        },
        {
          id: 'damperCertificates_photo',
          type: 'photo',
          label: 'DW_M4 - Damper UL Listing & Certificates',
          description: 'Document damper UL listings and certificates'
        },
        {
          id: 'leakageTestResults',
          type: 'text',
          label: 'Duct leakage test results',
          placeholder: 'Supply: 4.2 CFM/100 ft²; Return: 3.8 CFM/100 ft²',
          required: false
        },
        {
          id: 'leakageTestResults_photo',
          type: 'photo',
          label: 'DW_M5 - Leakage Test Results Documentation',
          description: 'Document duct leakage test results and compliance'
        },
        {
          id: 'airflowMeasurements',
          type: 'text',
          label: 'Airflow measurements',
          placeholder: 'Supply: 2,400 CFM design, 2,380 CFM measured',
          required: false
        },
        {
          id: 'airflowMeasurements_photo',
          type: 'photo',
          label: 'DW_M6 - Airflow Measurement Documentation',
          description: 'Document airflow measurements and balancing results'
        }
      ],
      narrativeTemplate: (data) => {
        let narrative = '';
        
        if (data.ductMaterialCertificates || data.insulationMaterialData) {
          narrative += 'Material verification and testing performed per applicable standards. ';
          
          if (data.ductMaterialCertificates) {
            narrative += `Duct material certificates: ${data.ductMaterialCertificates}. `;
          }
          
          if (data.insulationMaterialData) {
            narrative += `Insulation material data: ${data.insulationMaterialData}. `;
          }
        }
        
        if (data.sealantAdhesiveData) {
          narrative += `Sealant & adhesive data: ${data.sealantAdhesiveData}. `;
        }
        
        if (data.damperCertificates) {
          narrative += `Damper certificates: ${data.damperCertificates}. `;
        }
        
        if (data.leakageTestResults) {
          narrative += `Duct leakage test results: ${data.leakageTestResults}. `;
        }
        
        if (data.airflowMeasurements) {
          narrative += `Airflow measurements: ${data.airflowMeasurements}.`;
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
    // Materials & Testing photos
    'mainTrunkTesting_photo': 'DW1_M1',
    'airLeakageTest_photo': 'DW1_M2',
    'insulationRValue_photo': 'DW1_M3',
    'flexConnectorTest_photo': 'DW1_M4'
  }
};