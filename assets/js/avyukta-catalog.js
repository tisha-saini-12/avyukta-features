/* =========================================================================
   AVYUKTA SHARED PRODUCT & FEATURE CATALOG
   Single source of truth shared between the 6-card Services section and
   service-details.html (all 111 Dialer 25.6 features + Services 2-6).
   ========================================================================= */

(function (global) {
  'use strict';

  var dialerFeatures = [
    // 1. Outbound Dialing (9)
    { sno: 1, Feature: 'Manual Outbound Dialer', Access: 'Agent', Status: 'Included by Default', Group: 'Outbound Dialing' },
    { sno: 2, Feature: 'Preview Outbound Dialer', Access: 'Agent', Status: 'Included by Default', Group: 'Outbound Dialing' },
    { sno: 3, Feature: 'Progressive Outbound Dialer', Access: 'Agent', Status: 'Included by Default', Group: 'Outbound Dialing' },
    { sno: 4, Feature: 'Predictive Outbound Dialer', Access: 'Agent', Status: 'Included by Default', Group: 'Outbound Dialing' },
    { sno: 23, Feature: 'Inbound, Outbound and Blended call handling', Access: 'Agent', Status: 'Included by Default', Group: 'Outbound Dialing' },
    { sno: 32, Feature: 'Blended Login and Agent CRM update', Access: 'Agent', Status: 'Included by Default', Group: 'Outbound Dialing' },
    { sno: 34, Feature: 'Fastest Finger First (Ringdown)', Access: 'Agent', Status: 'Included by Default', Group: 'Outbound Dialing' },
    { sno: 55, Feature: 'Forced Call Handling', Access: 'Admin', Status: 'Included by Default', Group: 'Outbound Dialing' },
    { sno: 59, Feature: 'Predictive Dialing Ratios Tuning', Access: 'Admin', Status: 'Included by Default', Group: 'Outbound Dialing' },

    // 2. Inbound ACD & IVR (14)
    { sno: 5, Feature: 'Inbound ACD', Access: 'Agent', Status: 'Included by Default', Group: 'Inbound ACD & IVR' },
    { sno: 6, Feature: 'Single Tree IVRS', Access: 'Agent', Status: 'Included by Default', Group: 'Inbound ACD & IVR' },
    { sno: 29, Feature: 'Park Caller with Custom Music', Access: 'Both', Status: 'Included by Default', Group: 'Inbound ACD & IVR' },
    { sno: 40, Feature: 'Custom Music On Hold per Campaign', Access: 'Admin', Status: 'Included by Default', Group: 'Inbound ACD & IVR' },
    { sno: 48, Feature: 'Skill Based Routing', Access: 'Admin', Status: 'Included by Default', Group: 'Inbound ACD & IVR' },
    { sno: 51, Feature: 'Multi-Level IVR (Complex Trees)', Access: 'Admin', Status: 'Included by Default', Group: 'Inbound ACD & IVR' },
    { sno: 62, Feature: 'Multi-lingual Voice Prompts', Access: 'Admin', Status: 'Included by Default', Group: 'Inbound ACD & IVR' },
    { sno: 65, Feature: 'Visual IVR Designer Tool', Access: 'Admin', Status: 'Included by Default', Group: 'Inbound ACD & IVR' },
    { sno: 82, Feature: 'Priority Queue Handling', Access: 'Admin', Status: 'Included by Default', Group: 'Inbound ACD & IVR' },
    { sno: 84, Feature: 'Sticky Agent (Agent Ownership)', Access: 'Admin', Status: 'Included by Default', Group: 'Inbound ACD & IVR' },
    { sno: 86, Feature: 'Custom Ring-back Tones', Access: 'Admin', Status: 'Included by Default', Group: 'Inbound ACD & IVR' },
    { sno: 89, Feature: 'Advanced Call Parking Options', Access: 'Admin', Status: 'Included by Default', Group: 'Inbound ACD & IVR' },
    { sno: 99, Feature: 'Incoming Call Wait Time Announcement', Access: 'Both', Status: 'Paid', Group: 'Inbound ACD & IVR' },
    { sno: 100, Feature: 'Repeated Periodic Avg. Wait Info', Access: 'Both', Status: 'Paid', Group: 'Inbound ACD & IVR' },

    // 3. AI & Smart Voice (5)
    { sno: 11, Feature: 'Basic Call transcription', Access: 'Admin', Status: 'Paid', Group: 'AI & Smart Voice' },
    { sno: 13, Feature: 'AI AMD filteration (upto 95% accuracy)', Access: 'Agent', Status: 'Paid', Group: 'AI & Smart Voice' },
    { sno: 14, Feature: 'AI Dead Air filteration (upto 95% accuracy)', Access: 'Admin', Status: 'Paid', Group: 'AI & Smart Voice' },
    { sno: 37, Feature: 'Answering Machine Detection (AMD)', Access: 'Admin', Status: 'Included by Default', Group: 'AI & Smart Voice', Detail: 'Standard hardware/software AMD engine.' },
    { sno: 105, Feature: 'SoundBoard / Avatar Related', Access: 'Agent', Status: 'Paid', Group: 'AI & Smart Voice' },

    // 4. Supervision & Coaching (9)
    { sno: 15, Feature: 'Conference/Flashback/Transfer/TPV/TPC', Access: 'Admin', Status: 'Included by Default', Group: 'Supervision & Coaching' },
    { sno: 16, Feature: 'Barge/Barge in Whisper/Snoop', Access: 'Admin', Status: 'Included by Default', Group: 'Supervision & Coaching', Detail: 'Whisper coaching & silent snoop supervision.' },
    { sno: 33, Feature: 'Start/Stop recording per agent toggle', Access: 'Admin', Status: 'Included by Default', Group: 'Supervision & Coaching' },
    { sno: 41, Feature: 'Live Call Monitoring (Barge/Listen)', Access: 'Admin', Status: 'Included by Default', Group: 'Supervision & Coaching', Detail: 'Real-time supervisor listen & barge intervention.' },
    { sno: 66, Feature: 'Hot Transfer Capabilities', Access: 'Agent', Status: 'Included by Default', Group: 'Supervision & Coaching' },
    { sno: 68, Feature: 'Internal Call Transfer (Agent to Agent)', Access: 'Agent', Status: 'Included by Default', Group: 'Supervision & Coaching' },
    { sno: 76, Feature: 'Call Hold & Resume Interface', Access: 'Agent', Status: 'Included by Default', Group: 'Supervision & Coaching' },
    { sno: 77, Feature: 'Live Call Barge-In (Coach Mode)', Access: 'Admin', Status: 'Included by Default', Group: 'Supervision & Coaching', Detail: 'Interactive live coach mode on active calls.' },
    { sno: 103, Feature: 'Conference Bridge (ACS)', Access: 'Agent', Status: 'Paid', Group: 'Supervision & Coaching' },

    // 5. Security, DND & HA Infra (17)
    { sno: 7, Feature: 'Scalability (wrt single/multiple server capabilities)', Access: 'Admin', Status: 'Included by Default', Group: 'Security, DND & HA Infra' },
    { sno: 8, Feature: 'Agent IP authentication by self (agent)', Access: 'Agent', Status: 'Included by Default', Group: 'Security, DND & HA Infra' },
    { sno: 9, Feature: 'Agents IP authentication by admin', Access: 'Admin', Status: 'Included by Default', Group: 'Security, DND & HA Infra' },
    { sno: 27, Feature: 'Full DND / DNC / USA/UK Compliance', Access: 'Admin', Status: 'Included by Default', Group: 'Security, DND & HA Infra' },
    { sno: 30, Feature: 'Set Outbound CallerID per Campaign', Access: 'Admin', Status: 'Included by Default', Group: 'Security, DND & HA Infra' },
    { sno: 38, Feature: 'Dial out of state/city during specific times', Access: 'Admin', Status: 'Included by Default', Group: 'Security, DND & HA Infra' },
    { sno: 63, Feature: 'Campaign Wise Time-Zone Locking', Access: 'Admin', Status: 'Included by Default', Group: 'Security, DND & HA Infra' },
    { sno: 70, Feature: 'System Load Balancing', Access: 'Admin', Status: 'Included by Default', Group: 'Security, DND & HA Infra' },
    { sno: 71, Feature: 'SSL Security for Web Interface', Access: 'Admin', Status: 'Included by Default', Group: 'Security, DND & HA Infra' },
    { sno: 87, Feature: 'Agent Extension Management', Access: 'Admin', Status: 'Included by Default', Group: 'Security, DND & HA Infra' },
    { sno: 88, Feature: 'IP Address Filtering & White-listing', Access: 'Admin', Status: 'Included by Default', Group: 'Security, DND & HA Infra' },
    { sno: 90, Feature: 'Campaign Overlap Protection', Access: 'Admin', Status: 'Included by Default', Group: 'Security, DND & HA Infra' },
    { sno: 95, Feature: 'Clustered / Load Balancing Dialer', Access: 'Admin', Status: 'Paid', Group: 'Security, DND & HA Infra' },
    { sno: 96, Feature: 'HA Server / Heart Beat Setup', Access: 'Admin', Status: 'Paid', Group: 'Security, DND & HA Infra' },
    { sno: 97, Feature: 'Multi-tenant Room System', Access: 'Admin', Status: 'Paid', Group: 'Security, DND & HA Infra' },
    { sno: 98, Feature: 'PRI / Stack Overflow Settings', Access: 'Admin', Status: 'Paid', Group: 'Security, DND & HA Infra' },
    { sno: 101, Feature: 'Work from Home Hosted Architecture', Access: 'Both', Status: 'Paid', Group: 'Security, DND & HA Infra' },

    // 6. Leads, Dispositions & Scripts (23)
    { sno: 10, Feature: 'Bulk DID Management (Active or Deactivate and DID usage)', Access: 'Admin', Status: 'Included by Default', Group: 'Leads, Dispositions & Scripts' },
    { sno: 17, Feature: 'Custom Disposition (Both Cyclic and Non-Cyclic)', Access: 'Admin', Status: 'Paid', Group: 'Leads, Dispositions & Scripts' },
    { sno: 24, Feature: 'Scheduled Call-backs (with calendar scheduling)', Access: 'Agent', Status: 'Included by Default', Group: 'Leads, Dispositions & Scripts' },
    { sno: 25, Feature: 'Same Agent-Only Call Back scheduling', Access: 'Agent', Status: 'Included by Default', Group: 'Leads, Dispositions & Scripts' },
    { sno: 28, Feature: 'Web Form Integration / Questionnaire', Access: 'Agent', Status: 'Included by Default', Group: 'Leads, Dispositions & Scripts', Detail: 'Built-in agent web form usage.' },
    { sno: 31, Feature: 'Take Inbound calls with CallerID gathering', Access: 'Both', Status: 'Included by Default', Group: 'Leads, Dispositions & Scripts' },
    { sno: 35, Feature: 'Definable Agent Wrap-up-time', Access: 'Admin', Status: 'Included by Default', Group: 'Leads, Dispositions & Scripts' },
    { sno: 36, Feature: 'Recycling specified status calls', Access: 'Admin', Status: 'Included by Default', Group: 'Leads, Dispositions & Scripts' },
    { sno: 39, Feature: 'Inbound / Outbound Lead Search', Access: 'Both', Status: 'Included by Default', Group: 'Leads, Dispositions & Scripts' },
    { sno: 45, Feature: 'Bulk Lead Uploading (.csv/.xls)', Access: 'Admin', Status: 'Included by Default', Group: 'Leads, Dispositions & Scripts' },
    { sno: 46, Feature: 'List Shuffling & Management', Access: 'Admin', Status: 'Included by Default', Group: 'Leads, Dispositions & Scripts' },
    { sno: 49, Feature: 'DID / Toll Free Number Support', Access: 'Admin', Status: 'Included by Default', Group: 'Leads, Dispositions & Scripts' },
    { sno: 56, Feature: 'Auto-Disposal on Dropped Calls', Access: 'Admin', Status: 'Included by Default', Group: 'Leads, Dispositions & Scripts' },
    { sno: 57, Feature: 'Advanced Lead Filtering & Deduping', Access: 'Admin', Status: 'Included by Default', Group: 'Leads, Dispositions & Scripts' },
    { sno: 60, Feature: 'Automated Lead Recycling Engine', Access: 'Admin', Status: 'Included by Default', Group: 'Leads, Dispositions & Scripts' },
    { sno: 67, Feature: 'Customized Call Wrap-up Forms', Access: 'Agent', Status: 'Included by Default', Group: 'Leads, Dispositions & Scripts' },
    { sno: 74, Feature: 'Global Lead Searching', Access: 'Both', Status: 'Included by Default', Group: 'Leads, Dispositions & Scripts' },
    { sno: 75, Feature: 'Custom Script Builder (Rich Text)', Access: 'Admin', Status: 'Included by Default', Group: 'Leads, Dispositions & Scripts' },
    { sno: 79, Feature: 'Automated List Activation', Access: 'Admin', Status: 'Included by Default', Group: 'Leads, Dispositions & Scripts' },
    { sno: 91, Feature: 'Lead Expiry Engine', Access: 'Admin', Status: 'Included by Default', Group: 'Leads, Dispositions & Scripts' },
    { sno: 92, Feature: 'Web Form Integration / Questionnaire Creation', Access: 'Agent', Status: 'Paid', Group: 'Leads, Dispositions & Scripts', Detail: 'Custom questionnaire & form builder.' },
    { sno: 93, Feature: 'Custom Survey / Questionnaire form', Access: 'Agent', Status: 'Paid', Group: 'Leads, Dispositions & Scripts' },
    { sno: 94, Feature: 'Sub Dispositions / Sub Sub Dispositions', Access: 'Agent', Status: 'Paid', Group: 'Leads, Dispositions & Scripts' },

    // 7. Reports, Recordings & QA (19)
    { sno: 12, Feature: 'Call Summary report (All-in-one)', Access: 'Admin', Status: 'Included by Default', Group: 'Reports, Recordings & QA' },
    { sno: 20, Feature: 'Real Time Monitoring and Dashboard', Access: 'Admin', Status: 'Included by Default', Group: 'Reports, Recordings & QA' },
    { sno: 21, Feature: 'Integrated call recording with required nomenclature', Access: 'Admin', Status: 'Included by Default', Group: 'Reports, Recordings & QA' },
    { sno: 22, Feature: 'Upto 10 Comprehensive Default Reports', Access: 'Admin', Status: 'Included by Default', Group: 'Reports, Recordings & QA' },
    { sno: 26, Feature: 'Voicemail boxes and VM to Email', Access: 'Both', Status: 'Included by Default', Group: 'Reports, Recordings & QA' },
    { sno: 47, Feature: 'Automated FTP/Email Reporting', Access: 'Admin', Status: 'Included by Default', Group: 'Reports, Recordings & QA' },
    { sno: 50, Feature: 'Call Recording Archive & FTP Push', Access: 'Admin', Status: 'Included by Default', Group: 'Reports, Recordings & QA' },
    { sno: 52, Feature: 'Agent Performance Heatmaps', Access: 'Admin', Status: 'Included by Default', Group: 'Reports, Recordings & QA' },
    { sno: 53, Feature: 'Wallboard / Real-time LCD Dashboard', Access: 'Admin', Status: 'Included by Default', Group: 'Reports, Recordings & QA' },
    { sno: 54, Feature: 'Custom Agent Status (Pause Codes)', Access: 'Admin', Status: 'Included by Default', Group: 'Reports, Recordings & QA' },
    { sno: 64, Feature: 'Agent Performance KPIs Export', Access: 'Admin', Status: 'Included by Default', Group: 'Reports, Recordings & QA' },
    { sno: 69, Feature: 'Agent Break/Logout Audit Log', Access: 'Admin', Status: 'Included by Default', Group: 'Reports, Recordings & QA' },
    { sno: 72, Feature: 'Agent Productivity Scorecard', Access: 'Admin', Status: 'Included by Default', Group: 'Reports, Recordings & QA' },
    { sno: 78, Feature: 'Customizable Dashboard Widgets', Access: 'Admin', Status: 'Included by Default', Group: 'Reports, Recordings & QA' },
    { sno: 80, Feature: 'Agent Login/Logout History', Access: 'Admin', Status: 'Included by Default', Group: 'Reports, Recordings & QA' },
    { sno: 81, Feature: 'Campaign Wise Recording Policies', Access: 'Admin', Status: 'Included by Default', Group: 'Reports, Recordings & QA' },
    { sno: 85, Feature: 'Global Search for Recordings', Access: 'Admin', Status: 'Included by Default', Group: 'Reports, Recordings & QA' },
    { sno: 104, Feature: 'Graphical Pie/Bar Graph Reports', Access: 'Admin', Status: 'Paid', Group: 'Reports, Recordings & QA' },
    { sno: 108, Feature: 'Agent Screen Shot / Snapshot', Access: 'Admin', Status: 'Paid', Group: 'Reports, Recordings & QA' },

    // 8. CRM, Omnichannel & Mobile (15)
    { sno: 18, Feature: 'Default Agent/Admin CRM/MIS/Pop Up/DND/URL Pass', Access: 'Both', Status: 'Paid', Group: 'CRM, Omnichannel & Mobile' },
    { sno: 19, Feature: 'Admin,Agent and IT Training', Access: 'Both', Status: 'Paid', Group: 'CRM, Omnichannel & Mobile' },
    { sno: 42, Feature: 'Agent API / URL Push on Call', Access: 'Admin', Status: 'Included by Default', Group: 'CRM, Omnichannel & Mobile' },
    { sno: 43, Feature: 'External Web CRM Integration', Access: 'Admin', Status: 'Paid', Group: 'CRM, Omnichannel & Mobile' },
    { sno: 44, Feature: 'Remote Agent Support (WebRTC)', Access: 'Agent', Status: 'Included by Default', Group: 'CRM, Omnichannel & Mobile' },
    { sno: 58, Feature: 'Real-time Agent Chat Interface', Access: 'Agent', Status: 'Included by Default', Group: 'CRM, Omnichannel & Mobile', Detail: 'Built-in live agent chat interface.' },
    { sno: 61, Feature: 'Missed Call Alerting (Email/SMS)', Access: 'Admin', Status: 'Paid', Group: 'CRM, Omnichannel & Mobile' },
    { sno: 73, Feature: 'CRM Data Mapping Interface', Access: 'Admin', Status: 'Included by Default', Group: 'CRM, Omnichannel & Mobile' },
    { sno: 83, Feature: 'Web-Hook Integration on Events', Access: 'Admin', Status: 'Included by Default', Group: 'CRM, Omnichannel & Mobile' },
    { sno: 102, Feature: 'MIS / Payment CRM Integration', Access: 'Admin', Status: 'Paid', Group: 'CRM, Omnichannel & Mobile' },
    { sno: 106, Feature: 'Email Integration with Disposition', Access: 'Both', Status: 'Paid', Group: 'CRM, Omnichannel & Mobile' },
    { sno: 107, Feature: 'Whatsapp Web Integration', Access: 'Agent', Status: 'Paid', Group: 'CRM, Omnichannel & Mobile' },
    { sno: 109, Feature: 'Agent-Agent Chat Tool', Access: 'Both', Status: 'Paid', Group: 'CRM, Omnichannel & Mobile', Detail: 'Advanced peer-to-peer team chat tool.' },
    { sno: 110, Feature: 'Responsive Multidevice Login', Access: 'Both', Status: 'Paid', Group: 'CRM, Omnichannel & Mobile' },
    { sno: 111, Feature: 'Android/IoS App', Access: 'Agent', Status: 'Paid', Group: 'CRM, Omnichannel & Mobile' }
  ];

  var AVY_SUITE_GROUPS = {
    ai: [
      { key: 'ai', label: '24×7 AI Caller & Voice Bot' },
      { key: 'ai-hire', label: 'Avyukta AI Hire' },
      { key: 'ai-hrms', label: 'AI Camera HRMS' },
      { key: 'ai-blitz', label: 'AI Blitz Lead Gen' },
      { key: 'ai-social', label: 'Avyukta AI Social' },
      { key: 'ai-bpa', label: 'AI Process Automation (BPA)' },
      { key: 'ai-amd', label: 'AI AMD & Dead-Air' }
    ],
    crm: [
      { key: 'crm', label: 'E-Call URM & Sales CRM' },
      { key: 'waba', label: 'Meta WABA (WhatsApp)' },
      { key: 'ai-lms', label: 'AI LMS & Payroll' },
      { key: 'hrms-task', label: 'HRMS & Staff Task CRM' },
      { key: 'accounts-billing', label: 'Accounts & GST Billing' },
      { key: 'helpdesk', label: 'Ticketing & Helpdesk' },
      { key: 'crm-connectors', label: 'Zoho / Salesforce / vTiger' },
      { key: 'truecaller', label: 'Truecaller Verified' }
    ],
    obd: [
      { key: 'obd', label: 'Voice Broadcasting (OBD)' },
      { key: 'acd-ivr', label: 'Inbound ACD & IVR' },
      { key: 'cloud-numbers', label: 'Virtual & Toll-Free DIDs' }
    ],
    voip: [
      { key: 'voip', label: 'Global & India VoIP / SIP' },
      { key: 'dubai', label: 'Dubai & MENA Suite' },
      { key: 'gateways', label: 'GSM / PRI Gateways & PBX' }
    ],
    deploy: [
      { key: 'deploy', label: 'Cloud, On-Prem & WFH Plans' },
      { key: 'command-911', label: '2026 AI Command & 911 CAD' }
    ]
  };

  var AVY_SERVICE_CATALOG = {
    dialer: {
      key: 'dialer',
      parentSuite: 'dialer',
      shortTitle: 'Dialer 25.6',
      icon: 'fa-phone-volume',
      badge: '111 Features',
      kicker: 'Service 1 of 6 • Avyukta Dialer 25.6',
      title: 'Avyukta Predictive & Omnichannel Dialer 25.6',
      summary: 'Turnkey inbound, outbound and blended call center software featuring Manual, Preview, Progressive and Predictive dialing, Inbound ACD, Whisper/Barge/Snoop coaching, WebRTC softphone, real-time dashboards and full DND compliance.',
      specs: ['111 Official Features', '83 Included by Default', '28 Paid Add-ons', 'Cloud / On-Premise / WFH'],
      waText: 'Hi Avyukta Bot, I explored Avyukta Dialer 25.6 (111 features). Please share demo & pricing.'
    },
    ai: {
      key: 'ai',
      parentSuite: 'ai',
      shortTitle: 'AI Suite',
      icon: 'fa-robot',
      badge: 'Voice AI',
      kicker: 'AI Suite • 24×7 Multilingual Voice Bot',
      title: 'Avyukta 24×7 AI Caller & Conversational Voice Bot',
      summary: 'Human-like inbound and outbound AI voice agents fluent in Hindi, English & 40+ languages — qualifying prospects, answering FAQs, booking appointments, and transferring live calls to agents with full transcripts.',
      specs: ['40+ Languages Voice AI', 'Inbound & Outbound Calls', 'Live Agent Handoff', 'Sentiment & Transcript Sync'],
      waText: 'Hi Avyukta Bot, I want demo & pricing for 24x7 AI Caller & Voice Bot.',
      features: [
        { Feature: '24×7 Multilingual AI Voice Agents', Detail: 'Converse naturally in Hindi, English, Hinglish & 40+ global/regional languages round the clock.', Access: 'Both', Status: 'Voice AI' },
        { Feature: 'Inbound Reception & FAQ Resolution', Detail: 'Answer customer queries, check order/ticket status & book appointments without wait queues.', Access: 'Both', Status: 'Voice AI' },
        { Feature: 'Outbound AI Qualification Campaigns', Detail: 'Dial thousands of leads simultaneously to verify intent before routing warm prospects to closers.', Access: 'Admin', Status: 'Voice AI' },
        { Feature: 'No-Code Visual Voice Flow Builder', Detail: 'Design branching conversational scripts, objection handlers, and fallback prompts visually.', Access: 'Admin', Status: 'Included in Suite' },
        { Feature: 'Instant Live Human Agent Handoff', Detail: 'Seamlessly warm-transfer complex conversations with full AI summary to floor agents.', Access: 'Both', Status: 'Voice AI' },
        { Feature: 'Sentiment & Intent Call Scoring', Detail: 'Automatically detect caller mood, urgency & purchase intent across every AI call.', Access: 'Admin', Status: 'Analytics' },
        { Feature: 'Automated Call Transcripts & CRM Sync', Detail: 'Push structured call summaries, outcomes & recordings straight to E-Call URM or external CRMs.', Access: 'Admin', Status: 'API Sync' }
      ]
    },
    'ai-hire': {
      key: 'ai-hire',
      parentSuite: 'ai',
      shortTitle: 'AI Hire',
      icon: 'fa-user-check',
      badge: 'AI Recruitment',
      kicker: 'Dedicated Product • Avyukta AI Hire',
      title: 'Avyukta AI Hire — Autonomous Stage-1 Recruitment',
      summary: 'Screen up to 1,000 applicants in under an hour. Automate JD creation, resume filtering, 24×7 AI video interviews, anti-cheat proctoring, and objective scoring so HR meets only the top 5% candidates.',
      specs: ['1,000+ Resumes / Hour', 'Autonomous AI Video Interviews', 'Anti-Cheat Proctoring', 'Top-5% Candidate Shortlist'],
      waText: 'Hi Avyukta Bot, please share demo & pricing for Avyukta AI Hire recruitment platform.',
      features: [
        { Feature: 'AI Job Description (JD) Builder', Detail: 'Generate role-specific JDs, competency criteria, and structured screening rubrics in seconds.', Access: 'Admin', Status: 'AI Recruitment' },
        { Feature: 'High-Volume Resume Screening (1,000+ / hr)', Detail: 'Parse bulk CVs automatically and shortlist applicants against exact skill & experience matches.', Access: 'Admin', Status: 'AI Recruitment' },
        { Feature: 'Autonomous 24×7 AI Video Interviews', Detail: 'Conduct structured first-round video/voice interviews anytime with zero manual calendar friction.', Access: 'Both', Status: 'AI Recruitment' },
        { Feature: 'Anti-Cheat & Tab-Switch Proctoring', Detail: 'Detect multiple faces, background coaching, tab switching & copy-paste anomalies automatically.', Access: 'Admin', Status: 'Proctoring' },
        { Feature: 'Top-5% Candidate Ranking & Scorecards', Detail: 'Deliver bias-free ranked shortlists so hiring managers only interview top-performing talent.', Access: 'Admin', Status: 'Shortlisting' },
        { Feature: 'Voice Fluency & Domain Assessment', Detail: 'Evaluate spoken English/regional clarity, tone confidence & technical answer depth automatically.', Access: 'Admin', Status: 'AI Scoring' },
        { Feature: 'Full Interview Recordings & Transcripts', Detail: 'Review AI-annotated Q&A video clips, question-level ratings & red-flag markers in one place.', Access: 'Admin', Status: 'Audit Log' },
        { Feature: 'ATS & HRMS Onboarding Handoff', Detail: 'Move selected candidates directly into offer workflows and employee dossiers inside HRMS.', Access: 'Admin', Status: 'Included in Suite' }
      ]
    },
    'ai-hrms': {
      key: 'ai-hrms',
      parentSuite: 'ai',
      shortTitle: 'AI Camera HRMS',
      icon: 'fa-video',
      badge: 'Vision AI',
      kicker: 'Dedicated Product • AI Camera HRMS',
      title: 'Avyukta AI Camera HRMS & Floor Occupancy',
      summary: 'Turn existing office CCTV cameras into a zero-touch attendance, anti-proxy biometric, floor occupancy heatmap, and automated PF/ESI payroll tracking system — zero extra hardware punches required.',
      specs: ['Uses Existing CCTV Cameras', 'Zero Proxy / Buddy Punching', 'Live Floor Heatmaps', 'Automated PF/ESI Payroll'],
      waText: 'Hi Avyukta Bot, please share demo & pricing for AI Camera HRMS & floor occupancy.',
      features: [
        { Feature: 'Contactless CCTV Face Attendance', Detail: 'Mark shift-in and shift-out automatically as staff walk past existing IP/CCTV cameras.', Access: 'Both', Status: 'Vision AI' },
        { Feature: 'Anti-Spoof & Proxy Punch Prevention', Detail: 'Eliminate buddy-punching and biometric queues using liveness detection and timestamp audit logs.', Access: 'Admin', Status: 'Security' },
        { Feature: 'Live Floor & Desk Occupancy Heatmaps', Detail: 'Track seat utilization, active floor headcount, and break-area density in real time.', Access: 'Admin', Status: 'Vision Analytics' },
        { Feature: 'Automated Shift, Break & Overtime Logs', Detail: 'Calculate productive hours, late entries, early exits & overtime slabs without manual spreadsheets.', Access: 'Admin', Status: 'HRMS Core' },
        { Feature: 'Existing IP Camera Plug-and-Play', Detail: 'Connect directly to your current RTSP/ONVIF office CCTV feeds with no expensive terminal capex.', Access: 'Admin', Status: 'Zero Hardware' },
        { Feature: 'Real-Time Idle & Absence Alerts', Detail: 'Notify supervisors instantly when key agent desks stay unmanned beyond configured thresholds.', Access: 'Admin', Status: 'Live Alerts' },
        { Feature: 'PF, ESI & Monthly Payroll Sync', Detail: 'Export verified attendance directly into salary sheets, statutory PF/ESI & leave deductions.', Access: 'Admin', Status: 'Payroll Ready' },
        { Feature: 'Multi-Branch Centralized Dashboard', Detail: 'Monitor attendance and occupancy across multiple office floors and remote cities from one login.', Access: 'Admin', Status: 'Enterprise' }
      ]
    },
    'ai-blitz': {
      key: 'ai-blitz',
      parentSuite: 'ai',
      shortTitle: 'AI Blitz',
      icon: 'fa-bolt',
      badge: 'Lead Gen',
      kicker: 'Dedicated Product • AI Blitz Lead Gen',
      title: 'Avyukta AI Blitz — Automated B2B Lead Discovery',
      summary: 'Discover verified business prospects by city, industry, and keyword — clean DND hygiene automatically and push fresh cold-calling lists into your dialer and WhatsApp campaigns in 1 click.',
      specs: ['City & Industry Targeting', 'Verified B2B Contacts', 'Auto DND Hygiene', '1-Click Dialer Push'],
      waText: 'Hi Avyukta Bot, please share details & pricing for AI Blitz B2B Lead Generation.',
      features: [
        { Feature: 'City, Sector & Keyword Prospect Discovery', Detail: 'Extract hyper-targeted B2B prospect lists across Indian & global pin codes in seconds.', Access: 'Admin', Status: 'Lead Platform' },
        { Feature: 'Verified Phone, Email & Decision-Maker Data', Detail: 'Enrich contact records with direct mobile numbers, websites, categories & office locations.', Access: 'Admin', Status: 'Enrichment' },
        { Feature: 'Automated DND & Duplicate Hygiene', Detail: 'Scrub stale or duplicate numbers before lists ever enter active sales agent queues.', Access: 'Admin', Status: 'Compliance' },
        { Feature: '1-Click Predictive Dialer Campaign Push', Detail: 'Stream newly discovered leads straight into Avyukta Dialer lists without CSV downloads.', Access: 'Both', Status: 'Dialer Sync' },
        { Feature: 'Instant Meta WABA Outreach Trigger', Detail: 'Follow up fresh prospects with compliant WhatsApp introduction templates automatically.', Access: 'Both', Status: 'Omnichannel' },
        { Feature: 'Lead Territory & Agent Quota Assignment', Detail: 'Distribute fresh leads fairly across regional sales pods and track connect conversions.', Access: 'Admin', Status: 'Lead Routing' }
      ]
    },
    'ai-social': {
      key: 'ai-social',
      parentSuite: 'ai',
      shortTitle: 'AI Social',
      icon: 'fa-hashtag',
      badge: 'From ₹6,000/mo',
      kicker: 'Stage 6 • AI Social Marketing & Ad Automation',
      title: 'Avyukta AI Social — AI Reels, Creatives & Ad ROI',
      summary: 'Create AI-powered social media reels, posts, and ad creatives across Instagram, Facebook, and Google Ads with instant lead-form capture and unified engagement ROI analytics.',
      specs: ['From ₹6,000 / Month', 'AI Reels & Ad Creatives', 'Meta & Google Ad Sync', 'Zero-Delay Lead Routing'],
      waText: 'Hi Avyukta Bot, please share demo & pricing for Avyukta AI Social marketing suite.',
      features: [
        { Feature: 'AI Reels & Post Creative Engine', Detail: 'Generate brand-aligned promotional reels, carousels, and social visuals in minutes.', Access: 'Admin', Status: 'AI Marketing' },
        { Feature: 'Meta & Google Ad Campaign Sync', Detail: 'Connect Instagram, Facebook & Google Ads straight into your CRM sales pipeline.', Access: 'Admin', Status: 'Ad Sync' },
        { Feature: 'Unified Engagement & ROI Analytics', Detail: 'Measure ad spend vs. qualified leads, calls connected, and closed deals inside one view.', Access: 'Admin', Status: 'Analytics' },
        { Feature: 'Instant Lead Form Webhook Capture', Detail: 'Zero-delay lead routing the second a prospect submits a Facebook/Instagram or web form.', Access: 'Admin', Status: 'Lead Capture' },
        { Feature: 'SMO / SEO Content Calendar Workflows', Detail: 'Schedule recurring posts, multi-channel promotions, and festive campaigns cleanly.', Access: 'Admin', Status: 'Automation' },
        { Feature: 'Auto WhatsApp & Voice Follow-up Hook', Detail: 'Immediately greet new social ad inquiries via Stage 7/8 AI bots without agent delay.', Access: 'Both', Status: 'Omnichannel' }
      ]
    },
    'ai-bpa': {
      key: 'ai-bpa',
      parentSuite: 'ai',
      shortTitle: 'AI BPA Flows',
      icon: 'fa-gears',
      badge: 'From ₹9,000/mo',
      kicker: 'Stage 7 • AI Business Process Automation (BPA)',
      title: 'AI Business Process Automation (BPA) & Multi-Source Capture',
      summary: 'Capture every inbound inquiry from your website, Meta/Google Ads, IndiaMART, WhatsApp, and calls — triggering instant WhatsApp/RCS auto-replies, AI voice qualification, and zero-leakage routing.',
      specs: ['Starting @ ₹9,000 / Month', 'Website · IndiaMART · Meta', 'WhatsApp & RCS Auto-Reply', 'Zero-Leakage Lead Routing'],
      waText: 'Hi Avyukta Bot, I want demo & pricing for AI Business Process Automation (BPA).',
      features: [
        { Feature: 'Multi-Source Lead Capture Hub', Detail: 'Ingest inquiries seamlessly from Website forms, IndiaMART, Meta Ads, Google Ads & calls.', Access: 'Admin', Status: 'Automation' },
        { Feature: 'Instant WhatsApp & RCS Auto-Reply', Detail: 'Send product brochures, pricing PDFs & welcome messages within seconds, 24×7.', Access: 'Both', Status: 'Omnichannel' },
        { Feature: 'Automated AI Voice Qualification Trigger', Detail: 'Trigger Stage 8 AI Caller immediately when high-intent leads arrive to qualify budget & need.', Access: 'Both', Status: 'Voice AI' },
        { Feature: 'Zero-Leakage Smart Round-Robin Routing', Detail: 'Assign hot qualified leads automatically to available closers based on skill or shift.', Access: 'Admin', Status: 'Lead Routing' },
        { Feature: 'Custom ITFY Business Workflow Automation', Detail: 'Automate repetitive follow-ups, escalations, and approval notifications across departments.', Access: 'Admin', Status: 'Custom SLA' },
        { Feature: 'Real-Time Funnel & SLA Leak Monitoring', Detail: 'Catch untouched leads instantly with automated manager escalation alerts.', Access: 'Admin', Status: 'Analytics' }
      ]
    },
    'ai-amd': {
      key: 'ai-amd',
      parentSuite: 'ai',
      shortTitle: 'AI AMD Filter',
      icon: 'fa-wave-square',
      badge: '95% Accuracy',
      kicker: 'Dedicated Module • AI AMD & Dead-Air',
      title: 'AI AMD & Dead-Air Filtration (Up to 95% Accuracy)',
      summary: 'Stop agents from wasting talk-time on voicemails, ringback traps, or silent dead-air calls. Avyukta AI audio classification connects strictly live humans within milliseconds.',
      specs: ['Up to 95% Accuracy', 'Voicemail Filtering', 'Dead-Air Removal', 'Higher Agent Talk-Time'],
      waText: 'Hi Avyukta Bot, I want pricing for AI AMD & Dead-Air Filtration add-on.',
      features: [
        { Feature: 'AI Answering Machine Detection (Up to 95%)', Detail: 'Distinguishes automated carrier voicemails & greetings from real humans almost instantaneously.', Access: 'Agent', Status: 'Paid' },
        { Feature: 'AI Dead-Air Filtration (Up to 95%)', Detail: 'Drops silent connected lines automatically before transferring dead air to agent headsets.', Access: 'Admin', Status: 'Paid' },
        { Feature: 'Sub-Second Human Greeting Detection', Detail: 'Keeps initial "Hello" latency minimal so outbound customer conversations start naturally.', Access: 'Both', Status: 'Low Latency' },
        { Feature: 'Standard Hardware/Software AMD Engine', Detail: 'Baseline answering machine detection included inside Dialer 25.6 out of the box.', Access: 'Admin', Status: 'Included by Default' },
        { Feature: 'Automated Voicemail Drop & Recycling', Detail: 'Tag filtered machine/dead-air attempts with clean dispositions for smart retry scheduling.', Access: 'Admin', Status: 'Dialer Sync' },
        { Feature: 'Real-Time Connect Uplift Metrics', Detail: 'Track live human connect percentages and saved agent minutes per campaign on wallboards.', Access: 'Admin', Status: 'Reporting' }
      ]
    },
    crm: {
      key: 'crm',
      parentSuite: 'crm',
      shortTitle: 'CRM & WABA',
      icon: 'fab fa-whatsapp',
      badge: 'URM CRM',
      kicker: 'CRM Suite • E-Call URM & Sales CRM',
      title: 'Avyukta E-Call URM & 360° Sales CRM',
      summary: 'Manage your complete revenue pipeline in one place — capturing inbound/outbound calls, recordings, AI transcripts, follow-ups, deals, GST quotations, and team KPIs on a single screen.',
      specs: ['360° Lead Timeline', 'Calls + Recordings + Notes', 'Custom Deal Pipelines', 'Single Sign-On (SSO)'],
      waText: 'Hi Avyukta Bot, please share details & pricing for E-Call URM & Sales CRM.',
      features: [
        { Feature: 'Unified 360° Lead & Customer Timeline', Detail: 'View every call, recording, AI summary, email, WhatsApp chat & agent remark on one card.', Access: 'Both', Status: 'URM Suite' },
        { Feature: 'Visual Sales Pipeline & Stage Kanban', Detail: 'Track leads from Inquiry → Demo → Proposal → Won with customizable stage automations.', Access: 'Both', Status: 'URM Suite' },
        { Feature: 'Automatic Screen Pop & Click-to-Call', Detail: 'Instant customer profile popup on incoming calls and 1-click outbound dialing from CRM.', Access: 'Agent', Status: 'CTI Sync' },
        { Feature: 'Scheduled Follow-ups & Callback Alerts', Detail: 'Never miss a hot deal with browser reminders and owner-locked follow-up queues.', Access: 'Agent', Status: 'URM Suite' },
        { Feature: 'Custom Web Forms & Lead Source Attribution', Detail: 'Capture IndiaMART, website, Meta & Google leads with automatic ROI campaign tagging.', Access: 'Admin', Status: 'Lead Capture' },
        { Feature: 'Number Masking & OTP Data Security', Detail: 'Hide raw customer phone numbers from agents and enforce OTP / IP-locked CRM access.', Access: 'Admin', Status: 'Included in Suite' },
        { Feature: 'Agent Productivity & Conversion Dashboards', Detail: 'Monitor call-to-conversion ratios, talk time, pending follow-ups & revenue forecasts live.', Access: 'Admin', Status: 'Analytics' }
      ]
    },
    waba: {
      key: 'waba',
      parentSuite: 'crm',
      shortTitle: 'Meta WABA',
      icon: 'fab fa-whatsapp',
      badge: 'Official API',
      kicker: 'Dedicated Product • Official Meta WABA',
      title: 'Meta Official WhatsApp Business API (WABA)',
      summary: 'Run compliant WhatsApp broadcast campaigns, no-code interactive chatbots, multi-agent shared team inbox, and instant Facebook/Instagram ad lead auto-replies integrated directly with your CRM.',
      specs: ['Official Meta API', 'Green-Tick Eligible', 'Multi-Agent Team Inbox', 'FB / IG Ad Instant Sync'],
      waText: 'Hi Avyukta Bot, I want Meta Official WhatsApp Business API (WABA) pricing & setup.',
      features: [
        { Feature: 'Official Meta Cloud API & Green-Tick Assist', Detail: 'Verified business sender profile with high delivery rates and template approval workflow.', Access: 'Admin', Status: 'Meta WABA' },
        { Feature: 'Template Broadcasts & Rich Media Flows', Detail: 'Send approved PDFs, catalogs, product images & dynamic variables to segmented customer lists.', Access: 'Admin', Status: 'Meta WABA' },
        { Feature: 'Multi-Agent Live Shared Team Inbox', Detail: 'Assign chats across support/sales agents on one official business WhatsApp number.', Access: 'Both', Status: 'Team Inbox' },
        { Feature: 'No-Code Interactive Reply Chatbots', Detail: 'Capture customer details, qualify leads & answer FAQs 24×7 with button/list menus.', Access: 'Both', Status: 'Automation' },
        { Feature: 'Instant Facebook & Instagram Ad Lead Sync', Detail: 'Trigger WhatsApp welcome flows within 3 seconds whenever a prospect submits a Meta Lead Ad.', Access: 'Admin', Status: 'Ad Integration' },
        { Feature: 'Click-to-WhatsApp Webhook & CRM Logging', Detail: 'Log every chat thread directly inside E-Call URM CRM lead histories automatically.', Access: 'Both', Status: 'CRM Sync' },
        { Feature: 'Automated Opt-In & Block-Safe Rate Control', Detail: 'Respect opt-out preferences cleanly to protect your WABA quality rating tier.', Access: 'Admin', Status: 'Compliance' }
      ]
    },
    'ai-lms': {
      key: 'ai-lms',
      parentSuite: 'crm',
      shortTitle: 'AI LMS & Payroll',
      icon: 'fa-graduation-cap',
      badge: 'Stage 2',
      kicker: 'Stage 2 • Onboarding, Training & Payroll',
      title: 'Avyukta AI LMS, Employee Dossier & Payroll',
      summary: 'Train newly hired staff using interactive AI learning modules and manage employee documents, offer letters, PF/ESI statutory compliances, and monthly salary generation under one SSO login.',
      specs: ['AI LMS SOP Training', 'Digital Employee Dossier', 'Automated Monthly Payroll', 'PF / ESI Statutory Compliance'],
      waText: 'Hi Avyukta Bot, please share details for Avyukta AI LMS & Payroll Suite.',
      features: [
        { Feature: 'AI Learning Management System (LMS)', Detail: 'Deliver interactive SOP training modules, video lessons & assessments for faster onboarding.', Access: 'Both', Status: 'Included in Suite' },
        { Feature: 'Digital Employee Dossier & Vault', Detail: 'Store Aadhaar/PAN KYC documents, signed offer letters, and contracts in one secure repository.', Access: 'Admin', Status: 'HRMS Core' },
        { Feature: 'Automated Monthly Salary & Payslips', Detail: 'Generate salary sheets automatically from attendance logs, overtime, and deduction rules.', Access: 'Admin', Status: 'Payroll Ready' },
        { Feature: 'PF, ESI & Statutory Compliance Reports', Detail: 'Built-in statutory PF/ESI deductions, tax calculations, and exportable compliance statements.', Access: 'Admin', Status: 'Compliance' },
        { Feature: 'Role-Based Quiz & Script Certification', Detail: 'Certify new call center agents on pitch scripts before activating live outbound campaigns.', Access: 'Both', Status: 'Training QA' },
        { Feature: 'Single Sign-On (SSO) Employee Portal', Detail: 'Staff access training courses, payslips, leave requests, and CRM tools with one credential.', Access: 'Both', Status: 'Included in Suite' }
      ]
    },
    'hrms-task': {
      key: 'hrms-task',
      parentSuite: 'crm',
      shortTitle: 'HRMS & Task CRM',
      icon: 'fa-list-check',
      badge: 'From ₹200/seat',
      kicker: 'Stage 3 • Workforce, Tasks & Field GPS',
      title: 'HRMS & Staff Task CRM (Shifts, EOD & Field GPS)',
      summary: 'Assign daily tasks with deadlines, monitor team occupancy and idle time, approve shifts and leaves, and track outdoor field sales teams via mobile GPS and call logs.',
      specs: ['Starting @ ₹200 / Seat / Mo', 'Waived for 15+ Dialer Seats', 'Field Team GPS & Mobile Logs', 'SOP, EOD & KRA Dashboards'],
      waText: 'Hi Avyukta Bot, I want demo & pricing for HRMS & Staff Task CRM (with Field GPS).',
      features: [
        { Feature: 'Task Assignment & Deadline Tracking', Detail: 'Assign daily tasks with priority tags, reminders, and automatic manager sign-off tracking.', Access: 'Both', Status: 'URM Suite' },
        { Feature: 'Live Shift, Leave & Roster Control', Detail: 'Approve leave balances, weekly rosters, and shift swaps cleanly from web or mobile.', Access: 'Both', Status: 'HRMS Core' },
        { Feature: 'Field Team GPS & Mobile App Call Logs', Detail: 'Track outdoor executives with live GPS trails, client check-ins, and SIM call recordings.', Access: 'Both', Status: 'Field Ops' },
        { Feature: 'SOP, EOD & KRA Performance Dashboards', Detail: 'Automate end-of-day (EOD) summaries and measure employee KRA goal achievement.', Access: 'Admin', Status: 'Analytics' },
        { Feature: 'Employee Occupancy & Idle-Time Scoring', Detail: 'Identify bottlenecks and measure active productive hours across remote and office staff.', Access: 'Admin', Status: 'Productivity' },
        { Feature: 'Waived for 15+ Avyukta Dialer Seats', Detail: 'Starts @ ₹200/seat/month standalone or bundled seamlessly with Dialer 25.6 enterprise packs.', Access: 'Admin', Status: 'Commercial Plan' }
      ]
    },
    'accounts-billing': {
      key: 'accounts-billing',
      parentSuite: 'crm',
      shortTitle: 'Accounts & GST',
      icon: 'fa-file-invoice-dollar',
      badge: 'Stage 14',
      kicker: 'Stage 14 • Quotes, GST Invoices & Ledgers',
      title: 'Accounts, GST Proforma Billing & Inventory CRM',
      summary: 'Generate branded commercial proposals and GST Proforma Invoices in 1 click, track customer payments, receipts, Statements of Account (SoA), vendors, inventory, and reseller payouts.',
      specs: ['1-Click GST Proposals', 'Payments & Receipts', 'Customer SoA Ledgers', 'Vendors, Inventory & Resellers'],
      waText: 'Hi Avyukta Bot, please share details on Accounts, GST Billing & SoA CRM.',
      features: [
        { Feature: '1-Click Proposal & Proforma Invoice Builder', Detail: 'Create branded PDF quotations and GST proforma invoices straight from CRM deal cards.', Access: 'Admin', Status: 'Included in Suite' },
        { Feature: 'Customer Payments, Receipts & SoA Ledgers', Detail: 'Track receivables, partial payments, credit notes & automated payment due reminders.', Access: 'Admin', Status: 'Accounts' },
        { Feature: 'Vendor Bills & Hardware Inventory Stock', Detail: 'Manage telecom device stock, serial numbers, purchase orders, and vendor payables.', Access: 'Admin', Status: 'Inventory' },
        { Feature: 'Channel Partner & Reseller Accounting', Detail: 'Calculate multi-tier partner commissions, payouts, and branch billing statements automatically.', Access: 'Admin', Status: 'Reseller Ops' },
        { Feature: 'Automated Renewal & Subscription Alerts', Detail: 'Notify accounts and account managers ahead of recurring SaaS/telecom seat renewals.', Access: 'Admin', Status: 'Billing Flow' },
        { Feature: 'Audit-Ready Financial Exports', Detail: 'Download clean GST summaries and ledger sheets ready for CA reconciliation.', Access: 'Admin', Status: 'Compliance' }
      ]
    },
    'crm-connectors': {
      key: 'crm-connectors',
      parentSuite: 'crm',
      shortTitle: 'CRM Sync',
      icon: 'fa-plug',
      badge: 'Integrations',
      kicker: 'Dedicated Module • External CRM Connectors',
      title: 'Zoho, Salesforce, SugarCRM, vTiger & Google Sync',
      summary: 'Embed Avyukta click-to-call, incoming CTI screen-pops, call disposition logging, and recording links directly inside your existing enterprise CRM without switching tabs.',
      specs: ['Zoho & Salesforce', 'SugarCRM & vTiger', 'REST APIs & Webhooks', 'Google Sheets & Calendar'],
      waText: 'Hi Avyukta Bot, I need CTI integration with Zoho / Salesforce / custom CRM.',
      features: [
        { Feature: 'Zoho CRM Embedded Telephony Bar', Detail: 'Click-to-dial, instant incoming caller screen-pops & automatic call activity logs in Zoho.', Access: 'Both', Status: 'CRM Connector' },
        { Feature: 'Salesforce Lightning CTI & Call Logging', Detail: 'Sync call recordings, wrap-up dispositions & callback tasks into Salesforce objects.', Access: 'Both', Status: 'CRM Connector' },
        { Feature: 'SugarCRM & vTiger Native Plugins', Detail: 'Lightweight agent bar inside SugarCRM and vTiger with lead auto-create for unknown callers.', Access: 'Both', Status: 'CRM Connector' },
        { Feature: 'Bi-Directional REST APIs & Event Webhooks', Detail: 'Push real-time call-start, ring, answer & hangup payloads into any custom ERP or backend.', Access: 'Admin', Status: 'Developer API' },
        { Feature: 'Google Forms, Sheets & Calendar Sync', Detail: 'Capture web form inquiries straight to campaigns and schedule callbacks onto Google Calendar.', Access: 'Admin', Status: 'API Sync' },
        { Feature: 'Agent Browser Pop URL Triggers', Detail: 'Launch custom dynamic web URLs passed with CallerID, DID & campaign variables on answer.', Access: 'Both', Status: 'Included in Dialer' }
      ]
    },
    helpdesk: {
      key: 'helpdesk',
      parentSuite: 'crm',
      shortTitle: 'Ticketing & Helpdesk',
      icon: 'fa-headset',
      badge: 'Stage 16',
      kicker: 'Stage 16 • Post-Sales & SLA Support',
      title: 'Ticketing & Helpdesk CRM (L1/L2 SLA Workflows)',
      summary: 'Manage L1/L2 customer support tickets, escalations, pre-sales demos, client onboarding, and SLA resolution timers connected directly to Dialer, WhatsApp, and Email under one SSO.',
      specs: ['L1 / L2 SLA Escalations', 'Calls + WhatsApp Tickets', 'Demo & Training Tracking', '72-Hr Custom Integration*'],
      waText: 'Hi Avyukta Bot, please share details for Ticketing & Helpdesk CRM.',
      features: [
        { Feature: 'Auto Missed-Call & WhatsApp Ticket Creation', Detail: 'Convert inbound support calls, missed inquiries, WhatsApp chats & emails into tickets.', Access: 'Both', Status: 'URM Suite' },
        { Feature: 'L1 / L2 / L3 SLA Escalation Matrix', Detail: 'Auto-route unresolved tickets and alert supervisors ahead of SLA breach thresholds.', Access: 'Admin', Status: 'Support SLA' },
        { Feature: 'Pre-Sales Demo & Onboarding Tracker', Detail: 'Track client demos, installation milestones, IT sessions, and agent training requests.', Access: 'Both', Status: 'Client Success' },
        { Feature: 'Unified Ticket Communication Thread', Detail: 'Keep every agent call recording, WhatsApp follow-up, and email reply inside one ticket log.', Access: 'Both', Status: 'Omnichannel' },
        { Feature: 'Customer Feedback & CSAT Surveys', Detail: 'Trigger automated post-ticket IVR or WhatsApp satisfaction ratings on issue closure.', Access: 'Admin', Status: 'QA & CSAT' },
        { Feature: '72-Hour Custom Workflow Integration*', Detail: 'Dedicated engineering desk to customize ticket statuses and webhooks to your SLA rules.', Access: 'Admin', Status: 'Custom SLA' }
      ]
    },
    truecaller: {
      key: 'truecaller',
      parentSuite: 'crm',
      shortTitle: 'Truecaller Verified',
      icon: 'fa-shield-check',
      badge: 'Trust Identity',
      kicker: 'Dedicated Add-on • Truecaller Verified Business',
      title: 'Truecaller Verified Business Identity & CNAM',
      summary: 'Stop cold/service calls from showing up as unknown or spam. Display your verified company name, brand logo, green badge, and call reason right on the customer screen before pickup.',
      specs: ['Verified Green Badge', 'Brand Logo & Call Reason', 'CNAM Caller Reputation', 'Higher Pickup Rates'],
      waText: 'Hi Avyukta Bot, I want Truecaller Verified Business Caller ID for our calling numbers.',
      features: [
        { Feature: 'Verified Green Business Badge & Logo', Detail: 'Display your official company name and verified logo on incoming call alerts.', Access: 'Admin', Status: 'Trust Identity' },
        { Feature: 'Dynamic Pre-Call Reason Context', Detail: 'Show "Loan Status Update", "Order Delivery" or "Support Callback" before caller picks up.', Access: 'Admin', Status: 'Trust Identity' },
        { Feature: 'CNAM Reputation & Spam Shield', Detail: 'Protect outbound DIDs from false spam flagging with verified enterprise onboarding.', Access: 'Admin', Status: 'Compliance' },
        { Feature: 'Campaign-Wise DID Trust Mapping', Detail: 'Bind distinct brand names or departments (Sales vs Support) to dedicated outbound DID pools.', Access: 'Admin', Status: 'Dialer Sync' },
        { Feature: 'Verified Call Answer-Rate Analytics', Detail: 'Measure pickup uplift across verified numbers versus standard unbranded caller IDs.', Access: 'Admin', Status: 'Reporting' },
        { Feature: 'Fast KYC & Carrier Activation Desk', Detail: 'Guided documentation and enterprise approval turnaround directly via Avyukta onboarding.', Access: 'Admin', Status: 'Managed Setup' }
      ]
    },
    obd: {
      key: 'obd',
      parentSuite: 'obd',
      shortTitle: 'OBD & IVR',
      icon: 'fa-bullhorn',
      badge: 'Voice Broadcast',
      kicker: 'Voice & IVR Suite • Voice Broadcasting (OBD)',
      title: 'Automated Voice Broadcasting (OBD) & Press-1 Campaigns',
      summary: 'Reach thousands of customers simultaneously with automated Voice SMS blasts, election/promotional broadcasts, payment reminders, and Press-1 instant transfer to live agents.',
      specs: ['High-Concurrency Voice SMS', 'Press-1 Live Lead Capture', 'Scheduled Retries', 'Detailed DND & DTMF Logs'],
      waText: 'Hi Avyukta Bot, I need Voice Broadcasting (OBD) & Press-1 campaign pricing.',
      features: [
        { Feature: 'Bulk Voice SMS / Audio Blast Engine', Detail: 'Deliver pre-recorded regional voice announcements, OTPs & reminders at massive scale.', Access: 'Admin', Status: 'Managed Service' },
        { Feature: 'Press-1 Interactive Lead Transfer', Detail: 'Connect interested listeners pressing "1" straight to available agents or trigger WhatsApp.', Access: 'Both', Status: 'OBD Campaign' },
        { Feature: 'Multi-Attempt Auto Retry on Busy/No-Answer', Detail: 'Automatically re-attempt unreached numbers across configurable time windows.', Access: 'Admin', Status: 'Automation' },
        { Feature: 'Text-to-Speech Dynamic Variable Audio', Detail: 'Personalize voice broadcasts with dynamic names, due dates & invoice amounts.', Access: 'Admin', Status: 'Paid' },
        { Feature: 'Instant WhatsApp / SMS Post-Call Follow-up', Detail: 'Trigger automatic SMS or Meta WABA follow-ups based on DTMF keypress responses.', Access: 'Both', Status: 'Omnichannel' },
        { Feature: 'Real-Time DTMF & Duration Campaign Reports', Detail: 'Export exact call pickup durations, keypress breakdowns & connected lead sheets.', Access: 'Admin', Status: 'Reporting' }
      ]
    },
    'acd-ivr': {
      key: 'acd-ivr',
      parentSuite: 'obd',
      shortTitle: 'ACD & IVR',
      icon: 'fa-sitemap',
      badge: 'Routing UX',
      kicker: 'Dedicated Module • Inbound ACD & Visual IVR',
      title: 'Inbound ACD Queues & Visual Multi-Level IVR',
      summary: 'Greet every caller professionally with drag-and-drop multilingual IVR trees, route callers straight to their sticky owner or skill queue, and eliminate dead holds with wait-time announcements.',
      specs: ['Visual IVR Designer', 'Multi-Level Keypad Menus', 'Sticky Agent Routing', 'Queue Wait Announcements'],
      waText: 'Hi Avyukta Bot, please share details on Inbound ACD & Visual Multi-Level IVR.',
      features: [
        { Feature: 'Visual Drag-and-Drop IVR Designer', Detail: 'Build and update branching keypad call flows quickly without editing dialplan code.', Access: 'Admin', Status: 'Included in Dialer' },
        { Feature: 'Multi-Level & Multi-Lingual Voice Menus', Detail: 'Let callers choose language, department & regional branch before reaching an agent.', Access: 'Admin', Status: 'Included in Dialer' },
        { Feature: 'Skill-Based & Priority ACD Routing', Detail: 'Match VIP or technical callers automatically to certified high-skill agent groups.', Access: 'Admin', Status: 'Included in Dialer' },
        { Feature: 'Sticky Agent Ownership Routing', Detail: 'Reconnect repeat callers directly to the exact agent who handled their previous call.', Access: 'Admin', Status: 'Included in Dialer' },
        { Feature: 'Incoming Queue Wait-Time Announcements', Detail: 'Inform callers of live queue position and estimated hold duration periodically.', Access: 'Both', Status: 'Paid' },
        { Feature: 'Custom Hold Music & Ring-Back Tones', Detail: 'Play campaign-specific promotional audio or soothing music while callers hold.', Access: 'Admin', Status: 'Included in Dialer' },
        { Feature: 'Advanced Call Parking & Department Transfer', Detail: 'Park active inbound calls safely or warm-transfer across departments in 1 click.', Access: 'Agent', Status: 'Included in Dialer' }
      ]
    },
    'cloud-numbers': {
      key: 'cloud-numbers',
      parentSuite: 'obd',
      shortTitle: 'Cloud Numbers',
      icon: 'fa-hashtag',
      badge: 'DID & TFN',
      kicker: 'Dedicated Module • Virtual & Toll-Free Numbers',
      title: 'Virtual Numbers, 1800 Toll-Free (TFN) & Call Tracking',
      summary: 'Launch city-local virtual DIDs or nationwide 1800 Toll-Free customer support numbers mapped into your IVR queues, ad-campaign tracking dashboards, and instant missed-call alerts.',
      specs: ['1800 Toll-Free Numbers', 'Local City Virtual DIDs', 'Ad-Campaign ROI Tracking', 'Missed-Call Ticket Alerts'],
      waText: 'Hi Avyukta Bot, please share Virtual Numbers & 1800 Toll-Free Number plans.',
      features: [
        { Feature: '1800 Toll-Free Number (TFN) Support', Detail: 'Give customers zero-charge nationwide calling lines routed cleanly into your ACD queues.', Access: 'Admin', Status: 'Cloud Numbers' },
        { Feature: 'Regional Virtual Numbers & Smart DIDs', Detail: 'Display local city presence across Mumbai, Delhi, Bengaluru, Jaipur & global hubs.', Access: 'Admin', Status: 'Cloud Numbers' },
        { Feature: 'Ad-Source & Channel Call Attribution', Detail: 'Assign unique DIDs per billboard, Google Ad, or website page to measure exact ROI.', Access: 'Admin', Status: 'Analytics' },
        { Feature: 'Bulk DID Activation & Campaign Mapping', Detail: 'Activate, pause, or swap DID assignments in bulk across active dialer campaigns.', Access: 'Admin', Status: 'Included in Dialer' },
        { Feature: 'Instant Missed-Call Alerts (SMS / Email)', Detail: 'Never lose an inbound inquiry with real-time missed call notifications & callback tasks.', Access: 'Admin', Status: 'Alerting' },
        { Feature: 'Number Masking Between Caller & Agent', Detail: 'Connect buyers, riders, or patients via proxy virtual numbers without exposing personal digits.', Access: 'Admin', Status: 'Privacy Shield' }
      ]
    },
    voip: {
      key: 'voip',
      parentSuite: 'voip',
      shortTitle: 'VoIP & Infra',
      icon: 'fa-server',
      badge: 'Global VoIP',
      kicker: 'Telecom Infra • Domestic & Global VoIP / SIP',
      title: 'Domestic India SIP, Dubai MENA & Global A2Z VoIP',
      summary: 'High-clarity carrier voice termination for India TRAI-compliant domestic calling, Dubai/UAE business telephony, and Unlimited US/UK/Canada/Australia + A2Z international VoIP bundles.',
      specs: ['India TRAI-Compliant SIP', 'Unlimited US/UK/Can/Aus', 'Dubai & MENA Multi-Currency', 'A2Z CLI Voice Routes'],
      waText: 'Hi Avyukta Bot, please share Domestic India / Global A2Z VoIP & SIP trunk rates.',
      features: [
        { Feature: 'International Unlimited US / UK / Can / Aus', Detail: 'Bundled Hosted Dialer + flat-rate unlimited voice minutes + local foreign DIDs.', Access: 'Admin', Status: 'Global VoIP' },
        { Feature: 'A2Z Retail & Enterprise CLI Termination', Detail: 'Clean carrier-grade global voice routes with high ASR/ACD and crystal audio clarity.', Access: 'Admin', Status: 'Global VoIP' },
        { Feature: 'Domestic India TRAI/DND Cloud SIP', Detail: '100% legal Indian cloud telephony trunks for domestic outbound & inbound centers.', Access: 'Admin', Status: 'Domestic Telecom' },
        { Feature: 'Dubai & MENA Enterprise Voice Suite', Detail: 'Dedicated UAE telephony support with Arabic/English AI bots & AED/USD/INR billing.', Access: 'Admin', Status: 'Regional Suite' },
        { Feature: 'Campaign-Wise Outbound CallerID Selection', Detail: 'Configure compliant CLI presentation rules and time-zone dialing locks per campaign.', Access: 'Admin', Status: 'Included in Dialer' },
        { Feature: 'Multi-Trunk Failover & Least-Cost Routing', Detail: 'Auto-switch across backup SIP carriers instantly if any primary route degrades.', Access: 'Admin', Status: 'HA Routing' }
      ]
    },
    dubai: {
      key: 'dubai',
      parentSuite: 'voip',
      shortTitle: 'Dubai & MENA',
      icon: 'fa-building-columns',
      badge: 'Stage 12 • UAE',
      kicker: 'Stage 12 • Dubai & MENA Enterprise Suite',
      title: 'Dubai & UAE Cloud Telephony, WhatsApp & AI Suite',
      summary: 'Dedicated Dubai and Middle East cloud telephony, official Meta WhatsApp Business API, bilingual Arabic/English Voice AI, and CRM automation built for MENA sales & service teams.',
      specs: ['UAE / MENA Cloud Voice', 'Arabic & English AI Bots', 'AED / USD / INR Billing', 'Dedicated MENA Desk'],
      waText: 'Hi Avyukta Bot, please share Dubai & MENA telephony, WhatsApp & AI pricing.',
      features: [
        { Feature: 'UAE & MENA Enterprise Voice Calling', Detail: 'Tailored cloud dialer and enterprise call routing tuned for Dubai & Gulf call centers.', Access: 'Both', Status: 'Regional Suite' },
        { Feature: 'Arabic & English AI Voice Qualification', Detail: '24×7 bilingual conversational voice agents qualifying property, auto & B2B leads.', Access: 'Both', Status: 'Voice AI' },
        { Feature: 'Automated WhatsApp Business Engagement', Detail: 'Run Arabic/English WhatsApp templates, lead forms & live multi-agent chats cleanly.', Access: 'Both', Status: 'Meta WABA' },
        { Feature: 'Multi-Currency Billing (AED / USD / INR)', Detail: 'Transparent enterprise proposals, GST/VAT ready invoices & flexible commercial slabs.', Access: 'Admin', Status: 'Commercial Plan' },
        { Feature: 'Real Estate, Banking & Hospitality CRM', Detail: 'Pre-configured URM sales stages, site-visit scheduling, and international callback alerts.', Access: 'Admin', Status: 'URM Suite' },
        { Feature: 'Dedicated Regional Onboarding & 24×6 Support', Detail: 'Fast cloud provisioning with local time-zone engineering support across MENA.', Access: 'Both', Status: 'Included SLA' }
      ]
    },
    gateways: {
      key: 'gateways',
      parentSuite: 'voip',
      shortTitle: 'Gateways & PBX',
      icon: 'fa-network-wired',
      badge: 'Hardware',
      kicker: 'Dedicated Infra • Gateways, IP-PBX & Voice Loggers',
      title: 'GSM / PRI Gateways, IP-PBX & Certified Hardware',
      summary: 'Deploy rock-solid on-premise telecom hardware — supporting multi-SIM GSM gateways, digital PRI E1/T1 cards, IP-PBX switches, compliance voice loggers & certified Dinstar/Synway/Openvox/Grandstream gear.',
      specs: ['GSM SIM Gateways', 'PRI E1/T1 Trunks', 'IP-PBX & Voice Loggers', 'Dinstar · Synway · Grandstream'],
      waText: 'Hi Avyukta Bot, I need GSM Gateway / PRI Card / IP-PBX hardware quote.',
      features: [
        { Feature: 'Multi-SIM GSM Gateways (Cost Optimization)', Detail: 'Route mobile-to-mobile calling through 4/8/16/32-port SIM gateways to slash call bills.', Access: 'Admin', Status: 'Telecom Hardware' },
        { Feature: 'Digital PRI (E1/T1) & Stack Overflow', Detail: 'Full PRI trunk integration with automated overflow rules when channel concurrency spikes.', Access: 'Admin', Status: 'Telecom Hardware' },
        { Feature: 'Enterprise IP-PBX & Office Extensions', Detail: 'Manage internal intercom, extension transfer, hotline & SIP desk phones seamlessly.', Access: 'Admin', Status: 'On-Premise Infra' },
        { Feature: 'Compliance Audio Voice Loggers', Detail: 'Capture tamper-safe 100% legal call recordings across PRI, analog & SIP lines locally.', Access: 'Admin', Status: 'Compliance' },
        { Feature: 'Certified Dinstar, Synway, Openvox & Grandstream', Detail: 'Pre-tested provisioning templates for industry-leading VoIP gateways & IP phones.', Access: 'Admin', Status: 'Hardware Partner' },
        { Feature: 'SIM Rotation & IMEI/Usage Threshold Protection', Detail: 'Auto-balance outbound minutes evenly across GSM ports to prevent SIM throttling.', Access: 'Admin', Status: 'Optimization' }
      ]
    },
    deploy: {
      key: 'deploy',
      parentSuite: 'deploy',
      shortTitle: 'Plans & 24×6',
      icon: 'fa-layer-group',
      badge: 'Plans & SLA',
      kicker: 'Delivery & Pricing • Flexible Deployment & Support',
      title: 'Cloud, On-Premise & WFH Plans + 24×6 Support',
      summary: 'Launch instantly on Managed Cloud, install on your own On-Premise servers, or run Work-From-Home WebRTC teams with Rental, Per-Seat, Outright Purchase or VoIP Combo pricing.',
      specs: ['Cloud / On-Premise / WFH', 'Rental · Per-Seat · Purchase', 'Clustered HA Failover', '24×6 Dedicated Support'],
      waText: 'Hi Avyukta Bot, I want to compare Cloud, Rental, Purchase and Per-Seat pricing plans.',
      features: [
        { Feature: 'Cloud / Hosted Dialer & Clustered HA', Detail: 'Managed high-availability cloud servers with load balancing and heart-beat failover.', Access: 'Both', Status: 'Cloud OPEX' },
        { Feature: 'On-Premise Turnkey Server Architecture', Detail: 'Deploy inside your office rack with complete database ownership and local trunk control.', Access: 'Admin', Status: 'On-Premise CAPEX' },
        { Feature: 'Work From Home (WFH) Browser WebRTC', Detail: 'Remote agents connect via browser or mobile app with IP-whitelist & screen security.', Access: 'Both', Status: 'Remote Ready' },
        { Feature: 'Flexible Rental & Per-Seat Monthly Models', Detail: 'Scale seats up or down monthly with low upfront cost and zero lock-in friction.', Access: 'Admin', Status: 'Commercial Plan' },
        { Feature: 'Outright Software Purchase & VoIP Combos', Detail: 'Own a perpetual software license or pick all-inclusive Dialer + Unlimited VoIP bundles.', Access: 'Admin', Status: 'Commercial Plan' },
        { Feature: 'Multi-Tenant BPO Room Architecture', Detail: 'Host isolated client rooms, dedicated DIDs & separate reports under one master server.', Access: 'Admin', Status: 'Enterprise' },
        { Feature: '24×6 Dedicated Engineering Support & SLA', Detail: 'Direct Phone, Live Chat & Email support plus admin/agent training and 72-hour custom modules*.', Access: 'Both', Status: 'Included SLA' }
      ]
    },
    'command-911': {
      key: 'command-911',
      parentSuite: 'deploy',
      shortTitle: '911 & Command',
      icon: 'fa-tower-broadcast',
      badge: '2026 Flagship',
      kicker: 'Dedicated Suite • 2026 Smart Command & 911 CAD',
      title: '2026 LiveFeed™ AI Command Center, 911 CAD & Citizen SOS',
      summary: 'Next-generation public safety, emergency dispatch, and command-and-control platform unifying LiveFeed™ AI CCTV anomaly alerts, PSTN/VoIP 911 CAD dispatching, and one-tap Citizen SOS apps.',
      specs: ['LiveFeed™ AI CCTV Safety', '911 PSTN / VoIP Dispatch', 'One-Tap Citizen SOS App', 'Responder GPS Routing'],
      waText: 'Hi Avyukta Bot, I want details on 2026 AI Command Center, 911 CAD & Citizen SOS.',
      features: [
        { Feature: 'LiveFeed™ AI CCTV Anomaly & Safety Alerts', Detail: 'Detect perimeter breaches, crowds, fire or distress events automatically from live feeds.', Access: 'Admin', Status: '2026 Flagship' },
        { Feature: '911 Emergency Call & Dispatch Console (CAD)', Detail: 'Priority PSTN/VoIP emergency call handling with instant location capture & ticket dispatch.', Access: 'Both', Status: '2026 Flagship' },
        { Feature: 'One-Tap Citizen SOS Emergency App', Detail: 'Enable citizens or staff to share live GPS coordinates, SOS audio & photo alerts immediately.', Access: 'Both', Status: 'Mobile SOS' },
        { Feature: 'Field Responder GPS & Nearest-Unit Dispatch', Detail: 'Route nearest patrol, ambulance, or maintenance crew on live command maps.', Access: 'Admin', Status: 'Dispatch CAD' },
        { Feature: 'Multi-Agency Escalation & Tamper-Safe Logs', Detail: 'Coordinate across command desks with encrypted call recordings & audit timelines.', Access: 'Admin', Status: 'Enterprise SLA' },
        { Feature: 'High-Availability Redundant Failover', Detail: 'Dual-node heartbeat architecture built for zero-downtime mission-critical response.', Access: 'Admin', Status: 'HA Infra' }
      ]
    }
  };

  var AVY_GROUP_DESCS = {
    'Outbound Dialing': 'Manual, Preview, Progressive, Predictive & Blended modes built to maximize live human talk-time.',
    'Inbound ACD & IVR': 'Intelligent ACD queues, Visual Multi-Level IVRs, Sticky Agents, custom music & wait announcements.',
    'AI & Smart Voice': 'AI AMD & Dead-Air filtration (up to 95%), basic call transcription & agent soundboards.',
    'Supervision & Coaching': 'Live call monitoring, Whisper, Barge, Snoop, Hot Transfer, TPV/TPC & Conference Bridge.',
    'Security, DND & HA Infra': 'TRAI/US/UK DND compliance, IP whitelisting, SSL, time-zone locks & HA clustered dialer setups.',
    'Leads, Dispositions & Scripts': 'Callbacks, automated recycling, CSV uploads, rich scripts, web forms & sub-dispositions.',
    'Reports, Recordings & QA': 'Real-time LCD wallboards, campaign recordings, heatmaps, scorecards & scheduled FTP/email reports.',
    'CRM, Omnichannel & Mobile': 'WebRTC softphones, event webhooks, external CRM pops, WhatsApp Web & Android/iOS apps.'
  };

  var crmFeatures = AVY_SERVICE_CATALOG.crm.features.concat(
    AVY_SERVICE_CATALOG.ai.features,
    AVY_SERVICE_CATALOG['ai-hire'].features,
    AVY_SERVICE_CATALOG['ai-hrms'].features,
    AVY_SERVICE_CATALOG['ai-blitz'].features,
    AVY_SERVICE_CATALOG['ai-social'].features,
    AVY_SERVICE_CATALOG['ai-bpa'].features,
    AVY_SERVICE_CATALOG.waba.features,
    AVY_SERVICE_CATALOG['ai-lms'].features,
    AVY_SERVICE_CATALOG['hrms-task'].features,
    AVY_SERVICE_CATALOG['accounts-billing'].features,
    AVY_SERVICE_CATALOG['crm-connectors'].features,
    AVY_SERVICE_CATALOG.helpdesk.features,
    AVY_SERVICE_CATALOG.truecaller.features,
    AVY_SERVICE_CATALOG.obd.features,
    AVY_SERVICE_CATALOG['acd-ivr'].features,
    AVY_SERVICE_CATALOG['cloud-numbers'].features,
    AVY_SERVICE_CATALOG.voip.features,
    AVY_SERVICE_CATALOG.dubai.features,
    AVY_SERVICE_CATALOG.gateways.features,
    AVY_SERVICE_CATALOG.deploy.features,
    AVY_SERVICE_CATALOG['command-911'].features
  );

  function avyEscapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function avyResolveServiceForQuery(productChoice, queryText) {
    var q = (queryText || '').trim().toLowerCase();
    if (productChoice && productChoice !== 'all' && AVY_SERVICE_CATALOG[productChoice]) {
      return productChoice;
    }
    if (q) {
      var directMatches = [
        { k: 'ai-hire', terms: ['ai hire', 'recruitment', 'video interview', 'resume'] },
        { k: 'ai-lms', terms: ['ai lms', 'lms', 'payroll', 'dossier', 'pf/esi'] },
        { k: 'hrms-task', terms: ['task crm', 'staff task', 'field team gps', 'field gps', 'eod', 'kra'] },
        { k: 'ai-hrms', terms: ['ai hrms', 'camera hrms', 'occupancy', 'cctv attendance', 'hrms'] },
        { k: 'ai-blitz', terms: ['ai blitz', 'blitz'] },
        { k: 'ai-social', terms: ['ai social', 'reels', 'social marketing'] },
        { k: 'ai-bpa', terms: ['bpa', 'process automation', 'indiamart', 'rcs'] },
        { k: 'ai-amd', terms: ['ai amd', 'dead air', 'dead-air', 'answering machine'] },
        { k: 'waba', terms: ['waba', 'whatsapp'] },
        { k: 'truecaller', terms: ['truecaller', 'cnam'] },
        { k: 'crm-connectors', terms: ['zoho', 'salesforce', 'sugarcrm', 'vtiger'] },
        { k: 'accounts-billing', terms: ['accounts', 'proforma', 'gst', 'ledger', 'soa', 'inventory'] },
        { k: 'helpdesk', terms: ['helpdesk', 'ticket', 'sla'] },
        { k: 'acd-ivr', terms: ['acd', 'ivr', 'sticky agent'] },
        { k: 'cloud-numbers', terms: ['toll-free', 'toll free', 'tfn', 'virtual number'] },
        { k: 'dubai', terms: ['dubai', 'mena', 'uae', 'aed'] },
        { k: 'gateways', terms: ['gateway', 'pri', 'gsm', 'ip-pbx', 'dinstar', 'grandstream'] },
        { k: 'command-911', terms: ['911', 'livefeed', 'citizen sos', 'command center'] },
        { k: 'obd', terms: ['obd', 'voice broadcast', 'press-1'] },
        { k: 'voip', terms: ['voip', 'sip', 'trunk', 'a2z', 'convo', 'international'] },
        { k: 'ai', terms: ['ai caller', 'voice bot', 'voice ai'] },
        { k: 'crm', terms: ['urm', 'sales crm', 'crm'] },
        { k: 'deploy', terms: ['on-premise', 'webrtc', 'wfh', 'per-seat', 'rental'] }
      ];
      for (var d = 0; d < directMatches.length; d++) {
        var entry = directMatches[d];
        for (var t = 0; t < entry.terms.length; t++) {
          if (q.indexOf(entry.terms[t]) !== -1) return entry.k;
        }
      }
      var order = ['dialer', 'ai', 'ai-hire', 'ai-lms', 'hrms-task', 'ai-hrms', 'ai-blitz', 'ai-social', 'ai-bpa', 'ai-amd', 'crm', 'waba', 'accounts-billing', 'helpdesk', 'crm-connectors', 'truecaller', 'obd', 'acd-ivr', 'cloud-numbers', 'voip', 'dubai', 'gateways', 'deploy', 'command-911'];
      for (var i = 0; i < order.length; i++) {
        var k = order[i];
        var list = k === 'dialer' ? dialerFeatures : ((AVY_SERVICE_CATALOG[k] && AVY_SERVICE_CATALOG[k].features) || []);
        for (var j = 0; j < list.length; j++) {
          var r = list[j];
          var hay = ((r.sno || '') + ' ' + r.Feature + ' ' + (r.Detail || '') + ' ' + r.Access + ' ' + r.Status + ' ' + (r.Group || '')).toLowerCase();
          if (hay.indexOf(q) !== -1) return k;
        }
      }
    }
    return productChoice === 'crm' ? 'crm' : 'dialer';
  }

  global.dialerFeatures = dialerFeatures;
  global.crmFeatures = crmFeatures;
  global.AVY_SUITE_GROUPS = AVY_SUITE_GROUPS;
  global.AVY_SERVICE_CATALOG = AVY_SERVICE_CATALOG;
  global.AVY_GROUP_DESCS = AVY_GROUP_DESCS;
  global.avyEscapeHtml = avyEscapeHtml;
  global.avyResolveServiceForQuery = avyResolveServiceForQuery;
})(window);
