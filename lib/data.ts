export interface ServiceItem {
  id: string;
  title: string;
  shortCode: string;
  tagline: string;
  description: string;
  iconName: string;
  capacityRange: string;
  technologies: string[];
  keyApplications: string[];
  specs: {
    processType: string;
    automationLevel: string;
    complianceStandards: string;
    maintenanceCycle: string;
  };
}

export interface ClientItem {
  name: string;
  category: 'government' | 'industrial' | 'epc';
  location: string;
  scope: string;
  badge?: string;
}

export interface ProjectHighlight {
  id: string;
  title: string;
  client: string;
  location: string;
  category: string;
  capacity: string;
  description: string;
  keyFeatures: string[];
}

export const COMPANY_INFO = {
  name: "Orbit Engineering Solutions",
  formerName: "Orbit Engineering Group",
  tagline: "India's Leading Water Treatment & Automation Company",
  establishedYear: 1998,
  headquarters: "Bhopal, Madhya Pradesh, India",
  address: "Plot No. 42-B, Industrial Area, Govindpura, Bhopal, Madhya Pradesh 462023, India",
  phone: "+91 (755) 428-9800",
  altPhone: "+91 98260 12345",
  email: "contact@orbitengineerings.com",
  rfpEmail: "projects@orbitengineerings.com",
  portfolioScale: "₹200+ Cr",
  stats: [
    {
      value: "1998",
      label: "Year Established",
      sublabel: "28+ Years of Engineering Excellence",
      prefix: "Since ",
    },
    {
      value: "3",
      label: "ISO Certifications",
      sublabel: "ISO 9001, 14001 & 45001",
      prefix: "Triple ",
    },
    {
      value: "200+",
      label: "Project Portfolio",
      sublabel: "Executed for Jal Nigam, BMC & Top EPCs",
      prefix: "₹",
      suffix: " Cr",
    },
    {
      value: "150+",
      label: "Turnkey Plants Delivered",
      sublabel: "Municipal WTP/STP & Industrial ETPs",
      prefix: "",
      suffix: "+",
    },
  ],
};

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: "wtp",
    title: "Water Treatment Plants (WTP)",
    shortCode: "WTP",
    tagline: "Turnkey Municipal & Industrial Potable Water Generation",
    description:
      "Engineered systems for municipal drinking water supply and raw river/reservoir purification, utilizing rapid gravity sand filters, flash mixers, and automated chemical dosing.",
    iconName: "Droplets",
    capacityRange: "1 MLD to 100+ MLD",
    technologies: ["Clariflocculation", "Rapid Gravity Sand Filtration", "Lamella Plate Settlers", "Automated Coagulant Dosing"],
    keyApplications: ["Municipal Water Utilities", "Town Water Supply Schemes", "River Intakes", "Thermal Power Stations"],
    specs: {
      processType: "Coagulation, Flocculation, Sedimentation, Filtration & Chlorination",
      automationLevel: "Full SCADA & Remote Telemetry Integrated",
      complianceStandards: "CPHEEO Manual & IS 10500:2012 Drinking Water Standards",
      maintenanceCycle: "Continuous 24/7 Monitored with Auto Backwash",
    },
  },
  {
    id: "stp",
    title: "Sewage Treatment Plants (STP)",
    shortCode: "STP",
    tagline: "Advanced Biological Sewage Reclamation & Zero Discharge",
    description:
      "High-efficiency biological wastewater plants converting municipal and township sewage into reuse-grade water for gardening, flushing, and industrial utilities.",
    iconName: "Waves",
    capacityRange: "50 KLD to 50 MLD",
    technologies: ["Sequential Batch Reactor (SBR)", "Moving Bed Biofilm Reactor (MBBR)", "Membrane Bioreactor (MBR)"],
    keyApplications: ["Urban Development Authorities", "Smart Cities", "Residential Townships", "Commercial Complexes"],
    specs: {
      processType: "Biological Aeration, Nutrient Removal, Tertiary Media & Disinfection",
      automationLevel: "PLC Based Dissolved Oxygen & Sludge Return Control",
      complianceStandards: "CPCB / MPPCB Discharge Norms (BOD < 10 mg/L, TSS < 10 mg/L)",
      maintenanceCycle: "Automated Blowers & Submersible Mixer Operation",
    },
  },
  {
    id: "ro",
    title: "Reverse Osmosis (RO)",
    shortCode: "RO",
    tagline: "High-Recovery Brackish & Industrial Membrane Desalination",
    description:
      "High-pressure membrane separation units delivering ultra-pure demineralized water for high-pressure boilers, pharmaceutical manufacturing, and zero-discharge circuits.",
    iconName: "Layers",
    capacityRange: "500 LPH to 150 m³/hr",
    technologies: ["High-Flux Polyamide Membranes", "Energy Recovery Devices (ERD)", "Automated CIP Skid", "Antiscalant Dosing"],
    keyApplications: ["Pharmaceutical Formulation", "Power Plant Boiler Feed", "Distilleries", "Textile Finishing"],
    specs: {
      processType: "Multi-stage High Pressure Crossflow Membrane Filtration",
      automationLevel: "Integrated Conductivity, Flow & Pressure Telemetry",
      complianceStandards: "USP Grade Purified Water & Industrial Feed Norms",
      maintenanceCycle: "Auto-Flush & Programmed Clean-in-Place (CIP)",
    },
  },
  {
    id: "etp",
    title: "Effluent Treatment Plants (ETP)",
    shortCode: "ETP",
    tagline: "Heavy Industrial Wastewater & Zero Liquid Discharge (ZLD)",
    description:
      "Custom chemical, physical, and tertiary treatment plants engineered to remediate toxic, high-COD/BOD industrial effluents across chemical, distillery, and pharma sectors.",
    iconName: "Factory",
    capacityRange: "25 KLD to 10 MLD",
    technologies: ["Physico-Chemical Clarification", "Anaerobic Digestion", "Multi-Effect Evaporators (MEE)", "Sludge Decanters"],
    keyApplications: ["Pharmaceutical Facilities", "Distilleries & Breweries", "Cement Plants", "Chemical Manufacturing"],
    specs: {
      processType: "Neutralization, Heavy Metal Precipitation, Biological Degradation & ZLD",
      automationLevel: "Continuous Online Effluent Quality Monitoring System (OCEMS)",
      complianceStandards: "Strict Zero Liquid Discharge (ZLD) & State Pollution Board Norms",
      maintenanceCycle: "Heavy-duty corrosion-resistant lined components",
    },
  },
  {
    id: "scada",
    title: "SCADA Systems",
    shortCode: "SCADA",
    tagline: "Centralized Real-Time Supervisory Control & Data Acquisition",
    description:
      "Enterprise supervisory software architectures providing centralized plant visualization, trend logging, alarm distribution, and remote command across distributed water assets.",
    iconName: "Activity",
    capacityRange: "Single Plant to State-wide Water Grids",
    technologies: ["WinCC / Wonderware / Ignition", "OPC-UA Server Architecture", "Redundant Server Architectures", "GIS Mapping"],
    keyApplications: ["Municipal Water Distribution Networks", "State Water Grid Schemes", "Zonal Pumping Stations"],
    specs: {
      processType: "High-speed Event Logging, Historical Data Archival & Predictive Diagnostics",
      automationLevel: "Dual-redundant Central Master Station & Web Client Access",
      complianceStandards: "IEC 62443 Industrial Cybersecurity Compliant",
      maintenanceCycle: "Cloud & On-premise Auto-backup Schemes",
    },
  },
  {
    id: "plc",
    title: "PLC Automation",
    shortCode: "PLC",
    tagline: "Custom Control Panel Engineering & Deterministic Logic",
    description:
      "Turnkey programmable logic controller engineering with fully customized CP/MCC panels, safety interlocking, variable frequency drive integration, and field bus networks.",
    iconName: "Cpu",
    capacityRange: "Small Skid to 5,000+ I/O Points",
    technologies: ["Siemens S7-1500/1200", "Rockwell Allen-Bradley ControlLogix", "Schneider Modicon", "Profinet / Modbus TCP"],
    keyApplications: ["Pump Automation Skids", "Chemical Batch Dosing", "Filter Valve Matrix Control", "Motor Control Centers"],
    specs: {
      processType: "Deterministic Sequence Execution, Fail-Safe Interlocking & Auto-Sequencing",
      automationLevel: "Type-tested IP55/IP65 Sheet Steel Enclosure Panels with VFDs",
      complianceStandards: "IEC 61131-3 Programming & IS 8623 Switchgear Standards",
      maintenanceCycle: "Modular Plug-and-Play I/O Modules with Surge Protection",
    },
  },
  {
    id: "iot",
    title: "IoT-Based Monitoring",
    shortCode: "IoT",
    tagline: "Cloud-Connected Telemetry & Remote Water Quality Tracking",
    description:
      "Cellular (4G/5G/NB-IoT) and LoRaWAN remote telemetry units (RTUs) transmitting continuous flow, pressure, reservoir level, and water quality telemetry to central dashboards.",
    iconName: "Radio",
    capacityRange: "Thousands of Distributed Remote Nodes",
    technologies: ["MQTT / HTTPS Edge Gateways", "Solar-Powered RTUs", "Cloud Analytics Portal", "SMS/WhatsApp Alarm Triggers"],
    keyApplications: ["Rural Water Supply Schemes (Jal Jeevan Mission)", "DMA Flow Auditing", "Groundwater Depletion Tracking"],
    specs: {
      processType: "Edge Data Sampling, Burst Transmission & Battery/Solar Energy Management",
      automationLevel: "Over-The-Air (OTA) Firmware Updates & Real-time Live Heartbeat",
      complianceStandards: "WII/CPCB Environmental Telemetry Protocols",
      maintenanceCycle: "Ultra-low power sleep modes for 5+ years field autonomy",
    },
  },
  {
    id: "instrumentation",
    title: "Instrumentation",
    shortCode: "INST",
    tagline: "Precision Process Sensors & Inline Analytical Instruments",
    description:
      "Comprehensive field sensor supply, calibration, and integration: electromagnetic flowmeters, ultrasonic level transmitters, dissolved oxygen, and multi-parameter analyzers.",
    iconName: "Gauge",
    capacityRange: "DN15 to DN2000 Pipeline Sizes",
    technologies: ["Electromagnetic Flowmeters", "Ultrasonic & Radar Level Transmitters", "Online Turbidity & Residual Chlorine", "Differential Pressure"],
    keyApplications: ["Bulk Water Transmission Pipelines", "Treatment Plant Process Monitoring", "Custody Transfer Flow Metering"],
    specs: {
      processType: "Continuous Inline Measurement with 4-20mA HART & RS-485 Modbus Outputs",
      automationLevel: "Integrated Digital Displays with Field Calibration Skids",
      complianceStandards: "OIML R49 / ISO 4064 Accuracy Class Standards",
      maintenanceCycle: "Factory Calibrated with Traceable Test Certificates",
    },
  },
  {
    id: "solar",
    title: "Solar Energy Solutions",
    shortCode: "SOLAR",
    tagline: "Sustainable Off-Grid & Grid-Tied Pumping Infrastructure",
    description:
      "Integrated solar photovoltaic arrays designed to power raw water intake stations, remote RO skids, and community water filtration systems in grid-constrained locations.",
    iconName: "Sun",
    capacityRange: "5 kW to 500+ kW Solar PV",
    technologies: ["Mono-Perc Solar Panels", "Solar VFD Pump Controllers", "Remote Generation Telemetry", "Dual-Source Grid Switchovers"],
    keyApplications: ["Rural Jal Jeevan Mission Plants", "Remote Intake Stations", "Energy-Neutral STPs"],
    specs: {
      processType: "Direct Solar Pumping with MPPT Algorithm & Automated Sun Tracking",
      automationLevel: "Integrated Solar-Diesel-Grid Hybrid Power Management",
      complianceStandards: "MNRE / IEC Standards for Solar Photovoltaic Systems",
      maintenanceCycle: "25-Year Linear Performance Warranty with Clean Skids",
    },
  },
];

export const CLIENTS_LIST: ClientItem[] = [
  { name: "MP Jal Nigam", category: "government", location: "Madhya Pradesh", scope: "Large-scale Multi-Village Water Supply Schemes (WTP & Automation)" },
  { name: "MPUDCL", category: "government", location: "Bhopal", scope: "Urban Development Water & Sewage Infrastructure" },
  { name: "Bhopal Municipal Corporation", category: "government", location: "Bhopal", scope: "City Water Distribution, Pumping Stations & STP Automation" },
  { name: "Indore District Administration", category: "government", location: "Indore", scope: "Potable Water Treatment & Quality Telemetry" },
  { name: "Tikamgarh Nagar Parishads", category: "government", location: "Tikamgarh", scope: "Township WTP & Potable Water Filtration Systems" },
  { name: "WRD Bhopal", category: "government", location: "Bhopal", scope: "Water Resources Department Canal & Barrage SCADA" },
  { name: "Indian Railways", category: "government", location: "Central Railway Zone", scope: "Station Water Purification & Effluent Treatment Systems" },
  { name: "Prism Cement", category: "industrial", location: "Satna, MP", scope: "Industrial Process Water, RO & Effluent Recycling" },
  { name: "Lupin Pharmaceuticals", category: "industrial", location: "Mandideep, Bhopal", scope: "High-Purity RO & Pharmaceutical Zero Liquid Discharge ETP" },
  { name: "Vindhyachal Distillery", category: "industrial", location: "Pilukhedi, MP", scope: "High COD Effluent Remediation & Bio-methanation Support" },
  { name: "Dilip Buildcon", category: "epc", location: "Pan-India", scope: "EPC Water Infrastructure & Pipeline Automation Partner" },
  { name: "Tejas Construction", category: "epc", location: "Madhya Pradesh", scope: "Water Transmission & Municipal Treatment EPC Packages" },
  { name: "Larsen & Toubro (L&T)", category: "epc", location: "Infrastructure Projects", scope: "Instrumentation & SCADA Integration Subcontracts" },
  { name: "BHEL", category: "government", location: "Bhopal Facility", scope: "Industrial Water Filtration & Process Plant Instrumentation" },
];

export const ISO_CERTIFICATIONS = [
  {
    code: "ISO 9001:2015",
    title: "Quality Management System",
    scope: "Design, Engineering, Supply, Erection, Testing, Commissioning and Operation & Maintenance of Water, Sewage & Effluent Treatment Plants and Industrial Automation Systems.",
    accreditation: "IAF Recognized Quality Certification",
    benefit: "Ensures defect-free execution, rigorous stage-gate inspection, and standardized engineering documentation on every project.",
  },
  {
    code: "ISO 14001:2015",
    title: "Environmental Management System",
    scope: "Commitment to sustainable water resource stewardship, minimal environmental footprint, energy-efficient plant designs, and zero toxic discharge compliance.",
    accreditation: "Global Environmental Standards",
    benefit: "Guarantees eco-conscious treatment processes that protect local aquatic ecosystems and optimize chemical and power consumption.",
  },
  {
    code: "ISO 45001:2018",
    title: "Occupational Health & Safety",
    scope: "Comprehensive safety protocols covering plant erection, confined space operations, chemical handling, high-voltage switchgear commissioning, and civil site work.",
    accreditation: "Workplace Safety Management",
    benefit: "Strict zero-accident policy, mandatory PPE protocols, and proactive hazard prevention at every municipal and industrial job site.",
  },
];

export const PROJECT_SHOWCASE: ProjectHighlight[] = [
  {
    id: "p1",
    title: "Multi-Village Group Water Supply Scheme",
    client: "MP Jal Nigam Maryadit",
    location: "Madhya Pradesh",
    category: "WTP & SCADA Telemetry",
    capacity: "45 MLD WTP + 120 km Pipeline Telemetry",
    description: "Turnkey design, supply, erection, and PLC/SCADA automation for a regional drinking water network supplying clean potable water to over 150 villages.",
    keyFeatures: ["Rapid Gravity Filters with Auto Backwash", "Solar-powered IoT Telemetry at 45 OHTs", "Centralized SCADA Control Room in District HQ"],
  },
  {
    id: "p2",
    title: "Urban Municipal Sewage Treatment Facility",
    client: "MPUDCL / Nagar Parishad",
    location: "Central MP",
    category: "STP (SBR Technology)",
    capacity: "18 MLD Sequential Batch Reactor",
    description: "Advanced biological sewage treatment facility delivering treated water conforming strictly to NGT and MPPCB discharge norms with automated dissolved oxygen modulation.",
    keyFeatures: ["Automated Decanter & Blower Modulation", "Online BOD/COD/TSS Quality Analyzers", "Treated Effluent Recycling for City Greenbelts"],
  },
  {
    id: "p3",
    title: "High-Purity Pharmaceutical RO & ZLD Plant",
    client: "Lupin Pharmaceuticals",
    location: "Mandideep Industrial Area",
    category: "RO & Zero Liquid Discharge",
    capacity: "100 m³/hr Demineralization & ZLD",
    description: "Engineered ultra-pure reverse osmosis system coupled with advanced effluent concentration to achieve complete Zero Liquid Discharge for formulation facilities.",
    keyFeatures: ["Double Pass RO with EDI Polishing", "Automated Clean-In-Place (CIP) Skids", "21 CFR Part 11 Compliant Data Logging"],
  },
  {
    id: "p4",
    title: "Canal & Barrage Automation Telemetry Grid",
    client: "WRD Bhopal (Water Resources Dept)",
    location: "Bhopal Region",
    category: "SCADA & IoT Instrumentation",
    capacity: "24 Barrage Gates & 60 Telemetry Stations",
    description: "Automated motorized gate control and radar water level transmission network providing real-time flood forecasting and irrigation dispatch control.",
    keyFeatures: ["Solar-powered LoRaWAN & 4G RTUs", "Automated Gate Actuator Interlocking", "Real-Time Mobile Dashboard for Field Engineers"],
  },
];
