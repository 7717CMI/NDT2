'use client'

import { useState } from 'react'

// ============================================================
// DATA DEFINITIONS
// ============================================================

interface CompanyRow {
  customerName: string
  companyName: string
  country: string
  typeOfBusiness: string
  riskInvolved: string
  otherKeyInsights: string
  keyContactPerson: string
  designationRole: string
  emailAddress: string
  phoneWhatsApp: string
  linkedInProfile: string
  websiteURL: string
  // Proposition 2 extra columns
  typesOfThreats?: string
  pastIncidents?: string
  othersAssetSafety?: string
  // Proposition 3 extra columns
  decisionMakers?: string
  procurementMethod?: string
  approxBudget?: string
  typeOfNDTRequired?: string
  serviceIntensity?: string
  preferredContractDuration?: string
  technologyExpectations?: string
  otherKeyDetails?: string
  customerBenchmarking?: string
  additionalComments?: string
}

const companyData: CompanyRow[] = [
  {
    customerName: 'Thorlabs OEM/Systems',
    companyName: 'Thorlabs',
    country: 'USA',
    typeOfBusiness: 'OCT systems + OEM imaging modules',
    riskInvolved: 'OCT image quality limits due to',
    otherKeyInsights: 'Global sales footprint; strong OCT portfolio',
    keyContactPerson: 'xx',
    designationRole: 'OEM Product Manager / OCT Engineering Lead',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'thorlabs.com',
    typesOfThreats: 'Low SNR, insufficient bandwidth, thermal drift, coherence',
    pastIncidents: 'New product refresh cycles; customer',
    othersAssetSafety: 'Quality + uptime risk',
    decisionMakers: 'VP Engineering, Product',
    procurementMethod: 'Vendor qualification + RFQ',
    approxBudget: 'High',
    typeOfNDTRequired: 'OCT (SD/SS)',
    serviceIntensity: 'Continuous (OEM programs)',
    preferredContractDuration: 'Yearly / multi-year',
    technologyExpectations: 'Digital logs, performance stability, low',
    otherKeyDetails: 'ISO supplier requirements; export',
    customerBenchmarking: 'Very high priority; attractiveness',
    additionalComments: 'Priority target; pitch low-noise',
  },
  {
    customerName: 'OCT NDT OEM',
    companyName: 'Wasatch Photonics',
    country: 'USA',
    typeOfBusiness: 'OCT components for NDT + spectrometers',
    riskInvolved: 'Subsurface defect detectability;',
    otherKeyInsights: 'Explicitly positions OCT for NDT; enables Industrial NDT',
    keyContactPerson: 'xx',
    designationRole: 'OCT Division / BD',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'wasatchphotonics.com',
    typesOfThreats: 'Layer defects, voids, non-uniformity; throughput',
    pastIncidents: 'Industrial NDT adoption pushes',
    othersAssetSafety: 'Quality + scrap risk',
    decisionMakers: 'GM OCT Division, Product',
    procurementMethod: 'RFQ + technical evaluation',
    approxBudget: 'Medium-High',
    typeOfNDTRequired: 'OCT for NDT + periodic',
    serviceIntensity: 'Project + periodic',
    preferredContractDuration: 'Project / yearly',
    technologyExpectations: 'Inline-ready stability, compactness',
    otherKeyDetails: 'Industrial compliance; customer',
    customerBenchmarking: 'High attractiveness; strong',
    additionalComments: 'Strong industrial NDT OCT reference',
  },
  {
    customerName: 'Industrial OCT Sensor OEM',
    companyName: 'MABRI.VISION',
    country: 'Germany',
    typeOfBusiness: 'Industrial OCT sensors for QC',
    riskInvolved: 'Missed micro-defects in production;',
    otherKeyInsights: 'Industrial QC focus; machine vision',
    keyContactPerson: 'xx',
    designationRole: 'CTO/Engineering',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'mabri.vision',
    typesOfThreats: 'Pores/voids/runout/3D form errors',
    pastIncidents: 'Factory QA modernization',
    othersAssetSafety: 'Production downtime risk',
    decisionMakers: 'Managing Director, Head of Product',
    procurementMethod: 'RFQ + pilot line',
    approxBudget: 'Medium',
    typeOfNDTRequired: 'Industrial OCT sensors',
    serviceIntensity: 'Continuous/in line',
    preferredContractDuration: 'Yearly',
    technologyExpectations: 'Calibration tools + digital traceability',
    otherKeyDetails: 'Plant safety + machine guarding',
    customerBenchmarking: 'High fit; medium scale; strong',
    additionalComments: 'Great for industrial references',
  },
  {
    customerName: 'SS-OCT Engine OEM',
    companyName: 'Excelitas (Axsun)',
    country: 'USA',
    typeOfBusiness: 'Swept-source OCT lasers/systems',
    riskInvolved: 'Performance limits in tuning range/sweep',
    otherKeyInsights: 'Axsun branded SS-OCT engines/systems',
    keyContactPerson: 'xx',
    designationRole: 'Product / Engineering',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'excelitas.com',
    typesOfThreats: 'Sweep nonlinearity, coherence length constraints',
    pastIncidents: 'OEM demand cycles',
    othersAssetSafety: 'Product liability risk',
    decisionMakers: 'Product VP, R&D, Strategic Sourcing',
    procurementMethod: 'Vendor approval + RFQ',
    approxBudget: 'High',
    typeOfNDTRequired: 'SS-OCT',
    serviceIntensity: 'Continuous (OEM)',
    preferredContractDuration: 'Multi-year',
    technologyExpectations: 'Compact, low noise, stable output',
    otherKeyDetails: 'Medical/industrial regulatory; Supplier audits',
    customerBenchmarking: 'High attractiveness; indirect',
    additionalComments: 'Compete-by-architecture; also partner',
  },
  {
    customerName: 'OCT Tech OEM',
    companyName: 'Santec',
    country: 'Japan',
    typeOfBusiness: 'Lasers + OCT systems/tech',
    riskInvolved: 'Performance constraints in SS-OCT; integration',
    otherKeyInsights: 'Photonics OEM with OCT technology;',
    keyContactPerson: 'xx',
    designationRole: 'OCT Product Lead',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'santec.com',
    typesOfThreats: 'Noise, sweep linearity, thermal drift',
    pastIncidents: 'Product upgrades',
    othersAssetSafety: 'Warranty risk',
    decisionMakers: 'Product Director, Engineering',
    procurementMethod: 'RFQ + co-dev',
    approxBudget: 'Medium-High',
    typeOfNDTRequired: 'SS-OCT / OCT subsystems',
    serviceIntensity: 'OEM program',
    preferredContractDuration: 'Yearly',
    technologyExpectations: 'Compact, low noise, stable output',
    otherKeyDetails: 'Supplier audits',
    customerBenchmarking: 'High fit; APAC anchor',
    additionalComments: 'APAC anchor; consider co-dev',
  },
  {
    customerName: 'OCT Subsystem Supplier',
    companyName: 'Luna Innovations',
    country: 'USA',
    typeOfBusiness: 'OCT products/subsystems',
    riskInvolved: 'Sensitivity/accuracy for fiber-based OCT',
    otherKeyInsights: 'Offers OCT products + customized',
    keyContactPerson: 'xx',
    designationRole: 'Program Manager',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'lunainc.com',
    typesOfThreats: 'Polarization errors, delay control issues',
    pastIncidents: 'New subsystem program bids',
    othersAssetSafety: 'Quality risk',
    decisionMakers: 'Engineering Director, Sourcing',
    procurementMethod: 'RFQ + engineering validation',
    approxBudget: 'Medium',
    typeOfNDTRequired: 'OCT subsystems',
    serviceIntensity: 'Project-based',
    preferredContractDuration: 'Project/yearly',
    technologyExpectations: 'Data integrity + calibration',
    otherKeyDetails: 'Export controls; ISoune',
    customerBenchmarking: 'Medium-High; good co-dev',
    additionalComments: 'Good partner for subsystem-level',
  },
  {
    customerName: 'Machine Vision OCT OEM',
    companyName: 'JADAK (Novanta)',
    country: 'USA',
    typeOfBusiness: 'OCT imaging for machine vision',
    riskInvolved: 'Inline QC accuracy; integration',
    otherKeyInsights: 'Builds OCT imaging solutions tailored',
    keyContactPerson: 'xx',
    designationRole: 'Engineering Lead',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'jadaktech.com',
    typesOfThreats: 'Inline false rejects/escapes',
    pastIncidents: 'Factory automation trends',
    othersAssetSafety: 'Production risk',
    decisionMakers: 'Engineering, Product',
    procurementMethod: 'RFQ + pilot',
    approxBudget: 'Medium',
    typeOfNDTRequired: 'OCT machine vision',
    serviceIntensity: 'Continuous',
    preferredContractDuration: 'Yearly',
    technologyExpectations: 'FPGA/analytics integration',
    otherKeyDetails: 'Industrial safety compliance',
    customerBenchmarking: 'High fit for inline OCT',
    additionalComments: 'Strong inline QC+ alignment',
  },
  {
    customerName: 'OCT OEM',
    companyName: 'Carl Zeiss Meditec',
    country: 'Germany',
    typeOfBusiness: 'OCT devices',
    riskInvolved: 'Image quality + reliability',
    otherKeyInsights: 'Major OCT OEM; global footprint; spec-driven',
    keyContactPerson: 'xx',
    designationRole: 'Supply Chain / R&D',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'zeiss.com',
    typesOfThreats: 'Resolution/contrast limits',
    pastIncidents: 'Product refresh cycles',
    othersAssetSafety: 'Regulatory risk',
    decisionMakers: 'R&D, QA, Sourcing',
    procurementMethod: 'Qualified supplier + RFQ',
    approxBudget: 'High',
    typeOfNDTRequired: 'OCT',
    serviceIntensity: 'Continuous',
    preferredContractDuration: 'Multi-year',
    technologyExpectations: 'Traceability + stability',
    otherKeyDetails: 'ISO/medical compliance',
    customerBenchmarking: 'High value; long cycle',
    additionalComments: 'Long qualification; high volumes',
  },
  {
    customerName: 'OCT OEM',
    companyName: 'Topcon Healthcare',
    country: 'Japan',
    typeOfBusiness: 'Swept-source OCT',
    riskInvolved: 'Imaging depth/contrast; uptime',
    otherKeyInsights: 'Swept-source OCT product line',
    keyContactPerson: 'xx',
    designationRole: 'Product / R&D',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'topconhealthcare.com',
    typesOfThreats: 'Depth penetration limits',
    pastIncidents: 'Competitive product upgrades',
    othersAssetSafety: 'Regulatory risk',
    decisionMakers: 'Product VP, R&D, QA',
    procurementMethod: 'Approved vendor list',
    approxBudget: 'High',
    typeOfNDTRequired: 'SS-OCT',
    serviceIntensity: 'Continuous',
    preferredContractDuration: 'Multi-year',
    technologyExpectations: 'Imaging stability, low noise',
    otherKeyDetails: 'Medical compliance',
    customerBenchmarking: 'Medium-High',
    additionalComments: 'Could be architecture connector',
  },
  {
    customerName: 'Ophthalmic OCT OEM',
    companyName: 'Heidelberg Engineering',
    country: 'Germany',
    typeOfBusiness: 'OCT imaging platform',
    riskInvolved: 'Image quality + system uptime',
    otherKeyInsights: 'Global installed base; ongoing upgrades',
    keyContactPerson: 'xx',
    designationRole: 'Product / R&D',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'heidelbergengineering.com',
    typesOfThreats: 'Imaging artifacts',
    pastIncidents: 'Product roadmap updates',
    othersAssetSafety: 'Regulatory risk',
    decisionMakers: 'Product, R&D, QA',
    procurementMethod: 'Vendor qualification',
    approxBudget: 'Medium-High',
    typeOfNDTRequired: 'OCT',
    serviceIntensity: 'Continuous',
    preferredContractDuration: 'Multi-year',
    technologyExpectations: 'Digital reporting, stable output',
    otherKeyDetails: 'Medical compliance',
    customerBenchmarking: 'Medium-High',
    additionalComments: 'Long cycle; high reference',
  },
  {
    customerName: 'OCT OEM',
    companyName: 'Canon Medical / Canon',
    country: 'Japan',
    typeOfBusiness: 'OCT devices',
    riskInvolved: 'Imaging performance; reliability',
    otherKeyInsights: 'Canon OCT products/tech; global footprint',
    keyContactPerson: 'xx',
    designationRole: 'Product / R&D',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'canon.com',
    typesOfThreats: 'Imaging noise/contrast',
    pastIncidents: 'Product launches',
    othersAssetSafety: 'Regulatory risk',
    decisionMakers: 'R&D, QA',
    procurementMethod: 'RFQ',
    approxBudget: 'Medium-High',
    typeOfNDTRequired: 'OCT',
    serviceIntensity: 'Continuous',
    preferredContractDuration: 'Multi-year',
    technologyExpectations: 'Stable performance + AI workflows',
    otherKeyDetails: 'Medical compliance',
    customerBenchmarking: 'Medium',
    additionalComments: 'Consider as strategic long-term target',
  },
  {
    customerName: 'Custom OCT OEM',
    companyName: 'Lumedica',
    country: 'USA',
    typeOfBusiness: 'OCT systems + customization',
    riskInvolved: 'Industrial/OEM performance reliability',
    otherKeyInsights: 'Customizes OCT for research/industrial',
    keyContactPerson: 'xx',
    designationRole: 'Engineering / OEM Programs',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'lumedica.com',
    typesOfThreats: 'SNR limits; system integration',
    pastIncidents: 'Custom program demand',
    othersAssetSafety: 'Warranty risk',
    decisionMakers: 'CTO/Engineering, Procurement',
    procurementMethod: 'Project RFQ',
    approxBudget: 'Medium',
    typeOfNDTRequired: 'OCT',
    serviceIntensity: 'Project-based',
    preferredContractDuration: 'Project/yearly',
    technologyExpectations: 'Compact + cost-performance',
    otherKeyDetails: 'Lab safety rules',
    customerBenchmarking: 'High fit (OEM customization)',
    additionalComments: 'Strong near-term OEM customer',
  },
  {
    customerName: 'Intraop OCT OEM',
    companyName: 'Leica Microsystems',
    country: 'Germany',
    typeOfBusiness: 'Intraoperative OCT',
    riskInvolved: 'Real-time OCT clarity during procedure',
    otherKeyInsights: 'OCT imaging system product line',
    keyContactPerson: 'xx',
    designationRole: 'Product / R&D',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'leica-microsystems.com',
    typesOfThreats: 'Imaging clarity/stability',
    pastIncidents: 'Product iteration',
    othersAssetSafety: 'Regulatory risk',
    decisionMakers: 'Product, R&D, QA',
    procurementMethod: 'Vendor qualification',
    approxBudget: 'Medium-High',
    typeOfNDTRequired: 'OCT',
    serviceIntensity: 'Continuous',
    preferredContractDuration: 'Multi-year',
    technologyExpectations: 'Stable high contrast',
    otherKeyDetails: 'Medical compliance',
    customerBenchmarking: 'Medium',
    additionalComments: 'High brand value; long qualification',
  },
  {
    customerName: 'SS-OCT Biometry OEM',
    companyName: 'Haag-Streit',
    country: 'Switzerland',
    typeOfBusiness: 'Swept-source OCT diagnostics',
    riskInvolved: 'Measurement precision; uptime',
    otherKeyInsights: 'Eyestar 900 uses swept-source OCT tech',
    keyContactPerson: 'xx',
    designationRole: 'Product / R&D',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'haag-streit.com',
    typesOfThreats: 'Measurement drift',
    pastIncidents: 'Product rollouts',
    othersAssetSafety: 'Regulatory risk',
    decisionMakers: 'R&D, QA, Sourcing',
    procurementMethod: 'RFQ',
    approxBudget: 'Medium',
    typeOfNDTRequired: 'SS-OCT',
    serviceIntensity: 'Continuous',
    preferredContractDuration: 'Multi-year',
    technologyExpectations: 'Precision + stability',
    otherKeyDetails: 'Medical compliance',
    customerBenchmarking: 'Medium',
    additionalComments: 'Good EU reference account',
  },
  {
    customerName: 'OCT OEM',
    companyName: 'NIDEK',
    country: 'Japan',
    typeOfBusiness: 'OCT devices',
    riskInvolved: 'Imaging resolution, workflow speed',
    otherKeyInsights: 'OCT products incl. advanced systems',
    keyContactPerson: 'xx',
    designationRole: 'Product / R&D',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'nidek-intl.com',
    typesOfThreats: 'Imaging artifacts, speed limits',
    pastIncidents: 'Model upgrades',
    othersAssetSafety: 'Regulatory risk',
    decisionMakers: 'Product/R&D, QA',
    procurementMethod: 'RFQ',
    approxBudget: 'Medium',
    typeOfNDTRequired: 'OCT',
    serviceIntensity: 'Continuous',
    preferredContractDuration: 'Multi-year',
    technologyExpectations: 'Digital workflow integration',
    otherKeyDetails: 'Medical compliance',
    customerBenchmarking: 'Medium',
    additionalComments: 'APAC potential; longer cycles',
  },
  {
    customerName: 'OCT OEM',
    companyName: 'Visionix / Optovue',
    country: 'France/USA',
    typeOfBusiness: 'OCT devices',
    riskInvolved: 'Throughput + imaging stability',
    otherKeyInsights: 'Optovue Solix platform; global eye-care',
    keyContactPerson: 'xx',
    designationRole: 'Product / R&D',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'visionix.com',
    typesOfThreats: 'Noise/contrast',
    pastIncidents: 'Platform upgrades',
    othersAssetSafety: 'Regulatory risk',
    decisionMakers: 'Product VP, R&D',
    procurementMethod: 'Vendor list',
    approxBudget: 'Medium',
    typeOfNDTRequired: 'OCT/OCTA',
    serviceIntensity: 'Continuous',
    preferredContractDuration: 'Multi-year',
    technologyExpectations: 'Automation + reporting',
    otherKeyDetails: 'Medical compliance',
    customerBenchmarking: 'Medium',
    additionalComments: 'Useful for volume; confirm',
  },
  {
    customerName: 'OCT OEM',
    companyName: 'OPTOPOL Technology',
    country: 'Poland',
    typeOfBusiness: 'OCT devices',
    riskInvolved: 'Imaging quality + uptime',
    otherKeyInsights: 'REVO OCT portfolio; growing footprint',
    keyContactPerson: 'xx',
    designationRole: 'Product / R&D',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'optopol.com',
    typesOfThreats: 'Imaging artifacts',
    pastIncidents: 'Expansion/US subsidiary',
    othersAssetSafety: 'Regulatory risk',
    decisionMakers: 'R&D, QA, Sourcing',
    procurementMethod: 'RFQ',
    approxBudget: 'Medium',
    typeOfNDTRequired: 'OCT',
    serviceIntensity: 'Continuous',
    preferredContractDuration: 'Yearly',
    technologyExpectations: 'Stable imaging + workflow',
    otherKeyDetails: 'Medical compliance',
    customerBenchmarking: 'Medium',
    additionalComments: 'Emerging OEM; may be agile for',
  },
  {
    customerName: 'Anterior Segment OCT OEM',
    companyName: 'Tomey',
    country: 'Japan',
    typeOfBusiness: 'Ophthalmic diagnostics incl. OCT',
    riskInvolved: 'Measurement accuracy',
    otherKeyInsights: 'CASIA2 OCT product (anterior segment)',
    keyContactPerson: 'xx',
    designationRole: 'Product / R&D',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'tomey.com',
    typesOfThreats: 'Measurement drift',
    pastIncidents: 'Product refresh',
    othersAssetSafety: 'Regulatory risk',
    decisionMakers: 'R&D, QA',
    procurementMethod: 'RFQ',
    approxBudget: 'Medium',
    typeOfNDTRequired: 'OCT',
    serviceIntensity: 'Continuous',
    preferredContractDuration: 'Yearly',
    technologyExpectations: 'Precision + stability',
    otherKeyDetails: 'Medical compliance',
    customerBenchmarking: 'Medium',
    additionalComments: 'Target for niche/compact illumination',
  },
  {
    customerName: 'UWF + OCT OEM',
    companyName: 'Optos',
    country: 'UK',
    typeOfBusiness: 'Retinal imaging devices incl. OCT integration',
    riskInvolved: 'Image quality; system uptime',
    otherKeyInsights: 'Products integrate OCT (device lines);',
    keyContactPerson: 'xx',
    designationRole: 'Product / R&D',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'optos.com',
    typesOfThreats: 'Imaging quality',
    pastIncidents: 'Platform upgrades',
    othersAssetSafety: 'Regulatory risk',
    decisionMakers: 'Product, R&D, QA',
    procurementMethod: 'Vendor list',
    approxBudget: 'Medium-High',
    typeOfNDTRequired: 'OCT integrated',
    serviceIntensity: 'Continuous',
    preferredContractDuration: 'Multi-year',
    technologyExpectations: 'Fast imaging + digital workflow',
    otherKeyDetails: 'Medical compliance',
    customerBenchmarking: 'Medium-High',
    additionalComments: 'Confirm broadband source barrier; big upside if',
  },
  {
    customerName: 'Surgical Platform (OCT integrated)',
    companyName: 'Johnson & Johnson Vision',
    country: 'USA',
    typeOfBusiness: 'Surgical laser system uses OCT imaging',
    riskInvolved: 'Imaging precision during procedure',
    otherKeyInsights: 'Catalys system includes OCT imaging tech',
    keyContactPerson: 'xx',
    designationRole: 'Product / R&D',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'jnjvisionpro.com',
    typesOfThreats: 'Imaging precision',
    pastIncidents: 'Upgrade cycles',
    othersAssetSafety: 'Regulatory risk',
    decisionMakers: 'Product, R&D, QA',
    procurementMethod: 'Qualified supplier + RFQ',
    approxBudget: 'High',
    typeOfNDTRequired: 'OCT imaging module',
    serviceIntensity: 'Continuous',
    preferredContractDuration: 'Multi-year',
    technologyExpectations: 'Reliability + traceability',
    otherKeyDetails: 'Medical compliance',
    customerBenchmarking: 'High value; complex procurement',
    additionalComments: 'High entry barrier; big upside if validation',
  },
  {
    customerName: 'Applied Research (Industrial optics)',
    companyName: 'Fraunhofer IPT',
    country: 'Germany',
    typeOfBusiness: 'Applied R&D for production tech',
    riskInvolved: 'Industrial defect detection in layered/composite',
    otherKeyInsights: 'Strong industrial testbeds; project-based purchases;',
    keyContactPerson: 'xx',
    designationRole: 'Group Lead / PI',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'fraunhofer.de',
    typesOfThreats: 'Process defects',
    pastIncidents: 'Grant cycles',
    othersAssetSafety: 'Safety + lab risk',
    decisionMakers: 'PI, Lab Manager, Procurement',
    procurementMethod: 'Project tender',
    approxBudget: 'Medium',
    typeOfNDTRequired: 'OCT/optical inspection R&D',
    serviceIntensity: 'Project-based',
    preferredContractDuration: 'Project',
    technologyExpectations: 'Data capture + stability',
    otherKeyDetails: 'Lab safety + laser class rules',
    customerBenchmarking: 'High reference value',
    additionalComments: 'Target for validation pilots + co-dev',
  },
  {
    customerName: 'Applied Research (Photonics)',
    companyName: 'CEA-Leti',
    country: 'France',
    typeOfBusiness: 'Photonics R&D',
    riskInvolved: 'Device characterization limitations',
    otherKeyInsights: 'Advanced photonics programs;',
    keyContactPerson: 'xx',
    designationRole: 'PI / Lab Head',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'cea.fr',
    typesOfThreats: 'Metrology constraints',
    pastIncidents: 'Program launches',
    othersAssetSafety: 'Lab risk',
    decisionMakers: 'PI, Program Director',
    procurementMethod: 'Project tender',
    approxBudget: 'Medium',
    typeOfNDTRequired: 'Optical metrology/OCT R&D',
    serviceIntensity: 'Project',
    preferredContractDuration: 'Project',
    technologyExpectations: 'Instrument stability + portability',
    otherKeyDetails: 'Lab safety',
    customerBenchmarking: 'High reference; strategic relevance',
    additionalComments: 'Good for technical credibility & Gateway to OEMs/integrators',
  },
  {
    customerName: 'Applied Research (Semicon + photonics)',
    companyName: 'imec',
    country: 'Belgium',
    typeOfBusiness: 'R&D institute',
    riskInvolved: 'Thin-film/interface defect',
    otherKeyInsights: 'Strong semiconductor ecosystem; EU projects; pilot lines;',
    keyContactPerson: 'xx',
    designationRole: 'PI / Program Manager',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'imec-int.com',
    typesOfThreats: 'Thin-film defects',
    pastIncidents: 'New process nodes',
    othersAssetSafety: 'Environmental + cleanroom constraints',
    decisionMakers: 'Program leads',
    procurementMethod: 'Project + framework',
    approxBudget: 'Medium',
    typeOfNDTRequired: 'Optical metrology/OCT T-like',
    serviceIntensity: 'Project',
    preferredContractDuration: 'Project',
    technologyExpectations: 'Data integration',
    otherKeyDetails: 'Cleanroom rules',
    customerBenchmarking: 'High strategic relevance',
    additionalComments: 'Gateway to semicon OEMs/integrators',
  },
  {
    customerName: 'Applied Research (Industrial/defense tech)',
    companyName: 'TNO',
    country: 'Netherlands',
    typeOfBusiness: 'R&D institute',
    riskInvolved: 'Material inspection limits',
    otherKeyInsights: 'EU projects; pilot lines; Netherlands',
    keyContactPerson: 'xx',
    designationRole: 'PI / Project lead',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'tno.nl',
    typesOfThreats: 'Material defects',
    pastIncidents: 'Project cycles',
    othersAssetSafety: 'Safety risk',
    decisionMakers: 'Program manager',
    procurementMethod: 'Tender',
    approxBudget: 'Low-Medium',
    typeOfNDTRequired: 'Optical inspection R&D',
    serviceIntensity: 'Project',
    preferredContractDuration: 'Project',
    technologyExpectations: 'Stable source + portability',
    otherKeyDetails: 'Laser safety',
    customerBenchmarking: 'Good local reference',
    additionalComments: 'Strong local partnership potential',
  },
  {
    customerName: 'Applied Research (Manufacturing tech)',
    companyName: 'A*STAR',
    country: 'Singapore',
    typeOfBusiness: 'R&D institute',
    riskInvolved: 'Advanced inspection gaps',
    otherKeyInsights: 'APAC innovation hub; project procurement',
    keyContactPerson: 'xx',
    designationRole: 'PI / Lab Head',
    emailAddress: 'xx',
    phoneWhatsApp: 'xx',
    linkedInProfile: 'xx',
    websiteURL: 'a-star.edu.sg',
    typesOfThreats: 'Process defects',
    pastIncidents: 'Program cycles',
    othersAssetSafety: 'Lab safety',
    decisionMakers: 'PI, Program Director',
    procurementMethod: 'Tender',
    approxBudget: 'Low-Medium',
    typeOfNDTRequired: 'Optical inspection R&D',
    serviceIntensity: 'Project',
    preferredContractDuration: 'Project',
    technologyExpectations: 'Data + integration',
    otherKeyDetails: 'Lab safety',
    customerBenchmarking: 'Medium strategic',
    additionalComments: 'APAC credibility; partner to',
  },
]

// ============================================================
// TABLE COMPONENTS
// ============================================================

function PropositionTable({
  title,
  columns,
  data
}: {
  title: string
  columns: { key: string; label: string; group?: string }[]
  data: CompanyRow[]
}) {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortColumn, setSortColumn] = useState<string | null>(null)
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')

  const filteredData = data.filter(row => {
    if (!searchTerm) return true
    const term = searchTerm.toLowerCase()
    return Object.values(row).some(val =>
      val && String(val).toLowerCase().includes(term)
    )
  })

  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortColumn) return 0
    const aVal = String((a as any)[sortColumn] || '')
    const bVal = String((b as any)[sortColumn] || '')
    return sortDirection === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
  })

  const handleSort = (key: string) => {
    if (sortColumn === key) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc')
    } else {
      setSortColumn(key)
      setSortDirection('asc')
    }
  }

  // Build column groups
  const groups: { label: string; span: number }[] = []
  let currentGroup = ''
  let currentSpan = 0
  columns.forEach(col => {
    const g = col.group || ''
    if (g !== currentGroup) {
      if (currentSpan > 0) groups.push({ label: currentGroup, span: currentSpan })
      currentGroup = g
      currentSpan = 1
    } else {
      currentSpan++
    }
  })
  if (currentSpan > 0) groups.push({ label: currentGroup, span: currentSpan })

  const hasGroups = groups.some(g => g.label !== '')

  // Color mapping for groups
  const groupColors: Record<string, string> = {
    'Customer Information': 'bg-amber-50 text-black',
    'Contact Details': 'bg-cyan-50 text-black',
    'Threat Exposure & Risk Drivers': 'bg-red-50 text-black',
    'Purchasing Behaviour': 'bg-green-50 text-black',
    'Service Requirements': 'bg-purple-50 text-black',
    'CMI Insights': 'bg-blue-50 text-black',
  }

  const headerColors: Record<string, string> = {
    'Customer Information': 'bg-amber-100 text-black',
    'Contact Details': 'bg-cyan-100 text-black',
    'Threat Exposure & Risk Drivers': 'bg-red-100 text-black',
    'Purchasing Behaviour': 'bg-green-100 text-black',
    'Service Requirements': 'bg-purple-100 text-black',
    'CMI Insights': 'bg-blue-100 text-black',
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200">
      <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
        <div className="flex items-center gap-2">
          <span className="text-xs text-black">{sortedData.length} records</span>
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-3 py-1.5 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 w-48"
          />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-xs text-black">
          {hasGroups && (
            <thead>
              <tr>
                {groups.map((group, idx) => (
                  <th
                    key={idx}
                    colSpan={group.span}
                    className={`px-2 py-2 text-center font-bold border-b border-r border-gray-200 ${
                      groupColors[group.label] || 'bg-gray-50 text-gray-700'
                    }`}
                  >
                    {group.label}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <thead>
            <tr>
              {columns.map(col => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col.key)}
                  className={`px-2 py-2 text-left font-semibold border-b border-r border-gray-200 cursor-pointer hover:bg-gray-200 whitespace-nowrap ${
                    headerColors[col.group || ''] || 'bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-1">
                    <span>{col.label}</span>
                    {sortColumn === col.key && (
                      <span className="text-blue-500">{sortDirection === 'asc' ? '▲' : '▼'}</span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((row, rowIdx) => (
              <tr key={rowIdx} className={rowIdx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                {columns.map(col => (
                  <td
                    key={col.key}
                    className="px-2 py-1.5 border-b border-r border-gray-100 max-w-[200px] truncate text-black"
                    title={String((row as any)[col.key] || '')}
                  >
                    {(row as any)[col.key] || ''}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ============================================================
// COLUMN DEFINITIONS
// ============================================================

const prop1Columns = [
  { key: 'customerName', label: 'Customer Name', group: 'Customer Information' },
  { key: 'companyName', label: 'Company Name', group: 'Customer Information' },
  { key: 'country', label: 'Country', group: 'Customer Information' },
  { key: 'typeOfBusiness', label: 'Type of Business', group: 'Customer Information' },
  { key: 'riskInvolved', label: 'Risk Involved Specific to Optical NDT', group: 'Customer Information' },
  { key: 'otherKeyInsights', label: 'Other Key Insights', group: 'Customer Information' },
  { key: 'keyContactPerson', label: 'Key Contact Person', group: 'Contact Details' },
  { key: 'designationRole', label: 'Designation/Role', group: 'Contact Details' },
  { key: 'emailAddress', label: 'Email Address', group: 'Contact Details' },
  { key: 'phoneWhatsApp', label: 'Phone/WhatsApp', group: 'Contact Details' },
  { key: 'linkedInProfile', label: 'LinkedIn Profile', group: 'Contact Details' },
  { key: 'websiteURL', label: 'Website URL', group: 'Contact Details' },
]

const prop2Columns = [
  ...prop1Columns,
  { key: 'typesOfThreats', label: 'Types of Threats / Failure Drivers', group: 'Threat Exposure & Risk Drivers' },
  { key: 'pastIncidents', label: 'Past Incidents / Recent Triggers', group: 'Threat Exposure & Risk Drivers' },
  { key: 'othersAssetSafety', label: 'Others (Asset/Safety/Environment)', group: 'Threat Exposure & Risk Drivers' },
]

const prop3Columns = [
  ...prop2Columns,
  { key: 'decisionMakers', label: 'Decision-makers (CSO/CISO/Others)', group: 'Purchasing Behaviour' },
  { key: 'procurementMethod', label: 'Procurement Method', group: 'Purchasing Behaviour' },
  { key: 'approxBudget', label: 'Approx. Budget', group: 'Purchasing Behaviour' },
  { key: 'typeOfNDTRequired', label: 'Type of NDT Required', group: 'Service Requirements' },
  { key: 'serviceIntensity', label: 'Service Intensity', group: 'Service Requirements' },
  { key: 'preferredContractDuration', label: 'Preferred Contract Duration', group: 'Service Requirements' },
  { key: 'technologyExpectations', label: 'Technology Expectations', group: 'Service Requirements' },
  { key: 'otherKeyDetails', label: 'Other Key Details (certifications/site rules/safety/permits)', group: 'Service Requirements' },
  { key: 'customerBenchmarking', label: 'Customer Benchmarking Summary', group: 'CMI Insights' },
  { key: 'additionalComments', label: 'Additional Comments / Notes by CMI Team', group: 'CMI Insights' },
]

// ============================================================
// MAIN COMPONENT
// ============================================================

export default function CustomerIntelligencePropositions() {
  const [activeProposition, setActiveProposition] = useState<1 | 2 | 3>(1)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900">Customer Intelligence Database</h2>
      </div>

      {/* Proposition Tabs */}
      <div className="flex gap-2 border-b border-gray-200 pb-2">
        <button
          onClick={() => setActiveProposition(1)}
          className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
            activeProposition === 1
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Proposition 1
          <span className="block text-[10px] font-normal opacity-80">Customer Info + Contacts</span>
        </button>
        <button
          onClick={() => setActiveProposition(2)}
          className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
            activeProposition === 2
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Proposition 2
          <span className="block text-[10px] font-normal opacity-80">+ Threat Exposure & Risk</span>
        </button>
        <button
          onClick={() => setActiveProposition(3)}
          className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
            activeProposition === 3
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Proposition 3
          <span className="block text-[10px] font-normal opacity-80">+ Purchasing & Service & CMI</span>
        </button>
      </div>

      {/* Content */}
      {activeProposition === 1 && (
        <PropositionTable
          title="Proposition 1 — Basic"
          columns={prop1Columns}
          data={companyData}
        />
      )}
      {activeProposition === 2 && (
        <PropositionTable
          title="Proposition 2 — Advanced"
          columns={prop2Columns}
          data={companyData}
        />
      )}
      {activeProposition === 3 && (
        <PropositionTable
          title="Proposition 3 — Premium"
          columns={prop3Columns}
          data={companyData}
        />
      )}
    </div>
  )
}
