// Infytel API Service with live fetch + comprehensive fallback data

export const HOME_DEFAULT_DATA = {
  "heroSlides": [
    {
      "id": "why-infytel-hero-slide",
      "pillar": "WHY_INFYTEL",
      "badge": "Welcome to Infytel",
      "headline": "Powering growth With technology.",
      "subheadline": "Lagos-based enterprise IT partner delivering AI, fintech, cloud and cybersecurity",
      "description": "Infytel Communications is a Lagos-based IT company delivering AI, fintech, cloud and cybersecurity solutions to Africa's leading banks, government bodies and enterprises.",
      "primaryCtaText": "Explore Services",
      "primaryCtaLink": "/services",
      "secondaryCtaText": "Discover Infytel",
      "secondaryCtaLink": "/about",
      "visualType": "3d-orbit-sphere",
      "visualUrl": null,
      "metrics": {
        "brandsServed": "60+",
        "growth": "+18.4%",
        "uptimeSla": "92%",
        "industries": ["Banking", "Government", "Retail", "Hospitality"],
        "chartTitle": "Solutions Delivered",
        "chartData": [45, 70, 60, 88, 75, 95, 50, 30]
      },
      "displayOrder": 1,
      "isActive": true,
      "createdAt": "2026-11-24T09:20:08.484Z",
      "updatedAt": "2026-11-24T09:20:08.484Z"
    },
    {
      "id": "9acbfa4d-6afe-4b53-b959-dc6be9079d1e",
      "pillar": "AI_AUTOMATION",
      "badge": "AI-Powered Automation",
      "headline": "Smarter service. Happier Customers.",
      "subheadline": "Conversational AI, robotic process automation, and intelligent service desks",
      "description": "Infytel's AI chatbots answer, route and resolve customer queries across WhatsApp, web and mobile — instantly, in any language.",
      "primaryCtaText": "Explore Services",
      "primaryCtaLink": "/services",
      "secondaryCtaText": "Explore AI Chatbot",
      "secondaryCtaLink": "/services/ai-automation",
      "visualType": "3d-robot-agent",
      "visualUrl": null,
      "metrics": {
        "responseTime": "< 15 min",
        "deflectionRate": "60%",
        "queriesResolved": "70%",
        "growth": "+18.4%",
        "csat": "92%",
        "channels": ["WhatsApp", "Web chat", "Mobile app", "Email"]
      },
      "displayOrder": 2,
      "isActive": true,
      "createdAt": "2026-11-24T09:20:08.484Z",
      "updatedAt": "2026-11-24T09:20:08.484Z"
    },
    {
      "id": "60d8abf7-e89a-484c-9753-bb06adfd7036",
      "pillar": "FINANCIAL_TECH",
      "badge": "Fintech Solutions",
      "headline": "Safer Payment. Faster Growth.",
      "subheadline": "Centralized core banking, anti-money laundering, and smart POS payments",
      "description": "From card issuing to anti-money laundering and fraud risk management — trusted by Africa's leading banks to move money securely.",
      "primaryCtaText": "Explore Services",
      "primaryCtaLink": "/services",
      "secondaryCtaText": "Explore Cards and Payments",
      "secondaryCtaLink": "/services/financial-technology",
      "visualType": "3d-smartcard",
      "visualUrl": null,
      "metrics": {
        "fraudReduction": "42%",
        "loanDisbursementGrowth": "35%",
        "transactions": "2.4M",
        "growth": "+26.4%",
        "fraudBlocker": "92%",
        "compliance": ["KYC", "AML", "Fraud", "Cards"]
      },
      "displayOrder": 3,
      "isActive": true,
      "createdAt": "2026-11-24T09:20:08.484Z",
      "updatedAt": "2026-11-24T09:20:08.484Z"
    },
    {
      "id": "529e4061-ff71-47c4-921e-520ccd8bfc31",
      "pillar": "CYBERSECURITY",
      "badge": "Cybersecurity",
      "headline": "Stronger defence. Zero downtime.",
      "subheadline": "Proactive enterprise defense, identity protection, and regulatory compliance",
      "description": "Unified threat management, privileged access and round-the-clock network monitoring that stop attacks before they reach you.",
      "primaryCtaText": "Get in touch",
      "primaryCtaLink": "/contact",
      "secondaryCtaText": "Explore IT Security",
      "secondaryCtaLink": "/services/cybersecurity",
      "visualType": "3d-shield",
      "visualUrl": null,
      "metrics": {
        "uptime": "99.9%",
        "breaches": 0,
        "complianceRate": "100%",
        "threatsStopped": "1.2M",
        "growth": "+41.7%",
        "riskReduced": "87%",
        "protection": ["Firewall", "SASE", "PAM", "SOC"]
      },
      "displayOrder": 4,
      "isActive": true,
      "createdAt": "2026-11-24T09:20:08.484Z",
      "updatedAt": "2026-11-24T09:20:08.484Z"
    }
  ],
  "partners": [
    {
      "id": "61301f3f-1051-4165-9d94-a78da323e224",
      "name": "Zenith Bank",
      "slug": "zenith-bank",
      "logoUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/partners/zenith-bank.jpg",
      "partnerType": "Banking & Financial Partner",
      "tier": "Enterprise Partner",
      "websiteUrl": "https://www.zenithbank.com",
      "description": "Tier-1 commercial banking and enterprise digital payments partner.",
      "displayOrder": 1,
      "isActive": true,
      "createdAt": "2026-11-26T11:12:15.736Z",
      "updatedAt": "2026-11-26T11:12:15.736Z"
    },
    {
      "id": "8154e6a0-5761-403d-b591-48650999b1dd",
      "name": "FCMB",
      "slug": "fcmb",
      "logoUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/partners/fcmb.jpg",
      "partnerType": "Banking & Financial Partner",
      "tier": "Enterprise Partner",
      "websiteUrl": "https://www.fcmb.com",
      "description": "First City Monument Bank digital banking and financial technology partner.",
      "displayOrder": 2,
      "isActive": true,
      "createdAt": "2026-11-26T11:12:15.736Z",
      "updatedAt": "2026-11-26T11:12:15.736Z"
    },
    {
      "id": "2a92c228-80ec-43f6-a2df-95b4037702ec",
      "name": "GTBank",
      "slug": "gtbank",
      "logoUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/partners/gtbank.jpg",
      "partnerType": "Banking & Financial Partner",
      "tier": "Enterprise Partner",
      "websiteUrl": "https://www.gtbank.com",
      "description": "Guaranty Trust Bank enterprise banking and cloud infrastructure partner.",
      "displayOrder": 3,
      "isActive": true,
      "createdAt": "2026-11-26T11:12:15.736Z",
      "updatedAt": "2026-11-26T11:12:15.736Z"
    },
    {
      "id": "5559a46a-6d8b-438b-af10-299956904a92",
      "name": "Access Bank",
      "slug": "access-bank",
      "logoUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/partners/access-bank.jpg",
      "partnerType": "Banking & Financial Partner",
      "tier": "Enterprise Partner",
      "websiteUrl": "https://www.accessbankplc.com",
      "description": "Pan-African commercial banking and mission-critical ICT partner.",
      "displayOrder": 4,
      "isActive": true,
      "createdAt": "2026-11-26T11:12:15.736Z",
      "updatedAt": "2026-11-26T11:12:15.736Z"
    },
    {
      "id": "6da92c36-e5a6-471a-8ba7-1eeaf08c18e9",
      "name": "Wema Bank",
      "slug": "wema-bank",
      "logoUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/partners/wema-bank.jpg",
      "partnerType": "Banking & Financial Partner",
      "tier": "Enterprise Partner",
      "websiteUrl": "https://www.wemabank.com",
      "description": "Digital banking innovation and automated financial services partner.",
      "displayOrder": 5,
      "isActive": true,
      "createdAt": "2026-11-26T11:12:15.736Z",
      "updatedAt": "2026-11-26T11:12:15.736Z"
    },
    {
      "id": "00990376-9745-4c58-8d2b-4d3f22c24d8e",
      "name": "UBA",
      "slug": "uba",
      "logoUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/partners/uba.jpg",
      "partnerType": "Banking & Financial Partner",
      "tier": "Enterprise Partner",
      "websiteUrl": "https://www.ubagroup.com",
      "description": "United Bank for Africa pan-African enterprise technology and banking partner.",
      "displayOrder": 6,
      "isActive": true,
      "createdAt": "2026-11-26T11:12:15.736Z",
      "updatedAt": "2026-11-26T11:12:15.736Z"
    },
    {
      "id": "5143a447-9ec8-4246-a99f-812fc5510609",
      "name": "Stanbic IBTC",
      "slug": "stanbic-ibtc",
      "logoUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/partners/stanbic-ibtc.jpg",
      "partnerType": "Banking & Financial Partner",
      "tier": "Enterprise Partner",
      "websiteUrl": "https://www.stanbicibtcbank.com",
      "description": "Corporate investment banking, wealth, and secure enterprise operations partner.",
      "displayOrder": 7,
      "isActive": true,
      "createdAt": "2026-11-26T11:12:15.736Z",
      "updatedAt": "2026-11-26T11:12:15.736Z"
    },
    {
      "id": "943ef55d-6b28-4013-9dee-b651fca4472b",
      "name": "Standard Chartered",
      "slug": "standard-chartered",
      "logoUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/partners/standard-chartered.jpg",
      "partnerType": "Banking & Financial Partner",
      "tier": "Enterprise Partner",
      "websiteUrl": "https://www.sc.com",
      "description": "International corporate and institutional banking technology partner.",
      "displayOrder": 8,
      "isActive": true,
      "createdAt": "2026-11-26T11:12:15.736Z",
      "updatedAt": "2026-11-26T11:12:15.736Z"
    }
  ],
  "empoweringBusiness": {
    "headline": "Efficient technology to turn powerful engine of growth.",
    "aboutUrl": "/about",
    "stats": [
      {
        "id": "63beec73-61e0-4e53-ab23-bb5097683f6d",
        "key": "uptime",
        "label": "Uptime Guaranteed",
        "numericValue": "99.9",
        "suffix": "%",
        "description": "Tier-3 data center availability with enterprise SLA",
        "icon": null,
        "displayOrder": 1,
        "isHighlight": false,
        "createdAt": "2026-11-24T09:20:04.493Z",
        "updatedAt": "2026-11-24T09:20:04.493Z"
      },
      {
        "id": "3577cd79-8228-4794-8719-ed8e98476bcd",
        "key": "experience",
        "label": "Industry Experience",
        "numericValue": "15",
        "suffix": "+ YEARS",
        "description": "Delivering mission-critical enterprise systems across Africa",
        "icon": null,
        "displayOrder": 2,
        "isHighlight": false,
        "createdAt": "2026-11-24T09:20:04.493Z",
        "updatedAt": "2026-11-24T09:20:04.493Z"
      },
      {
        "id": "3c27c071-4811-4dbc-9273-59d53eb734b2",
        "key": "projects",
        "label": "Projects Delivered",
        "numericValue": "200",
        "suffix": "+ PROJECTS",
        "description": "Successfully deployed across multiple industry verticals",
        "icon": null,
        "displayOrder": 3,
        "isHighlight": false,
        "createdAt": "2026-11-24T09:20:04.493Z",
        "updatedAt": "2026-11-24T09:20:04.493Z"
      },
      {
        "id": "756ce269-dd88-4445-9afe-5d663d675893",
        "key": "clients",
        "label": "Enterprise Clients",
        "numericValue": "80",
        "suffix": "+",
        "description": "Trusted by major financial institutions and government entities",
        "icon": null,
        "displayOrder": 4,
        "isHighlight": true,
        "createdAt": "2026-11-24T09:20:04.493Z",
        "updatedAt": "2026-11-24T09:20:04.493Z"
      }
    ]
  },
  "visionMission": {
    "id": "16d6da99-ee4d-41dd-b084-e4c6b01030c9",
    "headline": "Business growth is our core motivation. We seek out the best technology in the world and make it work for Africa's most forward-thinking companies.",
    "visionTitle": "Our Vision",
    "visionText": "To be the most trusted technology partner for organisations across global, turning every complex requirement into a solution that works.",
    "visionIcon": "bullseye",
    "missionTitle": "Our Mission",
    "missionText": "We are committed to providing exceptional software engineering, cloud architecture, and cybersecurity services. By bridging the gap between business needs and technological capabilities, we help our clients thrive in a digital-first economy.",
    "missionIcon": "flag",
    "coreValues": [
      "Listen",
      "Recommend",
      "Deliver",
      "Support"
    ],
    "updatedAt": "2026-11-24T09:20:06.708Z"
  },
  "practicesSection": {
    "badge": "# OUR PRACTICES & SOLUTIONS",
    "headline": "Seven practices, 31 Solutions. One Partner.",
    "description": "From individual technologies to end-to-end transformation, our 7 core practices cover every layer of modern enterprise ICT.",
    "practices": [
      {
        "id": "10f2cd3b-5e38-49fa-b8ec-5876efb00f5c",
        "code": "01",
        "name": "AI & Automation",
        "slug": "ai-automation",
        "tagline": "Streamline operations with conversational AI and robotic automation",
        "description": "Harness machine learning, intelligent document processing, and robotic automation bots to drive operational efficiency.",
        "icon": "bot",
        "badge": "High Impact",
        "displayOrder": 1,
        "isActive": true,
        "solutions": [
          {
            "id": "497d1e8d-506d-4e35-9e14-7dab2264022a",
            "name": "Conversational AI & Omni-Channel Chatbots",
            "slug": "conversational-ai-chatbots",
            "shortSummary": "Multi-lingual customer service bots integrated with WhatsApp, web, and social channels.",
            "fullDescription": "Deploy intelligent conversational assistants powered by natural language processing that handle customer inquiries, process service requests, and integrate directly with CRM and ticketing systems 24/7.",
            "features": [
              "WhatsApp Business integration",
              "Natural Language Understanding",
              "CRM two-way sync",
              "Live human agent handover"
            ],
            "benefits": [
              "60% routine ticket deflection",
              "Instant 24/7 response time",
              "Consistent customer satisfaction score"
            ],
            "specifications": {
              "channels": "WhatsApp, Web, Mobile App",
              "apiSupport": "REST / Webhook",
              "deployment": "Cloud / On-premise"
            },
            "oemPartners": ["Freshworks", "Konnect Insight"],
            "targetSectors": ["Financial services", "Hospitality", "Real estate"],
            "isFeatured": true
          },
          {
            "id": "d8aada38-35cd-439e-a375-36a91d4036e6",
            "name": "Robotic Process Automation (RPA)",
            "slug": "robotic-process-automation",
            "shortSummary": "Software bots automating high-volume, rule-based data entry and approvals.",
            "fullDescription": "Automate repetitive back-office operations across legacy banking platforms, web portals, and spreadsheets with custom RPA workflows that drastically reduce human error.",
            "features": [
              "Cross-platform GUI automation",
              "OCR document parsing",
              "Scheduled unattended workflows",
              "Audit trail generation"
            ],
            "benefits": [
              "90% reduction in processing cycle time",
              "Zero human transcription error",
              "Scalable burst capability"
            ],
            "specifications": {
              "protocols": "RDP, Citrix, Web, Database",
              "environment": "Windows Server"
            },
            "oemPartners": ["Rumango"],
            "targetSectors": ["Financial services", "Government"],
            "isFeatured": true
          }
        ]
      },
      {
        "id": "bd82fb96-f3c1-4f0d-9a53-0383e22807b1",
        "code": "02",
        "name": "Financial Technology",
        "slug": "financial-technology",
        "tagline": "Modernize core banking, fraud defense, and digital payment networks",
        "description": "Comprehensive financial software, secure biometric payment terminals, and real-time AML regulatory compliance suites.",
        "icon": "credit-card",
        "badge": "Core Competency",
        "displayOrder": 2,
        "isActive": true,
        "solutions": [
          {
            "id": "dd0de721-0709-495c-a26e-5ca04b699c18",
            "name": "Anti-Money Laundering (AML) & Fraud Risk Management",
            "slug": "aml-fraud-risk-management",
            "shortSummary": "Real-time transaction surveillance, sanction screening, and regulatory compliance.",
            "fullDescription": "Protect financial institutions with advanced transaction monitoring engines that detect suspicious behaviors like smurfing, execute automated sanction screening against global watchlists, and generate CBN-compliant reports.",
            "features": [
              "Real-time rule & scenario engine",
              "PEP & OFAC sanction screening",
              "Automated STR/CTR reporting",
              "Risk scoring matrix"
            ],
            "benefits": [
              "42% faster fraud case resolution",
              "Full statutory regulatory compliance",
              "Reduced false positive alerts"
            ],
            "specifications": {
              "compliance": "FATF, CBN Guidelines, ISO 20022",
              "throughput": "Up to 5,000 TPS"
            },
            "oemPartners": ["Rumango"],
            "targetSectors": ["Financial services"],
            "isFeatured": true
          },
          {
            "id": "86582bf7-70fe-49e6-ad68-9471327b7ecd",
            "name": "Core Banking & Digital Agency Banking",
            "slug": "core-agency-banking",
            "shortSummary": "Centralized banking ledger, mobile wallets, and field agent distribution network.",
            "fullDescription": "A cloud-native omni-channel core banking platform built for commercial banks, MFBs, and fintechs, supporting deposit accounts, micro-loans, transfers, and field agency operations.",
            "features": [
              "Multi-currency GL engine",
              "Agent POS banking module",
              "Mobile wallet & USSD bridge",
              "Loan origination system"
            ],
            "benefits": [
              "Rapid time to market for new products",
              "Scalable branchless banking reach",
              "Lower cost per transaction"
            ],
            "specifications": {
              "database": "PostgreSQL",
              "security": "PCI-DSS certified",
              "architecture": "Microservices"
            },
            "oemPartners": ["Rumango", "Feitian"],
            "targetSectors": ["Financial services"],
            "isFeatured": true
          },
          {
            "id": "a45a9952-70e8-436f-b5d9-6b2a509117e6",
            "name": "Feitian Smart POS & Payment Terminals",
            "slug": "feitian-smart-pos-terminals",
            "shortSummary": "EMV and biometric-certified payment terminals with custom merchant applications.",
            "fullDescription": "Enterprise distribution and firmware customization of Feitian Android-powered smart POS terminals supporting contactless NFC, chip cards, biometric fingerprint verification, and integrated merchant settlement.",
            "features": [
              "Contactless NFC & EMV Chip",
              "Integrated thermal receipt printer",
              "4G LTE & Wi-Fi connectivity",
              "Remote MDM device management"
            ],
            "benefits": [
              "Seamless field payments",
              "High transaction speed",
              "Tamper-resistant security architecture"
            ],
            "specifications": {
              "os": "Android OS (Security Hardened)",
              "certifications": "PCI PTS 5.x / 6.x, EMV L1/L2"
            },
            "oemPartners": ["Feitian"],
            "targetSectors": ["Financial services", "Hospitality", "Real estate"],
            "isFeatured": true
          }
        ]
      },
      {
        "id": "670f3abe-999e-428a-beb3-74989357431b",
        "code": "03",
        "name": "Cloud & Data",
        "slug": "cloud-data",
        "tagline": "Resilient cloud infrastructure, database architecture, and data engineering",
        "description": "Architecting high-availability cloud platforms, multi-region database replication, and automated disaster recovery.",
        "icon": "cloud",
        "badge": "Enterprise Grade",
        "displayOrder": 3,
        "isActive": true,
        "solutions": [
          {
            "id": "2399d819-a4c4-4159-9068-5e5b0fdcb3a6",
            "name": "Enterprise Cloud Migration & Architecture",
            "slug": "enterprise-cloud-migration",
            "shortSummary": "Migrate on-premise mission-critical workloads to hybrid or private cloud environments.",
            "fullDescription": "End-to-end cloud infrastructure planning, lift-and-shift, database refactoring, and zero-downtime cutover backed by 99.99% availability SLAs.",
            "features": [
              "Hybrid cloud architecture",
              "Zero-downtime database replication",
              "Infrastructure as Code (Terraform)",
              "FinOps cost optimization"
            ],
            "benefits": [
              "40% reduction in infrastructure TCO",
              "High elasticity and autoscaling",
              "Automated disaster recovery"
            ],
            "specifications": {
              "sla": "99.99%",
              "platforms": "Microsoft Azure, AWS, Private Cloud"
            },
            "oemPartners": ["Microsoft", "Dell"],
            "targetSectors": ["Government", "Financial services", "Hospitality"],
            "isFeatured": true
          }
        ]
      },
      {
        "id": "ccc2ce00-b21e-4547-8d35-dd3beb7fbaf5",
        "code": "04",
        "name": "Cybersecurity",
        "slug": "cybersecurity",
        "tagline": "Zero-trust defense, identity access management, and threat response",
        "description": "Protect enterprise digital assets with multi-factor authentication, perimeter firewalls, data encryption, and 24/7 security monitoring.",
        "icon": "shield-check",
        "badge": "Zero Breach",
        "displayOrder": 4,
        "isActive": true,
        "solutions": [
          {
            "id": "7656a034-616d-4f8e-ab1d-d9e7ae948016",
            "name": "Multi-Factor Authentication & HSM Security",
            "slug": "mfa-hsm-security",
            "shortSummary": "Hardware security modules, OTP tokens, and enterprise FIDO2 biometric authentication.",
            "fullDescription": "Deploy un-phishable multi-factor authentication across enterprise VPNs, workstations, and banking apps using Feitian hardware tokens and cloud IAM integrations.",
            "features": [
              "FIDO2 / WebAuthn tokens",
              "PKI and smart card certificates",
              "Privileged Access Management (PAM)",
              "Hardware Security Modules (HSM)"
            ],
            "benefits": [
              "Complete mitigation of credential theft",
              "Regulatory compliance with CBN and global standards",
              "Seamless user sign-in flow"
            ],
            "specifications": {
              "standard": "FIDO Alliance, ISO 27001, CC EAL5+",
              "interface": "USB-A, USB-C, NFC, Bluetooth"
            },
            "oemPartners": ["Feitian"],
            "targetSectors": ["Financial services", "Government"],
            "isFeatured": true
          }
        ]
      },
      {
        "id": "9dbfd26c-c158-4f77-b0b1-cf970525f199",
        "code": "05",
        "name": "Enterprise & Collaboration",
        "slug": "enterprise-collaboration",
        "tagline": "Unified helpdesk, IT service management, and corporate productivity",
        "description": "Streamline internal employee workflows and external customer support with ITIL-compliant service management suites.",
        "icon": "users",
        "badge": "CX & EX",
        "displayOrder": 5,
        "isActive": true,
        "solutions": [
          {
            "id": "1d3c6ba2-a3d4-4549-b523-0c0e93e75a60",
            "name": "ITSM & Omni-Channel Enterprise Helpdesk",
            "slug": "itsm-omnichannel-helpdesk",
            "shortSummary": "Freshservice-powered ITIL service desk and omnichannel ticketing for fast issue resolution.",
            "fullDescription": "Unify IT asset management, incident ticketing, SLA tracking, and employee self-service portals with AI-assisted resolution workflows.",
            "features": [
              "ITIL-aligned incident & change management",
              "Automated SLA escalation rules",
              "Asset lifecycle tracking",
              "Mobile app for IT agents"
            ],
            "benefits": [
              "Response times under 15 minutes",
              "30% increase in first-contact resolution",
              "Full visibility across hardware assets"
            ],
            "specifications": {
              "delivery": "SaaS / Hybrid",
              "integration": "Active Directory, Slack, Teams"
            },
            "oemPartners": ["Freshworks"],
            "targetSectors": ["Government", "Hospitality", "Real estate", "Financial services"],
            "isFeatured": true
          }
        ]
      },
      {
        "id": "03a6347c-dd1d-4a01-ae11-6b0b42198e3e",
        "code": "06",
        "name": "Infrastructure & Hardware",
        "slug": "infrastructure-hardware",
        "tagline": "Enterprise networking, server appliances, and unified communications",
        "description": "Turnkey physical ICT infrastructure from Dell enterprise servers and Cisco SD-WAN to high-definition IP voice and video systems.",
        "icon": "server",
        "badge": "Turnkey ICT",
        "displayOrder": 6,
        "isActive": true,
        "solutions": [
          {
            "id": "64ff7f79-9e91-4ef2-b5c7-d5e63cfaa7ea",
            "name": "Enterprise Networking & Voice/Video Solutions",
            "slug": "enterprise-networking-voice-video",
            "shortSummary": "Structured cabling, Cisco switching, enterprise IP-PBX, and WebRTC video conferencing.",
            "fullDescription": "Design and deploy robust corporate networks with secure Wi-Fi, high-definition SIP trunking, IP telephony, and unified video rooms.",
            "features": [
              "Gigabit switching & routing",
              "High-density Wi-Fi 6",
              "Enterprise IP-PBX telephony",
              "WebRTC video room integration"
            ],
            "benefits": [
              "Crystal-clear voice and video quality",
              "Rock-solid network uptime",
              "Centralized network management"
            ],
            "specifications": {
              "hardware": "Cisco, Dell PowerEdge",
              "protocols": "SIP, H.323, WebRTC"
            },
            "oemPartners": ["Cisco", "Dell"],
            "targetSectors": ["Government", "Real estate", "Hospitality"],
            "isFeatured": true
          }
        ]
      },
      {
        "id": "6097bdbe-5efd-4b63-b13f-b2f1b00b8aa9",
        "code": "07",
        "name": "Digital & Engineering",
        "slug": "digital-engineering",
        "tagline": "Custom software development, web platforms, and mobile apps",
        "description": "Bespoke web applications, cross-platform mobile apps, and robust API microservices engineered for high scalability.",
        "icon": "code",
        "badge": "Agile Delivery",
        "displayOrder": 7,
        "isActive": true,
        "solutions": [
          {
            "id": "c11cd0f8-37d8-4133-aeaf-3e40b224eb49",
            "name": "Custom Web & Mobile Application Engineering",
            "slug": "custom-web-mobile-engineering",
            "shortSummary": "Modern React, Node.js, and native mobile apps tailored to unique business operations.",
            "fullDescription": "From customer-facing self-service portals to complex ERP dashboards, we engineer scalable, secure, and modern digital software platforms.",
            "features": [
              "Modern React & Node.js architecture",
              "RESTful & Socket.IO APIs",
              "Strict role-based access control",
              "Automated CI/CD deployment"
            ],
            "benefits": [
              "Tailored 100% to your workflows",
              "No recurring per-seat software licensing fees",
              "Complete IP ownership"
            ],
            "specifications": {
              "stack": "React, Node.js, PostgreSQL, Docker",
              "standards": "OWASP Top 10 Security"
            },
            "oemPartners": ["Microsoft"],
            "targetSectors": ["Financial services", "Government", "Real estate", "Hospitality"],
            "isFeatured": true
          }
        ]
      }
    ]
  },
  "excellenceFramework": {
    "headline": "From complex requirements to functional excellence",
    "subtitle": "A structured, five-stage delivery model that ensures predictable outcomes, zero surprises, and continuous value.",
    "stages": [
      {
        "id": "196fcf84-bae4-4c70-bfa3-a8baa7f4d0e8",
        "stageNumber": 1,
        "stageName": "Discover",
        "subtitle": "Stage 01 - Business Analysis & Audit",
        "description": "We audit existing infrastructure, document pain points, map stakeholder requirements, and define clear success metrics.",
        "deliverables": [
          "Infrastructure & Security Audit Report",
          "Stakeholder Requirements Specification",
          "Project Scope & Feasibility Matrix"
        ],
        "icon": "search",
        "displayOrder": 1
      },
      {
        "id": "184f994d-df23-4cc2-9658-08424b312149",
        "stageNumber": 2,
        "stageName": "Design",
        "subtitle": "Stage 02 - Solution Architecture",
        "description": "Architecting scalable, vendor-agnostic blueprints with rigorous security and compliance baked in.",
        "deliverables": [
          "System Architecture Blueprint",
          "OEM Hardware & Software Bill of Materials",
          "Data Flow & Integration Schema"
        ],
        "icon": "pen-tool",
        "displayOrder": 2
      },
      {
        "id": "117336e9-aeb1-4d72-82fc-93f6005b1db3",
        "stageNumber": 3,
        "stageName": "Build & Integrate",
        "subtitle": "Stage 03 - Engineering & Deployment",
        "description": "Agile deployment, custom integration, legacy migration, and automated testing with named workstream owners.",
        "deliverables": [
          "Custom Code & API Integrations",
          "OEM Terminal & Server Hardware Provisioning",
          "Database Migration Scripts"
        ],
        "icon": "cpu",
        "displayOrder": 3
      },
      {
        "id": "02ac22e5-3047-41a3-928d-fa391db6797c",
        "stageNumber": 4,
        "stageName": "Test & Validate",
        "subtitle": "Stage 04 - Quality Assurance & Security",
        "description": "Performance testing, user acceptance testing (UAT), penetration testing, and security hardening.",
        "deliverables": [
          "UAT Sign-off Documentation",
          "Vulnerability Assessment & Pen-Test Report",
          "Stress & Load Testing Benchmarks"
        ],
        "icon": "check-circle",
        "displayOrder": 4
      },
      {
        "id": "272b3fe3-8932-4f7e-92eb-c595dc8553d8",
        "stageNumber": 5,
        "stageName": "Deploy & Support",
        "subtitle": "Stage 05 - Operations & Evolution",
        "description": "Seamless zero-downtime cutover, comprehensive staff training, 24/7 SLA monitoring, and continuous optimization.",
        "deliverables": [
          "Cutover Runbook Execution",
          "Staff Training Modules & User Manuals",
          "24/7 SLA Monitoring Dashboard"
        ],
        "icon": "life-buoy",
        "displayOrder": 5
      }
    ]
  },
  "realOutcomes": {
    "badge": "SUCCESS STORIES",
    "headline": "Real outcomes for real businesses",
    "subtitle": "How we've helped banks, retailers and insurers solve hard problems with the right technology.",
    "kpis": [
      {
        "id": "bb016690-a969-4d2d-b233-4a2b070d515e",
        "key": "projects_delivered",
        "label": "Projects delivered",
        "value": 104,
        "icon": "target",
        "displayOrder": 1
      },
      {
        "id": "f0957513-6995-4288-b5c7-ae6d040d16b3",
        "key": "active_clients",
        "label": "Active clients",
        "value": 83,
        "icon": "users",
        "displayOrder": 2
      },
      {
        "id": "7a8f4e94-1cc6-4c7f-8bbb-c8b155fcfae2",
        "key": "solutions_live",
        "label": "Solutions live",
        "value": 31,
        "icon": "layers",
        "displayOrder": 3
      },
      {
        "id": "26929020-05c7-4656-a5fb-47741848f1fe",
        "key": "sectors_served",
        "label": "Sectors served",
        "value": 4,
        "icon": "building",
        "displayOrder": 4
      }
    ],
    "growthChart": {
      "title": "Growth since 2021",
      "subtitle": "Projects delivered per year",
      "defaultMetric": "projects",
      "yAxisTicks": [0, 30, 60, 90, 120],
      "toggles": [
        {
          "key": "projects",
          "label": "Projects",
          "subtitle": "Projects delivered per year",
          "unitLabel": "projects delivered"
        },
        {
          "key": "clients",
          "label": "Clients",
          "subtitle": "Active clients per year",
          "unitLabel": "active clients"
        }
      ],
      "series": [
        {
          "id": "949cd6a1-6117-4be1-b777-26ced56e8c2c",
          "year": 2021,
          "projectsCount": 32,
          "clientsCount": 18
        },
        {
          "id": "4600df06-ab8c-458b-9e99-a003ecef8b04",
          "year": 2022,
          "projectsCount": 48,
          "clientsCount": 31
        },
        {
          "id": "9a66fbde-607f-4e4a-8e13-4edd7919861b",
          "year": 2023,
          "projectsCount": 74,
          "clientsCount": 47
        },
        {
          "id": "0e73349f-47a5-4a56-9795-a6d9f8e80f07",
          "year": 2024,
          "projectsCount": 60,
          "clientsCount": 54
        },
        {
          "id": "2c2dad9f-1986-4569-8583-1351bc9b913e",
          "year": 2025,
          "projectsCount": 60,
          "clientsCount": 65
        },
        {
          "id": "40440d72-dd21-423e-b432-fd91dc751063",
          "year": 2026,
          "projectsCount": 120,
          "clientsCount": 83
        }
      ]
    },
    "sectorBreakdown": {
      "title": "Projects by sector",
      "subtitle": "Share of delivered projects",
      "centerValue": 104,
      "centerLabel": "projects",
      "sectors": [
        {
          "id": "00a7df33-6e9c-4296-ad8b-b4958ecda035",
          "name": "Financial Services",
          "slug": "financial-services",
          "projectSharePercent": 75,
          "chartColor": "#00B4D8",
          "outcomeDisplayOrder": 1
        },
        {
          "id": "60d84d16-9f3e-415e-98ee-8461cd687dad",
          "name": "Government",
          "slug": "government",
          "projectSharePercent": 16,
          "chartColor": "#FB923C",
          "outcomeDisplayOrder": 2
        },
        {
          "id": "de1392f3-49bf-4495-9c70-f5e6ceb37628",
          "name": "Real Estate",
          "slug": "real-estate",
          "projectSharePercent": 25,
          "chartColor": "#FB7185",
          "outcomeDisplayOrder": 3
        },
        {
          "id": "424e9ef9-0001-426c-8799-67d775c7cfa4",
          "name": "Hospitality",
          "slug": "hospitality",
          "projectSharePercent": 38,
          "chartColor": "#FFFFFF",
          "outcomeDisplayOrder": 4
        }
      ]
    },
    "caseStudies": [
      {
        "id": "3713d06e-26a5-4673-a92e-b3a419815455",
        "title": "Tier-1 Commercial Bank AML Transformation",
        "slug": "commercial-bank-aml-transformation",
        "sector": "FINANCIAL SECTOR",
        "metricValue": "42%",
        "metricLabel": "Reduction in fraud incident resolution time",
        "headline": "Automating regulatory transaction surveillance for 12+ million daily transactions",
        "clientMasked": "Tier-1 Commercial Bank, Nigeria",
        "challenge": "A legacy transaction monitoring system with a 65% false positive rate was overwhelming compliance teams and delaying CBN reports.",
        "solutionText": "Deployed an automated AML engine integrated directly into the core banking switch, with automated sanction screening and rule-based clustering.",
        "resultsText": "42% decrease in fraud investigation cycle time, 100% on-time statutory CBN filings, and 50% fewer false positive escalations.",
        "displayOrder": 1,
        "isFeatured": true
      },
      {
        "id": "01fea90d-8129-437d-a340-209e9f0faee3",
        "title": "Microfinance Agency Banking Scale",
        "slug": "microfinance-agency-banking-scale",
        "sector": "MICROFINANCE BANKING",
        "metricValue": "35%",
        "metricLabel": "Increase in digital loan disbursement volume",
        "headline": "Enabling branchless financial inclusion across 400+ agent locations",
        "clientMasked": "National Microfinance Institution",
        "challenge": "Rural and semi-urban customers faced 3-day approval turnaround times for essential micro-enterprise credit.",
        "solutionText": "Equipped field agents with Feitian biometric Android POS terminals connected to a centralized digital lending and account opening engine.",
        "resultsText": "35% boost in disbursement volume within the first 6 months, and loan processing times dropped from 3 days to under 10 minutes.",
        "displayOrder": 2,
        "isFeatured": true
      },
      {
        "id": "096c1e7d-6810-462e-b05d-0c50fafead8f",
        "title": "Healthcare & Enterprise Unified Helpdesk",
        "slug": "healthcare-unified-helpdesk",
        "sector": "HEALTHCARE / ENTERPRISE",
        "metricValue": "< 15 min",
        "metricLabel": "Average first response time achieved",
        "headline": "Centralizing ITIL incident management across multi-site hospital network",
        "clientMasked": "Leading Private Healthcare Network",
        "challenge": "Uncoordinated IT support requests across 6 hospital locations caused medical workstation downtime and delayed patient admissions.",
        "solutionText": "Implemented Freshservice ITSM with omnichannel ticketing, WhatsApp submission, and automated priority routing for critical care equipment.",
        "resultsText": "First response time slashed to under 15 minutes, with critical incident resolution improved by 60%.",
        "displayOrder": 3,
        "isFeatured": true
      }
    ]
  },
  "testimonialsSection": {
    "headline": "Loved by the teams who run Africa's business",
    "testimonials": [
      {
        "id": "7afb7672-1acf-4bf5-98ff-f40f909000d1",
        "authorName": "Adebayo Ogunlesi",
        "designation": "Chief Information Officer",
        "company": "Apex Commercial Bank",
        "industry": "Banking",
        "rating": 5,
        "quote": "Infytel delivered our AML and payment monitoring platform ahead of schedule. Their local engineering team in Lagos understands African banking compliance like nobody else.",
        "isFeatured": true,
        "displayOrder": 1
      },
      {
        "id": "40f0069c-cb3d-462e-a5f1-e79d9a0cabba",
        "authorName": "Ngozi Eze",
        "designation": "Head of Operations",
        "company": "Prime Microfinance Bank",
        "industry": "Microfinance",
        "rating": 5,
        "quote": "Deploying Feitian POS terminals through Infytel transformed our field agency banking. Uptime is 99.9%, and our agent network doubled within 6 months.",
        "isFeatured": true,
        "displayOrder": 2
      },
      {
        "id": "43500db7-b02e-4c0a-bc96-67b791649710",
        "authorName": "Chidi Okonkwo",
        "designation": "Director of ICT",
        "company": "State Internal Revenue Service",
        "industry": "Government",
        "rating": 5,
        "quote": "The digital revenue collection infrastructure built by Infytel has been rock solid. Citizen transaction reconciliation is now real-time and fully automated.",
        "isFeatured": true,
        "displayOrder": 3
      },
      {
        "id": "8ef4d138-784f-4197-9c83-9d8fae40aa2d",
        "authorName": "Folake Adeleke",
        "designation": "Chief Operating Officer",
        "company": "Grand Horizon Hospitality Group",
        "industry": "Hospitality",
        "rating": 5,
        "quote": "From high-density guest Wi-Fi to automated customer service helpdesks, Infytel handles our multi-hotel technology seamlessly.",
        "isFeatured": true,
        "displayOrder": 4
      },
      {
        "id": "ffc7e14f-06a2-40df-9955-c4b40f977ef7",
        "authorName": "Tunde Bakare",
        "designation": "VP of Technology",
        "company": "Vanguard Capital Partners",
        "industry": "Investment & Finance",
        "rating": 5,
        "quote": "Their zero-trust cybersecurity posture and hardware MFA implementation gave our board complete confidence in safeguarding client portfolios.",
        "isFeatured": true,
        "displayOrder": 5
      },
      {
        "id": "3777c974-802d-42f3-b590-a83229e099fd",
        "authorName": "Khadijah Sanusi",
        "designation": "Managing Director",
        "company": "Bluecrest Real Estate Assets",
        "industry": "Real Estate",
        "rating": 5,
        "quote": "Infytel bridged the gap between our complex facility management needs and intuitive digital tenant portals. Outstanding delivery.",
        "isFeatured": true,
        "displayOrder": 6
      },
      {
        "id": "9d8effed-c8f3-4167-a4d4-7b44d6fd45c6",
        "authorName": "Emeka Nwosu",
        "designation": "Head of Customer Experience",
        "company": "OmniHealth Services",
        "industry": "Healthcare",
        "rating": 5,
        "quote": "We cut our patient ticket response time to under 15 minutes. The Freshworks ITSM integration powered by Infytel was an absolute game changer.",
        "isFeatured": true,
        "displayOrder": 7
      },
      {
        "id": "2ece83d6-6dc7-4a33-9cf2-8969cc43b4c1",
        "authorName": "Olumide Jacobs",
        "designation": "Enterprise Architect",
        "company": "Trans-Atlantic Logistics",
        "industry": "Logistics",
        "rating": 5,
        "quote": "Working with Infytel feels like having an extension of our internal IT team. Pragmatic solutions, transparent communication, and zero surprises.",
        "isFeatured": true,
        "displayOrder": 8
      }
    ]
  },
  "newsSection": {
    "headline": "Latest news, launches & partnerships",
    "articles": [
      {
        "id": "c4b694c8-0a56-48bf-ba0c-859e7f482818",
        "title": "Why Africa's banks are accelerating their AML and fraud detection transition",
        "slug": "africas-banks-accelerating-aml-transition",
        "category": "FINTECH",
        "excerpt": "Financial institutions across Nigeria and West Africa face rising regulatory mandates. Learn how real-time automated transaction surveillance is turning compliance into a competitive moat.",
        "content": "Financial institutions across Nigeria and the wider African continent are navigating an unprecedented wave of digital transaction volume. With mobile money, instant payment switches, and agency banking networks expanding exponentially, compliance departments are challenged by legacy AML systems that yield unsustainable false positive rates.\n\nModern AML platforms leverage real-time clustering, rule engines, and automated sanction screening to isolate suspicious patterns like smurfing in milliseconds without disrupting legitimate customer transactions.\n\nAt Infytel Communications, we partner with financial institutions to deploy certified AML architectures that automate CBN compliance filings and protect enterprise brand trust.",
        "coverImageUrl": "/assets/blog/aml-banking.jpg",
        "authorName": "Infytel Fintech Practice",
        "readTimeMinutes": 5,
        "isFeatured": true,
        "status": "PUBLISHED",
        "publishedAt": "2026-11-24T09:20:46.753Z"
      },
      {
        "id": "7bf08f91-f240-4998-a8c8-a079a7d0ad0c",
        "title": "Deploying Zero-Trust Identity Defense in Financial & Enterprise Workspaces",
        "slug": "deploying-zero-trust-identity-defense",
        "category": "CYBERSECURITY",
        "excerpt": "Hardware MFA tokens and biometric FIDO2 protocols prevent credential stuffing before it starts.",
        "content": "Protecting remote workers and banking switches requires shifting from static passwords to hardware-backed identity authentication.",
        "coverImageUrl": "/assets/blog/cybersecurity.jpg",
        "authorName": "Infytel Security Operations",
        "readTimeMinutes": 4,
        "isFeatured": false,
        "status": "PUBLISHED",
        "publishedAt": "2026-11-24T09:20:46.753Z"
      },
      {
        "id": "3f0f307a-42a6-4551-81b8-ef090f479439",
        "title": "Bridging Customer Experience & Employee Productivity with AI Service Desks",
        "slug": "bridging-cx-ex-ai-service-desks",
        "category": "AI_AUTOMATION",
        "excerpt": "How AI-assisted ticketing reduces first response times to under 15 minutes.",
        "content": "Unifying external customer support and internal IT helpdesk workflows allows organisations to streamline resolution workflows across all channels.",
        "coverImageUrl": "/assets/blog/ai-helpdesk.jpg",
        "authorName": "Infytel CX Practice",
        "readTimeMinutes": 6,
        "isFeatured": false,
        "status": "PUBLISHED",
        "publishedAt": "2026-11-24T09:20:46.753Z"
      },
      {
        "id": "54b64afd-e678-46d1-bef7-b5547343e99f",
        "title": "Infytel Expands OEM Technology Partnership with Feitian for Smart POS Solutions",
        "slug": "infytel-expands-feitian-partnership",
        "category": "PROJECT_UPDATE",
        "excerpt": "Announcing strategic distribution of next-generation contactless Android payment terminals across Nigeria.",
        "content": "Infytel Communications Limited is pleased to announce the deepening of its strategic partnership with Feitian Technologies to bring next-generation smart payment devices to African merchants.",
        "coverImageUrl": "/assets/blog/feitian-partnership.jpg",
        "authorName": "Corporate Communications",
        "readTimeMinutes": 3,
        "isFeatured": false,
        "status": "PUBLISHED",
        "publishedAt": "2026-11-24T09:20:46.753Z"
      }
    ]
  },
  "cta": {
    "headline": "Start your dream project with Infytel",
    "subtitle": "Besides our high-impact technology solutions, you get the expertise and support of passionate professionals committed to your success.",
    "talkToExpertUrl": "/contact",
    "whatsappNumber": "2348144033103"
  }
};

export const ABOUT_DEFAULT_DATA = {
  "hero": {
    "badge": "# ABOUT INFYTEL",
    "headline": "A technology partner built around your outcomes.",
    "description": "Infytel Communications Ltd. is a leading information technology company providing industry-focused solutions integrated with leading-edge ICT to clients in government, financial services, real estate, hospitality and other sectors."
  },
  "whoWeAre": {
    "headline": "We seek out, develop and deploy the right solution.",
    "fullAbout": "We build tailor-made solutions in-house or through strategic technology partnerships, then serve them to forward-thinking companies. Our consultants, engineers, and support teams work as one group, so you deal with a single accountable partner. Based in Victoria Island, Lagos, we combine local knowledge with global vendor relationships to bring proven platforms to organisations that cannot afford to get technology wrong.",
    "headOffice": "Plot 1661, Oyin Jolayemi Street, Victoria Island, Lagos, Nigeria",
    "stages": [
      {
        "step": 1,
        "title": "Listen",
        "description": "We start with your goals, constraints and the people who will use the system."
      },
      {
        "step": 2,
        "title": "Recommend",
        "description": "We propose the simplest solution that meets the need, and tell you when something is not required."
      },
      {
        "step": 3,
        "title": "Deliver",
        "description": "We implement, integrate and train, with a named owner for every workstream."
      },
      {
        "step": 4,
        "title": "Support",
        "description": "We stay after go-live with monitoring, service reviews and improvements."
      }
    ]
  },
  "visionMission": {
    "id": "16d6da99-ee4d-41dd-b084-e4c6b01030c9",
    "headline": "Business growth is our core motivation. We seek out the best technology in the world and make it work for Africa's most forward-thinking companies.",
    "visionTitle": "Our Vision",
    "visionText": "To be the most trusted technology partner for organisations across global, turning every complex requirement into a solution that works.",
    "visionIcon": "bullseye",
    "missionTitle": "Our Mission",
    "missionText": "We are committed to providing exceptional software engineering, cloud architecture, and cybersecurity services. By bridging the gap between business needs and technological capabilities, we help our clients thrive in a digital-first economy.",
    "missionIcon": "flag",
    "coreValues": [
      "Listen",
      "Recommend",
      "Deliver",
      "Support"
    ],
    "updatedAt": "2026-11-24T09:20:06.708Z"
  },
  "industries": [
    {
      "id": "c37a558c-247d-42d5-8e6e-3c73d1a6e893",
      "name": "Government",
      "slug": "government",
      "shortDescription": "Records, citizen services, secure infrastructure.",
      "icon": "building-columns",
      "fullDescription": "End-to-end digital governance solutions, secure citizen identity verification, document management systems, and sovereign cloud infrastructure.",
      "keyCapabilities": [
        "Digital Identity & Biometric Verification",
        "Sovereign Data Storage & Cloud",
        "Citizen Portal & e-Services Delivery",
        "Secure Inter-Agency Document Workflow"
      ],
      "displayOrder": 1,
      "isActive": true
    },
    {
      "id": "a071da03-24d3-4a14-a9a1-50bc86c99f01",
      "name": "Financial services",
      "slug": "financial-services",
      "shortDescription": "KYC, fraud, cards and omni-channel banking.",
      "icon": "wallet",
      "fullDescription": "Comprehensive banking suites, anti-money laundering (AML), automated transaction monitoring, payment terminals, and agent banking ecosystems.",
      "keyCapabilities": [
        "Core Banking & Agency Banking Platforms",
        "AML & Fraud Risk Monitoring",
        "Certified Feitian Smart POS & Cards",
        "Digital Onboarding & e-KYC"
      ],
      "displayOrder": 2,
      "isActive": true
    },
    {
      "id": "6df92667-ceaf-4b2e-bd8b-9d30926a5996",
      "name": "Real estate",
      "slug": "real-estate",
      "shortDescription": "Collaboration, security and customer engagement.",
      "icon": "map-pin",
      "fullDescription": "Property management platforms, IoT-driven facility automation, visitor management systems, and integrated tenant communication portals.",
      "keyCapabilities": [
        "Smart Facility IoT & Access Control",
        "Tenant & Lease Management Portal",
        "Omni-Channel Customer Helpdesk",
        "Unified Surveillance & Physical Security"
      ],
      "displayOrder": 3,
      "isActive": true
    },
    {
      "id": "d4871391-7873-498b-8b82-b7ea32eab9d2",
      "name": "Hospitality",
      "slug": "hospitality",
      "shortDescription": "Guest services, helpdesk and connected operations.",
      "icon": "star",
      "fullDescription": "High-density guest Wi-Fi networks, automated check-in kiosks, digital concierge bots, and unified staff communication systems.",
      "keyCapabilities": [
        "Digital Guest Concierge & AI Chatbots",
        "Enterprise PBX & VoIP Telephony",
        "Property Management System Integrations",
        "Contactless Mobile Payment & Checkout"
      ],
      "displayOrder": 4,
      "isActive": true
    }
  ],
  "partners": [
    {
      "id": "92a11c0b-ea3b-4aff-8401-28685202fa45",
      "name": "Feitian",
      "slug": "feitian",
      "logoUrl": "/assets/partners/feitian.svg",
      "partnerType": "Hardware & Security OEM",
      "tier": "Strategic Partner",
      "websiteUrl": null,
      "description": "Global leader in smart POS payment terminals and multi-factor authentication hardware."
    },
    {
      "id": "57e9285f-b1d4-45b4-8b84-ec3f826856d8",
      "name": "Freshworks",
      "slug": "freshworks",
      "logoUrl": "/assets/partners/freshworks.svg",
      "partnerType": "SaaS & Helpdesk OEM",
      "tier": "Preferred Partner",
      "description": "Unified employee and customer experience software suites including Freshservice and Freshdesk."
    },
    {
      "id": "91d592c8-763d-42af-8a1c-5a2a9ddc8ba0",
      "name": "Konnect Insight",
      "slug": "konnect-insight",
      "logoUrl": "/assets/partners/konnect-insight.svg",
      "partnerType": "Customer Experience & Analytics",
      "tier": "Solution Partner",
      "description": "Omni-channel customer listening, social CRM, and real-time sentiment analytics."
    },
    {
      "id": "f3278e75-eb94-41aa-8498-870191b4f3a4",
      "name": "Rumango",
      "slug": "rumango",
      "logoUrl": "/assets/partners/rumango.svg",
      "partnerType": "Banking & Digital Finance",
      "tier": "Alliance Partner",
      "description": "Enterprise digital banking, microfinance core systems, and regulatory reporting."
    },
    {
      "id": "b796f24f-3815-42cb-8e70-3ee11bc43ea0",
      "name": "Microsoft",
      "slug": "microsoft",
      "logoUrl": "/assets/partners/microsoft.svg",
      "partnerType": "Cloud & Enterprise Productivity",
      "tier": "Cloud Solution Provider",
      "description": "Microsoft Azure cloud architecture, Microsoft 365 enterprise deployment, and identity management."
    },
    {
      "id": "fba30c29-d6ce-4c72-b9f6-5c4798342702",
      "name": "Cisco",
      "slug": "cisco",
      "logoUrl": "/assets/partners/cisco.svg",
      "partnerType": "Networking & Unified Communications",
      "tier": "Certified Partner",
      "description": "Enterprise routing, switching, secure SD-WAN, and enterprise IP telephony solutions."
    },
    {
      "id": "96077500-a7c8-4bb3-83f3-ece0f3259dbc",
      "name": "Dell",
      "slug": "dell",
      "logoUrl": "/assets/partners/dell.svg",
      "partnerType": "Server & Storage Infrastructure",
      "tier": "OEM Partner",
      "description": "Enterprise PowerEdge rack servers, SAN storage arrays, and enterprise hyperconverged appliances."
    },
    {
      "id": "0627fcd7-9f32-4089-8575-2323383d28bb",
      "name": "Veeam",
      "slug": "veeam",
      "logoUrl": "/assets/partners/veeam.svg",
      "partnerType": "Backup & Disaster Recovery",
      "tier": "ProPartner",
      "description": "Automated enterprise data backup, instant recovery, and ransomware protection solutions."
    }
  ],
  "cta": {
    "headline": "Start your dream project with Infytel",
    "subtitle": "Besides our high-impact technology solutions, you get the expertise and support of passionate professionals committed to your success.",
    "talkToExpertUrl": "/contact",
    "whatsappNumber": "2348144033103"
  },
  "contactDetails": {
    "address": "Plot 1661, Oyin Jolayemi Street, Victoria Island, Lagos, Nigeria",
    "emails": [
      "hello@infytel.ng",
      "sales@infytel.net",
      "support@infytel.net"
    ],
    "phones": [
      "08144033103",
      "09168832564",
      "08141870187"
    ]
  }
};

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://infytel-backend.onrender.com/api';

/**
 * Fetch with timeout helper
 */
async function fetchWithTimeout(url, options = {}, timeoutMs = 2500) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(id);
    return res;
  } catch (err) {
    clearTimeout(id);
    throw err;
  }
}

export async function getHomeData() {
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/home`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    if (json && json.success && json.data) {
      const data = { ...json.data };
      if (Array.isArray(data.heroSlides)) {
        const hasWhy = data.heroSlides.some(s => s.pillar === 'WHY_INFYTEL');
        if (!hasWhy) {
          data.heroSlides = [HOME_DEFAULT_DATA.heroSlides[0], ...data.heroSlides];
        }
      }
      return { data, isLive: true };
    }
  } catch (err) {
    console.info('[Infytel API] Using cached Home data:', err.message);
  }
  const demoVisionMission = loadDemoStore(ADMIN_DEMO_RECORD_KEY, null);
  return {
    data: demoVisionMission
      ? { ...HOME_DEFAULT_DATA, visionMission: demoVisionMission }
      : HOME_DEFAULT_DATA,
    isLive: false,
  };
}

export async function getSuccessStories() {
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/home/success-stories`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    if (json && json.success && json.data) {
      return { data: json.data, isLive: true };
    }
  } catch (err) {
    console.info('[Infytel API] Using cached Success Stories data:', err.message);
  }
  const demoStories = loadDemoStore(ADMIN_DEMO_SUCCESS_STORIES_KEY, null);
  if (demoStories) {
    const kpis = demoStories.kpis || HOME_DEFAULT_DATA.realOutcomes.kpis;
    const series = demoStories.series || HOME_DEFAULT_DATA.realOutcomes.growthChart.series;
    const sectors = demoStories.sectors || HOME_DEFAULT_DATA.realOutcomes.sectorBreakdown.sectors;
    const projectsKpi = kpis.find((k) => k.key === 'projects_delivered');
    const centerValue = Number(projectsKpi?.value ?? HOME_DEFAULT_DATA.realOutcomes.sectorBreakdown.centerValue ?? 104);
    return {
      data: {
        ...HOME_DEFAULT_DATA.realOutcomes,
        kpis,
        growthChart: {
          ...HOME_DEFAULT_DATA.realOutcomes.growthChart,
          series,
        },
        sectorBreakdown: {
          ...HOME_DEFAULT_DATA.realOutcomes.sectorBreakdown,
          centerValue,
          sectors: sectors.map((sec) => ({
            ...sec,
            sharePercent: sec.projectSharePercent,
            projectsCount: Math.round((centerValue * Number(sec.projectSharePercent || 0)) / 100),
          })),
        },
      },
      isLive: false,
    };
  }
  return { data: HOME_DEFAULT_DATA.realOutcomes, isLive: false };
}

export const CONTACT_DEFAULT_DATA = {
  "hero": {
    "badge": "CONTACT US",
    "headline": "Tell us what you need. We will take it from there.",
    "subtitle": "A solutions consultant will review your message and reply with next steps."
  },
  "contactInfo": {
    "visitUs": {
      "title": "Visit us",
      "address": "Plot 1661, Oyin Jolayemi Street, Victoria Island, Lagos, Nigeria"
    },
    "email": {
      "title": "Email",
      "emails": [
        "hello@infytel.ng",
        "sales@infytel.net",
        "support@infytel.net"
      ]
    },
    "call": {
      "title": "Call",
      "phones": [
        "09168832163",
        "09168832164",
        "08141870187"
      ]
    },
    "officeHours": {
      "title": "Office hours",
      "schedule": "Mon–Fri · 8:00 – 17:00 WAT",
      "supportNote": "Support available 24/7"
    },
    "whatsapp": {
      "label": "Chat with us on WhatsApp",
      "subtext": "Need help?",
      "number": "2348144033103"
    }
  },
  "form": {
    "headline": "Send us a message",
    "subtitle": "Fields marked optional can be left blank.",
    "submitButtonText": "Send message",
    "fields": [
      {
        "name": "fullName",
        "type": "text",
        "label": "Full name",
        "required": true,
        "placeholder": "Enter your full name"
      },
      {
        "name": "workEmail",
        "type": "email",
        "label": "Work email",
        "required": true,
        "placeholder": "xyz@gmail.com"
      },
      {
        "name": "phone",
        "type": "tel",
        "label": "Phone",
        "required": false,
        "placeholder": "Enter your 10 digit mobile number"
      },
      {
        "name": "companyName",
        "type": "text",
        "label": "Company name",
        "required": false,
        "placeholder": "Enter your company name"
      },
      {
        "name": "solutionOfInterest",
        "type": "select",
        "label": "Solution of interest",
        "required": false,
        "placeholder": "Select a solution..."
      },
      {
        "name": "message",
        "type": "textarea",
        "label": "How can we help?",
        "required": true,
        "placeholder": ""
      }
    ],
    "solutionsOfInterest": [
      {
        "id": "d268bdd4-2efa-4881-8d71-30679c6d6bf4",
        "code": "01",
        "name": "AI & Automation",
        "slug": "ai-automation"
      },
      {
        "id": "d11f0f94-6892-4858-a767-b15332cf3427",
        "code": "02",
        "name": "Financial Technology",
        "slug": "financial-technology"
      },
      {
        "id": "8fc1e86c-daee-41a7-8fba-19849c19553c",
        "code": "03",
        "name": "Cloud & Data",
        "slug": "cloud-data"
      },
      {
        "id": "5e76e1a5-b4b8-45b5-a5c6-7d8a5dda13d8",
        "code": "04",
        "name": "Cybersecurity",
        "slug": "cybersecurity"
      },
      {
        "id": "1e0828f6-d14c-47f3-82c0-3f0112971b90",
        "code": "05",
        "name": "Enterprise & Collaboration",
        "slug": "enterprise-collaboration"
      },
      {
        "id": "6037aa4d-f20d-4c12-bbab-c72d99404520",
        "code": "06",
        "name": "Infrastructure & Hardware",
        "slug": "infrastructure-hardware"
      },
      {
        "id": "5947dece-3331-4bf6-8fe3-8b1f58692ae3",
        "code": "07",
        "name": "Digital & Engineering",
        "slug": "digital-engineering"
      }
    ]
  },
  "mapLocation": {
    "title": "Oyin Jolayemi Street",
    "address": "Oyin Jolayemi Street, Victoria Island, Lagos 106104, Nigeria",
    "googleMapsUrl": "https://maps.google.com/?q=Oyin+Jolayemi+Street,+Victoria+Island,+Lagos+106104,+Nigeria",
    "embedUrl": "https://www.google.com/maps?q=Oyin+Jolayemi+Street,+Victoria+Island,+Lagos,+Nigeria&output=embed",
    "openInMapsText": "Open in Maps",
    "latitude": 6.4281,
    "longitude": 3.4219
  }
};

export async function getContactData() {
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/contact`, {}, 4500);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    if (json && json.success && json.data) {
      return { data: json.data, isLive: true };
    }
  } catch (err) {
    console.info('[Infytel API] Using cached Contact data:', err.message);
  }
  return { data: CONTACT_DEFAULT_DATA, isLive: false };
}

export async function submitContactInquiry(payload) {
  const res = await fetchWithTimeout(
    `${API_BASE_URL}/contact`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    },
    10000
  );
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json?.success) {
    throw new Error(json?.message || `Failed to send message (${res.status})`);
  }
  return json;
}

export const CAREER_DEFAULT_DATA = {
  "hero": {
    "badge": "CAREER",
    "headline": "Do the best work of your career.",
    "subtitle": "Join a growth-minded team delivering technology that powers Africa's leading banks and enterprises.",
    "ctaText": "See open roles",
    "ctaUrl": "#open-roles"
  },
  "whyInfytel": {
    "badge": "WHY INFYTEL",
    "headline": "A place to grow fast",
    "benefits": [
      {
        "id": "784fff06-a231-468a-bdc5-6904fe1357dc",
        "icon": "zap",
        "title": "Grow faster",
        "description": "Certifications, mentorship and real enterprise projects from day one.",
        "displayOrder": 1,
        "isActive": true
      },
      {
        "id": "7668cc33-0c19-4517-a9a1-4cd551042954",
        "icon": "award",
        "title": "Global partners",
        "description": "Work hands-on with Microsoft, Cisco, Netcore, Veeam and more.",
        "displayOrder": 2,
        "isActive": true
      },
      {
        "id": "7d023d55-1039-46aa-930a-0360f2de375d",
        "icon": "users",
        "title": "Great people",
        "description": "A collaborative, growth-minded team that celebrates wins together.",
        "displayOrder": 3,
        "isActive": true
      },
      {
        "id": "fc7e079a-0f8c-4f78-a43b-a70fc499591a",
        "icon": "clock",
        "title": "Flexible work",
        "description": "Hybrid options and a culture that values outcomes over hours.",
        "displayOrder": 4,
        "isActive": true
      }
    ]
  },
  "openRoles": {
    "badge": "OPEN ROLES",
    "headline": "Find your next move",
    "activeFilter": "all",
    "modalActions": {
      "allFilterLabel": "All",
      "applyButtonText": "Apply Now",
      "closeButtonText": "Close",
      "viewDetailsButtonText": "View Details"
    },
    "departments": [
      { "id": "all", "name": "All", "slug": "all", "jobCount": 8 },
      { "id": "e5dfdfdb-8f64-4b77-885a-1994fe13f2e3", "name": "Engineering", "slug": "engineering", "jobCount": 2 },
      { "id": "4219856b-1e92-4ded-8dbd-1c33939aa30c", "name": "Sales", "slug": "sales", "jobCount": 1 },
      { "id": "12e68965-238f-4ed8-a485-2ba0ff1fa972", "name": "Design", "slug": "design", "jobCount": 1 },
      { "id": "c08fb119-decc-4109-97ba-a2aae1adaffd", "name": "Development", "slug": "development", "jobCount": 1 },
      { "id": "9ee2780c-a880-4ae7-843f-28399de9c2d1", "name": "Marketing", "slug": "marketing", "jobCount": 1 },
      { "id": "b1f672f5-a54c-47e2-9886-c84e44580425", "name": "SEO", "slug": "seo", "jobCount": 1 },
      { "id": "4f5e73ee-90b7-47e4-90c9-5603a4189315", "name": "Support", "slug": "support", "jobCount": 1 }
    ],
    "jobs": [
      {
        "id": "444a1a6e-2413-4aa6-a86b-11165250f18d",
        "title": "Senior Frontend Engineer",
        "slug": "senior-frontend-engineer",
        "departmentId": "e5dfdfdb-8f64-4b77-885a-1994fe13f2e3",
        "location": "Bengaluru, India",
        "employmentType": "Full time",
        "experienceRange": "4–6 years experience",
        "shortSummary": "Own the interfaces our customers use every day to track shipments and manage fleets.",
        "aboutJob": "Own the interfaces our customers use every day to track shipments and manage fleets.",
        "responsibilities": [
          "Build and ship fast, accessible web interfaces with React and TypeScript",
          "Review code and mentor engineers on the team",
          "Work with design and product to shape features from idea to release"
        ],
        "requirements": [
          "4+ years building production web apps",
          "Strong grasp of performance and accessibility",
          "Clear written communication"
        ],
        "benefits": [
          "Hybrid work",
          "Health cover for you and family",
          "Learning budget"
        ],
        "displayOrder": 1,
        "isActive": true,
        "department": {
          "id": "e5dfdfdb-8f64-4b77-885a-1994fe13f2e3",
          "name": "Engineering",
          "slug": "engineering"
        }
      },
      {
        "id": "ad2e06c6-f450-4cdd-af34-c6f4e34679d9",
        "title": "Enterprise Cloud Solutions Architect",
        "slug": "enterprise-cloud-solutions-architect",
        "departmentId": "e5dfdfdb-8f64-4b77-885a-1994fe13f2e3",
        "location": "Victoria Island, Lagos",
        "employmentType": "Full time",
        "experienceRange": "5–8 years experience",
        "shortSummary": "Design resilient Microsoft Azure, Kubernetes, and hybrid cloud infrastructure for tier-1 financial clients.",
        "aboutJob": "Lead technical architecture and cloud transformation engagements across banking, telecoms, and public sector institutions.",
        "responsibilities": [
          "Architect high-availability hybrid cloud and disaster recovery topologies",
          "Partner with OEM engineering teams across Microsoft, Cisco, and Veeam",
          "Lead pre-sales solutioning and executive technical workshops"
        ],
        "requirements": [
          "5+ years designing enterprise cloud or datacenter infrastructure",
          "Active Azure Solutions Architect or AWS Professional certification",
          "Strong client-facing consulting and documentation skills"
        ],
        "benefits": [
          "Hybrid work",
          "Health cover for you and family",
          "Sponsored OEM certifications"
        ],
        "displayOrder": 2,
        "isActive": true,
        "department": {
          "id": "e5dfdfdb-8f64-4b77-885a-1994fe13f2e3",
          "name": "Engineering",
          "slug": "engineering"
        }
      }
    ]
  },
  "hiringProcess": {
    "badge": "HIRING PROCESS",
    "headline": "Simple, Transparent, Fast",
    "steps": [
      {
        "id": "14e9a54b-3363-43b3-b951-86d6d48a056d",
        "stepNumber": 1,
        "stepCode": "01",
        "title": "Apply",
        "description": "Send your details and CV link — it takes two minutes.",
        "displayOrder": 1,
        "isActive": true
      },
      {
        "id": "31533083-69da-4e9a-8650-ca61f46ebebc",
        "stepNumber": 2,
        "stepCode": "02",
        "title": "Intro call",
        "description": "A friendly 30-minute chat with our talent team.",
        "displayOrder": 2,
        "isActive": true
      },
      {
        "id": "cd86ae8f-cddc-4538-8849-e0b551c00163",
        "stepNumber": 3,
        "stepCode": "03",
        "title": "Skill Session",
        "description": "A practical conversation or task with the hiring team.",
        "displayOrder": 3,
        "isActive": true
      },
      {
        "id": "b62a1060-9ea9-4b23-b759-dc8815daabbc",
        "stepNumber": 4,
        "stepCode": "04",
        "title": "Offer",
        "description": "We move fast — most decisions within two weeks.",
        "displayOrder": 4,
        "isActive": true
      }
    ]
  }
};

export async function getCareerData(department = 'all') {
  try {
    const query = department && department !== 'all' ? `?department=${encodeURIComponent(department)}` : '';
    const res = await fetchWithTimeout(`${API_BASE_URL}/career${query}`, {}, 4500);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    if (json && json.success && json.data) {
      return { data: json.data, isLive: true };
    }
  } catch (err) {
    console.info('[Infytel API] Using cached Career data:', err.message);
  }
  const fallbackJobs =
    !department || department === 'all'
      ? CAREER_DEFAULT_DATA.openRoles.jobs
      : CAREER_DEFAULT_DATA.openRoles.jobs.filter(
          (j) => j.department?.slug?.toLowerCase() === department.toLowerCase()
        );
  return {
    data: {
      ...CAREER_DEFAULT_DATA,
      openRoles: {
        ...CAREER_DEFAULT_DATA.openRoles,
        activeFilter: department || 'all',
        jobs: fallbackJobs,
      },
    },
    isLive: false,
  };
}

export async function getCareerJobDetails(slug) {
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/career/jobs/${encodeURIComponent(slug)}`, {}, 4500);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    if (json && json.success && json.data) {
      return { data: json.data, isLive: true };
    }
  } catch (err) {
    console.info('[Infytel API] Using cached Job details:', err.message);
  }
  const found = CAREER_DEFAULT_DATA.openRoles.jobs.find((j) => j.slug === slug);
  return { data: found || null, isLive: false };
}

export async function submitCareerApplication(payload) {
  const res = await fetchWithTimeout(
    `${API_BASE_URL}/career/apply`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    },
    10000
  );
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json?.success) {
    throw new Error(json?.message || `Failed to submit application (${res.status})`);
  }
  return json;
}

export const SERVICES_DEFAULT_DATA = {
  "hero": {
    "badge": "SERVICES",
    "headline": "41 Solutions. One accountable technology partner.",
    "subtitle": "Infytel Communications Ltd. is a leading information technology company providing industry-focused solutions integrated with leading-edge ICT to clients in government, financial services, real estate, hospitality and other sectors.",
    "searchPlaceholder": "Search for solutions or business...",
    "heroImageUrl": null,
    "totalActiveServices": 41
  },
  "filters": {
    "search": "",
    "practice": "all",
    "exploreButtonText": "Explore solution",
    "practices": [
      { "id": "09052b13-bd7d-49cf-a38d-95ccd8cc0d4a", "code": "01", "name": "AI & Automation", "slug": "ai-automation", "serviceCount": 3 },
      { "id": "517dcefb-ed74-4daa-8a3d-34d29c3b45b6", "code": "02", "name": "Financial Technology", "slug": "financial-technology", "serviceCount": 4 },
      { "id": "a9993d17-7018-48f1-a08e-8ade0dc0b195", "code": "03", "name": "Cloud & Data", "slug": "cloud-data", "serviceCount": 7 },
      { "id": "aef6790b-2da1-421a-b8cd-c45e67e2cade", "code": "04", "name": "Cybersecurity", "slug": "cybersecurity", "serviceCount": 6 },
      { "id": "7fa4fea7-7c35-48c8-adc9-ae2739ac9215", "code": "05", "name": "Enterprise & Collaboration", "slug": "enterprise-collaboration", "serviceCount": 9 },
      { "id": "4838a0aa-43d1-4400-82ac-fc162e60430b", "code": "06", "name": "Infrastructure & Hardware", "slug": "infrastructure-hardware", "serviceCount": 3 },
      { "id": "8a9a35dd-06b3-4213-b637-35eec2bae4dd", "code": "07", "name": "Digital & Engineering", "slug": "digital-engineering", "serviceCount": 9 }
    ]
  },
  "pagination": { "total": 41, "returned": 41, "page": 1, "limit": 41 },
  "services": [
    {
      "id": "d82a89da-4f7a-4a4e-aa19-05aa6778db85",
      "name": "Custom Service Development",
      "slug": "custom-service-development",
      "subtitle": "We build software applications, platforms and workflow systems tailored to your business processes, users and growth plans.",
      "shortSummary": "Bespoke enterprise web platforms, APIs, and digital workflows engineered around your exact business goals.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/custom-service-development.jpg",
      "displayOrder": 1,
      "isFeatured": true,
      "practice": { "id": "8a9a35dd-06b3-4213-b637-35eec2bae4dd", "code": "07", "name": "Digital & Engineering", "slug": "digital-engineering" }
    },
    {
      "id": "63af78f9-9980-4055-8936-f5c33730c9ad",
      "name": "Website Development",
      "slug": "website-development",
      "subtitle": "High-converting, responsive corporate websites, CMS portals, and web storefronts.",
      "shortSummary": "High-converting, responsive corporate websites, CMS portals, and web storefronts.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/website-development.jpg",
      "displayOrder": 2,
      "isFeatured": true,
      "practice": { "id": "8a9a35dd-06b3-4213-b637-35eec2bae4dd", "code": "07", "name": "Digital & Engineering", "slug": "digital-engineering" }
    },
    {
      "id": "1f66bed6-b7f7-4f4f-9b86-84ed29400b90",
      "name": "Mobile App Development",
      "slug": "mobile-app-development",
      "subtitle": "Native iOS, Android, and cross-platform enterprise mobile apps with biometric security.",
      "shortSummary": "Native iOS, Android, and cross-platform enterprise mobile apps with biometric security.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/mobile-app-development.jpg",
      "displayOrder": 3,
      "isFeatured": true,
      "practice": { "id": "8a9a35dd-06b3-4213-b637-35eec2bae4dd", "code": "07", "name": "Digital & Engineering", "slug": "digital-engineering" }
    },
    {
      "id": "53aef035-4904-4d89-b250-e8c7b4d33622",
      "name": "SEO & Digital Marketing",
      "slug": "seo-digital-marketing",
      "subtitle": "Technical SEO, search growth strategy, analytics attribution, and qualified B2B demand generation.",
      "shortSummary": "Technical SEO, search growth strategy, analytics attribution, and qualified B2B demand generation.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/seo-digital-marketing.jpg",
      "displayOrder": 4,
      "isFeatured": true,
      "practice": { "id": "8a9a35dd-06b3-4213-b637-35eec2bae4dd", "code": "07", "name": "Digital & Engineering", "slug": "digital-engineering" }
    },
    {
      "id": "db9d407a-bc8c-4572-b441-a90aaa24bb07",
      "name": "Application Maintenance",
      "slug": "application-maintenance",
      "subtitle": "24/7 SLA bug resolution, dependency patching, uptime monitoring, and performance tuning.",
      "shortSummary": "24/7 SLA bug resolution, dependency patching, uptime monitoring, and performance tuning.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/application-maintenance.jpg",
      "displayOrder": 5,
      "isFeatured": true,
      "practice": { "id": "8a9a35dd-06b3-4213-b637-35eec2bae4dd", "code": "07", "name": "Digital & Engineering", "slug": "digital-engineering" }
    },
    {
      "id": "9c4caf67-deee-4e32-a359-fb62452537d6",
      "name": "System Re-Engineering",
      "slug": "system-re-engineering",
      "subtitle": "Modernizing monolithic legacy applications into modular, cloud-native architectures.",
      "shortSummary": "Modernizing monolithic legacy applications into modular, cloud-native architectures.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/system-re-engineering.jpg",
      "displayOrder": 6,
      "isFeatured": true,
      "practice": { "id": "8a9a35dd-06b3-4213-b637-35eec2bae4dd", "code": "07", "name": "Digital & Engineering", "slug": "digital-engineering" }
    },
    {
      "id": "a789d3af-a06e-4b1b-8e0c-0fcdfce1453a",
      "name": "Data Migration",
      "slug": "data-migration",
      "subtitle": "Zero-data-loss database, archive, and workload migration across legacy and modern cloud stacks.",
      "shortSummary": "Zero-data-loss database, archive, and workload migration across legacy and modern cloud stacks.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/data-migration.jpg",
      "displayOrder": 7,
      "isFeatured": true,
      "practice": { "id": "a9993d17-7018-48f1-a08e-8ade0dc0b195", "code": "03", "name": "Cloud & Data", "slug": "cloud-data" }
    },
    {
      "id": "ff0ff97f-556b-4bdc-b660-70a36fd34c46",
      "name": "Cloud Consulting",
      "slug": "cloud-consulting",
      "subtitle": "Strategic cloud readiness assessments, hybrid architecture blueprints, and FinOps governance.",
      "shortSummary": "Strategic cloud readiness assessments, hybrid architecture blueprints, and FinOps governance.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/cloud-consulting.jpg",
      "displayOrder": 8,
      "isFeatured": true,
      "practice": { "id": "a9993d17-7018-48f1-a08e-8ade0dc0b195", "code": "03", "name": "Cloud & Data", "slug": "cloud-data" }
    },
    {
      "id": "53ef27d2-8c3c-48aa-8e30-851ee71344ef",
      "name": "IT Infrastructure",
      "slug": "it-infrastructure",
      "subtitle": "Turnkey enterprise servers, data center racks, structured cabling, and core switching.",
      "shortSummary": "Turnkey enterprise servers, data center racks, structured cabling, and core switching.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/it-infrastructure.jpg",
      "displayOrder": 9,
      "isFeatured": true,
      "practice": { "id": "4838a0aa-43d1-4400-82ac-fc162e60430b", "code": "06", "name": "Infrastructure & Hardware", "slug": "infrastructure-hardware" }
    },
    {
      "id": "711c64cb-0336-4e56-82eb-d8269ec96f9d",
      "name": "Talent Acquisition & IT Staffing",
      "slug": "talent-acquisition-staffing",
      "subtitle": "Vetted software engineers, cloud architects, and cybersecurity specialists embedded into your teams.",
      "shortSummary": "Vetted software engineers, cloud architects, and cybersecurity specialists embedded into your teams.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/talent-acquisition-staffing.jpg",
      "displayOrder": 10,
      "isFeatured": true,
      "practice": { "id": "7fa4fea7-7c35-48c8-adc9-ae2739ac9215", "code": "05", "name": "Enterprise & Collaboration", "slug": "enterprise-collaboration" }
    },
    {
      "id": "338630ad-f07a-4ddf-b25a-a66521e249d1",
      "name": "Branding & Promotions",
      "slug": "branding-promotions",
      "subtitle": "Cohesive enterprise visual identity, product launch campaigns, and digital brand systems.",
      "shortSummary": "Cohesive enterprise visual identity, product launch campaigns, and digital brand systems.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/branding-promotions.jpg",
      "displayOrder": 11,
      "isFeatured": true,
      "practice": { "id": "8a9a35dd-06b3-4213-b637-35eec2bae4dd", "code": "07", "name": "Digital & Engineering", "slug": "digital-engineering" }
    },
    {
      "id": "dcb58fde-3251-4a42-916e-c3a4deffad22",
      "name": "IoT Services",
      "slug": "iot-services",
      "subtitle": "Connected smart facility sensors, fleet telemetry, IP surveillance, and real-time asset tracking.",
      "shortSummary": "Connected smart facility sensors, fleet telemetry, IP surveillance, and real-time asset tracking.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/iot-services.jpg",
      "displayOrder": 12,
      "isFeatured": true,
      "practice": { "id": "4838a0aa-43d1-4400-82ac-fc162e60430b", "code": "06", "name": "Infrastructure & Hardware", "slug": "infrastructure-hardware" }
    },
    {
      "id": "eac07db2-b3b7-45c5-87e6-962074df1f3c",
      "name": "Cybersecurity & IT Security",
      "slug": "cybersecurity-it-security",
      "subtitle": "Comprehensive perimeter firewalls, endpoint defense, SOC monitoring, and zero-trust hardening.",
      "shortSummary": "Comprehensive perimeter firewalls, endpoint defense, SOC monitoring, and zero-trust hardening.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/cybersecurity-it-security.jpg",
      "displayOrder": 13,
      "isFeatured": true,
      "practice": { "id": "aef6790b-2da1-421a-b8cd-c45e67e2cade", "code": "04", "name": "Cybersecurity", "slug": "cybersecurity" }
    },
    {
      "id": "3439cafc-e200-4224-9ad7-c06b621fca65",
      "name": "AI-Powered Chatbot",
      "slug": "ai-powered-chatbot",
      "subtitle": "Intelligent 24/7 conversational assistants integrated with WhatsApp, web, and enterprise CRM.",
      "shortSummary": "Intelligent 24/7 conversational assistants integrated with WhatsApp, web, and enterprise CRM.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/ai-powered-chatbot.jpg",
      "displayOrder": 14,
      "isFeatured": true,
      "practice": { "id": "09052b13-bd7d-49cf-a38d-95ccd8cc0d4a", "code": "01", "name": "AI & Automation", "slug": "ai-automation" }
    },
    {
      "id": "c9a92682-f7a1-4905-aa01-48ada4265da0",
      "name": "Anti-Money Laundering (AML) & Fraud Risk Management",
      "slug": "aml-fraud-risk-management",
      "subtitle": "Real-time transaction surveillance, sanction screening, and regulatory compliance.",
      "shortSummary": "Real-time transaction surveillance, sanction screening, and regulatory compliance.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/aml-fraud-risk-management.jpg",
      "displayOrder": 15,
      "isFeatured": true,
      "practice": { "id": "517dcefb-ed74-4daa-8a3d-34d29c3b45b6", "code": "02", "name": "Financial Technology", "slug": "financial-technology" }
    },
    {
      "id": "a975ca76-cdd7-4e2b-bb2f-ee359a5f722d",
      "name": "Business Process Automation",
      "slug": "business-process-automation",
      "subtitle": "Workflow bots automating high-volume, rule-based approvals, reconciliation, and data entry.",
      "shortSummary": "Workflow bots automating high-volume, rule-based approvals, reconciliation, and data entry.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/business-process-automation.jpg",
      "displayOrder": 16,
      "isFeatured": true,
      "practice": { "id": "09052b13-bd7d-49cf-a38d-95ccd8cc0d4a", "code": "01", "name": "AI & Automation", "slug": "ai-automation" }
    },
    {
      "id": "9bd7a2af-3cea-45b1-85f8-ffcd94f62381",
      "name": "Business Collaboration Solutions",
      "slug": "business-collaboration-solutions",
      "subtitle": "Unified Microsoft 365, cloud conferencing, intranets, and cross-branch communication suites.",
      "shortSummary": "Unified Microsoft 365, cloud conferencing, intranets, and cross-branch communication suites.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/business-collaboration-solutions.jpg",
      "displayOrder": 17,
      "isFeatured": true,
      "practice": { "id": "7fa4fea7-7c35-48c8-adc9-ae2739ac9215", "code": "05", "name": "Enterprise & Collaboration", "slug": "enterprise-collaboration" }
    },
    {
      "id": "84986b64-c558-45b9-a2cc-a4f929c3bb56",
      "name": "Cloud Backup & Recovery",
      "slug": "cloud-backup-recovery",
      "subtitle": "Automated immutable cloud backups and rapid disaster recovery failover for critical workloads.",
      "shortSummary": "Automated immutable cloud backups and rapid disaster recovery failover for critical workloads.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/cloud-backup-recovery.jpg",
      "displayOrder": 18,
      "isFeatured": true,
      "practice": { "id": "a9993d17-7018-48f1-a08e-8ade0dc0b195", "code": "03", "name": "Cloud & Data", "slug": "cloud-data" }
    },
    {
      "id": "65871691-39f2-45fa-a144-cb91edadcbe4",
      "name": "Cloud Data Integration",
      "slug": "cloud-data-integration",
      "subtitle": "Real-time ETL pipelines, API data hubs, and unified analytics synchronization across cloud silos.",
      "shortSummary": "Real-time ETL pipelines, API data hubs, and unified analytics synchronization across cloud silos.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/cloud-data-integration.jpg",
      "displayOrder": 19,
      "isFeatured": true,
      "practice": { "id": "a9993d17-7018-48f1-a08e-8ade0dc0b195", "code": "03", "name": "Cloud & Data", "slug": "cloud-data" }
    },
    {
      "id": "05c68654-40e5-4a6a-8f57-2e97ed899fd2",
      "name": "Card Solution",
      "slug": "card-solution",
      "subtitle": "End-to-end card issuance, smart EMV personalization, and contactless payment workflows.",
      "shortSummary": "End-to-end card issuance, smart EMV personalization, and contactless payment workflows.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/card-solution.jpg",
      "displayOrder": 20,
      "isFeatured": true,
      "practice": { "id": "517dcefb-ed74-4daa-8a3d-34d29c3b45b6", "code": "02", "name": "Financial Technology", "slug": "financial-technology" }
    },
    {
      "id": "4ef4380e-169c-4403-a6ff-0226e22ea987",
      "name": "Data Management & Analytics",
      "slug": "data-management-analytics",
      "subtitle": "Enterprise data governance, warehousing, and interactive BI dashboards for leadership.",
      "shortSummary": "Enterprise data governance, warehousing, and interactive BI dashboards for leadership.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/data-management-analytics.jpg",
      "displayOrder": 21,
      "isFeatured": true,
      "practice": { "id": "a9993d17-7018-48f1-a08e-8ade0dc0b195", "code": "03", "name": "Cloud & Data", "slug": "cloud-data" }
    },
    {
      "id": "459336bc-6c87-4249-8fe8-283a8e65e6c4",
      "name": "Document Management Solutions",
      "slug": "document-management-solutions",
      "subtitle": "Digitized records archiving, OCR indexing, approval workflows, and compliance retention.",
      "shortSummary": "Digitized records archiving, OCR indexing, approval workflows, and compliance retention.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/document-management-solutions.jpg",
      "displayOrder": 22,
      "isFeatured": true,
      "practice": { "id": "7fa4fea7-7c35-48c8-adc9-ae2739ac9215", "code": "05", "name": "Enterprise & Collaboration", "slug": "enterprise-collaboration" }
    },
    {
      "id": "041461fb-9ae1-456f-b881-6b01c9bcd62a",
      "name": "Veeam - Backup & Replication",
      "slug": "veeam-backup-replication",
      "subtitle": "Enterprise Veeam deployment for VMware, Hyper-V, physical servers, and cloud disaster recovery.",
      "shortSummary": "Enterprise Veeam deployment for VMware, Hyper-V, physical servers, and cloud disaster recovery.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/veeam-backup-replication.jpg",
      "displayOrder": 23,
      "isFeatured": true,
      "practice": { "id": "a9993d17-7018-48f1-a08e-8ade0dc0b195", "code": "03", "name": "Cloud & Data", "slug": "cloud-data" }
    },
    {
      "id": "e6d853e3-daf2-4171-8249-8de04ddfb5dc",
      "name": "Employee Productivity & ITSM",
      "slug": "itsm-omnichannel-helpdesk",
      "subtitle": "Freshservice-powered ITIL service desk and omnichannel ticketing for fast issue resolution.",
      "shortSummary": "Freshservice-powered ITIL service desk and omnichannel ticketing for fast issue resolution.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/itsm-omnichannel-helpdesk.jpg",
      "displayOrder": 24,
      "isFeatured": true,
      "practice": { "id": "7fa4fea7-7c35-48c8-adc9-ae2739ac9215", "code": "05", "name": "Enterprise & Collaboration", "slug": "enterprise-collaboration" }
    },
    {
      "id": "45247077-93de-402c-86a1-9eb3db508e21",
      "name": "Email Solution",
      "slug": "email-solution",
      "subtitle": "Secure enterprise email hosting, anti-phishing gateways, DLP encryption, and compliance archiving.",
      "shortSummary": "Secure enterprise email hosting, anti-phishing gateways, DLP encryption, and compliance archiving.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/email-solution.jpg",
      "displayOrder": 25,
      "isFeatured": true,
      "practice": { "id": "7fa4fea7-7c35-48c8-adc9-ae2739ac9215", "code": "05", "name": "Enterprise & Collaboration", "slug": "enterprise-collaboration" }
    },
    {
      "id": "944c3402-1dd8-4e8b-83f9-b87f74d8c362",
      "name": "Enterprise Technology Architecture",
      "slug": "enterprise-technology-architecture",
      "subtitle": "Holistic enterprise ICT blueprints unifying core applications, cloud, identity, and analytics.",
      "shortSummary": "Holistic enterprise ICT blueprints unifying core applications, cloud, identity, and analytics.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/enterprise-technology-architecture.jpg",
      "displayOrder": 26,
      "isFeatured": true,
      "practice": { "id": "7fa4fea7-7c35-48c8-adc9-ae2739ac9215", "code": "05", "name": "Enterprise & Collaboration", "slug": "enterprise-collaboration" }
    },
    {
      "id": "a8bba115-2994-4c4a-b695-b96092eef683",
      "name": "Fraud Risk Management",
      "slug": "fraud-risk-management",
      "subtitle": "Proactive behavioral scoring, card-present anomaly alerts, and multi-channel fraud interception.",
      "shortSummary": "Proactive behavioral scoring, card-present anomaly alerts, and multi-channel fraud interception.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/fraud-risk-management.jpg",
      "displayOrder": 27,
      "isFeatured": true,
      "practice": { "id": "517dcefb-ed74-4daa-8a3d-34d29c3b45b6", "code": "02", "name": "Financial Technology", "slug": "financial-technology" }
    },
    {
      "id": "439ed34d-b3fd-4f2f-9314-ff046c70c30d",
      "name": "HR Management Solution",
      "slug": "hr-management-solution",
      "subtitle": "Unified payroll, employee onboarding, leave workflows, performance KPIs, and self-service HR.",
      "shortSummary": "Unified payroll, employee onboarding, leave workflows, performance KPIs, and self-service HR.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/hr-management-solution.jpg",
      "displayOrder": 28,
      "isFeatured": true,
      "practice": { "id": "7fa4fea7-7c35-48c8-adc9-ae2739ac9215", "code": "05", "name": "Enterprise & Collaboration", "slug": "enterprise-collaboration" }
    },
    {
      "id": "65981d94-d071-49cc-8923-acfc469fd186",
      "name": "Identity Verification",
      "slug": "identity-verification",
      "subtitle": "Digital KYC, biometric onboarding, document authenticity checks, and BVN/NIN verification APIs.",
      "shortSummary": "Digital KYC, biometric onboarding, document authenticity checks, and BVN/NIN verification APIs.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/identity-verification.jpg",
      "displayOrder": 29,
      "isFeatured": true,
      "practice": { "id": "aef6790b-2da1-421a-b8cd-c45e67e2cade", "code": "04", "name": "Cybersecurity", "slug": "cybersecurity" }
    },
    {
      "id": "8ccb303d-4c96-4416-a878-375a5de19e51",
      "name": "IT Hardware & Accessories",
      "slug": "it-hardware-accessories",
      "subtitle": "Authorized enterprise procurement of laptops, workstations, printers, POS units, and peripherals.",
      "shortSummary": "Authorized enterprise procurement of laptops, workstations, printers, POS units, and peripherals.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/it-hardware-accessories.jpg",
      "displayOrder": 30,
      "isFeatured": true,
      "practice": { "id": "4838a0aa-43d1-4400-82ac-fc162e60430b", "code": "06", "name": "Infrastructure & Hardware", "slug": "infrastructure-hardware" }
    },
    {
      "id": "cc9e6f3f-a080-4c67-a233-cf064c329a8e",
      "name": "Microsoft Cloud & Infrastructure",
      "slug": "microsoft-cloud-infrastructure",
      "subtitle": "Azure cloud landing zones, Microsoft 365 identity governance, hybrid infrastructure, and virtualization.",
      "shortSummary": "Azure cloud landing zones, Microsoft 365 identity governance, hybrid infrastructure, and virtualization.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/microsoft-cloud-infrastructure.jpg",
      "displayOrder": 31,
      "isFeatured": true,
      "practice": { "id": "a9993d17-7018-48f1-a08e-8ade0dc0b195", "code": "03", "name": "Cloud & Data", "slug": "cloud-data" }
    },
    {
      "id": "6ec0db5f-1bf3-45b0-b7e8-9686eb6b948e",
      "name": "Network & Security Monitoring",
      "slug": "network-security-monitoring",
      "subtitle": "24/7 deep packet visibility, SD-WAN segmentation, intrusion detection, and real-time network telemetry.",
      "shortSummary": "24/7 deep packet visibility, SD-WAN segmentation, intrusion detection, and real-time network telemetry.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/network-security-monitoring.jpg",
      "displayOrder": 32,
      "isFeatured": true,
      "practice": { "id": "aef6790b-2da1-421a-b8cd-c45e67e2cade", "code": "04", "name": "Cybersecurity", "slug": "cybersecurity" }
    },
    {
      "id": "04316c6d-b89c-4393-adff-10670339e101",
      "name": "Next-Gen SIEM",
      "slug": "next-gen-siem",
      "subtitle": "AI-driven log correlation, automated SOC threat hunting, and real-time security incident response.",
      "shortSummary": "AI-driven log correlation, automated SOC threat hunting, and real-time security incident response.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/next-gen-siem.jpg",
      "displayOrder": 33,
      "isFeatured": true,
      "practice": { "id": "aef6790b-2da1-421a-b8cd-c45e67e2cade", "code": "04", "name": "Cybersecurity", "slug": "cybersecurity" }
    },
    {
      "id": "1fc44d5c-5d37-4044-a37e-fcc3a5e23281",
      "name": "Omni-Channel Financial Solution",
      "slug": "omni-channel-financial-solution",
      "subtitle": "Unified digital banking, core ledger orchestration, POS, mobile wallets, and agency banking channels.",
      "shortSummary": "Unified digital banking, core ledger orchestration, POS, mobile wallets, and agency banking channels.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/omni-channel-financial-solution.jpg",
      "displayOrder": 34,
      "isFeatured": true,
      "practice": { "id": "517dcefb-ed74-4daa-8a3d-34d29c3b45b6", "code": "02", "name": "Financial Technology", "slug": "financial-technology" }
    },
    {
      "id": "b56ed91b-8434-4eec-a1ff-293528b0675f",
      "name": "Omni-Channel Marketing",
      "slug": "omni-channel-marketing",
      "subtitle": "Integrated customer campaigns spanning WhatsApp, email automation, social media, and web personalization.",
      "shortSummary": "Integrated customer campaigns spanning WhatsApp, email automation, social media, and web personalization.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/omni-channel-marketing.jpg",
      "displayOrder": 35,
      "isFeatured": true,
      "practice": { "id": "8a9a35dd-06b3-4213-b637-35eec2bae4dd", "code": "07", "name": "Digital & Engineering", "slug": "digital-engineering" }
    },
    {
      "id": "56ed32e6-6dab-4d22-9751-5b2ec4e34a98",
      "name": "Omni-Channel Support",
      "slug": "omni-channel-support",
      "subtitle": "Unified customer support across email, WhatsApp, live chat, voice, and self-service help portals.",
      "shortSummary": "Unified customer support across email, WhatsApp, live chat, voice, and self-service help portals.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/omni-channel-support.jpg",
      "displayOrder": 36,
      "isFeatured": true,
      "practice": { "id": "7fa4fea7-7c35-48c8-adc9-ae2739ac9215", "code": "05", "name": "Enterprise & Collaboration", "slug": "enterprise-collaboration" }
    },
    {
      "id": "2b442144-472a-4e9d-9494-ba46baf55f38",
      "name": "Omni-Channel IT Services",
      "slug": "omni-channel-it-services",
      "subtitle": "Unified enterprise IT support across service desks, field engineers, cloud Ops, and remote assistance.",
      "shortSummary": "Unified enterprise IT support across service desks, field engineers, cloud Ops, and remote assistance.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/omni-channel-it-services.jpg",
      "displayOrder": 37,
      "isFeatured": true,
      "practice": { "id": "7fa4fea7-7c35-48c8-adc9-ae2739ac9215", "code": "05", "name": "Enterprise & Collaboration", "slug": "enterprise-collaboration" }
    },
    {
      "id": "83fd5430-e12f-4b06-8163-45a47276143d",
      "name": "Privileged Access Management",
      "slug": "privileged-access-management",
      "subtitle": "Zero-standing privileges, credential vaulting, session recording, and FIDO2 hardware MFA enforcement.",
      "shortSummary": "Zero-standing privileges, credential vaulting, session recording, and FIDO2 hardware MFA enforcement.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/privileged-access-management.jpg",
      "displayOrder": 38,
      "isFeatured": true,
      "practice": { "id": "aef6790b-2da1-421a-b8cd-c45e67e2cade", "code": "04", "name": "Cybersecurity", "slug": "cybersecurity" }
    },
    {
      "id": "c2a3fccd-1d67-435e-8202-5d2c84c181eb",
      "name": "Robotic Process Automation",
      "slug": "robotic-process-automation",
      "subtitle": "Intelligent software bots automating high-volume reconciliations, ERP updates, and multi-system workflows.",
      "shortSummary": "Intelligent software bots automating high-volume reconciliations, ERP updates, and multi-system workflows.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/robotic-process-automation.jpg",
      "displayOrder": 39,
      "isFeatured": true,
      "practice": { "id": "09052b13-bd7d-49cf-a38d-95ccd8cc0d4a", "code": "01", "name": "AI & Automation", "slug": "ai-automation" }
    },
    {
      "id": "ceeb6abc-c392-4164-983b-7bc7dcf69f2c",
      "name": "Software Testing & QA",
      "slug": "software-testing-qa",
      "subtitle": "Automated regression suites, API load testing, OWASP security scans, and structured release QA.",
      "shortSummary": "Automated regression suites, API load testing, OWASP security scans, and structured release QA.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/software-testing-qa.jpg",
      "displayOrder": 40,
      "isFeatured": true,
      "practice": { "id": "8a9a35dd-06b3-4213-b637-35eec2bae4dd", "code": "07", "name": "Digital & Engineering", "slug": "digital-engineering" }
    },
    {
      "id": "61db4cd3-2982-40c1-ba6a-f4580b26a50c",
      "name": "Unified Threat Management",
      "slug": "unified-threat-management",
      "subtitle": "All-in-one perimeter security appliances combining firewall, malware filtering, VPN, and web defense.",
      "shortSummary": "All-in-one perimeter security appliances combining firewall, malware filtering, VPN, and web defense.",
      "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/unified-threat-management.jpg",
      "displayOrder": 41,
      "isFeatured": true,
      "practice": { "id": "aef6790b-2da1-421a-b8cd-c45e67e2cade", "code": "04", "name": "Cybersecurity", "slug": "cybersecurity" }
    }
  ],
  "cta": {
    "badge": "START A PROJECT",
    "headline": "Start your dream project with Infytel",
    "subtitle": "Besides our high-impact technology solutions, you get the expertise and support of passionate professionals committed to your success.",
    "primaryButtonText": "Talk to an Expert",
    "primaryButtonUrl": "/contact",
    "secondaryButtonText": "View all services",
    "secondaryButtonUrl": "/services",
    "whatsappNumber": "2348144033103"
  }
};

export async function getServicesData({ search = '', practice = 'all', page = 1, limit = 41 } = {}) {
  const params = new URLSearchParams();
  if (search && search.trim()) params.set('search', search.trim());
  if (practice && practice !== 'all') params.set('practice', practice);
  if (page) params.set('page', String(page));
  if (limit) params.set('limit', String(limit));

  const qs = params.toString();
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/services${qs ? `?${qs}` : ''}`, {}, 5000);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    if (json && json.success && json.data) {
      return { data: json.data, isLive: true };
    }
  } catch (err) {
    console.info('[Infytel API] Using cached Services data:', err.message);
  }

  // Fallback local search & practice filter
  const q = search.trim().toLowerCase();
  const filtered = SERVICES_DEFAULT_DATA.services.filter((svc) => {
    const matchesPractice =
      !practice || practice === 'all' || svc.practice?.slug === practice;
    const matchesSearch =
      !q ||
      svc.name.toLowerCase().includes(q) ||
      (svc.subtitle || '').toLowerCase().includes(q) ||
      (svc.shortSummary || '').toLowerCase().includes(q) ||
      (svc.practice?.name || '').toLowerCase().includes(q);
    return matchesPractice && matchesSearch;
  });

  return {
    data: {
      ...SERVICES_DEFAULT_DATA,
      filters: {
        ...SERVICES_DEFAULT_DATA.filters,
        search,
        practice: practice || 'all',
      },
      pagination: {
        total: filtered.length,
        returned: filtered.length,
        page: 1,
        limit: filtered.length,
      },
      services: filtered,
    },
    isLive: false,
  };
}

export const CUSTOM_SERVICE_DETAILS_DATA = {
  "id": "d82a89da-4f7a-4a4e-aa19-05aa6778db85",
  "name": "Custom Service Development",
  "slug": "custom-service-development",
  "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/custom-service-development.jpg",
  "heroTitleLines": ["Custom Service", "Development"],
  "subtitle": "Purpose-built business applications, portals and platforms designed for your processes, users and growth plans.",
  "shortSummary": "Purpose-built business applications, portals and platforms designed for your processes, users and growth plans.",
  "heroActions": {
    "breadcrumbRoot": "SERVICES",
    "primaryButtonText": "Request a demo",
    "secondaryButtonText": "Explore all services"
  },
  "whatYouGet": {
    "badge": "OFFERINGS & CAPABILITIES",
    "headline": "What you get",
    "paragraphs": [
      "Off-the-shelf tools cannot always match your operation. We design and engineer secure custom software around your exact workflows, integrate it with existing systems and support it as your needs evolve — from discovery and UX to deployment and continuous improvement.",
      "Our custom software development services focus on building solutions that align with your operations, improve productivity, and provide greater control over your business processes.",
      "We work closely with you to understand your requirements and deliver software that grows alongside your organization."
    ],
    "deliverables": [
      {
        "code": "01",
        "title": "Product discovery",
        "description": "Workshops, user research and technical planning before development begins."
      },
      {
        "code": "02",
        "title": "Custom app engineering",
        "description": "Secure, scalable web platforms and internal business tools."
      },
      {
        "code": "03",
        "title": "Systems integration",
        "description": "APIs and connectors for ERP, CRM, payment and legacy platforms."
      },
      {
        "code": "04",
        "title": "Continuous evolution",
        "description": "Measured releases, support and optimisation after launch."
      }
    ],
    "howWeDeliverTitle": "HOW WE DELIVER",
    "howWeDeliver": [
      { "step": "01", "title": "Discover" },
      { "step": "02", "title": "Design" },
      { "step": "03", "title": "Build & integrate" },
      { "step": "04", "title": "Test & launch" },
      { "step": "05", "title": "Support & optimise" }
    ]
  },
  "understanding": {
    "badge": "IN DEPTH",
    "headlinePrefix": "Understanding",
    "headlineAccent": "Custom Software Development",
    "headlineAccentLines": ["Custom Software", "Development"],
    "subtitle": "A plain-language explanation of what it is, how it works and why it matters.",
    "items": [
      {
        "step": "01",
        "title": "What it is",
        "description": "Custom software development is the process of creating software applications specifically tailored to a business's unique requirements. Instead of relying on generic, ready-made tools, businesses get solutions designed around their workflows, goals, and operations."
      },
      {
        "step": "02",
        "title": "How it works",
        "description": "The process begins with understanding business requirements, followed by planning, UI/UX design, development, and testing. The software is then integrated with existing systems and deployed for everyday use, with ongoing maintenance and improvements as needed."
      },
      {
        "step": "03",
        "title": "Why it matters",
        "description": "Custom software gives businesses greater flexibility, control, and efficiency. It eliminates unnecessary features, simplifies complex processes, and adapts as business needs evolve. This helps organizations improve productivity and build a stronger foundation for long-term growth."
      }
    ]
  },
  "atAGlance": {
    "title": "At a glance",
    "rows": [
      { "label": "SOLUTION FAMILY", "value": "Custom Software & Enterprise Solutions" },
      { "label": "COMPONENTS", "value": "6 building blocks" },
      { "label": "DELIVERY", "value": "Discover, design, develop, integrate, test & deploy" },
      { "label": "TYPICAL SECTORS", "value": "Healthcare, Banking, Retail, Education, Manufacturing, Logistics" },
      { "label": "WORKS WITH", "value": "Web Applications, Mobile Apps, APIs, CRM, ERP, Cloud Platforms" }
    ],
    "quoteButtonText": "Get a tailored proposal"
  },
  "goodFit": {
    "badge": "IS IT FOR YOU",
    "headline": "A good fit if...",
    "subtitle": "If several of these sound familiar, a short conversation will quickly show whether this solution is right for you.",
    "items": [
      "You receive many repetitive enquiries",
      "You support customers on WhatsApp, web or mobile",
      "You want after-hours service without extra headcount"
    ]
  },
  "faqs": {
    "badge": "FREQUENTLY ASKED QUESTIONS",
    "headline": "Answers before you ask.",
    "items": [
      {
        "question": "What is custom software development?",
        "answer": "Software designed and built around the unique requirements of a business."
      },
      {
        "question": "How long does a custom software project take?",
        "answer": "The timeline depends on project complexity, required features, integrations, and development scope. A timeline can be estimated after understanding your requirements."
      },
      {
        "question": "Can you develop software for our existing business processes?",
        "answer": "Yes. We can develop solutions around your existing workflows and operational requirements."
      }
    ]
  },
  "cta": {
    "badge": "LET'S BUILD TOGETHER",
    "headline": "Start your dream project with Infytel",
    "subtitle": "Besides our high-impact technology solutions, you get the expertise and support of passionate professionals committed to your success.",
    "primaryButtonText": "Talk to an expert",
    "whatsappButtonText": "WhatsApp us",
    "whatsappNumber": "2348144033103"
  }
};

export const WEBSITE_DEVELOPMENT_DETAILS_DATA = {
  "id": "63af78f9-9980-4055-8936-f5c33730c9ad",
  "name": "Website Development",
  "slug": "website-development",
  "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/website-development.jpg",
  "heroTitleLines": ["Website", "Development"],
  "subtitle": "Responsive corporate websites, customer portals and web platforms with strong UX, SEO and security foundations.",
  "shortSummary": "Responsive corporate websites, customer portals and web platforms with strong UX, SEO and security foundations.",
  "heroActions": {
    "breadcrumbRoot": "SERVICES",
    "primaryButtonText": "Request a demo",
    "secondaryButtonText": "Explore all services"
  },
  "whatYouGet": {
    "badge": "OFFERINGS & CAPABILITIES",
    "headline": "What you get",
    "paragraphs": [
      "Your website is often the first interaction customers have with your business. A well-designed website does more than showcase your services — it builds credibility, communicates your brand identity, and turns visitors into potential customers.",
      "Our website development services focus on creating visually engaging, user-friendly, and technically reliable websites tailored to your business objectives. We combine modern technologies, responsive layouts, and effective functionality to deliver websites that perform seamlessly across devices."
    ],
    "deliverables": [
      {
        "code": "01",
        "title": "UX & interface design",
        "description": "Clear journeys, accessible layouts and a consistent visual system."
      },
      {
        "code": "02",
        "title": "Responsive development",
        "description": "High-quality experiences across mobile, tablet and desktop."
      },
      {
        "code": "03",
        "title": "CMS & content control",
        "description": "Simple publishing tools for your internal team."
      },
      {
        "code": "04",
        "title": "Performance & SEO",
        "description": "Technical foundations for speed, discoverability and measurement."
      }
    ],
    "howWeDeliverTitle": "HOW WE DELIVER",
    "howWeDeliver": CUSTOM_SERVICE_DETAILS_DATA.whatYouGet.howWeDeliver
  },
  "understanding": {
    "badge": "IN DEPTH",
    "headlinePrefix": "Understanding",
    "headlineAccent": "Website Development",
    "headlineAccentLines": ["Website", "Development"],
    "subtitle": "A plain-language explanation of how websites are planned, designed, developed, and why they matter.",
    "items": [
      {
        "step": "01",
        "title": "What it is",
        "description": "Website development is the process of creating and maintaining websites that help businesses establish their online presence. It involves designing website layouts, building interactive features, organizing content, and ensuring that everything works smoothly across different devices and browsers."
      },
      {
        "step": "02",
        "title": "How it works",
        "description": "The process starts with understanding business requirements, defining the website structure, and creating the UI/UX design. Developers then build the website, integrate required functionalities, and optimize it for performance, responsiveness, and security."
      },
      {
        "step": "03",
        "title": "Why it matters",
        "description": "A professional website helps businesses build credibility, reach wider audiences, and communicate their products and services effectively. It creates a central digital presence where customers can discover information, explore offerings, and connect with the business."
      }
    ]
  },
  "atAGlance": {
    "title": "At a glance",
    "rows": [
      { "label": "SOLUTION FAMILY", "value": "Web Development & Digital Experiences" },
      { "label": "COMPONENTS", "value": "6 building blocks" },
      { "label": "DELIVERY", "value": "Plan, design, develop, test, deploy, maintain" },
      { "label": "TYPICAL SECTORS", "value": "Corporate, Healthcare, Banking, Retail, Education, Hospitality" },
      { "label": "WORKS WITH", "value": "HTML, CSS, JavaScript, CMS, APIs, Payment Gateways, CRM Platforms" }
    ],
    "quoteButtonText": "Get a tailored proposal"
  },
  "goodFit": CUSTOM_SERVICE_DETAILS_DATA.goodFit,
  "faqs": {
    "badge": "FREQUENTLY ASKED QUESTIONS",
    "headline": "Answers before you ask.",
    "items": [
      {
        "question": "How long does it take to develop a website?",
        "answer": "The timeline depends on the website's complexity, number of pages, features, content, and integrations."
      },
      {
        "question": "Will my website work on mobile devices?",
        "answer": "Yes. Websites can be developed with responsive layouts to provide a consistent experience across smartphones, tablets, and desktops."
      },
      {
        "question": "Can I update my website content myself?",
        "answer": "Yes. A content management system can be implemented to help you manage text, images, pages, and other website content."
      },
      {
        "question": "Do you provide website redesign services?",
        "answer": "Yes. Existing websites can be redesigned to improve their appearance, usability, functionality, and performance."
      }
    ]
  },
  "cta": CUSTOM_SERVICE_DETAILS_DATA.cta
};

export const SEO_DIGITAL_MARKETING_DETAILS_DATA = {
  "id": "53aef035-4904-4d89-b250-e8c7b4d33622",
  "name": "SEO & Digital Marketing",
  "slug": "seo-digital-marketing",
  "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/seo-digital-marketing.jpg",
  "heroTitleLines": ["SEO & Digital", "Marketing"],
  "subtitle": "Strategic SEO, social, paid media and content campaigns that grow your brand and pipeline.",
  "shortSummary": "Strategic SEO, social, paid media and content campaigns that grow your brand and pipeline.",
  "heroActions": {
    "breadcrumbRoot": "SERVICES",
    "primaryButtonText": "Request a demo",
    "secondaryButtonText": "Explore all services"
  },
  "whatYouGet": {
    "badge": "OFFERINGS & CAPABILITIES",
    "headline": "What you get",
    "paragraphs": [
      "Having a strong online presence is essential for businesses looking to reach new customers and build lasting relationships. SEO and digital marketing help businesses connect with the right audience, improve brand awareness, and generate valuable opportunities.",
      "Our SEO and digital marketing services focus on improving your website's visibility, strengthening your brand presence, and creating targeted marketing strategies that support your business objectives. We combine search optimization, content strategy, social media marketing, and performance-driven campaigns to deliver meaningful digital results."
    ],
    "deliverables": [
      {
        "code": "01",
        "title": "SEO & content",
        "description": "Rank for the searches your customers make, with content that converts."
      },
      {
        "code": "02",
        "title": "Paid media",
        "description": "Google, Meta and LinkedIn campaigns optimised for ROI."
      },
      {
        "code": "03",
        "title": "Social media management",
        "description": "Consistent brand presence, community and influencer reach."
      },
      {
        "code": "04",
        "title": "Analytics & attribution",
        "description": "Clear reporting on leads, conversions and cost per acquisition."
      }
    ],
    "howWeDeliverTitle": "HOW WE DELIVER",
    "howWeDeliver": CUSTOM_SERVICE_DETAILS_DATA.whatYouGet.howWeDeliver
  },
  "understanding": {
    "badge": "IN DEPTH",
    "headlinePrefix": "Understanding",
    "headlineAccent": "SEO & Digital Marketing",
    "headlineAccentLines": ["SEO &", "Digital Marketing"],
    "subtitle": "A plain-language explanation of how SEO and digital marketing work, how businesses use them, and why they matter.",
    "items": [
      {
        "step": "01",
        "title": "What it is",
        "descriptions": [
          "SEO and digital marketing are strategies that help businesses improve their online visibility, reach potential customers, and promote their products or services through digital channels.",
          "SEO focuses on improving a website's visibility in organic search results, while digital marketing includes activities such as social media marketing, paid advertising, content marketing, and email campaigns."
        ]
      },
      {
        "step": "02",
        "title": "How it works",
        "description": "The process begins with understanding business goals, identifying target audiences, and researching relevant keywords and market opportunities. Based on these insights, strategies are developed across search engines, social media, content platforms, and paid advertising channels."
      },
      {
        "step": "03",
        "title": "Why it matters",
        "description": "A strong digital marketing strategy helps businesses reach wider audiences, build brand awareness, and attract potential customers. It improves online discoverability and creates opportunities to generate leads, increase engagement, and drive conversions."
      }
    ]
  },
  "atAGlance": {
    "title": "At a glance",
    "rows": [
      { "label": "SOLUTION FAMILY", "value": "Digital Marketing & Online Growth" },
      { "label": "COMPONENTS", "value": "6 building blocks" },
      { "label": "DELIVERY", "value": "Analyze, strategize, execute, monitor, optimize, report" },
      { "label": "TYPICAL SECTORS", "value": "Healthcare, Banking, Retail, Education, Real Estate, Hospitality" },
      { "label": "WORKS WITH", "value": "Google Search, Google Ads, Meta Ads, Instagram, LinkedIn, Analytics, Email Marketing" }
    ],
    "quoteButtonText": "Get a tailored proposal"
  },
  "goodFit": {
    "badge": "IS IT FOR YOU",
    "headline": "A good fit if...",
    "subtitle": "If several of these sound familiar, a short conversation will quickly show whether this solution is right for you.",
    "items": [
      "You need a digital product built or modernised",
      "Your current systems are hard to maintain",
      "You want a reliable team from idea to launch"
    ]
  },
  "faqs": {
    "badge": "FREQUENTLY ASKED QUESTIONS",
    "headline": "Answers before you ask.",
    "items": [
      {
        "question": "What is the difference between SEO and digital marketing?",
        "answer": "SEO focuses on improving a website's visibility in organic search engine results, while digital marketing includes a wider range of online marketing activities such as social media, paid advertising, email marketing, and content marketing."
      },
      {
        "question": "How long does SEO take to show results?",
        "answer": "SEO is a long-term strategy. Results depend on competition, website condition, industry, keywords, and the effectiveness of optimization activities. Meaningful improvements generally take several months."
      },
      {
        "question": "Can digital marketing help generate leads?",
        "answer": "Yes. Targeted advertising, SEO, content marketing, and social media campaigns can help attract relevant audiences and generate business enquiries."
      }
    ]
  },
  "cta": CUSTOM_SERVICE_DETAILS_DATA.cta
};

export const APPLICATION_MAINTENANCE_DETAILS_DATA = {
  "id": "db9d407a-bc8c-4572-b441-a90aaa24bb07",
  "name": "Application Maintenance",
  "slug": "application-maintenance",
  "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/application-maintenance.jpg",
  "heroTitleLines": ["Application Maintenance"],
  "subtitle": "Proactive monitoring, fixes, upgrades and enhancements for business-critical web and enterprise applications.",
  "shortSummary": "Proactive monitoring, fixes, upgrades and enhancements for business-critical web and enterprise applications.",
  "heroActions": {
    "breadcrumbRoot": "SERVICES",
    "primaryButtonText": "Request a demo",
    "secondaryButtonText": "Explore all services"
  },
  "whatYouGet": {
    "badge": "OFFERINGS & CAPABILITIES",
    "headline": "What you get",
    "paragraphs": [
      "Software applications require continuous attention to remain efficient, secure, and compatible with changing technologies. Without proper maintenance, applications can experience performance issues, technical errors, security vulnerabilities, and compatibility challenges.",
      "Our application maintenance services focus on monitoring, updating, troubleshooting, and improving existing applications to ensure their continued reliability. We help businesses reduce technical disruptions, improve application performance, and maintain a smooth user experience."
    ],
    "deliverables": [
      {
        "code": "01",
        "title": "Corrective support",
        "description": "Structured triage and resolution for application defects and incidents."
      },
      {
        "code": "02",
        "title": "Preventive maintenance",
        "description": "Dependency, security and compatibility updates before issues escalate."
      },
      {
        "code": "03",
        "title": "Performance optimisation",
        "description": "Monitoring and tuning for speed, reliability and capacity."
      },
      {
        "code": "04",
        "title": "Enhancement releases",
        "description": "A planned pipeline of improvements driven by user needs."
      }
    ],
    "howWeDeliverTitle": "HOW WE DELIVER",
    "howWeDeliver": CUSTOM_SERVICE_DETAILS_DATA.whatYouGet.howWeDeliver
  },
  "understanding": {
    "badge": "IN DEPTH",
    "headlinePrefix": "Understanding",
    "headlineAccent": "Application Maintenance",
    "headlineAccentLines": ["Application", "Maintenance"],
    "subtitle": "A plain-language explanation of how software applications are maintained, improved, and why ongoing maintenance matters.",
    "items": [
      {
        "step": "01",
        "title": "What it is",
        "descriptions": [
          "Application maintenance is the process of monitoring, updating, troubleshooting, and improving existing software applications to ensure they continue functioning effectively.",
          "It includes fixing bugs, addressing security vulnerabilities, improving performance, updating software components, and adapting applications to changing technologies and business requirements."
        ]
      },
      {
        "step": "02",
        "title": "How it works",
        "description": "The process begins with evaluating the existing application and identifying technical issues, performance limitations, and maintenance requirements. Based on the assessment, maintenance activities are planned and prioritized."
      },
      {
        "step": "03",
        "title": "Why it matters",
        "description": "Without regular maintenance, applications can become outdated, vulnerable to security risks, and less efficient. These issues can affect user experience, disrupt business operations, and increase technical costs."
      }
    ]
  },
  "atAGlance": {
    "title": "At a glance",
    "rows": [
      { "label": "SOLUTION FAMILY", "value": "Application Support & Maintenance" },
      { "label": "COMPONENTS", "value": "6 building blocks" },
      { "label": "DELIVERY", "value": "Assess, monitor, troubleshoot, update, test, optimize" },
      { "label": "TYPICAL SECTORS", "value": "Banking, Healthcare, Retail, Education, Manufacturing, Logistics" },
      { "label": "WORKS WITH", "value": "Web Applications, Mobile Apps, Enterprise Software, Databases, APIs, Cloud Platforms" }
    ],
    "quoteButtonText": "Get a tailored proposal"
  },
  "goodFit": SEO_DIGITAL_MARKETING_DETAILS_DATA.goodFit,
  "faqs": {
    "badge": "FREQUENTLY ASKED QUESTIONS",
    "headline": "Answers before you ask.",
    "items": [
      {
        "question": "What is application maintenance?",
        "answer": "Application maintenance involves updating, monitoring, troubleshooting, and improving existing software applications to ensure their continued performance, reliability, and security."
      },
      {
        "question": "Why is application maintenance important?",
        "answer": "Regular maintenance helps prevent technical issues, improve application performance, address security vulnerabilities, and maintain compatibility with changing technologies."
      },
      {
        "question": "What types of application maintenance do you provide?",
        "answer": "Maintenance can include corrective, preventive, adaptive, and perfective maintenance, depending on the application's requirements."
      },
      {
        "question": "Can you maintain applications developed by another company?",
        "answer": "Yes. Existing applications can be assessed to understand their architecture, technology stack, and maintenance requirements before support begins."
      }
    ]
  },
  "cta": CUSTOM_SERVICE_DETAILS_DATA.cta
};

export const SYSTEM_REENGINEERING_DETAILS_DATA = {
  "id": "9c4caf67-deee-4e32-a359-fb62452537d6",
  "name": "System Re-Engineering",
  "slug": "system-re-engineering",
  "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/system-re-engineering.jpg",
  "heroTitleLines": ["System Re-Engineering"],
  "subtitle": "Application modernisation, architecture redesign and controlled migration for ageing business systems.",
  "shortSummary": "Application modernisation, architecture redesign and controlled migration for ageing business systems.",
  "heroActions": {
    "breadcrumbRoot": "SERVICES",
    "primaryButtonText": "Request a demo",
    "secondaryButtonText": "Explore all services"
  },
  "whatYouGet": {
    "badge": "OFFERINGS & CAPABILITIES",
    "headline": "What you get",
    "paragraphs": [
      "As businesses grow, their technology requirements change. Older software systems may become difficult to maintain, slower to operate, or incompatible with modern technologies. System re-engineering helps organizations overcome these challenges without necessarily replacing their entire technology infrastructure.",
      "Our approach focuses on evaluating existing systems, identifying limitations, and implementing improvements that make applications more efficient, flexible, and reliable. We help businesses extend the value of their existing technology while preparing their systems for future demands."
    ],
    "deliverables": [
      {
        "code": "01",
        "title": "Legacy assessment",
        "description": "Map dependencies, risks, technical debt and business-critical functions."
      },
      {
        "code": "02",
        "title": "Architecture redesign",
        "description": "Modular structures and modern patterns suited to your roadmap."
      },
      {
        "code": "03",
        "title": "Controlled modernisation",
        "description": "Phased delivery that protects continuity and critical operations."
      },
      {
        "code": "04",
        "title": "Knowledge transfer",
        "description": "Documentation, testing and enablement for internal teams."
      }
    ],
    "howWeDeliverTitle": "HOW WE DELIVER",
    "howWeDeliver": CUSTOM_SERVICE_DETAILS_DATA.whatYouGet.howWeDeliver
  },
  "understanding": {
    "badge": "IN DEPTH",
    "headlinePrefix": "Understanding",
    "headlineAccent": "System ReEngineering",
    "headlineAccentLines": ["System", "ReEngineering"],
    "subtitle": "A plain-language explanation of how existing software systems are analyzed, modernized, and improved to meet changing business needs.",
    "items": [
      {
        "step": "01",
        "title": "What it is",
        "description": "System re-engineering is the process of examining, restructuring, and improving existing software systems to make them more efficient, reliable, and maintainable. It focuses on enhancing existing technology rather than always building an entirely new system."
      },
      {
        "step": "02",
        "title": "How it works",
        "description": "The process begins with assessing the existing system, identifying technical limitations, and understanding business requirements. Based on the findings, a modernization strategy is developed to improve application architecture, code quality, databases, and integrations."
      },
      {
        "step": "03",
        "title": "Why it matters",
        "description": "Outdated systems can limit business growth, increase maintenance costs, and create performance challenges. System re-engineering helps address these issues by improving efficiency, reducing technical complexity, and making applications easier to maintain."
      }
    ]
  },
  "atAGlance": {
    "title": "At a glance",
    "rows": [
      { "label": "SOLUTION FAMILY", "value": "System Re-Engineering" },
      { "label": "COMPONENTS", "value": "6 building blocks" },
      { "label": "DELIVERY", "value": "Plan, design, develop, test, deploy, maintain" },
      { "label": "TYPICAL SECTORS", "value": "Corporate, Healthcare, Banking, Retail, Education, Hospitality" },
      { "label": "WORKS WITH", "value": "HTML, CSS, JavaScript, CMS, APIs, Payment Gateways, CRM Platforms" }
    ],
    "quoteButtonText": "Get a tailored proposal"
  },
  "goodFit": SEO_DIGITAL_MARKETING_DETAILS_DATA.goodFit,
  "faqs": {
    "badge": "FREQUENTLY ASKED QUESTIONS",
    "headline": "Answers before you ask.",
    "items": [
      {
        "question": "What is system re-engineering?",
        "answer": "System re-engineering is the process of analyzing, modifying, restructuring, and improving existing software systems to enhance their performance, functionality, maintainability, and compatibility with modern technologies."
      },
      {
        "question": "Why does a business need system re-engineering?",
        "answer": "Businesses may need system re-engineering when their existing applications become outdated, difficult to maintain, inefficient, or unable to support changing operational requirements."
      },
      {
        "question": "Do we need to replace our entire existing software system?",
        "answer": "Not necessarily. Re-engineering can improve specific components, applications, databases, or system architectures without requiring a complete replacement."
      },
      {
        "question": "Will system re-engineering affect our existing data?",
        "answer": "A properly planned re-engineering process includes data protection, validation, and testing to help maintain data integrity throughout the transformation."
      }
    ]
  },
  "cta": CUSTOM_SERVICE_DETAILS_DATA.cta
};

export const DATA_MIGRATION_DETAILS_DATA = {
  "id": "a789d3af-a06e-4b1b-8e0c-0fcdfce1453a",
  "name": "Data Migration",
  "slug": "data-migration",
  "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/data-migration.jpg",
  "heroTitleLines": ["Data Migration"],
  "subtitle": "Planned, validated migration between applications, databases, data centres and cloud platforms.",
  "shortSummary": "Planned, validated migration between applications, databases, data centres and cloud platforms.",
  "heroActions": {
    "breadcrumbRoot": "SERVICES",
    "primaryButtonText": "Request a demo",
    "secondaryButtonText": "Explore all services"
  },
  "whatYouGet": {
    "badge": "OFFERINGS & CAPABILITIES",
    "headline": "What you get",
    "paragraphs": [
      "Migration is more than copying records. We profile source data, map and transform it, rehearse the move and validate every outcome. Clear cutover plans, reconciliation and rollback procedures help protect continuity throughout the transition.",
      "You get a migration plan that defines source-to-target mappings, validation checks, ownership and the sequence of the move. Trial runs expose issues before cutover, while reconciliation reports and a documented fallback approach give your team evidence to review before accepting the migrated data into everyday use."
    ],
    "deliverables": [
      {
        "code": "01",
        "title": "Discovery & profiling",
        "description": "Understand data quality, volumes, relationships and dependencies."
      },
      {
        "code": "02",
        "title": "Mapping & transformation",
        "description": "Convert structures and formats while preserving business meaning."
      },
      {
        "code": "03",
        "title": "Rehearsal & cutover",
        "description": "Test migrations, downtime windows and rollback plans before go-live."
      },
      {
        "code": "04",
        "title": "Validation & reconciliation",
        "description": "Verify completeness, accuracy and application behaviour after migration."
      }
    ],
    "howWeDeliverTitle": "HOW WE DELIVER",
    "howWeDeliver": CUSTOM_SERVICE_DETAILS_DATA.whatYouGet.howWeDeliver
  },
  "understanding": {
    "badge": "IN DEPTH",
    "headlinePrefix": "Understanding",
    "headlineAccent": "Data migration",
    "headlineAccentLines": ["Data migration"],
    "subtitle": "A plain-language explanation of what this solution is, how it works and why it matters.",
    "items": [
      {
        "step": "01",
        "title": "What it is",
        "description": "Migration is more than copying records. We profile source data, map and transform it, rehearse the move and validate every outcome. Clear cutover plans, reconciliation and rollback procedures help protect continuity throughout the transition."
      },
      {
        "step": "02",
        "title": "How it works",
        "description": "We start by assessing your current environment and goals, then design, configure and integrate Data Migration around how your teams work — covering discovery & profiling, mapping & transformation, rehearsal & cutover — before testing and going live with support."
      },
      {
        "step": "03",
        "title": "Why it matters",
        "description": "1. Planned, validated migration between applications, databases, data centres and cloud platforms. Clients typically see Validated data quality before and after the move, Controlled cutover with tested fallback plans, Traceable reconciliation across every migration stage."
      }
    ]
  },
  "atAGlance": {
    "title": "At a glance",
    "rows": [
      { "label": "SOLUTION FAMILY", "value": "Cloud & Data" },
      { "label": "COMPONENTS", "value": "4 building blocks" },
      { "label": "DELIVERY", "value": "Discover, design, build, test, support" },
      { "label": "TYPICAL SECTORS", "value": "Corporate, Healthcare, Banking, Retail, Education, Hospitality" },
      { "label": "WORKS WITH", "value": "ETL Tools, SQL, Data Mapping, Data Transformation, Cloud Platforms, APIs, Database Management Systems" }
    ],
    "quoteButtonText": "Get a tailored proposal"
  },
  "goodFit": {
    "badge": "IS IT FOR YOU",
    "headline": "A good fit if...",
    "subtitle": "If several of these sound familiar, a short conversation will quickly show whether this solution is right for you.",
    "items": [
      "Your data sits in disconnected systems",
      "A data loss or outage would halt your business",
      "Leaders wait too long for reliable reports"
    ]
  },
  "faqs": {
    "badge": "FREQUENTLY ASKED QUESTIONS",
    "headline": "Answers before you ask.",
    "items": [
      {
        "question": "What is data migration?",
        "answer": "Migration is more than copying records. We profile source data, map and transform it, rehearse the move and validate every outcome. Clear cutover plans, reconciliation and rollback procedures help protect continuity throughout the transition."
      },
      {
        "question": "Why does a business need data migration?",
        "answer": "Planned, validated migration between applications, databases, data centres and cloud platforms. It helps organisations reduce risk, cut manual effort and grow without adding complexity."
      },
      {
        "question": "Can it work with our existing systems?",
        "answer": "Yes. We assess your current applications and infrastructure first, then integrate or extend them instead of replacing what already works."
      },
      {
        "question": "How long does implementation take?",
        "answer": "Most projects go live in a few weeks to a few months depending on scope. You get a clear plan and timeline after a free consultation."
      }
    ]
  },
  "cta": CUSTOM_SERVICE_DETAILS_DATA.cta
};

export const CLOUD_CONSULTING_DETAILS_DATA = {
  "id": "ff0ff97f-556b-4bdc-b660-70a36fd34c46",
  "name": "Cloud Consulting",
  "slug": "cloud-consulting",
  "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/cloud-consulting.jpg",
  "heroTitleLines": ["Cloud Consulting"],
  "subtitle": "Cloud strategy, architecture, cost planning and migration guidance aligned to your business priorities.",
  "shortSummary": "Cloud strategy, architecture, cost planning and migration guidance aligned to your business priorities.",
  "heroActions": {
    "breadcrumbRoot": "SERVICES",
    "primaryButtonText": "Request a demo",
    "secondaryButtonText": "Explore all services"
  },
  "whatYouGet": {
    "badge": "OFFERINGS & CAPABILITIES",
    "headline": "What you get",
    "paragraphs": [
      "We help you decide what belongs in the cloud, which model fits and how to move safely. Our consultants assess workloads, security, compliance and operating costs, then create an actionable roadmap your teams can implement with confidence.",
      "The outcome is a practical set of recommendations covering workload placement, security responsibilities, operating costs and migration priorities. We help translate those decisions into a phased plan with clear dependencies and governance, so your team can assess trade-offs and move forward with an informed view of the work involved."
    ],
    "deliverables": [
      {
        "code": "01",
        "title": "Cloud readiness",
        "description": "Assess applications, infrastructure, skills and operational constraints."
      },
      {
        "code": "02",
        "title": "Target architecture",
        "description": "Design secure public, private or hybrid cloud landing zones."
      },
      {
        "code": "03",
        "title": "Migration roadmap",
        "description": "Prioritise workloads and sequence moves around business risk."
      },
      {
        "code": "04",
        "title": "Cost & governance",
        "description": "FinOps, policies and controls for accountable cloud operations."
      }
    ],
    "howWeDeliverTitle": "HOW WE DELIVER",
    "howWeDeliver": CUSTOM_SERVICE_DETAILS_DATA.whatYouGet.howWeDeliver
  },
  "understanding": {
    "badge": "IN DEPTH",
    "headlinePrefix": "Understanding",
    "headlineAccent": "Cloud Consulting",
    "headlineAccentLines": ["Cloud Consulting"],
    "subtitle": "A plain-language explanation of what this solution is, how it works and why it matters.",
    "items": [
      {
        "step": "01",
        "title": "What it is",
        "description": "We help you decide what belongs in the cloud, which model fits and how to move safely. Our consultants assess workloads, security, compliance and operating costs, then create an actionable roadmap your teams can implement with confidence."
      },
      {
        "step": "02",
        "title": "How it works",
        "description": "We start by assessing your current environment and goals, then design, configure and integrate Cloud Consulting around how your teams work — covering cloud readiness, target architecture, migration roadmap — before testing and going live with support."
      },
      {
        "step": "03",
        "title": "Why it matters",
        "description": "Cloud strategy, architecture, cost planning and migration guidance aligned to your business priorities. Clients typically see Clear cloud decisions tied to business value, Secure governance and controls from the start, Practical a phased roadmap your team can execute."
      }
    ]
  },
  "atAGlance": {
    "title": "At a glance",
    "rows": [
      { "label": "SOLUTION FAMILY", "value": "Cloud & Data" },
      { "label": "COMPONENTS", "value": "4 building blocks" },
      { "label": "DELIVERY", "value": "Plan, design, develop, test, deploy, maintain" },
      { "label": "TYPICAL SECTORS", "value": "Corporate, Healthcare, Banking, Retail, Education, Hospitality" },
      { "label": "WORKS WITH", "value": "AWS, Microsoft Azure, Google Cloud, Cloud Architecture, DevOps, Kubernetes, Cloud Security" }
    ],
    "quoteButtonText": "Get a tailored proposal"
  },
  "goodFit": DATA_MIGRATION_DETAILS_DATA.goodFit,
  "faqs": {
    "badge": "FREQUENTLY ASKED QUESTIONS",
    "headline": "Answers before you ask.",
    "items": [
      {
        "question": "What is cloud consulting?",
        "answer": "We help you decide what belongs in the cloud, which model fits and how to move safely. Our consultants assess workloads, security, compliance and operating costs, then create an actionable roadmap your teams can implement with confidence."
      },
      {
        "question": "Why does a business need cloud consulting?",
        "answer": "Cloud strategy, architecture, cost planning and migration guidance aligned to your business priorities. It helps organisations reduce risk, cut manual effort and grow without adding complexity."
      },
      {
        "question": "Can it work with our existing systems?",
        "answer": "Yes. We assess your current applications and infrastructure first, then integrate or extend them instead of replacing what already works."
      },
      {
        "question": "How long does implementation take?",
        "answer": "Most projects go live in a few weeks to a few months depending on scope. You get a clear plan and timeline after a free consultation."
      }
    ]
  },
  "cta": CUSTOM_SERVICE_DETAILS_DATA.cta
};

export const IT_INFRASTRUCTURE_DETAILS_DATA = {
  "id": "53ef27d2-8c3c-48aa-8e30-851ee71344ef",
  "name": "IT Infrastructure",
  "slug": "it-infrastructure",
  "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/it-infrastructure.jpg",
  "heroTitleLines": ["IT Infrastructure"],
  "subtitle": "Design, deployment and support for compute, storage, networking, virtualisation and hybrid infrastructure.",
  "shortSummary": "Design, deployment and support for compute, storage, networking, virtualisation and hybrid infrastructure.",
  "heroActions": {
    "breadcrumbRoot": "SERVICES",
    "primaryButtonText": "Request a demo",
    "secondaryButtonText": "Explore all services"
  },
  "whatYouGet": {
    "badge": "OFFERINGS & CAPABILITIES",
    "headline": "What you get",
    "paragraphs": [
      "We build resilient infrastructure around your workloads, locations and growth plans. From assessment and architecture to procurement, implementation and documentation, every layer is designed for availability, security and manageable operations.",
      "Your environment is planned around capacity, resilience and the way your teams will operate it day to day. Configuration, connectivity and recovery considerations are tested before handover, with documentation that clarifies how the components fit together and what routine administration and future expansion will require."
    ],
    "deliverables": [
      {
        "code": "01",
        "title": "Compute & storage",
        "description": "Right-sized server, virtualisation and storage architectures."
      },
      {
        "code": "02",
        "title": "Enterprise networking",
        "description": "Secure LAN, WAN, wireless and data-centre connectivity."
      },
      {
        "code": "03",
        "title": "Hybrid environments",
        "description": "Integrated on-premise and cloud infrastructure operations."
      },
      {
        "code": "04",
        "title": "Deployment & documentation",
        "description": "Configured, tested and handed over with operational runbooks."
      }
    ],
    "howWeDeliverTitle": "HOW WE DELIVER",
    "howWeDeliver": CUSTOM_SERVICE_DETAILS_DATA.whatYouGet.howWeDeliver
  },
  "understanding": {
    "badge": "IN DEPTH",
    "headlinePrefix": "Understanding",
    "headlineAccent": "IT Infrastructure",
    "headlineAccentLines": ["IT Infrastructure"],
    "subtitle": "A plain-language explanation of what this solution is, how it works and why it matters.",
    "items": [
      {
        "step": "01",
        "title": "What it is",
        "description": "We build resilient infrastructure around your workloads, locations and growth plans. From assessment and architecture to procurement, implementation and documentation, every layer is designed for availability, security and manageable operations."
      },
      {
        "step": "02",
        "title": "How it works",
        "description": "We start by assessing your current environment and goals, then design, configure and integrate IT Infrastructure around how your teams work — covering compute & storage, enterprise networking, hybrid environments — before testing and going live with support."
      },
      {
        "step": "03",
        "title": "Why it matters",
        "description": "Design, deployment and support for compute, storage, networking, virtualisation and hybrid infrastructure. Clients typically see Resilient foundations for critical operations, Right-sized infrastructure matched to real demand, Supported by local implementation specialists."
      }
    ]
  },
  "atAGlance": {
    "title": "At a glance",
    "rows": [
      { "label": "SOLUTION FAMILY", "value": "IT Consulting & Digital Transformation" },
      { "label": "COMPONENTS", "value": "4 building blocks" },
      { "label": "DELIVERY", "value": "Assess, strategize, plan, implement, optimize" },
      { "label": "TYPICAL SECTORS", "value": "Corporate, Healthcare, Banking, Retail, Education, Hospitality" },
      { "label": "WORKS WITH", "value": "IT Strategy, Enterprise Architecture, Business Analysis, System Integration, Cybersecurity, Digital Transformation, Project Management" }
    ],
    "quoteButtonText": "Get a tailored proposal"
  },
  "goodFit": {
    "badge": "IS IT FOR YOU",
    "headline": "A good fit if...",
    "subtitle": "If several of these sound familiar, a short conversation will quickly show whether this solution is right for you.",
    "items": [
      "You need certified, genuine hardware and licences",
      "Your infrastructure is ageing or hard to scale",
      "You want one accountable partner for supply and support"
    ]
  },
  "faqs": {
    "badge": "FREQUENTLY ASKED QUESTIONS",
    "headline": "Answers before you ask.",
    "items": [
      {
        "question": "What is it infrastructure?",
        "answer": "We build resilient infrastructure around your workloads, locations and growth plans. From assessment and architecture to procurement, implementation and documentation, every layer is designed for availability, security and manageable operations."
      },
      {
        "question": "Why does a business need it infrastructure?",
        "answer": "Design, deployment and support for compute, storage, networking, virtualisation and hybrid infrastructure. It helps organisations reduce risk, cut manual effort and grow without adding complexity."
      },
      {
        "question": "Can it work with our existing systems?",
        "answer": "Yes. We assess your current applications and infrastructure first, then integrate or extend them instead of replacing what already works."
      },
      {
        "question": "How long does implementation take?",
        "answer": "Most projects go live in a few weeks to a few months depending on scope. You get a clear plan and timeline after a free consultation."
      }
    ]
  },
  "cta": CUSTOM_SERVICE_DETAILS_DATA.cta
};

export const TALENT_ACQUISITION_DETAILS_DATA = {
  "id": "711c64cb-0336-4e56-82eb-d8269ec96f9d",
  "name": "Talent Acquisition & Staff Augmentation",
  "slug": "talent-acquisition-staffing",
  "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/talent-acquisition-staffing.jpg",
  "heroTitleLines": ["Talent Acquisition &", "Staff Augmentation"],
  "subtitle": "Skilled IT recruitment and flexible staff augmentation for projects, managed teams and specialist roles.",
  "shortSummary": "Skilled IT recruitment and flexible staff augmentation for projects, managed teams and specialist roles.",
  "heroActions": {
    "breadcrumbRoot": "SERVICES",
    "primaryButtonText": "Request a demo",
    "secondaryButtonText": "Explore all services"
  },
  "whatYouGet": {
    "badge": "OFFERINGS & CAPABILITIES",
    "headline": "What you get",
    "paragraphs": [
      "Close critical skills gaps without slowing your roadmap. We source and screen technology professionals, support permanent recruitment and provide flexible specialists who work with your internal team under clear delivery expectations.",
      "We clarify the skills, responsibilities and working arrangements required before matching candidates to your team. Technical screening and onboarding support help establish a suitable fit, while agreed communication and review points keep the engagement aligned with your project priorities as staffing needs change."
    ],
    "deliverables": [
      {
        "code": "01",
        "title": "Specialist recruitment",
        "description": "Role definition, sourcing, technical screening and shortlisting."
      },
      {
        "code": "02",
        "title": "Flexible augmentation",
        "description": "Add individual experts or coordinated teams for your delivery needs."
      },
      {
        "code": "03",
        "title": "Onboarding support",
        "description": "Structured integration into your tools, processes and working practices."
      },
      {
        "code": "04",
        "title": "Performance alignment",
        "description": "Clear responsibilities, communication and engagement reviews."
      }
    ],
    "howWeDeliverTitle": "HOW WE DELIVER",
    "howWeDeliver": CUSTOM_SERVICE_DETAILS_DATA.whatYouGet.howWeDeliver
  },
  "understanding": {
    "badge": "IN DEPTH",
    "headlinePrefix": "Understanding",
    "headlineAccent": "Talent Acquisition & Staff Augmentation",
    "headlineAccentLines": ["Talent Acquisition & Staff", "Augmentation"],
    "subtitle": "A plain-language explanation of what this solution is, how it works and why it matters.",
    "items": [
      {
        "step": "01",
        "title": "What it is",
        "description": "Close critical skills gaps without slowing your roadmap. We source and screen technology professionals, support permanent recruitment and provide flexible specialists who work with your internal team under clear delivery expectations."
      },
      {
        "step": "02",
        "title": "How it works",
        "description": "We start by assessing your current environment and goals, then design, configure and integrate Talent Acquisition & Staff Augmentation around how your teams work — covering specialist recruitment, flexible augmentation, onboarding support — before testing and going live with support."
      },
      {
        "step": "03",
        "title": "Why it matters",
        "description": "Skilled IT recruitment and flexible staff augmentation for projects, managed teams and specialist roles. Clients typically see Flexible capacity that scales with your roadmap, Specialist skills for hard-to-fill technology roles, Integrated professionals aligned with your team."
      }
    ]
  },
  "atAGlance": {
    "title": "At a glance",
    "rows": [
      { "label": "SOLUTION FAMILY", "value": "Enterprise & Collaboration" },
      { "label": "COMPONENTS", "value": "6 building blocks" },
      { "label": "DELIVERY", "value": "Plan, design, develop, test, deploy, maintain" },
      { "label": "TYPICAL SECTORS", "value": "Corporate, Healthcare, Banking, Retail, Education, Hospitality" },
      { "label": "WORKS WITH", "value": "HTML, CSS, JavaScript, CMS, APIs, Payment Gateways, CRM Platforms" }
    ],
    "quoteButtonText": "Get a tailored proposal"
  },
  "goodFit": {
    "badge": "IS IT FOR YOU",
    "headline": "A good fit if...",
    "subtitle": "If several of these sound familiar, a short conversation will quickly show whether this solution is right for you.",
    "items": [
      "Teams work across tools that don't talk to each other",
      "Approvals and paperwork slow everyday work",
      "You want measurable gains in productivity"
    ]
  },
  "faqs": {
    "badge": "FREQUENTLY ASKED QUESTIONS",
    "headline": "Answers before you ask.",
    "items": [
      {
        "question": "What is talent acquisition & staff augmentation?",
        "answer": "Close critical skills gaps without slowing your roadmap. We source and screen technology professionals, support permanent recruitment and provide flexible specialists who work with your internal team under clear delivery expectations."
      },
      {
        "question": "Why does a business need talent acquisition & staff augmentation?",
        "answer": "Skilled IT recruitment and flexible staff augmentation for projects, managed teams and specialist roles. It helps organisations reduce risk, cut manual effort and grow without adding complexity."
      },
      {
        "question": "Can it work with our existing systems?",
        "answer": "Yes. We assess your current applications and infrastructure first, then integrate or extend them instead of replacing what already works."
      },
      {
        "question": "How long does implementation take?",
        "answer": "Most projects go live in a few weeks to a few months depending on scope. You get a clear plan and timeline after a free consultation."
      }
    ]
  },
  "cta": CUSTOM_SERVICE_DETAILS_DATA.cta
};

export const BRANDING_PROMOTIONS_DETAILS_DATA = {
  "id": "338630ad-f07a-4ddf-b25a-a66521e249d1",
  "name": "Branding & Promotions",
  "slug": "branding-promotions",
  "heroImageUrl": "https://zbiimbluzudgfnfxwvkd.supabase.co/storage/v1/object/public/infytel-assets/services/branding-promotions.jpg",
  "heroTitleLines": ["Branding & Promotions"],
  "subtitle": "Brand identity, campaign creative and promotional assets that connect your message across digital and physical channels.",
  "shortSummary": "Brand identity, campaign creative and promotional assets that connect your message across digital and physical channels.",
  "heroActions": {
    "breadcrumbRoot": "SERVICES",
    "primaryButtonText": "Request a demo",
    "secondaryButtonText": "Explore all services"
  },
  "whatYouGet": {
    "badge": "OFFERINGS & CAPABILITIES",
    "headline": "What you get",
    "paragraphs": [
      "We turn your positioning into a coherent brand experience. From visual identity and messaging to campaign assets and launch promotions, every touchpoint is designed to be recognisable, useful and consistent with your business goals.",
      "You receive a coordinated set of brand and campaign materials built around an agreed creative direction, rather than disconnected designs for individual channels. Usage guidance and organised asset handover help internal teams and external suppliers maintain a consistent identity across launches, events, digital campaigns and printed materials."
    ],
    "deliverables": [
      {
        "code": "01",
        "title": "Brand identity",
        "description": "Visual systems, typography, colour and practical usage guidelines."
      },
      {
        "code": "02",
        "title": "Messaging & campaigns",
        "description": "Clear campaign concepts adapted to the right audiences and channels."
      },
      {
        "code": "03",
        "title": "Creative production",
        "description": "Digital, print and promotional assets with consistent quality."
      },
      {
        "code": "04",
        "title": "Launch support",
        "description": "Coordinated asset delivery for campaigns, events and product releases."
      }
    ],
    "howWeDeliverTitle": "HOW WE DELIVER",
    "howWeDeliver": CUSTOM_SERVICE_DETAILS_DATA.whatYouGet.howWeDeliver
  },
  "understanding": {
    "badge": "IN DEPTH",
    "headlinePrefix": "Understanding",
    "headlineAccent": "Branding & Promotions",
    "headlineAccentLines": ["Branding & Promotions"],
    "subtitle": "A plain-language explanation of what this solution is, how it works and why it matters.",
    "items": [
      {
        "step": "01",
        "title": "What it is",
        "description": "We turn your positioning into a coherent brand experience. From visual identity and messaging to campaign assets and launch promotions, every touchpoint is designed to be recognisable, useful and consistent with your business goals."
      },
      {
        "step": "02",
        "title": "How it works",
        "description": "We start by assessing your current environment and goals, then design, configure and integrate Branding & Promotions around how your teams work — covering brand identity, messaging & campaigns, creative production — before testing and going live with support."
      },
      {
        "step": "03",
        "title": "Why it matters",
        "description": "Brand identity, campaign creative and promotional assets that connect your message across digital and physical channels. Clients typically see Consistent identity across every customer touchpoint, Memorable creative built around a clear idea, Coordinated campaign assets from one team."
      }
    ]
  },
  "atAGlance": {
    "title": "At a glance",
    "rows": [
      { "label": "SOLUTION FAMILY", "value": "Branding & Digital Marketing" },
      { "label": "COMPONENTS", "value": "4 building blocks" },
      { "label": "DELIVERY", "value": "Discover, strategize, design, promote, optimize" },
      { "label": "TYPICAL SECTORS", "value": "Corporate, Retail, Healthcare, Education, Hospitality, E-commerce" },
      { "label": "WORKS WITH", "value": "Brand Strategy, Logo Design, Visual Identity, Social Media Marketing, Content Marketing, SEO, Digital Advertising, Promotional Campaigns" }
    ],
    "quoteButtonText": "Get a tailored proposal"
  },
  "goodFit": SEO_DIGITAL_MARKETING_DETAILS_DATA.goodFit,
  "faqs": {
    "badge": "FREQUENTLY ASKED QUESTIONS",
    "headline": "Answers before you ask.",
    "items": [
      {
        "question": "What is branding & promotions?",
        "answer": "We turn your positioning into a coherent brand experience. From visual identity and messaging to campaign assets and launch promotions, every touchpoint is designed to be recognisable, useful and consistent with your business goals."
      },
      {
        "question": "Why does a business need branding & promotions?",
        "answer": "Brand identity, campaign creative and promotional assets that connect your message across digital and physical channels. It helps organisations reduce risk, cut manual effort and grow without adding complexity."
      },
      {
        "question": "Can it work with our existing systems?",
        "answer": "Yes. We assess your current applications and infrastructure first, then integrate or extend them instead of replacing what already works."
      }
    ]
  },
  "cta": CUSTOM_SERVICE_DETAILS_DATA.cta
};

const SERVICE_DETAIL_OVERRIDES = {
  "custom-service-development": CUSTOM_SERVICE_DETAILS_DATA,
  "d82a89da-4f7a-4a4e-aa19-05aa6778db85": CUSTOM_SERVICE_DETAILS_DATA,
  "website-development": WEBSITE_DEVELOPMENT_DETAILS_DATA,
  "63af78f9-9980-4055-8936-f5c33730c9ad": WEBSITE_DEVELOPMENT_DETAILS_DATA,
  "seo-digital-marketing": SEO_DIGITAL_MARKETING_DETAILS_DATA,
  "53aef035-4904-4d89-b250-e8c7b4d33622": SEO_DIGITAL_MARKETING_DETAILS_DATA,
  "application-maintenance": APPLICATION_MAINTENANCE_DETAILS_DATA,
  "db9d407a-bc8c-4572-b441-a90aaa24bb07": APPLICATION_MAINTENANCE_DETAILS_DATA,
  "system-re-engineering": SYSTEM_REENGINEERING_DETAILS_DATA,
  "9c4caf67-deee-4e32-a359-fb62452537d6": SYSTEM_REENGINEERING_DETAILS_DATA,
  "data-migration": DATA_MIGRATION_DETAILS_DATA,
  "a789d3af-a06e-4b1b-8e0c-0fcdfce1453a": DATA_MIGRATION_DETAILS_DATA,
  "cloud-consulting": CLOUD_CONSULTING_DETAILS_DATA,
  "ff0ff97f-556b-4bdc-b660-70a36fd34c46": CLOUD_CONSULTING_DETAILS_DATA,
  "it-infrastructure": IT_INFRASTRUCTURE_DETAILS_DATA,
  "53ef27d2-8c3c-48aa-8e30-851ee71344ef": IT_INFRASTRUCTURE_DETAILS_DATA,
  "talent-acquisition-staffing": TALENT_ACQUISITION_DETAILS_DATA,
  "talent-acquisition-staff-augmentation": TALENT_ACQUISITION_DETAILS_DATA,
  "711c64cb-0336-4e56-82eb-d8269ec96f9d": TALENT_ACQUISITION_DETAILS_DATA,
  "branding-promotions": BRANDING_PROMOTIONS_DETAILS_DATA,
  "338630ad-f07a-4ddf-b25a-a66521e249d1": BRANDING_PROMOTIONS_DETAILS_DATA,
};

/** Return curated design copy & layout overrides for a service slug or UUID, if present. */
export function getServiceDetailOverride(slugOrId) {
  if (!slugOrId) return CUSTOM_SERVICE_DETAILS_DATA;
  return SERVICE_DETAIL_OVERRIDES[slugOrId] || null;
}

function buildFallbackServiceDetails(slugOrId) {
  const override = getServiceDetailOverride(slugOrId);
  if (override) return override;
  const base = SERVICES_DEFAULT_DATA.services.find(
    (s) => s.slug === slugOrId || s.id === slugOrId
  ) || SERVICES_DEFAULT_DATA.services[0];

  return {
    ...base,
    fullDescription: base.subtitle || base.shortSummary,
    heroActions: {
      breadcrumbRoot: 'SERVICES',
      primaryButtonText: 'Request a demo',
      secondaryButtonText: 'Explore all services',
    },
    whatYouGet: {
      badge: 'OFFERINGS & CAPABILITIES',
      headline: 'What you get',
      description: base.subtitle || base.shortSummary,
      deliverables: [
        { code: '01', title: 'Discovery & Architecture', description: `Business requirements scoping and resilient technical architecture for ${base.name}.` },
        { code: '02', title: 'End-to-End Implementation', description: 'Production-ready deployment built around security, reliability, and enterprise scalability.' },
        { code: '03', title: 'Systems Integration', description: 'Seamless integration with existing enterprise APIs, databases, and operational tools.' },
        { code: '04', title: 'Continuous Optimization', description: 'Proactive monitoring, SLA support, and iterative enhancements after go-live.' },
      ],
      howWeDeliverTitle: 'HOW WE DELIVER',
      howWeDeliver: CUSTOM_SERVICE_DETAILS_DATA.whatYouGet.howWeDeliver,
    },
    understanding: {
      badge: 'IN DEPTH',
      headline: `Understanding ${base.name}`,
      subtitle: 'A plain-language explanation of what it is, how it works and why it matters.',
      items: [
        { step: '01', title: 'What it is', description: base.subtitle || base.shortSummary },
        { step: '02', title: 'How it works', description: `Our engineers assess your existing environment, architect the ${base.name} blueprint, deploy in controlled milestones, and integrate with your core workflows.` },
        { step: '03', title: 'Why it matters', description: `${base.name} reduces operational bottlenecks, strengthens compliance and security posture, and delivers measurable ROI as your organization grows.` },
      ],
    },
    atAGlance: {
      title: 'At a glance',
      includes: 'Strategy, Architecture, Deployment, Integration & Support',
      suitableFor: 'Enterprises & Mid-Market',
      practiceArea: base.practice?.name || 'Enterprise ICT',
      keyCapabilities: base.shortSummary,
      targetIndustries: 'Financial Services, Government, Hospitality',
      quoteButtonText: 'Get a tailored proposal',
    },
    goodFit: CUSTOM_SERVICE_DETAILS_DATA.goodFit,
    faqs: {
      badge: 'FREQUENTLY ASKED QUESTIONS',
      headline: 'Answers before you ask.',
      items: [
        { question: `What does Infytel include in ${base.name}?`, answer: 'Every engagement covers discovery, solution design, implementation, testing, staff training, and post-launch SLA support.' },
        { question: 'How long does initial implementation take?', answer: 'Typical delivery spans 4–12 weeks depending on scope, compliance checks, and third-party integrations.' },
        { question: 'Do you provide ongoing support and maintenance?', answer: 'Yes. We provide 24/7 monitoring, scheduled health reviews, and dedicated technical account management.' },
      ],
    },
    cta: CUSTOM_SERVICE_DETAILS_DATA.cta,
  };
}

export async function getServiceDetails(slugOrId) {
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/services/${encodeURIComponent(slugOrId)}`, {}, 5000);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    if (json && json.success && json.data) {
      return { data: json.data, isLive: true };
    }
  } catch (err) {
    console.info('[Infytel API] Using cached Service Details data:', err.message);
  }
  return { data: buildFallbackServiceDetails(slugOrId), isLive: false };
}

export async function getAboutData() {
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/about`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    if (json && json.success && json.data) {
      return { data: json.data, isLive: true };
    }
  } catch (err) {
    console.info('[Infytel API] Using cached About data:', err.message);
  }
  return { data: ABOUT_DEFAULT_DATA, isLive: false };
}

/* =========================================================
   VENDOR REGISTRATION API & FALLBACKS (Steps 01 - 03)
   ========================================================= */
export const VENDOR_REGISTER_DEFAULT_CONFIG = {
  "step1": {
    "badge": "01 Account details",
    "headline": "Create your Infytel Account.",
    "subtitle": "Get started with Infytel. Let's build what's next, together.",
    "submitButtonText": "Create account",
    "steps": [
      { "key": "account_details", "code": "01", "label": "Account details" },
      { "key": "verify_email", "code": "02", "label": "Verify email" },
      { "key": "ready", "code": "03", "label": "Ready" }
    ],
    "fields": [
      { "name": "title", "type": "select", "label": "Title", "required": true, "placeholder": "Select title" },
      { "name": "fullName", "type": "text", "label": "Full Name", "required": true, "placeholder": "Your full name", "validationMessage": "Enter your full name." },
      { "name": "companyName", "type": "text", "label": "Company Name", "required": true, "placeholder": "Your company", "validationMessage": "Enter your company name." },
      { "name": "email", "type": "email", "label": "Email Address", "required": true, "placeholder": "you@company.com", "validationMessage": "Enter a valid email, like name@company.com." },
      { "name": "mobileNumber", "type": "tel", "label": "Mobile Number", "required": true, "placeholder": "Enter mobile number", "validationMessage": "Enter a valid mobile number." },
      { "name": "password", "type": "password", "label": "Password", "required": true, "minLength": 8, "helperText": "Use at least 8 characters for your password.", "placeholder": "Create a password", "validationMessage": "Use at least 8 characters for your password." },
      { "name": "confirmPassword", "type": "password", "label": "Confirm Password", "required": true, "placeholder": "Re-enter your password", "validationMessage": "Passwords do not match. Re-enter your password." },
      { "name": "country", "type": "select", "label": "Country", "required": true, "placeholder": "Select country" },
      { "name": "state", "type": "select", "label": "State", "required": true, "placeholder": "Select state" },
      { "name": "pincode", "type": "text", "label": "Pincode", "required": true, "placeholder": "Enter pincode" },
      { "name": "city", "type": "select", "label": "City", "required": true, "placeholder": "Select city" }
    ],
    "loginLinkUrl": "/infytel/login",
    "loginLinkText": "Log in",
    "loginPromptText": "Already have an account?"
  },
  "step2": {
    "badge": "02 Verify email",
    "headline": "Verify your email.",
    "subtitle": "One more step to connect with Infytel.",
    "submitButtonText": "Verify email",
    "errors": {
      "expired": "This code has expired. Request a new code to continue.",
      "incorrect": "That code is incorrect. Check your email and try again.",
      "incomplete": "Enter all 6 digits to verify your email."
    },
    "codeLabel": "Verification code",
    "otpLength": 6,
    "helperText": "Check your inbox and spam folder for your code.",
    "backLinkText": "Back to account details",
    "resendLinkText": "Resend code",
    "changeEmailText": "Change email address",
    "resendPromptText": "Didn't receive the code?",
    "resentHelperText": "A new code has been sent. Please check your inbox.",
    "instructionPrefix": "Enter the 6-digit code sent to",
    "sendNewCodeButtonText": "Send a new code"
  },
  "step3": {
    "badge": "03 Ready",
    "headline": "Get ready. You're in.",
    "subtitle": "Your account is ready. Let's build what's next, together.",
    "ctaText": "Continue to login",
    "ctaUrl": "/infytel/login",
    "verifiedBadge": "EMAIL VERIFIED",
    "loginInstruction": "Use your email and password to log in to your account."
  },
  "options": {
    "titles": [
      { "id": "402f335a-7915-4ece-8754-1ff0856654a6", "code": "Mr", "label": "Mr." },
      { "id": "9c51b3eb-eb22-4c9a-b1ca-8ade9d0f836e", "code": "Mrs", "label": "Mrs." },
      { "id": "204858a4-adc7-4008-91e6-94a6a016700b", "code": "Ms", "label": "Ms." },
      { "id": "45d0ce0e-5be8-40dd-9bab-9d552f0504d2", "code": "Mx", "label": "Mx." },
      { "id": "5da7f12a-cf3b-4898-9990-0bde700e9699", "code": "Dr", "label": "Dr." },
      { "id": "3f8577ed-f455-4676-acfe-6d33cac37d68", "code": "Prof", "label": "Prof." },
      { "id": "137bb63a-4d3b-48bb-bdfc-a1a094d72b9b", "code": "M/s", "label": "M/s" }
    ],
    "countries": [
      { "id": "b67a9481-8646-4fdc-8ed2-5be85e871d8b", "name": "India", "code": "IN", "phoneCode": "+91", "pincodeLabel": "Pincode" },
      { "id": "625681fc-bbf2-4a54-9544-e8fc6d4490eb", "name": "Nigeria", "code": "NG", "phoneCode": "+234", "pincodeLabel": "Postal Code" },
      { "id": "cf62bcef-1cc0-4751-9324-9adb440c7cb4", "name": "United Arab Emirates", "code": "AE", "phoneCode": "+971", "pincodeLabel": "Postal Code" },
      { "id": "a3f5775e-0853-4e64-ba5f-3dc77b6e2f45", "name": "United Kingdom", "code": "GB", "phoneCode": "+44", "pincodeLabel": "Postcode" },
      { "id": "8109b0e2-391e-4a9e-9f8c-48c862ed90cc", "name": "United States", "code": "US", "phoneCode": "+1", "pincodeLabel": "ZIP Code" }
    ],
    "states": [],
    "cities": []
  }
};

const VENDOR_LOCATION_FALLBACK_TREE = {
  "India": {
    "Maharashtra": ["Mumbai", "Pune", "Navi Mumbai", "Thane", "Nagpur"],
    "Karnataka": ["Bengaluru", "Mysuru", "Mangaluru"],
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai"]
  },
  "Nigeria": {
    "Lagos": ["Victoria Island", "Ikoyi", "Lekki", "Ikeja"],
    "Federal Capital Territory": ["Abuja", "Garki", "Wuse", "Maitama"]
  },
  "United Arab Emirates": {
    "Dubai": ["Dubai", "Dubai Internet City", "Business Bay"],
    "Abu Dhabi": ["Abu Dhabi", "Al Reem Island"]
  },
  "United Kingdom": {
    "England": ["London", "Manchester", "Birmingham"]
  },
  "United States": {
    "California": ["San Francisco", "San Jose", "Palo Alto", "Los Angeles"],
    "New York": ["New York", "Brooklyn"]
  }
};

function buildFallbackLocationCascade({ country = '', state = '' } = {}) {
  const statesObj = country ? VENDOR_LOCATION_FALLBACK_TREE[country] || {} : {};
  const states = Object.keys(statesObj).map((name) => ({ id: name, name }));

  const citiesArr = country && state ? statesObj[state] || [] : [];
  const cities = citiesArr.map((name) => ({ id: name, name }));

  return {
    countries: VENDOR_REGISTER_DEFAULT_CONFIG.options.countries,
    states,
    cities,
  };
}

function buildLocationQuery({ country, state } = {}) {
  const params = new URLSearchParams();
  if (country) params.set('country', country);
  if (state) params.set('state', state);
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

export async function getVendorRegisterConfig(params = {}) {
  const qs = buildLocationQuery(params);
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/vendor/register${qs}`, {}, 5000);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    if (json && json.success && json.data) {
      return { data: json.data, isLive: true };
    }
  } catch (err) {
    console.info('[Infytel API] Using fallback Vendor Register config:', err.message);
  }
  const fallbackLocs = buildFallbackLocationCascade(params);
  return {
    data: {
      ...VENDOR_REGISTER_DEFAULT_CONFIG,
      options: {
        ...VENDOR_REGISTER_DEFAULT_CONFIG.options,
        ...fallbackLocs,
      },
    },
    isLive: false,
  };
}

export async function getVendorLocations(params = {}) {
  const qs = buildLocationQuery(params);
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/vendor/locations${qs}`, {}, 5000);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    if (json && json.success && json.data) {
      return { data: json.data, isLive: true };
    }
  } catch (err) {
    console.info('[Infytel API] Using fallback Vendor Locations:', err.message);
  }
  return { data: buildFallbackLocationCascade(params), isLive: false };
}

async function vendorRequestJson(path, method, payload, fallbackFactory, timeoutMs = 20000) {
  try {
    const res = await fetchWithTimeout(
      `${API_BASE_URL}${path}`,
      {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      },
      timeoutMs
    );
    const json = await res.json().catch(() => ({}));
    if (res.ok && json?.success) {
      return { ok: true, status: res.status, message: json.message, data: json.data, isLive: true };
    }
    return {
      ok: false,
      status: res.status,
      errorCode: json?.errorCode || json?.code || null,
      message: json?.message || `Request failed (${res.status})`,
      errors: json?.errors || null,
      data: json?.data || null,
      isLive: true,
    };
  } catch (err) {
    console.info(`[Infytel API] Offline vendor fallback for ${path}:`, err.message);
    return fallbackFactory();
  }
}

export function registerVendor(payload) {
  return vendorRequestJson('/vendor/register', 'POST', payload, () => ({
    ok: true,
    status: 200,
    isLive: false,
    message: 'Registration saved. Enter the 6-digit verification code sent to your email.',
    data: {
      step: '02_verify_email',
      vendor: {
        id: 'preview-vendor-id',
        title: payload.title,
        fullName: payload.fullName,
        companyName: payload.companyName,
        email: payload.email,
        mobileNumber: payload.mobileNumber,
        country: payload.country,
        state: payload.state,
        pincode: payload.pincode,
        city: payload.city,
        isEmailVerified: false,
        status: 'PENDING_VERIFICATION',
      },
      otpExpiresInMinutes: 10,
      verificationPreview: {
        mode: 'offline-preview',
        code: '123456',
      },
    },
  }));
}

export function verifyVendorEmail({ email, otp, vendorFallback = null }) {
  return vendorRequestJson('/vendor/verify-email', 'POST', { email, otp }, () => {
    if (String(otp || '').trim().length < 6) {
      return {
        ok: false,
        status: 400,
        errorCode: 'OTP_INCOMPLETE',
        message: 'Enter all 6 digits to verify your email.',
        isLive: false,
      };
    }
    if (otp !== '123456') {
      return {
        ok: false,
        status: 400,
        errorCode: 'OTP_INVALID',
        message: 'That code is incorrect. Check your email and try again.',
        isLive: false,
      };
    }
    return {
      ok: true,
      status: 200,
      isLive: false,
      message: 'Your email has been verified. Your account is ready.',
      data: {
        step: '03_ready',
        verifiedBadge: 'EMAIL VERIFIED',
        vendor: {
          ...(vendorFallback || {}),
          email,
          isEmailVerified: true,
          status: 'VERIFIED',
        },
        nextAction: {
          label: 'Continue to login',
          url: '/infytel/login',
        },
      },
    };
  });
}

export function resendVendorOtp({ email }) {
  return vendorRequestJson('/vendor/resend-otp', 'POST', { email }, () => ({
    ok: true,
    status: 200,
    isLive: false,
    message: 'A new code has been sent. Please check your inbox.',
    data: {
      verificationPreview: {
        mode: 'offline-preview',
        code: '123456',
      },
    },
  }));
}

export function changeVendorPendingEmail({ currentEmail, newEmail }) {
  return vendorRequestJson('/vendor/change-email', 'PATCH', { currentEmail, newEmail }, () => ({
    ok: true,
    status: 200,
    isLive: false,
    message: 'Email updated. Enter the verification code sent to your new email.',
    data: {
      email: newEmail,
      verificationPreview: {
        mode: 'offline-preview',
        code: '123456',
      },
    },
  }));
}

export async function commonLogin({ email, password }) {
  const cleanEmail = String(email || '').trim();
  const isAdminDomain = cleanEmail.toLowerCase().endsWith('@infytel.com');

  const res = await vendorRequestJson('/infytel/login', 'POST', { email: cleanEmail, password }, () => {
    if (isAdminDomain) {
      return {
        ok: false,
        status: 503,
        isLive: false,
        isNetworkError: true,
        message: 'Checking admin authentication...',
      };
    }
    return {
      ok: false,
      status: 0,
      isLive: false,
      message: 'Unable to reach the login server. Please check your connection and try again.',
    };
  });

  if (!res.ok && isAdminDomain) {
    const adminRes = await adminLogin({ email: cleanEmail, password });
    if (adminRes?.ok && adminRes?.data?.token) {
      return {
        ok: true,
        status: adminRes.status || 200,
        isLive: adminRes.isLive,
        message: adminRes.message || 'Admin login successful.',
        data: {
          step: 'signed_in',
          badge: 'ADMIN LOGIN SUCCESSFUL',
          headline: "You're signed in.",
          tokenType: adminRes.data.tokenType || 'Bearer',
          accessToken: adminRes.data.token,
          token: adminRes.data.token,
          expiresAt: adminRes.data.expiresAt || null,
          accountType: 'ADMIN',
          userType: 'admin',
          admin: adminRes.data.admin,
        },
      };
    }
    if (adminRes && !adminRes.ok && adminRes.message) {
      return adminRes;
    }
  }

  return res;
}

export const loginVendor = commonLogin;

/* =========================================================
   ADMIN CMS & TWO-STEP APPROVAL WORKFLOW APIs
   Admin 1 (EDITOR) edits home sections -> submits PENDING change
   Admin 2 (APPROVER) approves or rejects pending changes
   ========================================================= */
export const DEFAULT_ADMIN_VISION_MISSION = {
  id: 'bbf59d21-8f00-46cc-9703-1baea969b3ab',
  headline:
    "Business growth is our core motivation. We seek out the best technology in the world and make it work for Africa's most forward-thinking companies.",
  visionTitle: 'Our Vision',
  visionText:
    'To be the most trusted technology partner for organisations across global, turning every complex requirement into a solution that works.',
  visionIcon: 'bullseye',
  missionTitle: 'Our Mission',
  missionText:
    'We are committed to providing exceptional software engineering, cloud architecture, and cybersecurity services. By bridging the gap between business needs and technological capabilities, we help our clients thrive in a digital-first economy.',
  missionIcon: 'flag',
  coreValues: ['Listen', 'Recommend', 'Deliver', 'Support'],
};

const ADMIN_DEMO_RECORD_KEY = 'infytel_admin_demo_vision_mission';
const ADMIN_DEMO_CHANGES_KEY = 'infytel_admin_demo_changes';
const ADMIN_DEMO_SUCCESS_STORIES_KEY = 'infytel_admin_demo_success_stories';

function getDefaultSuccessStoriesDemoStore() {
  return {
    kpis: HOME_DEFAULT_DATA.realOutcomes.kpis.map((k) => ({ ...k, isActive: true })),
    series: HOME_DEFAULT_DATA.realOutcomes.growthChart.series.map((s) => ({ ...s })),
    sectors: HOME_DEFAULT_DATA.realOutcomes.sectorBreakdown.sectors.map((sec) => ({ ...sec })),
  };
}

function loadDemoStore(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
}

function saveDemoStore(key, value) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (_) {
    // Ignore storage quota errors cleanly
  }
}

async function adminRequestJson(path, { method = 'GET', body, token } = {}, fallbackFactory) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const res = await fetchWithTimeout(
      `${API_BASE_URL}${path}`,
      {
        method,
        headers,
        ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
      },
      20000
    );
    const json = await res.json().catch(() => ({}));
    if (res.ok && json?.success) {
      return {
        ok: true,
        status: res.status,
        message: json.message || 'Success',
        data: json.data,
        raw: json,
        isLive: true,
      };
    }
    return {
      ok: false,
      status: res.status,
      message: json?.message || `Request failed (${res.status})`,
      errors: json?.errors || null,
      data: json?.data || null,
      isLive: true,
    };
  } catch (err) {
    console.info(`[Infytel Admin API] Offline fallback for ${path}:`, err.message);
    return fallbackFactory ? fallbackFactory() : { ok: false, status: 0, message: err.message, isLive: false };
  }
}

export function adminLogin({ email, password }) {
  return adminRequestJson('/admin/login', { method: 'POST', body: { email, password } }, () => {
    const normalized = String(email || '').trim().toLowerCase();
    if (normalized === 'admin1@infytel.com' && password === 'Test1234') {
      return {
        ok: true,
        status: 200,
        isLive: false,
        message: 'Admin login successful',
        data: {
          token: 'demo-admin1-editor-token',
          tokenType: 'Bearer',
          expiresAt: new Date(Date.now() + 86400000).toISOString(),
          admin: {
            id: '8efc81a6-6711-4a74-a3e7-9529aacbd685',
            email: 'admin1@infytel.com',
            role: 'EDITOR',
            isActive: true,
          },
        },
      };
    }
    if (normalized === 'admin2@infytel.com' && password === 'Test9876') {
      return {
        ok: true,
        status: 200,
        isLive: false,
        message: 'Admin login successful',
        data: {
          token: 'demo-admin2-approver-token',
          tokenType: 'Bearer',
          expiresAt: new Date(Date.now() + 86400000).toISOString(),
          admin: {
            id: 'f76109d5-bbea-40f9-bc83-834bdd7c09dd',
            email: 'admin2@infytel.com',
            role: 'APPROVER',
            isActive: true,
          },
        },
      };
    }
    return {
      ok: false,
      status: 401,
      isLive: false,
      message: 'Invalid admin credentials. Please check your email and password.',
    };
  });
}

export function getAdminProfile(token) {
  return adminRequestJson('/admin/profile', { method: 'GET', token }, () => {
    const isApprover = String(token || '').includes('admin2');
    return {
      ok: true,
      status: 200,
      isLive: false,
      message: 'Admin profile fetched successfully',
      data: isApprover
        ? { id: 'f76109d5-bbea-40f9-bc83-834bdd7c09dd', email: 'admin2@infytel.com', role: 'APPROVER', isActive: true }
        : { id: '8efc81a6-6711-4a74-a3e7-9529aacbd685', email: 'admin1@infytel.com', role: 'EDITOR', isActive: true },
    };
  });
}

export function getAdminHomeSection(section = 'vision-mission', token) {
  return adminRequestJson(`/admin/home/${encodeURIComponent(section)}`, { method: 'GET', token }, () => {
    if (section === 'success-stories') {
      const store = loadDemoStore(ADMIN_DEMO_SUCCESS_STORIES_KEY, getDefaultSuccessStoriesDemoStore());
      return { ok: true, status: 200, isLive: false, data: store.kpis };
    }
    if (section === 'growth') {
      const store = loadDemoStore(ADMIN_DEMO_SUCCESS_STORIES_KEY, getDefaultSuccessStoriesDemoStore());
      return { ok: true, status: 200, isLive: false, data: store.series };
    }
    if (section === 'industries') {
      const store = loadDemoStore(ADMIN_DEMO_SUCCESS_STORIES_KEY, getDefaultSuccessStoriesDemoStore());
      return { ok: true, status: 200, isLive: false, data: store.sectors };
    }
    const record = loadDemoStore(ADMIN_DEMO_RECORD_KEY, DEFAULT_ADMIN_VISION_MISSION);
    return {
      ok: true,
      status: 200,
      isLive: false,
      data: [record],
    };
  });
}

export function updateAdminHomeSection(section = 'vision-mission', id, payload, token) {
  return adminRequestJson(
    `/admin/home/${encodeURIComponent(section)}/${encodeURIComponent(id)}`,
    { method: 'PATCH', body: payload, token },
    () => {
      let currentRecord = {};
      if (section === 'vision-mission') {
        currentRecord = loadDemoStore(ADMIN_DEMO_RECORD_KEY, DEFAULT_ADMIN_VISION_MISSION);
      } else {
        const store = loadDemoStore(ADMIN_DEMO_SUCCESS_STORIES_KEY, getDefaultSuccessStoriesDemoStore());
        const list =
          section === 'success-stories'
            ? store.kpis
            : section === 'growth'
              ? store.series
              : store.sectors;
        currentRecord = list.find((r) => r.id === id) || {};
      }
      const oldValues = {};
      const newValues = {};
      Object.keys(payload || {}).forEach((k) => {
        if (JSON.stringify(currentRecord[k]) !== JSON.stringify(payload[k])) {
          oldValues[k] = currentRecord[k];
          newValues[k] = payload[k];
        }
      });
      const now = new Date().toISOString();
      const changeReq = {
        id: `demo-change-${Date.now()}`,
        targetModel: section,
        targetId: id,
        oldValues,
        newValues,
        status: 'PENDING',
        submittedById: '8efc81a6-6711-4a74-a3e7-9529aacbd685',
        reviewedById: null,
        rejectionReason: null,
        reviewedAt: null,
        createdAt: now,
        updatedAt: now,
        submittedBy: { id: '8efc81a6-6711-4a74-a3e7-9529aacbd685', email: 'admin1@infytel.com', role: 'EDITOR' },
        reviewedBy: null,
      };
      const list = loadDemoStore(ADMIN_DEMO_CHANGES_KEY, []);
      saveDemoStore(ADMIN_DEMO_CHANGES_KEY, [changeReq, ...list]);
      return {
        ok: true,
        status: 201,
        isLive: false,
        message: `${section} changes submitted for approval`,
        data: changeReq,
      };
    }
  );
}

function normalizeGalleryRequestItem(item) {
  if (!item || typeof item !== 'object') return null;
  return {
    ...item,
    targetModel:
      item.targetModel ||
      (item.action ? `gallery:${String(item.action).toLowerCase()}` : 'gallery'),
    status: item.status || 'PENDING',
    isGalleryRequest: true,
  };
}

export async function getAdminHomeChanges(token) {
  const res = await adminRequestJson('/admin/home/changes', { method: 'GET', token }, () => {
    const list = loadDemoStore(ADMIN_DEMO_CHANGES_KEY, []);
    return {
      ok: true,
      status: 200,
      isLive: false,
      data: list,
    };
  });

  if (!res.ok) return res;

  const homeList = Array.isArray(res.data) ? res.data : [];
  const rawGalleryList = Array.isArray(res.raw?.galleryRequests) ? res.raw.galleryRequests : [];
  const galleryList = rawGalleryList.map(normalizeGalleryRequestItem).filter(Boolean);

  const mergedMap = new Map();
  [...homeList, ...galleryList].forEach((item) => {
    if (item?.id) mergedMap.set(item.id, item);
  });

  const merged = Array.from(mergedMap.values()).sort((a, b) => {
    const ta = a?.createdAt ? new Date(a.createdAt).getTime() : 0;
    const tb = b?.createdAt ? new Date(b.createdAt).getTime() : 0;
    return tb - ta;
  });

  return {
    ...res,
    data: merged,
    galleryRequests: galleryList,
  };
}

export function getAdminHomeChangeById(id, token) {
  return adminRequestJson(`/admin/home/changes/${encodeURIComponent(id)}`, { method: 'GET', token }, () => {
    const list = loadDemoStore(ADMIN_DEMO_CHANGES_KEY, []);
    const found = list.find((c) => c.id === id) || null;
    return {
      ok: Boolean(found),
      status: found ? 200 : 404,
      isLive: false,
      data: found,
    };
  });
}

export function approveAdminHomeChange(id, token) {
  return adminRequestJson(`/admin/home/changes/${encodeURIComponent(id)}/approve`, { method: 'PATCH', token }, () => {
    const list = loadDemoStore(ADMIN_DEMO_CHANGES_KEY, []);
    const currentRecord = loadDemoStore(ADMIN_DEMO_RECORD_KEY, DEFAULT_ADMIN_VISION_MISSION);
    const storiesStore = loadDemoStore(ADMIN_DEMO_SUCCESS_STORIES_KEY, getDefaultSuccessStoriesDemoStore());
    let updatedReq = null;
    let updatedRecord = { ...currentRecord };
    const now = new Date().toISOString();
    const nextList = list.map((item) => {
      if (item.id !== id) return item;
      if (item.targetModel === 'success-stories') {
        let updatedKpi = null;
        storiesStore.kpis = storiesStore.kpis.map((k) => {
          if (k.id !== item.targetId) return k;
          updatedKpi = { ...k, ...(item.newValues || {}), updatedAt: now };
          return updatedKpi;
        });
        if (updatedKpi && storiesStore.series.length > 0) {
          const lastIdx = storiesStore.series.length - 1;
          if (updatedKpi.key === 'projects_delivered') {
            storiesStore.series[lastIdx] = { ...storiesStore.series[lastIdx], projectsCount: Number(updatedKpi.value) };
          } else if (updatedKpi.key === 'active_clients') {
            storiesStore.series[lastIdx] = { ...storiesStore.series[lastIdx], clientsCount: Number(updatedKpi.value) };
          }
        }
        updatedRecord = updatedKpi || updatedRecord;
      } else if (item.targetModel === 'growth') {
        let updatedRow = null;
        let updatedIdx = -1;
        storiesStore.series = storiesStore.series.map((row, idx) => {
          if (row.id !== item.targetId) return row;
          updatedIdx = idx;
          updatedRow = { ...row, ...(item.newValues || {}) };
          return updatedRow;
        });
        if (updatedRow && updatedIdx === storiesStore.series.length - 1) {
          storiesStore.kpis = storiesStore.kpis.map((k) => {
            if (k.key === 'projects_delivered' && item.newValues?.projectsCount !== undefined) {
              return { ...k, value: Number(item.newValues.projectsCount), updatedAt: now };
            }
            if (k.key === 'active_clients' && item.newValues?.clientsCount !== undefined) {
              return { ...k, value: Number(item.newValues.clientsCount), updatedAt: now };
            }
            return k;
          });
        }
        updatedRecord = updatedRow || updatedRecord;
      } else if (item.targetModel === 'industries') {
        let updatedSec = null;
        storiesStore.sectors = storiesStore.sectors.map((sec) => {
          if (sec.id !== item.targetId) return sec;
          updatedSec = { ...sec, ...(item.newValues || {}) };
          return updatedSec;
        });
        updatedRecord = updatedSec || updatedRecord;
      } else {
        updatedRecord = { ...currentRecord, ...(item.newValues || {}), updatedAt: now };
        saveDemoStore(ADMIN_DEMO_RECORD_KEY, updatedRecord);
      }

      updatedReq = {
        ...item,
        status: 'APPROVED',
        reviewedById: 'f76109d5-bbea-40f9-bc83-834bdd7c09dd',
        reviewedAt: now,
        updatedAt: now,
        reviewedBy: { id: 'f76109d5-bbea-40f9-bc83-834bdd7c09dd', email: 'admin2@infytel.com', role: 'APPROVER' },
      };
      return updatedReq;
    });
    saveDemoStore(ADMIN_DEMO_CHANGES_KEY, nextList);
    saveDemoStore(ADMIN_DEMO_SUCCESS_STORIES_KEY, storiesStore);
    return {
      ok: true,
      status: 200,
      isLive: false,
      message: 'Home content changes approved successfully',
      data: { request: updatedReq, updatedRecord },
    };
  });
}

export function rejectAdminHomeChange(id, rejectionReason, token) {
  return adminRequestJson(
    `/admin/home/changes/${encodeURIComponent(id)}/reject`,
    { method: 'PATCH', body: { rejectionReason }, token },
    () => {
      const list = loadDemoStore(ADMIN_DEMO_CHANGES_KEY, []);
      let updatedReq = null;
      const now = new Date().toISOString();
      const nextList = list.map((item) => {
        if (item.id !== id) return item;
        updatedReq = {
          ...item,
          status: 'REJECTED',
          rejectionReason,
          reviewedById: 'f76109d5-bbea-40f9-bc83-834bdd7c09dd',
          reviewedAt: now,
          updatedAt: now,
          reviewedBy: { id: 'f76109d5-bbea-40f9-bc83-834bdd7c09dd', email: 'admin2@infytel.com', role: 'APPROVER' },
        };
        return updatedReq;
      });
      saveDemoStore(ADMIN_DEMO_CHANGES_KEY, nextList);
      return {
        ok: true,
        status: 200,
        isLive: false,
        message: 'Home content changes rejected',
        data: updatedReq,
      };
    }
  );
}

export function adminLogout(token) {
  return adminRequestJson('/admin/logout', { method: 'POST', token }, () => ({
    ok: true,
    status: 200,
    isLive: false,
    message: 'Admin logout successful',
  }));
}

export function createAdminUser(payload, token) {
  return adminRequestJson('/admin/users', { method: 'POST', body: payload, token }, () => {
    const now = new Date().toISOString();
    return {
      ok: true,
      status: 201,
      isLive: false,
      message: 'User created successfully',
      data: {
        id: `demo-user-${Date.now()}`,
        title: payload.title,
        fullName: payload.fullName,
        companyName: payload.companyName,
        email: payload.email,
        mobileNumber: payload.mobileNumber,
        country: payload.country,
        state: payload.state,
        pincode: payload.pincode,
        city: payload.city,
        userType: payload.userType || 'vendor',
        partnership: payload.partnership || 'GOLD',
        isActive: true,
        createdById: '8efc81a6-6711-4a74-a3e7-9529aacbd685',
        createdAt: now,
        updatedAt: now,
      },
    };
  });
}

/* =========================================================
   FCM PUSH & IN-APP NOTIFICATIONS APIs
   ========================================================= */
async function notificationRequestJson(path, { method = 'GET', body, authToken } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (authToken) headers.Authorization = `Bearer ${authToken}`;

  try {
    const res = await fetchWithTimeout(
      `${API_BASE_URL}${path}`,
      {
        method,
        headers,
        ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
      },
      12000
    );
    const json = await res.json().catch(() => ({}));
    if (res.ok && json?.success !== false) {
      return {
        ok: true,
        status: res.status,
        data: json.data ?? null,
        total: json.total ?? (Array.isArray(json.data) ? json.data.length : 0),
        unreadCount: json.unreadCount ?? 0,
        page: json.page ?? 1,
        limit: json.limit ?? 20,
        redirectUrl: json.redirectUrl ?? json.data?.redirectUrl ?? null,
        apiUrl: json.apiUrl ?? json.data?.apiUrl ?? null,
        changeRequest: json.changeRequest ?? null,
        updated: json.updated ?? 0,
        isLive: true,
      };
    }
    return {
      ok: false,
      status: res.status,
      code: json?.code || null,
      message: json?.message || `Request failed (${res.status})`,
      isLive: true,
    };
  } catch (err) {
    console.info(`[Infytel Notifications API] Request fallback for ${path}:`, err.message);
    return {
      ok: false,
      status: 0,
      message: err.message,
      isLive: false,
    };
  }
}

export function registerFcmToken(fcmToken, authToken) {
  return notificationRequestJson('/notifications/register-token', {
    method: 'POST',
    body: { token: fcmToken },
    authToken,
  });
}

export function getNotifications({ page = 1, limit = 20, unreadOnly, isRead } = {}, authToken) {
  const params = new URLSearchParams({ page: String(page), limit: String(limit) });
  if (unreadOnly !== undefined) params.set('unreadOnly', String(Boolean(unreadOnly)));
  if (isRead !== undefined) params.set('isRead', String(Boolean(isRead)));
  return notificationRequestJson(`/notifications?${params.toString()}`, {
    method: 'GET',
    authToken,
  });
}

export function getNotificationById(notificationId, authToken) {
  return notificationRequestJson(
    `/notifications/${encodeURIComponent(notificationId)}`,
    {
      method: 'GET',
      authToken,
    }
  );
}

export function clickNotification(notificationId, authToken) {
  return notificationRequestJson(
    `/notifications/${encodeURIComponent(notificationId)}/click`,
    {
      method: 'POST',
      authToken,
    }
  );
}

export function markNotificationRead(notificationId, authToken) {
  return notificationRequestJson(
    `/notifications/${encodeURIComponent(notificationId)}/read`,
    {
      method: 'PUT',
      authToken,
    }
  );
}

export function markAllNotificationsRead(authToken) {
  return notificationRequestJson('/notifications/read-all', {
    method: 'PUT',
    authToken,
  });
}

export function unregisterFcmToken(fcmToken, authToken) {
  return notificationRequestJson('/notifications/unregister-token', {
    method: 'POST',
    body: fcmToken ? { token: fcmToken } : {},
    authToken,
  });
}

/* =========================================================
   MEDIA LIBRARY APIs (Upload, List & Delete Images)
   ========================================================= */
export async function getMediaLibrary(
  { page = 1, limit = 24, folder = 'all', scope = 'all' } = {},
  authToken
) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    folder: String(folder || 'all'),
    scope: String(scope || 'all'),
  });
  const headers = {};
  if (authToken) headers.Authorization = `Bearer ${authToken}`;

  try {
    const res = await fetchWithTimeout(
      `${API_BASE_URL}/media?${params.toString()}`,
      { method: 'GET', headers },
      15000
    );
    const json = await res.json().catch(() => ({}));
    if (res.ok && json?.success !== false) {
      return {
        ok: true,
        status: res.status,
        data: Array.isArray(json.data) ? json.data : [],
        pagination: json.pagination || {
          total: Array.isArray(json.data) ? json.data.length : 0,
          returned: Array.isArray(json.data) ? json.data.length : 0,
          page,
          limit,
          totalPages: 1,
        },
        isLive: true,
      };
    }
    return {
      ok: false,
      status: res.status,
      message: json?.message || `Failed to load media (${res.status})`,
      data: [],
      isLive: true,
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      message: err.message || 'Unable to reach media library.',
      data: [],
      isLive: false,
    };
  }
}

export async function uploadMediaFile(
  fileOrFiles,
  { title = '', altText = '', folder = 'general' } = {},
  authToken
) {
  const filesList = Array.isArray(fileOrFiles) ? fileOrFiles : [fileOrFiles].filter(Boolean);
  if (filesList.length === 0) {
    return { ok: false, status: 400, message: 'Please select an image file to upload.' };
  }

  const sendUpload = async (fieldName) => {
    const formData = new FormData();
    filesList.forEach((f) => formData.append(fieldName, f));
    if (title && title.trim()) formData.append('title', title.trim());
    if (altText && altText.trim()) formData.append('altText', altText.trim());
    if (folder && folder.trim()) formData.append('folder', folder.trim());

    const headers = {};
    if (authToken) headers.Authorization = `Bearer ${authToken}`;

    const res = await fetchWithTimeout(
      `${API_BASE_URL}/media/upload`,
      {
        method: 'POST',
        headers,
        body: formData,
      },
      30000
    );
    const json = await res.json().catch(() => ({}));
    return { res, json };
  };

  try {
    const primaryField = filesList.length > 1 ? 'files' : 'file';
    let { res, json } = await sendUpload(primaryField);

    if (
      !res.ok &&
      res.status === 400 &&
      String(json?.message || '').toLowerCase().includes('field')
    ) {
      const fallbackField = primaryField === 'file' ? 'files' : 'file';
      ({ res, json } = await sendUpload(fallbackField));
    }

    if (res.ok && json?.success !== false) {
      return {
        ok: true,
        status: res.status,
        message: json.message || 'Image uploaded to media library successfully',
        count: json.count ?? 1,
        data: json.data ?? null,
        items: Array.isArray(json.items)
          ? json.items
          : json.data
            ? [json.data]
            : [],
        isLive: true,
      };
    }

    return {
      ok: false,
      status: res.status,
      message: json?.message || `Upload failed (${res.status})`,
      isLive: true,
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      message: err.message || 'Unable to upload image. Please try again.',
      isLive: false,
    };
  }
}

export async function deleteMediaItem(mediaId, authToken) {
  const headers = {};
  if (authToken) headers.Authorization = `Bearer ${authToken}`;

  try {
    const res = await fetchWithTimeout(
      `${API_BASE_URL}/media/${encodeURIComponent(mediaId)}`,
      { method: 'DELETE', headers },
      15000
    );
    const json = await res.json().catch(() => ({}));
    if (res.ok && json?.success !== false) {
      return {
        ok: true,
        status: res.status,
        message: json.message || 'Media item deleted.',
        isLive: true,
      };
    }
    return {
      ok: false,
      status: res.status,
      message: json?.message || `Failed to delete media (${res.status})`,
      isLive: true,
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      message: err.message || 'Unable to delete media item.',
      isLive: false,
    };
  }
}

/* =========================================================
   ADMIN GALLERY & PUBLIC WEBSITE GALLERY APIs
   Supports IMAGE, EVENT_PHOTO, VIDEO, REPORT (PDF/Office docs), OTHER
   ========================================================= */
export async function uploadAdminGalleryFiles(filesInput, metadata = {}, adminToken) {
  const filesList = Array.isArray(filesInput)
    ? filesInput.slice(0, 10)
    : [filesInput].filter(Boolean);
  if (filesList.length === 0) {
    return { ok: false, status: 400, message: 'Select at least one file to upload.' };
  }

  const formData = new FormData();
  filesList.forEach((file) => formData.append('file', file));

  if (metadata.category && metadata.category !== 'AUTO') {
    formData.append('category', metadata.category);
  }
  if (metadata.folder && String(metadata.folder).trim()) {
    formData.append('folder', String(metadata.folder).trim());
  }
  if (metadata.title && String(metadata.title).trim()) {
    formData.append('title', String(metadata.title).trim());
  }
  if (metadata.description && String(metadata.description).trim()) {
    formData.append('description', String(metadata.description).trim());
  }
  if (metadata.altText && String(metadata.altText).trim()) {
    formData.append('altText', String(metadata.altText).trim());
  }
  if (metadata.eventName && String(metadata.eventName).trim()) {
    formData.append('eventName', String(metadata.eventName).trim());
  }
  if (metadata.eventDate && String(metadata.eventDate).trim()) {
    formData.append('eventDate', String(metadata.eventDate).trim());
  }
  if (metadata.tags && String(metadata.tags).trim()) {
    formData.append('tags', String(metadata.tags).trim());
  }
  if (metadata.isPublished !== undefined) {
    formData.append('isPublished', String(Boolean(metadata.isPublished)));
  }
  if (
    metadata.displayOrder !== undefined &&
    metadata.displayOrder !== '' &&
    Number.isFinite(Number(metadata.displayOrder))
  ) {
    formData.append('displayOrder', String(Math.max(0, Math.floor(Number(metadata.displayOrder)))));
  }

  const headers = {};
  if (adminToken) headers.Authorization = `Bearer ${adminToken}`;

  try {
    const res = await fetchWithTimeout(
      `${API_BASE_URL}/admin/gallery/upload`,
      { method: 'POST', headers, body: formData },
      60000
    );
    const json = await res.json().catch(() => ({}));
    if (res.ok && json?.success !== false) {
      return {
        ok: true,
        status: res.status,
        message: json.message || 'Gallery file(s) uploaded successfully',
        data: json.data ?? null,
        items: Array.isArray(json.items)
          ? json.items
          : Array.isArray(json.data)
            ? json.data
            : json.data
              ? [json.data]
              : [],
        isLive: true,
      };
    }
    return {
      ok: false,
      status: res.status,
      message: json?.message || `Gallery upload failed (${res.status})`,
      isLive: true,
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      message: err.message || 'Unable to upload gallery file(s).',
      isLive: false,
    };
  }
}

function buildGalleryQueryParams({
  category = 'all',
  folder = 'all',
  eventName = '',
  isPublished,
  search = '',
  page = 1,
  limit = 24,
} = {}) {
  const params = new URLSearchParams({
    category: String(category || 'all'),
    folder: String(folder || 'all'),
    page: String(page),
    limit: String(limit),
  });
  if (eventName && String(eventName).trim()) params.set('eventName', String(eventName).trim());
  if (isPublished !== undefined && isPublished !== 'all') {
    params.set('isPublished', String(isPublished));
  }
  if (search && String(search).trim()) params.set('search', String(search).trim());
  return params.toString();
}

export async function getAdminGalleryItems(filters = {}, adminToken) {
  const qs = buildGalleryQueryParams(filters);
  const headers = {};
  if (adminToken) headers.Authorization = `Bearer ${adminToken}`;

  try {
    const res = await fetchWithTimeout(
      `${API_BASE_URL}/admin/gallery?${qs}`,
      { method: 'GET', headers },
      15000
    );
    const json = await res.json().catch(() => ({}));
    if (res.ok && json?.success !== false) {
      const rows = Array.isArray(json.data) ? json.data : Array.isArray(json.items) ? json.items : [];
      return {
        ok: true,
        status: res.status,
        data: rows,
        pagination: json.pagination || {
          total: rows.length,
          returned: rows.length,
          page: filters.page || 1,
          limit: filters.limit || 24,
          totalPages: 1,
        },
        isLive: true,
      };
    }
    return {
      ok: false,
      status: res.status,
      message: json?.message || `Failed to load gallery (${res.status})`,
      data: [],
      isLive: true,
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      message: err.message || 'Unable to reach gallery endpoint.',
      data: [],
      isLive: false,
    };
  }
}

export async function getPublicGalleryItems(filters = {}, authToken = '') {
  if (authToken) {
    return getAdminGalleryItems(filters, authToken);
  }
  const qs = buildGalleryQueryParams(filters);
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/home/gallery?${qs}`, { method: 'GET' }, 12000);
    const json = await res.json().catch(() => ({}));
    if (res.ok && json?.success !== false) {
      const rows = Array.isArray(json.data)
        ? json.data
        : Array.isArray(json.items)
          ? json.items
          : [];
      return {
        ok: true,
        status: res.status,
        categories: Array.isArray(json.categories) ? json.categories : [],
        data: rows,
        pagination: json.pagination || {
          total: rows.length,
          returned: rows.length,
          page: filters.page || 1,
          limit: filters.limit || 24,
          totalPages: 1,
        },
        isLive: true,
      };
    }
    return {
      ok: false,
      status: res.status,
      message: json?.message || `Unable to load gallery (${res.status})`,
      data: [],
      isLive: true,
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      message: err.message || 'Gallery items are currently unavailable.',
      data: [],
      isLive: false,
    };
  }
}

export async function getAdminGalleryItemById(id, adminToken = '') {
  const headers = {};
  if (adminToken) headers.Authorization = `Bearer ${adminToken}`;
  const url = adminToken
    ? `${API_BASE_URL}/admin/gallery/${encodeURIComponent(id)}`
    : `${API_BASE_URL}/home/gallery/${encodeURIComponent(id)}`;

  try {
    const res = await fetchWithTimeout(url, { method: 'GET', headers }, 12000);
    const json = await res.json().catch(() => ({}));
    if (res.ok && json?.success !== false && json?.data) {
      return { ok: true, status: res.status, data: json.data, isLive: true };
    }
    return {
      ok: false,
      status: res.status,
      message: json?.message || `Failed to load gallery item (${res.status})`,
      isLive: true,
    };
  } catch (err) {
    return { ok: false, status: 0, message: err.message, isLive: false };
  }
}

export async function updateAdminGalleryItem(id, payload, adminToken) {
  return adminRequestJson(
    `/admin/gallery/${encodeURIComponent(id)}`,
    { method: 'PATCH', body: payload, token: adminToken }
  );
}

export async function deleteAdminGalleryItem(id, adminToken) {
  return adminRequestJson(
    `/admin/gallery/${encodeURIComponent(id)}`,
    { method: 'DELETE', token: adminToken }
  );
}

export async function getAdminGallerySummary(adminToken) {
  return adminRequestJson('/admin/gallery/summary', { method: 'GET', token: adminToken });
}
