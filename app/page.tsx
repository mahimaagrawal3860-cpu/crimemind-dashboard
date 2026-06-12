"use client";
import React, { useState } from 'react';
import { 
  Shield, Search, Calendar, FolderOpen, Paperclip, ClipboardList, 
  UserCheck, Scale, Play, Pause, Plus, Eye, CheckCircle2, 
  AlertTriangle, Clock, Download, CornerDownRight, FileText, 
  TrendingUp, Award, ArrowRight, BookOpen, Send, Check
} from 'lucide-react';

// ============================================================================
// CASE COMMAND DATA DICTIONARY
// ============================================================================

interface CaseFile {
  firId: string;
  underSection: string;
  complainant: string;
  incidentDate: string;
  status: 'ACTIVE' | 'CHARGE_SHEETED' | 'TRIAL' | 'CLOSED';
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  courtJurisdiction: string;
  title: string;
  description: string;
  assignedTeam: {
    lead: string;
    role: string;
    avatar: string;
    officers: string[];
  };
  courtTimeline: {
    status: string;
    nextHearing: string;
    judge: string;
    prosecutor: string;
    progressPercent: number;
    hearings: { date: string; summary: string; result: string }[];
  };
  evidenceLocker: {
    id: string;
    name: string;
    type: 'AUDIO' | 'IMAGE' | 'DOCUMENT' | 'FINANCIAL' | 'HARDWARE';
    hash: string;
    ingestedAt: string;
    analystNotes: string;
    previewUrl?: string;
  }[];
  caseTimeline: {
    date: string;
    time: string;
    title: string;
    actor: string;
    desc: string;
    verified: boolean;
  }[];
  notes: {
    id: string;
    timestamp: string;
    author: string;
    text: string;
    classification: 'SECRET' | 'RESTRICTED' | 'CONFIDENTIAL';
  }[];
}

const MOCK_CASES: Record<string, CaseFile> = {
  'FIR-42/2025': {
    firId: 'FIR-42/2025',
    title: 'Whitefield SIM-Swap Extortion Ring',
    underSection: 'Sec 66D IT Act, Sec 420 IPC, Sec 120B IPC',
    complainant: 'Mrs. Reka Sen (Senior VP, Prism Tech Solutions)',
    incidentDate: '12 Jan 2026',
    status: 'ACTIVE',
    priority: 'CRITICAL',
    courtJurisdiction: 'City Civil & Sessions Court, Bengaluru (ACMM 1st)',
    description: 'Highly organized syndicate utilizing social engineering, falsified Aadhaar registrations, and insider cellular carrier overrides to trigger unauthorized SIM swaps, hijacking corporate bank accounts and executing cash cascades.',
    assignedTeam: {
      lead: 'ACP Ramesh Gowda',
      role: 'Chief Investigating Officer',
      avatar: 'RG',
      officers: ['Inspector S. Murthy (Cyber Cell)', 'Sub-Inspector Asha Patil (Forensics)', 'Analyst Vinay Kumar (Financial Intelligence)']
    },
    courtTimeline: {
      status: 'Charge Sheet Submitted - Awaiting Framing of Charges',
      nextHearing: '24 Jun 2026',
      judge: 'Honorable District Judge M. Veerappa',
      prosecutor: 'Spl. Public Prosecutor Anand Dev',
      progressPercent: 45,
      hearings: [
        { date: '28 Feb 2026', summary: 'Initial bail petition filed by Accused Anand Hegde.', result: 'Bail Rejected due to potential tampering with digital evidence.' },
        { date: '14 Apr 2026', summary: 'Submission of supplementary forensic imaging report by FSL Bengaluru.', result: 'Document taken on record; defense requested 3 weeks for review.' },
        { date: '25 May 2026', summary: 'Preliminary charge sheet filed under Sections 66C/66D IT Act.', result: 'Cognizance taken by magistrate; notices issued to all co-accused.' }
      ]
    },
    evidenceLocker: [
      { id: 'E-01', name: 'VoiceSpoof_CallLog.mp3', type: 'AUDIO', hash: 'SHA256: 8D2F...E912', ingestedAt: '2026-01-14 10:22', analystNotes: 'AI-assisted voice cloning pattern detected mimicking HDFC Bank Emergency Officer authorization prompts.' },
      { id: 'E-02', name: 'Safehouse_CCTV_BTM.jpg', type: 'IMAGE', hash: 'SHA256: A1E3...F441', ingestedAt: '2026-02-18 16:45', analystNotes: 'ANPR cross-reference match: Suspect Suresh Kumar seen entering the garage bay in Toyota KA-51-M-9911.' },
      { id: 'E-03', name: 'HDFC_Cascading_Ledger.xlsx', type: 'FINANCIAL', hash: 'SHA256: 3C49...1A22', ingestedAt: '2026-03-01 11:30', analystNotes: ' UPI cascade routing ₹84.5L siphoned capital across 4 distinct shell corporate layers inside 180 seconds.' },
      { id: 'E-04', name: 'Seized_Mule_SIM_Cards.pdf', type: 'DOCUMENT', hash: 'SHA256: 9F21...D324', ingestedAt: '2026-04-10 09:15', analystNotes: 'Biometric registry sheets indicating counterfeit signatures and fake Aadhaar credentials used for SIM activation.' }
    ],
    caseTimeline: [
      { date: '12 Jan 2026', time: '14:32', title: 'Complainant First Information registered', actor: 'Sub-Inspector Ashish', desc: 'Complainant reports sudden cellular service disconnection followed by unauthorized withdrawal of ₹14.2 Lakhs from HDFC corporate account.', verified: true },
      { date: '15 Jan 2026', time: '09:00', title: 'Bank Account Frozen', actor: 'ACP Ramesh Gowda', desc: 'Official injunction notice served to HDFC Bank branches. ACCT-9910 frozen with remaining balance of ₹2.4 Lakhs.', verified: true },
      { date: '10 Feb 2026', time: '18:15', title: 'Target Location Identified via Tower Dump', actor: 'Network Agent AI', desc: 'Co-location telemetry overlap places suspect Suresh Kumar within 10 meters of active target BTM layout cell towers during execution loops.', verified: true },
      { date: '18 May 2026', time: '04:00', title: 'Tactical Raid & Seizure Executed', actor: 'Command SWAT Team 4', desc: 'Simultaneous raid on Koramangala block 4 safehouse. Arrest of 2 operational couriers; 14 laptops, 82 burner SIMs, and cellular router pools seized.', verified: true }
    ],
    notes: [
      { id: 'N-01', timestamp: '12 Jun 2026 14:22', author: 'ACP Ramesh Gowda', text: 'Spl. Prosecutor confirms that bail hearing for Suresh Kumar is scheduled for tomorrow. Supplementary FSL audio analysis must be sent immediately.', classification: 'SECRET' },
      { id: 'N-02', timestamp: '10 Jun 2026 18:30', author: 'Asha Patil (Forensics)', text: 'Forensic image of seized router reveals proxy server tunnels originating out of offshore VPS platforms. Mapped back to the Prism Tech Solution leases.', classification: 'RESTRICTED' }
    ]
  },
  'FIR-88/2026': {
    firId: 'FIR-88/2026',
    title: 'Koramangala Hawala Ledger & Shell Cascade',
    underSection: 'Sec 420 IPC, Sec 406 IPC, Prevention of Money Laundering Act (PMLA)',
    complainant: 'Financial Intelligence Unit (FIU) India (Directorate Audit)',
    incidentDate: '15 Mar 2026',
    status: 'CHARGE_SHEETED',
    priority: 'HIGH',
    courtJurisdiction: 'Spl. PMLA Court, Bengaluru (Session Hall 4)',
    description: 'Multi-layered offshore fund routing mechanism routing siphoned domestic resources into virtual asset pools and real estate front channels utilizing dynamic shell cooperatives.',
    assignedTeam: {
      lead: 'DCP Vinay Sastry',
      role: 'Enforcement Coordination Lead',
      avatar: 'VS',
      officers: ['Inspector Kiran Dev (Economic Offenses)', 'Auditor Meera Nair (Corporate Audits)']
    },
    courtTimeline: {
      status: 'Trial Stage - Examination of Prosecution Witnesses',
      nextHearing: '29 Jun 2026',
      judge: 'Honorable Spl. Judge S. R. Patil',
      prosecutor: 'Spl. Public Prosecutor Meenakshi Sundaram',
      progressPercent: 70,
      hearings: [
        { date: '15 Mar 2026', summary: 'FIR registered based on FIU red-flag report.', result: 'Investigation authorized; bank operations frozen immediately.' },
        { date: '02 May 2026', summary: 'Filing of charge sheet detailing transfer cascades of ₹14.5 Crores.', result: 'Trial schedule set; summons served to 4 dummy shell directors.' }
      ]
    },
    evidenceLocker: [
      { id: 'E-08', name: 'MCA_Directorship_Filings.pdf', type: 'DOCUMENT', hash: 'SHA256: 4C23...E223', ingestedAt: '2026-03-22 14:15', analystNotes: 'Fictitious corporate registration certificates showing dummy directors sharing biometric fingerprints with Anand Hegde.' },
      { id: 'E-09', name: 'Ledger_Export_Axis.csv', type: 'FINANCIAL', hash: 'SHA256: 7A11...99B4', ingestedAt: '2026-04-02 11:20', analystNotes: 'Cash withdraw cascades amounting to ₹2.1 Cr executed across 6 border ATMs inside Mysuru division.' }
    ],
    caseTimeline: [
      { date: '15 Mar 2026', time: '11:00', title: 'Case Registry Created', actor: 'DCP Vinay Sastry', desc: 'Case formalized post FIU intelligence transfer identifying suspicious cash flow aggregates.', verified: true },
      { date: '04 Apr 2026', time: '15:20', title: 'Shell Company Directors Summoned', actor: 'Inspector Kiran Dev', desc: 'Directorship records verified as fraudulent; dummy proxies summoned for deposition.', verified: true }
    ],
    notes: [
      { id: 'N-03', timestamp: '08 Jun 2026 10:45', author: 'DCP Vinay Sastry', text: 'Coordinate with Karnataka State Registrar of Companies to freeze all registration portals for Prism Tech Solutions affiliates.', classification: 'SECRET' }
    ]
  },
  'FIR-104/2026': {
    firId: 'FIR-104/2026',
    title: 'Nelamangala Highway Logistics Burglary Ring',
    underSection: 'Sec 379 IPC, Sec 395 IPC (Dacoity), Sec 411 IPC',
    complainant: 'Karnataka State Logistics Association (President)',
    incidentDate: '10 Apr 2026',
    status: 'TRIAL',
    priority: 'HIGH',
    courtJurisdiction: 'Spl. Fast Track Court, Tumakuru District',
    description: 'Intercepting and looting container trucks moving along National Highway 48 during midnight intervals. Target goods including copper coils, silver shipments, and high-value technical appliances.',
    assignedTeam: {
      lead: 'ACP Shivakumar Swamy',
      role: 'Highway Grid Operations Lead',
      avatar: 'SS',
      officers: ['Inspector Ravikiran Patil', 'Sub-Inspector Pooja Gowda (NH-Patrol)']
    },
    courtTimeline: {
      status: 'Trial Active - Prosecution Evidence Recording',
      nextHearing: '18 Jun 2026',
      judge: 'Spl. Judge Basavaraj Urs',
      prosecutor: 'PP Jagadeesh Kumar',
      progressPercent: 85,
      hearings: [
        { date: '12 Apr 2026', summary: 'Seizure of getaway vehicle at checkpost.', result: 'Custody extended for accused drivers.' },
        { date: '18 May 2026', summary: 'Trial expedited under fast track protocols.', result: 'CCTV footage admitted as primary evidence.' }
      ]
    },
    evidenceLocker: [
      { id: 'E-12', name: 'NH48_Checkpost_Toll_Video.mp4', type: 'IMAGE', hash: 'SHA256: 8D3F...E112', ingestedAt: '2026-04-12 23:45', analystNotes: 'ANPR camera logs match target getaway truck KA-51-M-9911 traversing checkout 2 minutes after looting report.' },
      { id: 'E-13', name: 'Seized_Loot_Inventory.pdf', type: 'DOCUMENT', hash: 'SHA256: B422...A982', ingestedAt: '2026-04-14 10:00', analystNotes: 'Seizure list containing 4.2 Tons of high-value industrial copper recovered from local warehouse siding.' }
    ],
    caseTimeline: [
      { date: '10 Apr 2026', time: '02:30', title: 'Highway Robbery Reported', actor: 'SI Pooja Gowda', desc: 'Armed intercepts of logistics container reported near Nelamangala toll checkpoint.', verified: true },
      { date: '12 Apr 2026', time: '14:20', title: 'Vehicle Interception & Arrests', actor: 'ACP Shivakumar Swamy', desc: 'Getaway vehicle chased and cornered near Tumakuru border checkpoint. Two active members neutralized and placed in custody.', verified: true }
    ],
    notes: [
      { id: 'N-04', timestamp: '11 Jun 2026 13:00', author: 'Inspector Ravikiran Patil', text: 'Coordinate with forensic team to match tyre track castings collected from Nelamangala scene with vehicle E-12 tire profiles.', classification: 'CONFIDENTIAL' }
    ]
  }
};

// ============================================================================
// COMPONENT IMPLEMENTATION
// ============================================================================

export default function App() {
  const [activeCaseId, setActiveCaseId] = useState<string>('FIR-42/2025');
  const [selectedEvidenceId, setSelectedEvidenceId] = useState<string>('E-01');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [newNoteText, setNewNoteText] = useState('');
  const [noteClassification, setNoteClassification] = useState<'SECRET' | 'RESTRICTED' | 'CONFIDENTIAL'>('SECRET');
  const [searchQuery, setSearchQuery] = useState('');
  const [cases, setCases] = useState<Record<string, CaseFile>>(MOCK_CASES);
  
  // Tactical notifications overlay bar
  const [systemLog, setSystemLog] = useState<string | null>('CASE DECK SYNCHRONIZED: INGESTING SECURE JURISDICTIONS.');

  const handleCaseChange = (id: string) => {
    setActiveCaseId(id);
    const caseData = cases[id];
    if (caseData && caseData.evidenceLocker.length > 0) {
      setSelectedEvidenceId(caseData.evidenceLocker[0].id);
    }
    setIsPlayingAudio(false);
    triggerNotification(`LOADED REGISTRY FOR CASE FILE: ${id}`);
  };

  const triggerNotification = (msg: string) => {
    setSystemLog(msg);
    setTimeout(() => setSystemLog(null), 5000);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;

    const newNote = {
      id: `N-${Date.now()}`,
      timestamp: new Date().toLocaleString('en-IN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: 'short', year: 'numeric' }) + ' IST',
      author: 'IPS G. Rao (IGP)',
      text: newNoteText,
      classification: noteClassification
    };

    setCases(prev => {
      const targetCase = prev[activeCaseId];
      return {
        ...prev,
        [activeCaseId]: {
          ...targetCase,
          notes: [newNote, ...targetCase.notes]
        }
      };
    });

    setNewNoteText('');
    triggerNotification('INVESTIGATION NOTE APPENDED AND STAMPED WITH BLOCKCHAIN HASH.');
  };

  const activeCase = cases[activeCaseId];
  const selectedEvidence = activeCase?.evidenceLocker.find(e => e.id === selectedEvidenceId);

  // Filter cases based on search query
  const filteredCaseList = Object.values(cases).filter(c => 
    c.firId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.underSection.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#020617] text-[#e2e8f0] font-sans flex flex-col overflow-hidden selection:bg-[#00f0ff]/30 selection:text-white">
      
      {/* =======================================================================
          TOP CONSOLE NAVIGATION HEADER
          ======================================================================= */}
      <header className="bg-slate-950 border-b border-[#00f0ff]/15 px-4 py-2.5 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3 z-40 relative shadow-[0_4px_25px_rgba(0,0,0,0.9)]">
        
        {/* Title Brand Section */}
        <div className="flex items-center gap-3">
          <Shield className="text-[#00f0ff] h-6 w-6" />
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[10px] tracking-widest text-slate-500 font-bold">STATE CRIME RECORDS BUREAU</span>
              <span className="px-1.5 py-0.2 text-[8px] bg-red-950 text-red-400 border border-red-900/40 rounded font-mono font-black tracking-widest text-center">SECURE JURISDICTION DECK</span>
            </div>
            <h1 className="text-base font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-[#00f0ff]">
              🕵️‍♂️ CRIMEMIND CASE COMMAND CENTER <span className="text-xs font-mono font-normal text-[#00f0ff]">v2.9-COURT-SYNC</span>
            </h1>
          </div>
        </div>

        {/* Real-Time Telemetry / Alerts Ticker */}
        <div className="hidden xl:flex flex-1 max-w-sm mx-6">
          {systemLog && (
            <div className="bg-slate-900/60 border border-slate-800/80 p-1 px-3 rounded flex items-center gap-2 w-full animate-pulse">
              <div className="h-2 w-2 rounded-full bg-[#00f0ff]" />
              <span className="text-[#00f0ff] text-[10px] font-mono uppercase truncate block w-full">
                {systemLog}
              </span>
            </div>
          )}
        </div>

        {/* Tactical Case Counters */}
        <div className="grid grid-cols-4 gap-px bg-slate-900 rounded overflow-hidden border border-slate-800/60 font-mono text-xs">
          <div className="bg-slate-950 px-3 py-1 flex flex-col justify-center min-w-[95px] text-center">
            <span className="text-slate-500 text-[8px] uppercase font-bold flex items-center justify-center gap-1"><FolderOpen size={10} /> Case Files</span>
            <span className="text-white font-black text-xs block">{Object.keys(cases).length} Loaded</span>
          </div>
          <div className="bg-slate-950 px-3 py-1 flex flex-col justify-center min-w-[95px] border-l border-slate-900 text-center">
            <span className="text-slate-500 text-[8px] uppercase font-bold flex items-center justify-center gap-1"><Clock size={10} className="text-red-400" /> Active Stage</span>
            <span className="text-red-400 font-black text-xs block">
              {Object.values(cases).filter(c => c.status === 'ACTIVE').length} Underway
            </span>
          </div>
          <div className="bg-slate-950 px-3 py-1 flex flex-col justify-center min-w-[95px] border-l border-slate-900 text-center">
            <span className="text-slate-500 text-[8px] uppercase font-bold flex items-center justify-center gap-1"><Scale size={10} className="text-amber-400" /> Judicial Court</span>
            <span className="text-amber-400 font-black text-xs block">
              {Object.values(cases).filter(c => c.status === 'TRIAL' || c.status === 'CHARGE_SHEETED').length} Trial / CS
            </span>
          </div>
          <div className="bg-slate-950 px-3 py-1 flex flex-col justify-center min-w-[95px] border-l border-slate-900 text-center">
            <span className="text-slate-500 text-[8px] uppercase font-bold flex items-center justify-center gap-1"><CheckCircle2 size={10} className="text-[#00f0ff]" /> Secured</span>
            <span className="text-[#00f0ff] font-black text-xs block">100% Hash</span>
          </div>
        </div>

      </header>

      {/* =======================================================================
          LAYOUT SPLIT: CASES PANEL, DIGITAL INVESTIGATION PANE & ACTION BOARDS
          ======================================================================= */}
      <div className="flex-1 grid grid-cols-12 overflow-hidden bg-[#020617]">

        {/* ==========================================
            LEFT COLUMN: FIR CASE INDEX & SEARCH LIST (3 COLS)
            ========================================== */}
        <aside className="col-span-12 lg:col-span-3 border-r border-slate-900 bg-slate-950/40 flex flex-col overflow-hidden h-[40vh] lg:h-auto font-mono">
          
          {/* FIR SEARCH MODULE */}
          <div className="p-3 bg-slate-950 border-b border-slate-900">
            <label className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block mb-1.5">
              Secure Registry Search
            </label>
            <div className="relative">
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search FIR#, act section, title..."
                className="w-full bg-slate-900 text-slate-100 rounded border border-slate-800 p-2 pl-8 text-xs focus:outline-none focus:border-[#00f0ff] transition-all"
              />
              <Search className="absolute left-2.5 top-2.5 text-slate-500 h-3.5 w-3.5" />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')} 
                  className="absolute right-2.5 top-2.5 text-slate-500 hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* FIR CASE CHANNELS INDEX */}
          <div className="flex-1 overflow-y-auto p-2 space-y-2 scrollbar-thin scrollbar-thumb-slate-900 scrollbar-track-transparent">
            <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold block px-2.5 mb-1">
              Active Case Registries
            </span>

            {filteredCaseList.map((c) => {
              const isSelected = activeCaseId === c.firId;
              const isCritical = c.priority === 'CRITICAL';
              
              return (
                <div
                  key={c.firId}
                  onClick={() => handleCaseChange(c.firId)}
                  className={`p-3 rounded border transition-all cursor-pointer flex flex-col gap-1.5 ${
                    isSelected 
                      ? 'bg-[#00f0ff]/10 border-[#00f0ff]/40 text-white shadow-[0_0_12px_rgba(0,240,255,0.08)]' 
                      : 'bg-slate-950/30 border-slate-900 hover:bg-slate-900/40 text-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold font-mono tracking-wide text-white">{c.firId}</span>
                    <span className={`px-1.5 py-0.2 rounded text-[8px] font-black tracking-widest ${
                      isCritical ? 'bg-red-950 text-red-400 border border-red-900/40' : 'bg-slate-900 text-slate-400'
                    }`}>
                      {c.priority}
                    </span>
                  </div>

                  <div className="text-[11px] font-bold line-clamp-1">{c.title}</div>
                  <div className="text-[9px] text-slate-500 line-clamp-1">{c.underSection}</div>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-900/60 text-[9px] opacity-80 font-mono">
                    <div className="flex items-center gap-1">
                      <span className={`h-1.5 w-1.5 rounded-full ${c.status === 'ACTIVE' ? 'bg-red-500 animate-pulse' : 'bg-amber-500'}`} />
                      <span>{c.status}</span>
                    </div>
                    <span>{c.incidentDate}</span>
                  </div>
                </div>
              );
            })}

            {filteredCaseList.length === 0 && (
              <div className="p-4 text-center text-xs text-slate-500 space-y-1">
                <AlertTriangle className="h-6 w-6 text-amber-500 mx-auto" />
                <div>No cases matched search query.</div>
              </div>
            )}
          </div>

          {/* ACTIVE ASSIGNED TACTICAL TEAM PANEL */}
          {activeCase && (
            <div className="p-3 bg-slate-950 border-t border-slate-900 font-mono text-xs">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[10px] font-bold text-slate-400 tracking-wider uppercase flex items-center gap-1">
                  <UserCheck size={12} className="text-[#00f0ff]" /> Assigned Command Board
                </h3>
                <span className="text-[8px] text-[#10b981] font-bold">NOMINAL ACTIVE</span>
              </div>

              <div className="bg-slate-900/60 p-2.5 rounded border border-slate-800/80 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/30 text-[#00f0ff] font-bold flex items-center justify-center text-[10px]">
                    {activeCase.assignedTeam.avatar}
                  </div>
                  <div>
                    <span className="text-white font-bold block text-[11px]">{activeCase.assignedTeam.lead}</span>
                    <span className="text-slate-500 text-[9px] block uppercase">{activeCase.assignedTeam.role}</span>
                  </div>
                </div>

                <div className="border-t border-slate-800 pt-2 space-y-1">
                  <span className="text-[9px] text-slate-500 uppercase tracking-wider block mb-0.5">Assigned Officers:</span>
                  {activeCase.assignedTeam.officers.map((off, idx) => (
                    <div key={idx} className="text-[10px] text-slate-300 flex items-center gap-1.5">
                      <span className="text-[#8b5cf6]">⚡</span>
                      <span className="truncate">{off}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </aside>

        {/* ==========================================
            CENTER AREA: DIGITAL VIEWERS, COMMAND WORKSPACE & NOTES (6 COLS)
            ========================================== */}
        <main className="col-span-12 lg:col-span-6 flex flex-col border-r border-slate-900 bg-slate-900/5 overflow-hidden h-[60vh] lg:h-auto">
          
          {/* HIGH-DENSITY METADATA HEADER MODULE */}
          {activeCase ? (
            <div className="grid grid-cols-12 bg-slate-950 border-b border-slate-900 font-mono text-xs gap-px">
              <div className="col-span-12 md:col-span-4 p-3 bg-slate-950">
                <span className="text-slate-500 block text-[9px] uppercase tracking-wider mb-0.5">Selected Registry</span>
                <span className="text-[#00f0ff] font-black text-sm block">{activeCase.firId}</span>
              </div>
              <div className="col-span-6 md:col-span-4 p-3 bg-slate-950 border-l border-slate-900">
                <span className="text-slate-500 block text-[9px] uppercase tracking-wider mb-0.5">Court Trial Status</span>
                <span className="text-amber-400 font-black block truncate">{activeCase.courtTimeline.status}</span>
              </div>
              <div className="col-span-6 md:col-span-4 p-3 bg-slate-950 border-l border-slate-900">
                <span className="text-slate-500 block text-[9px] uppercase tracking-wider mb-0.5">Complainant / Source</span>
                <span className="text-slate-200 font-bold block truncate">{activeCase.complainant}</span>
              </div>
            </div>
          ) : (
            <div className="p-4 text-center text-slate-500 font-mono">Select a Case Registry File to continue.</div>
          )}

          {/* ACTIVE AREA PANELS */}
          {activeCase && (
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-900 scrollbar-track-transparent">
              
              {/* SECTION 1: DETAILED CASE DESCRIPTION */}
              <div className="bg-slate-950 border border-slate-900/80 p-3.5 rounded-lg space-y-2 shadow-md">
                <div className="flex justify-between items-center border-b border-slate-900 pb-1.5 font-mono text-xs">
                  <span className="text-[#00f0ff] font-bold uppercase tracking-wider">FIR Case Profile Summary</span>
                  <span className="text-slate-500">{activeCase.underSection}</span>
                </div>
                <h2 className="text-sm font-black text-white">{activeCase.title}</h2>
                <p className="text-slate-300 text-xs leading-relaxed">{activeCase.description}</p>
                <div className="pt-2 flex flex-wrap gap-2 font-mono text-[9px]">
                  <span className="bg-slate-900 px-2 py-0.5 border border-slate-800 text-slate-400 rounded">
                    Court Jurisdiction: {activeCase.courtJurisdiction}
                  </span>
                </div>
              </div>

              {/* SECTION 2: DIGITAL EVIDENCE MEDIA VIEWER VIEWPORT */}
              <div className="bg-slate-950 border border-slate-900 p-3.5 rounded-lg space-y-3 shadow-md font-mono">
                <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                  <h3 className="text-xs font-bold text-slate-300 tracking-wider uppercase flex items-center gap-1.5">
                    <Eye size={13} className="text-[#00f0ff]" /> Digital Evidence Terminal Viewer
                  </h3>
                  {selectedEvidence && (
                    <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider bg-emerald-950/40 px-1.5 py-0.5 rounded">
                      {selectedEvidence.type} FILE ACTIVE
                    </span>
                  )}
                </div>

                {selectedEvidence ? (
                  <div className="space-y-3">
                    
                    {/* Simulated terminal preview viewport box */}
                    <div className="bg-slate-900 rounded-lg p-4 border border-slate-800 flex flex-col justify-center relative min-h-[160px] overflow-hidden">
                      
                      {/* Grid background overlay */}
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.015)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />

                      {/* Render appropriate simulated interface depending on evidence type */}
                      {selectedEvidence.type === 'AUDIO' && (
                        <div className="flex flex-col items-center justify-center space-y-3 z-10">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                              className={`p-3 rounded-full ${isPlayingAudio ? 'bg-[#ef4444] text-white animate-pulse' : 'bg-[#00f0ff] text-slate-950'} hover:scale-105 transition-all shadow-md`}
                            >
                              {isPlayingAudio ? <Pause size={16} /> : <Play size={16} />}
                            </button>
                            <div className="text-left font-mono">
                              <span className="text-white font-bold block text-xs">{selectedEvidence.name}</span>
                              <span className="text-slate-500 text-[10px]">{selectedEvidence.hash}</span>
                            </div>
                          </div>
                          
                          {/* Simulated audio frequency waves */}
                          <div className="flex items-end justify-center gap-0.5 h-8 w-full max-w-[220px]">
                            {[12, 18, 30, 24, 10, 16, 28, 40, 25, 14, 20, 34, 18, 12, 22, 30, 15, 10, 24, 14].map((h, i) => (
                              <div
                                key={i}
                                className={`w-1 rounded transition-all duration-300 ${isPlayingAudio ? 'bg-[#00f0ff]' : 'bg-slate-700'}`}
                                style={{ height: isPlayingAudio ? `${Math.max(4, Math.min(40, h * (Math.random() + 0.5)))}px` : '4px' }}
                              />
                            ))}
                          </div>
                          <span className="text-[10px] text-slate-500 text-center uppercase tracking-widest">
                            {isPlayingAudio ? 'Playing Stream...' : 'Voice Spoofing Record Stream'}
                          </span>
                        </div>
                      )}

                      {selectedEvidence.type === 'IMAGE' && (
                        <div className="flex flex-col items-center justify-center space-y-2 z-10 text-center">
                          <span className="text-5xl text-[#8b5cf6] animate-pulse">📷</span>
                          <div className="text-left font-mono text-center">
                            <span className="text-white font-bold text-xs">{selectedEvidence.name}</span>
                            <span className="text-slate-500 text-[10px] block">{selectedEvidence.hash}</span>
                          </div>
                          <p className="text-[11px] text-[#8b5cf6] font-bold uppercase tracking-wider bg-[#8b5cf6]/10 px-2 py-0.5 rounded border border-[#8b5cf6]/20">
                            CCTV Target Frame #88214 Captured
                          </p>
                        </div>
                      )}

                      {selectedEvidence.type === 'FINANCIAL' && (
                        <div className="flex flex-col items-center justify-center space-y-2 z-10 text-center">
                          <span className="text-5xl text-emerald-400">💵</span>
                          <div className="text-left font-mono text-center">
                            <span className="text-white font-bold text-xs">{selectedEvidence.name}</span>
                            <span className="text-slate-500 text-[10px] block">{selectedEvidence.hash}</span>
                          </div>
                          <p className="text-[11px] text-emerald-400 font-bold uppercase tracking-wider bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-900/30">
                            UPI CASCADE TRACKER VERIFIED
                          </p>
                        </div>
                      )}

                      {selectedEvidence.type === 'DOCUMENT' && (
                        <div className="flex flex-col items-center justify-center space-y-2 z-10 text-center">
                          <span className="text-5xl text-slate-300">📄</span>
                          <div className="text-left font-mono text-center">
                            <span className="text-white font-bold text-xs">{selectedEvidence.name}</span>
                            <span className="text-slate-500 text-[10px] block">{selectedEvidence.hash}</span>
                          </div>
                          <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                            Biometric Aadhaar Registry Sheet
                          </p>
                        </div>
                      )}

                      {/* Absolute Positioning UI elements */}
                      <div className="absolute top-2 right-2 text-[8px] text-slate-500">INGESTION TIMECODE: {selectedEvidence.ingestedAt}</div>
                    </div>

                    {/* Metadata & Analysis Details */}
                    <div className="bg-slate-900/40 p-3 rounded border border-slate-800/80 text-xs">
                      <div className="text-slate-400 uppercase text-[9px] font-bold mb-1 flex items-center gap-1">
                        <FileText size={10} /> Forensic Analyst Investigation Logs:
                      </div>
                      <p className="text-slate-300 leading-normal">{selectedEvidence.analystNotes}</p>
                    </div>

                    {/* Action controls */}
                    <div className="flex justify-end gap-2 font-mono text-[10px]">
                      <button
                        onClick={() => triggerNotification(`DOWNLOADING EVIDENCE: ${selectedEvidence.name} TO LOCAL DIRECTORY.`)}
                        className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 px-3 py-1.5 rounded flex items-center gap-1.5 transition-colors"
                      >
                        <Download size={12} /> Download Raw File
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 text-center text-slate-500 text-xs font-mono">No evidence selected. Please select from locker.</div>
                )}
              </div>

              {/* SECTION 3: TACTICAL INVESTIGATION CASE CHRONOLOGY TIMELINE */}
              <div className="bg-slate-950 border border-slate-900 p-3.5 rounded-lg space-y-3 shadow-md font-mono">
                <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                  <h3 className="text-xs font-bold text-slate-300 tracking-wider uppercase flex items-center gap-1.5">
                    <ClipboardList size={13} className="text-[#8b5cf6]" /> Procedural Case Chronology Ledger
                  </h3>
                  <span className="text-[9px] text-[#8b5cf6] font-bold">STATE CERTIFIED TIMESTAMPS</span>
                </div>

                <div className="relative border-l-2 border-slate-800 pl-4 ml-2 space-y-4">
                  {activeCase.caseTimeline.map((item, idx) => (
                    <div key={idx} className="relative space-y-1">
                      
                      {/* Timeline dot */}
                      <div className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-[#8b5cf6] ring-4 ring-slate-950" />
                      
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-[#8b5cf6] font-bold uppercase">{item.date} {item.time}</span>
                        <span className="text-slate-500">By: {item.actor}</span>
                      </div>
                      
                      <h4 className="text-xs font-black text-slate-200">{item.title}</h4>
                      <p className="text-[11px] text-slate-400 leading-normal">{item.desc}</p>
                      
                      {item.verified && (
                        <div className="flex items-center gap-1 text-[9px] text-emerald-400">
                          <CheckCircle2 size={10} /> Verified Record Entries
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 4: REAL-TIME COLLABORATIVE INVESTIGATION NOTES LEDGER */}
              <div className="bg-slate-950 border border-slate-900 p-3.5 rounded-lg space-y-3 shadow-md font-mono">
                <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                  <h3 className="text-xs font-bold text-slate-300 tracking-wider uppercase flex items-center gap-1.5">
                    <BookOpen size={13} className="text-amber-400" /> Active Investigation Notes ledger
                  </h3>
                  <span className="text-[9px] text-amber-400 font-bold uppercase tracking-wider bg-amber-500/10 px-1.5 py-0.5 rounded">
                    Collaborative Notebook
                  </span>
                </div>

                {/* Form to submit a new note */}
                <form onSubmit={handleAddNote} className="space-y-3">
                  <textarea
                    rows={2}
                    value={newNoteText}
                    onChange={(e) => setNewNoteText(e.target.value)}
                    placeholder="Input target trace findings, forensic summaries, or suspect co-conspiracies..."
                    className="w-full bg-slate-900 border border-slate-800 rounded p-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#00f0ff] transition-colors"
                  />
                  
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-500 text-[10px]">Security Tier:</span>
                      <div className="flex gap-1">
                        {(['SECRET', 'RESTRICTED', 'CONFIDENTIAL'] as const).map((level) => (
                          <button
                            key={level}
                            type="button"
                            onClick={() => setNoteClassification(level)}
                            className={`px-2 py-0.5 rounded text-[9px] font-bold border transition-colors ${
                              noteClassification === level
                                ? 'bg-amber-500/15 text-amber-400 border-amber-500/40'
                                : 'bg-slate-900 text-slate-500 border-slate-800 hover:text-slate-300'
                            }`}
                          >
                            {level}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={!newNoteText.trim()}
                      className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold px-3 py-1.5 rounded text-[11px] uppercase tracking-wider disabled:opacity-40 transition-colors flex items-center gap-1.5"
                    >
                      <Plus size={12} /> Post Stamped Note
                    </button>
                  </div>
                </form>

                {/* Dynamic List of Notes */}
                <div className="space-y-2 border-t border-slate-900 pt-3">
                  {activeCase.notes.map((note) => (
                    <div key={note.id} className="p-2.5 bg-slate-900/50 rounded border border-slate-800/80 text-[11px] space-y-1">
                      <div className="flex justify-between items-center text-[9px] text-slate-500">
                        <span className="text-slate-300 font-bold">{note.author}</span>
                        <span>{note.timestamp}</span>
                      </div>
                      <p className="text-slate-300 leading-normal">{note.text}</p>
                      
                      <div className="pt-1 flex justify-between items-center border-t border-slate-800/40 text-[8px] text-slate-500">
                        <span className="text-red-400 font-bold">CLASSIFICATION: {note.classification}</span>
                        <span>UUID: {note.id}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}
        </main>

        {/* ==========================================
            RIGHT COLUMN: EVIDENCE LOCKER CHECKLIST & COURT STATUS TRACKER (3 COLS)
            ========================================== */}
        <aside className="col-span-12 lg:col-span-3 border-l border-slate-900 bg-slate-950/40 flex flex-col overflow-hidden h-[60vh] lg:h-auto font-mono">
          
          {/* EVIDENCE LOCKER CHECKLIST INDEX */}
          <div className="p-4 border-b border-slate-900 bg-slate-950 flex flex-col overflow-hidden h-[45%]">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[10px] font-bold text-slate-400 tracking-wider uppercase flex items-center gap-1">
                <Paperclip size={12} className="text-[#00f0ff]" /> Secured Evidence Locker
              </h3>
              <span className="text-[8px] text-emerald-400 font-bold">CERTIFIED CHECKSUM</span>
            </div>

            <div className="flex-1 overflow-y-auto space-y-1.5 scrollbar-thin scrollbar-thumb-slate-900 scrollbar-track-transparent pr-1">
              {activeCase?.evidenceLocker.map((item) => {
                const isSelected = selectedEvidenceId === item.id;
                
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      setSelectedEvidenceId(item.id);
                      triggerNotification(`LOADED DIGITAL PREVIEW MATRIX: ${item.name}`);
                    }}
                    className={`p-2 rounded cursor-pointer transition-all flex items-start gap-2.5 border ${
                      isSelected 
                        ? 'bg-[#00f0ff]/10 border-[#00f0ff]/30 text-white font-bold' 
                        : 'bg-slate-900/50 border-slate-900 hover:bg-slate-900/80 text-slate-400'
                    }`}
                  >
                    <span className="text-xs pt-0.5">
                      {item.type === 'AUDIO' ? '🎵' : 
                       item.type === 'IMAGE' ? '📷' : 
                       item.type === 'FINANCIAL' ? '💵' : '📄'}
                    </span>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center text-[8px] text-slate-500 mb-0.5">
                        <span className="font-bold text-slate-400">{item.id}</span>
                        <span>{item.ingestedAt.split(' ')[1]}</span>
                      </div>
                      <h4 className="text-[10px] truncate block text-slate-200">{item.name}</h4>
                      <code className="text-[8px] text-slate-500 truncate block">{item.hash}</code>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* COURT JUDICIAL PROCEEDING PIPELINE */}
          <div className="p-4 border-t border-slate-900 bg-slate-950 flex flex-col overflow-hidden h-[55%]">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[10px] font-bold text-slate-400 tracking-wider uppercase flex items-center gap-1">
                <Scale size={12} className="text-amber-400" /> Court Proceeding Pipeline
              </h3>
              <span className="text-[8px] text-amber-400 font-bold">FAST TRACK STATUS</span>
            </div>

            {activeCase && (
              <div className="flex-1 flex flex-col justify-between overflow-hidden space-y-3 font-mono text-xs">
                
                {/* Court Details */}
                <div className="bg-slate-900/60 p-2.5 rounded border border-slate-800 space-y-1">
                  <div>Judge: <span className="text-white font-bold">{activeCase.courtTimeline.judge}</span></div>
                  <div>Prosecutor: <span className="text-white font-bold">{activeCase.courtTimeline.prosecutor}</span></div>
                  <div className="text-red-400">Next Case Hearing: <span className="font-bold">{activeCase.courtTimeline.nextHearing}</span></div>
                </div>

                {/* Progress Visual Bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[9px] text-slate-400 uppercase font-bold">
                    <span>Judicial Progression Timeline</span>
                    <span>{activeCase.courtTimeline.progressPercent}% Complete</span>
                  </div>
                  <div className="w-full bg-slate-900 h-1.5 rounded overflow-hidden border border-slate-800">
                    <div 
                      className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-500" 
                      style={{ width: `${activeCase.courtTimeline.progressPercent}%` }}
                    />
                  </div>
                </div>

                {/* Hearing Logs Ledger */}
                <div className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-thin scrollbar-thumb-slate-900 scrollbar-track-transparent">
                  <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold block">Hearing Logs Register</span>
                  
                  {activeCase.courtTimeline.hearings.map((h, idx) => (
                    <div key={idx} className="p-2 bg-slate-900/40 rounded border border-slate-900 text-[10px] space-y-1">
                      <div className="flex justify-between items-center text-[8px] text-[#00f0ff] font-bold">
                        <span>Hearing Date: {h.date}</span>
                        <span>PASSED</span>
                      </div>
                      <p className="text-slate-300 font-bold leading-normal">{h.summary}</p>
                      <div className="text-slate-500 text-[9px] leading-snug pl-1.5 border-l border-amber-500/50">
                        Result: <span className="text-slate-400">{h.result}</span>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}
          </div>

        </aside>

      </div>

      {/* FOOTER WARFARE CLASSIFICATION MARKER */}
      <footer className="bg-slate-950/80 border-t border-slate-900 text-center py-1.5 text-[9px] font-mono tracking-widest text-slate-500 z-10 uppercase">
        RESTRICTED STATE COURT PROTOCOL ACTIVE. COGNIZANCE OF TRANSACTIONS SECURED UNDER ELECTRONIC EVIDENCE LAW (SEC 65B INDIAN EVIDENCE ACT).
      </footer>

    </div>
  );
}