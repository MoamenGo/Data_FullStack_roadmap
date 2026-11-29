import React, { useState, useEffect, useMemo } from 'react';
import {
  CheckCircle2,
  Circle,
  BookOpen,
  Code,
  Server,
  Database,
  Cloud,
  Layers,
  Cpu,
  Search,
  Filter,
  ExternalLink,
  ChevronRight,
  Download,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  Terminal,
  FileText,
  LayoutGrid,
  GitBranch,
  Settings,
  Check,
  X,
  Zap,
  Award,
  Globe,
  Share2,
  MessageSquare,
  ArrowUpRight,
  Workflow,
  Briefcase,
  Upload,
  HelpCircle,
  Target
} from 'lucide-react';

import { getRoadmapData, PHASES, CATEGORIES, JOB_INSIGHTS } from './data.js';
import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { Browser } from '@capacitor/browser';
import { InAppBrowser, DefaultWebViewOptions, ToolbarPosition } from '@capacitor/inappbrowser';

const isNative = Capacitor.isNativePlatform();
// On Android, resources open in the app's own browser screen (toolbar with Close,
// back/forward and the address). Phone back button steps back through pages, then
// returns to the roadmap. Falls back to a Chrome tab if that fails.
const openLink = (e, url) => {
  if (!isNative) return;
  e.preventDefault();
  InAppBrowser.openInWebView({
    url,
    options: {
      ...DefaultWebViewOptions,
      showURL: true,
      showToolbar: true,
      showNavigationButtons: true,
      toolbarPosition: ToolbarPosition.TOP,
      closeButtonText: 'Close',
      android: { ...DefaultWebViewOptions.android, hardwareBack: true, allowZoom: true }
    }
  }).catch(() => Browser.open({ url }).catch(() => {}));
};
const copyText = async (text) => {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) {
    try {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok;
    } catch (e2) { return false; }
  }
};

const store = {
  get(k, fallback) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};

export default function App() {
  // State initialization
  const [selectedTrack, setSelectedTrack] = useState(() => store.get('vodafone_roadmap_tracks', {
    fe: 'React',
    be: 'Node.js',
    db: 'PostgreSQL',
    cloud: 'AWS'
  }));

  const [completedTopics, setCompletedTopics] = useState(() => store.get('vodafone_roadmap_topics', {}));
  const [userNotes, setUserNotes] = useState(() => store.get('vodafone_roadmap_notes', {}));
  const [selectedPhase, setSelectedPhase] = useState('ALL');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('roadmap'); // 'roadmap' | 'architecture' | 'checklist'
  const [modalNodeRef, setActiveNodeModal] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [exportText, setExportText] = useState(null);
  const [copied, setCopied] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);
  const [restoreText, setRestoreText] = useState('');
  const [backupMsg, setBackupMsg] = useState('');

  // Save to LocalStorage
  useEffect(() => {
    store.set('vodafone_roadmap_topics', completedTopics);
  }, [completedTopics]);

  useEffect(() => {
    store.set('vodafone_roadmap_notes', userNotes);
  }, [userNotes]);

  useEffect(() => {
    store.set('vodafone_roadmap_tracks', selectedTrack);
  }, [selectedTrack]);

  // Generate dynamic roadmap nodes based on active tracks
  const roadmapNodes = useMemo(() => {
    return getRoadmapData(selectedTrack);
  }, [selectedTrack]);

  const activeNodeModal = modalNodeRef ? roadmapNodes.find(n => n.id === modalNodeRef.id) || null : null;

  // Android hardware back button: close dialogs first, then go back to the roadmap tab, then exit.
  const backState = React.useRef({});
  backState.current = { modal: !!modalNodeRef, confirmReset, exportOpen: exportText !== null, backupOpen, activeTab };
  useEffect(() => {
    if (!isNative) return;
    const h = CapApp.addListener('backButton', () => {
      const b = backState.current;
      if (b.confirmReset) setConfirmReset(false);
      else if (b.backupOpen) setBackupOpen(false);
      else if (b.exportOpen) setExportText(null);
      else if (b.modal) setActiveNodeModal(null);
      else if (b.activeTab !== 'roadmap') setActiveTab('roadmap');
      else CapApp.exitApp();
    });
    return () => { h.then(x => x.remove()); };
  }, []);

  const backupJson = () => JSON.stringify({ app: 'senior-fullstack-roadmap', version: 2, exportedAt: new Date().toISOString(), tracks: selectedTrack, topics: completedTopics, notes: userNotes }, null, 2);
  const doRestore = () => {
    try {
      const d = JSON.parse(restoreText);
      if (!d || typeof d !== 'object' || (!d.topics && !d.notes)) throw new Error('bad');
      if (d.topics && typeof d.topics === 'object') setCompletedTopics(d.topics);
      if (d.notes && typeof d.notes === 'object') setUserNotes(d.notes);
      if (d.tracks && d.tracks.fe && d.tracks.be) setSelectedTrack(d.tracks);
      setBackupMsg('Restored. Your progress and notes are back.');
      setRestoreText('');
    } catch (e) {
      setBackupMsg('That doesn\'t look like a backup from this app. Paste the full text you copied.');
    }
  };

  // Total topics count & completed count calculation
  const { totalSubtopicsCount, completedSubtopicsCount, completionPercentage } = useMemo(() => {
    let total = 0;
    let done = 0;

    roadmapNodes.forEach(node => {
      node.subtopics.forEach(sub => {
        total++;
        if (completedTopics[sub.id]) {
          done++;
        }
      });
    });

    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { totalSubtopicsCount: total, completedSubtopicsCount: done, completionPercentage: pct };
  }, [roadmapNodes, completedTopics]);

  // Toggle subtopic check state
  const toggleSubtopic = (subtopicId) => {
    setCompletedTopics(prev => ({
      ...prev,
      [subtopicId]: !prev[subtopicId]
    }));
  };

  // Filter roadmap nodes
  const filteredNodes = useMemo(() => {
    return roadmapNodes.filter(node => {
      const matchesPhase = selectedPhase === 'ALL' || node.phase === parseInt(selectedPhase);
      const matchesCategory = selectedCategory === 'ALL' || node.category === selectedCategory;
      const matchesSearch =
        searchQuery === '' ||
        node.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        node.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        node.subtopics.some(s => s.label.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesPhase && matchesCategory && matchesSearch;
    });
  }, [roadmapNodes, selectedPhase, selectedCategory, searchQuery]);

  // Reset Progress
  const handleResetProgress = () => {
    setConfirmReset(true);
  };
  const doReset = () => {
    setCompletedTopics({});
    setUserNotes({});
    store.del('vodafone_roadmap_topics');
    store.del('vodafone_roadmap_notes');
    setConfirmReset(false);
  };

  // Export Roadmap Progress as Markdown
  const handleExportMarkdown = () => {
    let content = `# Vodafone Senior Full Stack Developer Roadmap Progress\n\n`;
    content += `**Target Position:** Senior Full Stack Developer - Vodafone (Giza, Egypt / Hybrid)\n`;
    content += `**Selected Tech Stack:** ${selectedTrack.fe} (FE) | ${selectedTrack.be} (BE) | ${selectedTrack.db} (DB) | ${selectedTrack.cloud} (Cloud)\n`;
    content += `**Overall Progress:** ${completionPercentage}% (${completedSubtopicsCount}/${totalSubtopicsCount} Subtopics Completed)\n\n`;
    content += `---\n\n`;

    roadmapNodes.forEach(node => {
      content += `### ${node.phaseTitle} - ${node.title}\n`;
      content += `*Category:* ${node.category} | *Est. Duration:* ${node.duration}\n\n`;
      node.subtopics.forEach(sub => {
        const isDone = completedTopics[sub.id] ? '[x]' : '[ ]';
        content += `- ${isDone} ${sub.label}\n`;
      });
      if (userNotes[node.id]) {
        content += `\n**Personal Notes:**\n${userNotes[node.id]}\n`;
      }
      content += `\n`;
    });

    setCopied(false);
    setExportText(content);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-red-600 selection:text-white pb-20">
      
      {/* HEADER SECTION */}
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur md:sticky md:top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            
            {/* Title & Badge */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-600/20 text-red-400 border border-red-500/30">
                  <Globe className="w-3 h-3 mr-1" /> Vodafone Egypt • Hybrid Role
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                  4-7 YOE Requirement Level
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
                Senior Full Stack Developer Roadmap
              </h1>
              <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
                Curated learning matrix & free high-quality engineering resources.
              </p>
            </div>

            {/* Overall Progress Widget */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 sm:px-4 sm:py-3 flex items-center gap-4 min-w-[260px]">
              <div className="relative flex items-center justify-center">
                <svg className="w-12 h-12 transform -rotate-90">
                  <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="4" className="text-slate-800" fill="transparent" />
                  <circle
                    cx="24"
                    cy="24"
                    r="20"
                    stroke="currentColor"
                    strokeWidth="4"
                    className="text-red-500 transition-all duration-500"
                    fill="transparent"
                    strokeDasharray={125.6}
                    strokeDashoffset={125.6 - (125.6 * completionPercentage) / 100}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute text-xs font-bold text-slate-100">{completionPercentage}%</span>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center text-xs text-slate-400 mb-1">
                  <span>Overall Readiness</span>
                  <span className="font-mono text-slate-200">{completedSubtopicsCount}/{totalSubtopicsCount} Tasks</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-red-600 to-amber-500 h-full transition-all duration-500"
                    style={{ width: `${completionPercentage}%` }}
                  />
                </div>
              </div>
            </div>

          </div>

          {/* VIEW SWITCHER & TOOLBAR */}
          <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3 border-t border-slate-800/80">
            <div className="flex flex-wrap items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
              <button
                onClick={() => setActiveTab('roadmap')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  activeTab === 'roadmap'
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" /> Roadmap Canvas
              </button>
              <button
                onClick={() => setActiveTab('architecture')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  activeTab === 'architecture'
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Workflow className="w-3.5 h-3.5" /> Architecture System Map
              </button>
              <button
                onClick={() => setActiveTab('checklist')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  activeTab === 'checklist'
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Skill Checklist
              </button>
              <button
                onClick={() => setActiveTab('job')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  activeTab === 'job'
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Target className="w-3.5 h-3.5" /> Job Target
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => { setBackupMsg(''); setBackupOpen(true); }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
              >
                <Upload className="w-3.5 h-3.5" /> Backup / Restore
              </button>
              <button
                onClick={handleExportMarkdown}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
                title="Export current progress to Markdown"
              >
                <Download className="w-3.5 h-3.5" /> Export as Markdown
              </button>
              <button
                onClick={handleResetProgress}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-red-400 border border-slate-800 transition"
                title="Reset local progress data"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
          </div>

        </div>
      </header>

      {/* TRACK SELECTOR BAR */}
      <section className="bg-slate-900/60 border-b border-slate-800/80 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            <div className="flex items-center gap-2">
              <Settings className="w-4 h-4 text-red-500" />
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Tailor Your Stack Track:
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {/* FE Track */}
              <div className="flex items-center bg-slate-950 rounded-lg border border-slate-800 px-2.5 py-1">
                <span className="text-[10px] text-slate-500 uppercase font-mono mr-2">FE:</span>
                <select
                  value={selectedTrack.fe}
                  onChange={(e) => setSelectedTrack({ ...selectedTrack, fe: e.target.value })}
                  className="bg-transparent text-xs text-slate-200 focus:outline-none cursor-pointer w-full"
                >
                  <option value="React" className="bg-slate-900">React / Next.js</option>
                  <option value="Angular" className="bg-slate-900">Angular</option>
                  <option value="Vue" className="bg-slate-900">Vue.js</option>
                </select>
              </div>

              {/* BE Track */}
              <div className="flex items-center bg-slate-950 rounded-lg border border-slate-800 px-2.5 py-1">
                <span className="text-[10px] text-slate-500 uppercase font-mono mr-2">BE:</span>
                <select
                  value={selectedTrack.be}
                  onChange={(e) => setSelectedTrack({ ...selectedTrack, be: e.target.value })}
                  className="bg-transparent text-xs text-slate-200 focus:outline-none cursor-pointer w-full"
                >
                  <option value="Node.js" className="bg-slate-900">Node.js (TypeScript)</option>
                  <option value=".NET Core" className="bg-slate-900">.NET Core (C#)</option>
                  <option value="Java Spring" className="bg-slate-900">Java Spring Boot</option>
                  <option value="Python" className="bg-slate-900">Python (FastAPI)</option>
                  <option value="Go" className="bg-slate-900">Go (Golang)</option>
                </select>
              </div>

              {/* DB Track */}
              <div className="flex items-center bg-slate-950 rounded-lg border border-slate-800 px-2.5 py-1">
                <span className="text-[10px] text-slate-500 uppercase font-mono mr-2">DB:</span>
                <select
                  value={selectedTrack.db}
                  onChange={(e) => setSelectedTrack({ ...selectedTrack, db: e.target.value })}
                  className="bg-transparent text-xs text-slate-200 focus:outline-none cursor-pointer w-full"
                >
                  <option value="PostgreSQL" className="bg-slate-900">PostgreSQL</option>
                  <option value="MySQL" className="bg-slate-900">MySQL</option>
                  <option value="SQL Server" className="bg-slate-900">SQL Server</option>
                </select>
              </div>

              {/* Cloud Track */}
              <div className="flex items-center bg-slate-950 rounded-lg border border-slate-800 px-2.5 py-1">
                <span className="text-[10px] text-slate-500 uppercase font-mono mr-2">Cloud:</span>
                <select
                  value={selectedTrack.cloud}
                  onChange={(e) => setSelectedTrack({ ...selectedTrack, cloud: e.target.value })}
                  className="bg-transparent text-xs text-slate-200 focus:outline-none cursor-pointer w-full"
                >
                  <option value="AWS" className="bg-slate-900">AWS</option>
                  <option value="Azure" className="bg-slate-900">Azure</option>
                  <option value="GCP" className="bg-slate-900">Google Cloud (GCP)</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT AREA */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">

        {/* ROADMAP CANVAS TAB */}
        {activeTab === 'roadmap' && (
          <div>
            
            {/* SEARCH & FILTER BAR */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 mb-6 bg-slate-900 border border-slate-800 p-3 rounded-xl">
              
              {/* Search */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search skills, topics, tech stack (e.g. Docker, React, PostgreSQL)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-red-500 transition"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Filters */}
              <div className="flex flex-wrap items-center gap-2">
                
                {/* Phase Filter */}
                <select
                  value={selectedPhase}
                  onChange={(e) => setSelectedPhase(e.target.value)}
                  className="bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-red-500"
                >
                  <option value="ALL">All Phases (1-{PHASES.length})</option>
                  {PHASES.map(p => <option key={p.n} value={p.n}>Phase {p.n}: {p.short}</option>)}
                </select>

                {/* Category Filter */}
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-red-500"
                >
                  <option value="ALL">All Categories</option>
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="Database">Database</option>
                  <option value="DevOps/Cloud">DevOps & Cloud</option>
                  <option value="Career">Career & Domain</option>
                  <option value="Architecture/Senior">Architecture & Senior</option>
                </select>

              </div>
            </div>

            {/* ROADMAP GRID BY PHASES */}
            {PHASES.map(p => p.n).map(phaseNum => {
              const phaseNodes = filteredNodes.filter(n => n.phase === phaseNum);
              if (phaseNodes.length === 0) return null;

              const phaseTitle = phaseNodes[0].phaseTitle;

              return (
                <div key={phaseNum} className="mb-10">
                  {/* Phase Header Banner */}
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-red-600/20 border border-red-500/30 flex items-center justify-center font-bold text-red-400 text-sm">
                        0{phaseNum}
                      </div>
                      <h2 className="text-lg font-bold text-slate-100">{phaseTitle}</h2>
                    </div>
                    <span className="text-xs text-slate-400 font-mono">
                      {phaseNodes.length} Core Skill Modules
                    </span>
                  </div>

                  {/* Nodes Cards Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {phaseNodes.map(node => {
                      const completedCount = node.subtopics.filter(s => completedTopics[s.id]).length;
                      const isFullyDone = completedCount === node.subtopics.length && node.subtopics.length > 0;

                      return (
                        <div
                          key={node.id}
                          className={`group relative flex flex-col justify-between bg-slate-900/90 border rounded-xl p-5 transition-all duration-200 hover:shadow-lg hover:shadow-red-950/20 ${
                            isFullyDone
                              ? 'border-emerald-500/40 bg-slate-900/40'
                              : 'border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <div>
                            {/* Card Top Row */}
                            <div className="flex items-center justify-between gap-2 mb-3">
                              <span className={`text-[10px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded ${
                                node.category === 'Frontend' ? 'bg-cyan-950 text-cyan-400 border border-cyan-800/50' :
                                node.category === 'Backend' ? 'bg-violet-950 text-violet-400 border border-violet-800/50' :
                                node.category === 'Database' ? 'bg-amber-950 text-amber-400 border border-amber-800/50' :
                                node.category === 'DevOps/Cloud' ? 'bg-blue-950 text-blue-400 border border-blue-800/50' :
                                node.category === 'Career' ? 'bg-rose-950 text-rose-300 border border-rose-800/50' :
                                'bg-emerald-950 text-emerald-400 border border-emerald-800/50'
                              }`}>
                                {node.category}
                              </span>

                              <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                                ⏱️ {node.duration}
                              </span>
                            </div>

                            {/* Node Title */}
                            <h3 className="text-base font-bold text-slate-100 group-hover:text-red-400 transition-colors mb-2">
                              {node.title}
                            </h3>

                            {/* Summary */}
                            <p className="text-xs text-slate-400 line-clamp-2 mb-4 leading-relaxed">
                              {node.summary}
                            </p>

                            {/* Subtopic Checklist Quick Preview */}
                            <div className="space-y-1.5 mb-5 bg-slate-950/60 border border-slate-800/60 rounded-lg p-2.5">
                              {node.subtopics.map(sub => (
                                <div
                                  key={sub.id}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleSubtopic(sub.id);
                                  }}
                                  className="flex items-start gap-2 text-xs cursor-pointer select-none group/item hover:text-slate-200"
                                >
                                  {completedTopics[sub.id] ? (
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                                  ) : (
                                    <Circle className="w-3.5 h-3.5 text-slate-600 group-hover/item:text-slate-400 mt-0.5 shrink-0" />
                                  )}
                                  <span className={`line-clamp-1 ${completedTopics[sub.id] ? 'line-through text-slate-500' : 'text-slate-300'}`}>
                                    {sub.label}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Card Footer */}
                          <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between">
                            <span className="text-xs text-slate-400 font-mono">
                              {completedCount}/{node.subtopics.length} Tasks
                            </span>

                            <button
                              onClick={() => setActiveNodeModal(node)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-red-400 hover:text-red-300 transition"
                            >
                              Blueprint & Free Resources <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          </div>

                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {filteredNodes.length === 0 && (
              <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-xl">
                <Search className="w-8 h-8 mx-auto text-slate-600 mb-2" />
                <h3 className="text-base font-semibold text-slate-300">No skill modules found</h3>
                <p className="text-xs text-slate-500 mt-1">Try adjusting your search keywords or phase filters.</p>
              </div>
            )}

          </div>
        )}

        {/* SYSTEM ARCHITECTURE FLOW VIEW */}
        {activeTab === 'architecture' && (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                <Workflow className="w-5 h-5 text-red-500" /> Enterprise Full-Stack System Architecture Map
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Visualizing how all requirements fit into a scalable production telecom environment. Click any node to open its learning blueprint.
              </p>
            </div>

            {/* ARCHITECTURE DIAGRAM FLOW */}
            <div className="space-y-6">
              
              {/* Layer 1: Client Layer */}
              <div className="border border-cyan-800/40 bg-cyan-950/20 rounded-xl p-4">
                <div className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Globe className="w-4 h-4" /> Client Layer (Phase 1 & 2)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div
                    onClick={() => setActiveNodeModal(roadmapNodes.find(n => n.id === 'p1-html-css'))}
                    className="bg-slate-950 border border-slate-800 p-3 rounded-lg cursor-pointer hover:border-cyan-500 transition"
                  >
                    <div className="text-xs font-bold text-slate-200">Semantic Web Client</div>
                    <div className="text-[10px] text-slate-400">HTML5 / CSS3 / Web Vitals</div>
                  </div>
                  <div
                    onClick={() => setActiveNodeModal(roadmapNodes.find(n => n.id === 'p2-framework'))}
                    className="bg-slate-950 border border-slate-800 p-3 rounded-lg cursor-pointer hover:border-cyan-500 transition"
                  >
                    <div className="text-xs font-bold text-cyan-300">{selectedTrack.fe} SPA Application</div>
                    <div className="text-[10px] text-slate-400">TypeScript / State Management</div>
                  </div>
                  <div
                    onClick={() => setActiveNodeModal(roadmapNodes.find(n => n.id === 'p2-nextjs'))}
                    className="bg-slate-950 border border-slate-800 p-3 rounded-lg cursor-pointer hover:border-cyan-500 transition"
                  >
                    <div className="text-xs font-bold text-slate-200">Next.js SSR & Server Actions</div>
                    <div className="text-[10px] text-slate-400">Edge Caching / Streaming RSC</div>
                  </div>
                </div>
              </div>

              {/* Flow Connector Arrow */}
              <div className="text-center font-mono text-slate-600 text-xs">
                ⬇️ HTTP / HTTPS / GraphQL Queries / WebSockets ⬇️
              </div>

              {/* Layer 2: API Gateway & Security */}
              <div className="border border-violet-800/40 bg-violet-950/20 rounded-xl p-4">
                <div className="text-xs font-mono font-bold text-violet-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" /> API Gateway & Authentication (Phase 3 & 4)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div
                    onClick={() => setActiveNodeModal(roadmapNodes.find(n => n.id === 'p3-security'))}
                    className="bg-slate-950 border border-slate-800 p-3 rounded-lg cursor-pointer hover:border-violet-500 transition"
                  >
                    <div className="text-xs font-bold text-slate-200">Identity & JWT Auth Guard</div>
                    <div className="text-[10px] text-slate-400">OAuth 2.0 / OpenID / OWASP Protections</div>
                  </div>
                  <div
                    onClick={() => setActiveNodeModal(roadmapNodes.find(n => n.id === 'p4-api-design'))}
                    className="bg-slate-950 border border-slate-800 p-3 rounded-lg cursor-pointer hover:border-violet-500 transition"
                  >
                    <div className="text-xs font-bold text-violet-300">REST & GraphQL Gateway</div>
                    <div className="text-[10px] text-slate-400">OpenAPI Spec / DataLoader Batching</div>
                  </div>
                </div>
              </div>

              {/* Flow Connector Arrow */}
              <div className="text-center font-mono text-slate-600 text-xs">
                ⬇️ Dependency Injected Service Contracts ⬇️
              </div>

              {/* Layer 3: Enterprise Back-End & Data Layer */}
              <div className="border border-amber-800/40 bg-amber-950/20 rounded-xl p-4">
                <div className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Database className="w-4 h-4" /> Microservices & Data Layer (Phase 3 & 4)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div
                    onClick={() => setActiveNodeModal(roadmapNodes.find(n => n.id === 'p3-backend-arch'))}
                    className="bg-slate-950 border border-slate-800 p-3 rounded-lg cursor-pointer hover:border-amber-500 transition"
                  >
                    <div className="text-xs font-bold text-amber-300">{selectedTrack.be} Microservice</div>
                    <div className="text-[10px] text-slate-400">Clean Architecture / Business Logic</div>
                  </div>
                  <div
                    onClick={() => setActiveNodeModal(roadmapNodes.find(n => n.id === 'p3-sqldb'))}
                    className="bg-slate-950 border border-slate-800 p-3 rounded-lg cursor-pointer hover:border-amber-500 transition"
                  >
                    <div className="text-xs font-bold text-slate-200">Relational DB ({selectedTrack.db})</div>
                    <div className="text-[10px] text-slate-400">ACID Transactions / Indexing</div>
                  </div>
                  <div
                    onClick={() => setActiveNodeModal(roadmapNodes.find(n => n.id === 'p3-nosqldb'))}
                    className="bg-slate-950 border border-slate-800 p-3 rounded-lg cursor-pointer hover:border-amber-500 transition"
                  >
                    <div className="text-xs font-bold text-slate-200">MongoDB Document Store</div>
                    <div className="text-[10px] text-slate-400">Aggregation Pipelines / Event Logs</div>
                  </div>
                  <div
                    onClick={() => setActiveNodeModal(roadmapNodes.find(n => n.id === 'p3-redis'))}
                    className="bg-slate-950 border border-slate-800 p-3 rounded-lg cursor-pointer hover:border-amber-500 transition"
                  >
                    <div className="text-xs font-bold text-slate-200">Redis Cache</div>
                    <div className="text-[10px] text-slate-400">Cache-Aside / Rate Limits / Sessions</div>
                  </div>
                  <div
                    onClick={() => setActiveNodeModal(roadmapNodes.find(n => n.id === 'p4-messaging'))}
                    className="bg-slate-950 border border-slate-800 p-3 rounded-lg cursor-pointer hover:border-amber-500 transition"
                  >
                    <div className="text-xs font-bold text-slate-200">Kafka / RabbitMQ</div>
                    <div className="text-[10px] text-slate-400">Events / Outbox / Sagas</div>
                  </div>
                  <div
                    onClick={() => setActiveNodeModal(roadmapNodes.find(n => n.id === 'p3-spring'))}
                    className="bg-slate-950 border border-slate-800 p-3 rounded-lg cursor-pointer hover:border-amber-500 transition"
                  >
                    <div className="text-xs font-bold text-slate-200">Spring Boot Services</div>
                    <div className="text-[10px] text-slate-400">JPA / Security / Actuator</div>
                  </div>
                </div>
              </div>

              {/* Flow Connector Arrow */}
              <div className="text-center font-mono text-slate-600 text-xs">
                ⬇️ Containerized Deployment & Cluster Management ⬇️
              </div>

              {/* Layer 4: Infrastructure & Cloud */}
              <div className="border border-blue-800/40 bg-blue-950/20 rounded-xl p-4">
                <div className="text-xs font-mono font-bold text-blue-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Cloud className="w-4 h-4" /> Infrastructure & DevOps (Phase 4 & 5)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div
                    onClick={() => setActiveNodeModal(roadmapNodes.find(n => n.id === 'p4-docker'))}
                    className="bg-slate-950 border border-slate-800 p-3 rounded-lg cursor-pointer hover:border-blue-500 transition"
                  >
                    <div className="text-xs font-bold text-slate-200">Docker Containers</div>
                    <div className="text-[10px] text-slate-400">Multi-stage builds / Compose</div>
                  </div>
                  <div
                    onClick={() => setActiveNodeModal(roadmapNodes.find(n => n.id === 'p4-k8s'))}
                    className="bg-slate-950 border border-slate-800 p-3 rounded-lg cursor-pointer hover:border-blue-500 transition"
                  >
                    <div className="text-xs font-bold text-slate-200">Kubernetes Clusters</div>
                    <div className="text-[10px] text-slate-400">Pods / Ingress / Helm Charts</div>
                  </div>
                  <div
                    onClick={() => setActiveNodeModal(roadmapNodes.find(n => n.id === 'p5-cloud-platform'))}
                    className="bg-slate-950 border border-slate-800 p-3 rounded-lg cursor-pointer hover:border-blue-500 transition"
                  >
                    <div className="text-xs font-bold text-blue-300">{selectedTrack.cloud} Cloud Platform</div>
                    <div className="text-[10px] text-slate-400">VPC / IAM / CI-CD Pipelines</div>
                  </div>
                  <div
                    onClick={() => setActiveNodeModal(roadmapNodes.find(n => n.id === 'p5-cicd'))}
                    className="bg-slate-950 border border-slate-800 p-3 rounded-lg cursor-pointer hover:border-blue-500 transition"
                  >
                    <div className="text-xs font-bold text-slate-200">CI/CD & Quality Gates</div>
                    <div className="text-[10px] text-slate-400">Jenkins / Actions / SonarQube</div>
                  </div>
                  <div
                    onClick={() => setActiveNodeModal(roadmapNodes.find(n => n.id === 'p5-observability'))}
                    className="bg-slate-950 border border-slate-800 p-3 rounded-lg cursor-pointer hover:border-blue-500 transition"
                  >
                    <div className="text-xs font-bold text-slate-200">Observability</div>
                    <div className="text-[10px] text-slate-400">OpenTelemetry / Prometheus / Grafana</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* SKILL CHECKLIST & PROGRESS TAB */}
        {activeTab === 'checklist' && (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
              <div>
                <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Full Requirements Master Checklist
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Track your mastery item by item across all {roadmapNodes.length} engineering modules.
                </p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-extrabold text-emerald-400 font-mono">
                  {completionPercentage}%
                </span>
                <div className="text-xs text-slate-500">Total Completion</div>
              </div>
            </div>

            <div className="space-y-6">
              {roadmapNodes.map(node => (
                <div key={node.id} className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                      <span className="text-xs font-mono text-red-400 bg-red-950/60 px-2 py-0.5 rounded">
                        P{node.phase}
                      </span>
                      {node.title}
                    </h3>
                    <span className="text-xs font-mono text-slate-500">
                      {node.subtopics.filter(s => completedTopics[s.id]).length} / {node.subtopics.length} Done
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {node.subtopics.map(sub => (
                      <div
                        key={sub.id}
                        onClick={() => toggleSubtopic(sub.id)}
                        className={`flex items-start gap-2.5 p-2 rounded-lg border text-xs cursor-pointer select-none transition ${
                          completedTopics[sub.id]
                            ? 'bg-emerald-950/20 border-emerald-800/40 text-slate-300'
                            : 'bg-slate-900/60 border-slate-800/60 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        {completedTopics[sub.id] ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                        )}
                        <span className={completedTopics[sub.id] ? 'line-through text-slate-500' : 'text-slate-300'}>
                          {sub.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* JOB TARGET TAB */}
        {activeTab === 'job' && (
          <div className="space-y-5">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
              <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2"><Briefcase className="w-5 h-5 text-red-500" /> What VOIS Egypt senior full-stack roles ask for</h2>
              <p className="text-xs text-slate-400 mt-1">Summarised from Vodafone / VOIS Cairo & Giza postings found in {JOB_INSIGHTS.updated}. Check the live job before you apply.</p>
              <div className="mt-5 space-y-2">
                {JOB_INSIGHTS.stacks.map(r => (
                  <div key={r.stack} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 p-3 rounded-lg bg-slate-950 border border-slate-800">
                    <div>
                      <div className="text-sm font-semibold text-slate-100">{r.stack}</div>
                      <div className="text-xs text-slate-400">{r.note}</div>
                    </div>
                    <span className={`self-start sm:self-auto text-[10px] font-semibold px-2 py-0.5 rounded ${r.freq === 'Most common' ? 'bg-red-600/20 text-red-300 border border-red-500/30' : r.freq === 'Common' ? 'bg-amber-950 text-amber-300 border border-amber-800/50' : 'bg-slate-800 text-slate-300'}`}>{r.freq}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <h3 className="text-sm font-bold text-slate-200 mb-2">Experience</h3>
                <p className="text-sm text-slate-300">{JOB_INSIGHTS.experience}</p>
                <h3 className="text-sm font-bold text-slate-200 mt-4 mb-2">Tools & ways of working named in postings</h3>
                <div className="flex flex-wrap gap-1.5">
                  {JOB_INSIGHTS.tools.map(t => <span key={t} className="text-xs px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-300">{t}</span>)}
                </div>
              </div>
              <div className="bg-gradient-to-br from-red-950/40 to-slate-900 border border-red-800/40 rounded-xl p-5">
                <h3 className="text-sm font-bold text-red-300 mb-2 flex items-center gap-1.5"><Sparkles className="w-4 h-4" /> Recommendation</h3>
                <p className="text-sm text-slate-200">{JOB_INSIGHTS.advice}</p>
                <p className="text-xs text-slate-400 mt-3">Your current track: {selectedTrack.fe} + {selectedTrack.be} + {selectedTrack.db} + {selectedTrack.cloud}.</p>
                {!selectedTrack.be.includes('Java') && (
                  <button onClick={() => setSelectedTrack({ ...selectedTrack, be: 'Java Spring' })} className="mt-3 px-3 py-2 rounded-lg text-xs font-semibold bg-red-600 hover:bg-red-500 text-white transition">Switch back-end track to Java Spring Boot</button>
                )}
              </div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <h3 className="text-sm font-bold text-slate-200 mb-3">Your readiness by phase</h3>
              <div className="space-y-2.5">
                {PHASES.map(p => {
                  const subs = roadmapNodes.filter(n => n.phase === p.n).flatMap(n => n.subtopics);
                  const done = subs.filter(x => completedTopics[x.id]).length;
                  const pct = subs.length ? Math.round(done / subs.length * 100) : 0;
                  return (
                    <div key={p.n}>
                      <div className="flex justify-between text-xs text-slate-400 mb-1"><span>{p.n}. {p.short}</span><span className="font-mono text-slate-300">{done}/{subs.length}</span></div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden"><div className="bg-gradient-to-r from-red-600 to-amber-500 h-full transition-all duration-500" style={{ width: `${pct}%` }} /></div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

      </main>

      {/* SKILL BLUEPRINT MODAL / DRAWER */}
      {activeNodeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
            
            {/* Modal Header */}
            <div className="sticky top-0 bg-slate-900/95 border-b border-slate-800 p-5 backdrop-blur z-10 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-red-950 text-red-400 border border-red-800/50">
                    {activeNodeModal.phaseTitle}
                  </span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                    {activeNodeModal.category}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-white">{activeNodeModal.title}</h2>
              </div>
              <button
                onClick={() => setActiveNodeModal(null)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              
              {/* Summary */}
              <div>
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Overview</h4>
                <p className="text-sm text-slate-300 leading-relaxed bg-slate-950 border border-slate-800 p-3.5 rounded-xl">
                  {activeNodeModal.summary}
                </p>
              </div>

              {/* Learning Objectives */}
              {activeNodeModal.learningObjectives && (
                <div>
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Learning Objectives</h4>
                  <ul className="space-y-1.5">
                    {activeNodeModal.learningObjectives.map((o, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-300"><Zap className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />{o}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Subtopic Checklist */}
              <div>
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Key Concept Checklist
                </h4>
                <div className="space-y-2">
                  {activeNodeModal.subtopics.map(sub => (
                    <div
                      key={sub.id}
                      onClick={() => toggleSubtopic(sub.id)}
                      className="flex items-center justify-between p-3 rounded-lg border border-slate-800 bg-slate-950 cursor-pointer hover:border-slate-700 transition"
                    >
                      <div className="flex items-center gap-3">
                        {completedTopics[sub.id] ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-600" />
                        )}
                        <span className={`text-xs ${completedTopics[sub.id] ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                          {sub.label}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-500">
                        {completedTopics[sub.id] ? 'Completed' : 'Pending'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Milestone Project Blueprint */}
              {activeNodeModal.milestoneProject && (
                <div>
                  <h4 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" /> Practical Milestone Project Blueprint
                  </h4>
                  <div className="bg-gradient-to-r from-amber-950/30 to-slate-950 border border-amber-500/30 p-4 rounded-xl">
                    <h5 className="text-sm font-bold text-amber-200 mb-1">
                      {activeNodeModal.milestoneProject.title}
                    </h5>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {activeNodeModal.milestoneProject.description}
                    </p>
                  </div>
                </div>
              )}

              {/* Interview Questions */}
              {activeNodeModal.interviewQuestions && (
                <div>
                  <h4 className="text-xs font-mono font-bold text-violet-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4" /> Interview Questions to Practise
                  </h4>
                  <ol className="space-y-2">
                    {activeNodeModal.interviewQuestions.map((q, i) => (
                      <li key={i} className="flex gap-2.5 text-xs text-slate-300 bg-slate-950 border border-slate-800 rounded-lg p-3">
                        <span className="font-mono text-violet-400">Q{i + 1}</span>{q}
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Curated Free Resources */}
              <div>
                <h4 className="text-xs font-mono font-bold text-red-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" /> Curated Free Resources & Documentation
                </h4>
                <div className="grid grid-cols-1 gap-3">
                  {activeNodeModal.resources.map((res, idx) => (
                    <a
                      key={idx}
                      href={res.url}
                      onClick={(e) => openLink(e, res.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between p-3.5 rounded-xl border border-slate-800 bg-slate-950 hover:border-red-500/50 hover:bg-slate-900 transition"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                            {res.type}
                          </span>
                          <span className={`text-[10px] font-mono ${res.note ? 'text-amber-400' : 'text-emerald-400'}`}>{res.note || 'Free'}</span>
                        </div>
                        <div className="text-xs font-bold text-slate-200 group-hover:text-red-400 transition flex items-center gap-1">
                          {res.title} <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition" />
                        </div>
                        <p className="text-xs text-slate-400 mt-1">{res.description}</p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-red-400 shrink-0 ml-3 mt-1" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Personal Notes Editor */}
              <div>
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4" /> Personal Study Notes
                </h4>
                <textarea
                  rows={3}
                  placeholder="Write your personal notes, code snippets, or project ideas for this module..."
                  value={userNotes[activeNodeModal.id] || ''}
                  onChange={(e) => setUserNotes({ ...userNotes, [activeNodeModal.id]: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-red-500 transition"
                />
                <span className="text-[10px] text-slate-500 font-mono">Auto-saved to local browser storage.</span>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-slate-900 border-t border-slate-800 p-4 flex justify-end">
              <button
                onClick={() => setActiveNodeModal(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-red-600 hover:bg-red-500 text-white transition shadow"
              >
                Done / Close Blueprint
              </button>
            </div>

          </div>
        </div>
      )}


      {/* BACKUP / RESTORE DIALOG */}
      {backupOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={() => setBackupOpen(false)}>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Backup & Restore</h3>
              <button onClick={() => setBackupOpen(false)} className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4 space-y-5">
              <div>
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-1">1. Copy a backup</h4>
                <p className="text-xs text-slate-400 mb-2">Progress is saved on this device only. Copy this and keep it in a note, or paste it into the app on another device.</p>
                <button onClick={async () => setBackupMsg((await copyText(backupJson())) ? 'Backup copied to clipboard.' : 'Couldn\'t copy automatically. Long-press the text below and copy it.')} className="px-4 py-2 rounded-xl text-xs font-semibold bg-red-600 hover:bg-red-500 text-white transition inline-flex items-center gap-1.5"><Download className="w-3.5 h-3.5" /> Copy backup</button>
                <textarea readOnly value={backupJson()} onFocus={e => e.target.select()} rows={4} className="mt-2 w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-[11px] font-mono text-slate-400 focus:outline-none" />
              </div>
              <div>
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-1">2. Restore from a backup</h4>
                <textarea value={restoreText} onChange={e => setRestoreText(e.target.value)} rows={4} placeholder="Paste a backup here…" className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-red-500" />
                <button disabled={!restoreText.trim()} onClick={doRestore} className="mt-2 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-100 transition inline-flex items-center gap-1.5"><Upload className="w-3.5 h-3.5" /> Restore (replaces current progress)</button>
              </div>
              {backupMsg && <p className="text-xs text-emerald-400">{backupMsg}</p>}
            </div>
          </div>
        </div>
      )}

      {/* RESET CONFIRM DIALOG */}
      {confirmReset && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={() => setConfirmReset(false)}>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-sm w-full p-5 shadow-2xl" onClick={e => e.stopPropagation()}>
            <h3 className="text-base font-bold text-white mb-1">Reset all progress?</h3>
            <p className="text-xs text-slate-400 mb-5">This clears every checked topic and all your study notes in this browser. It can't be undone.</p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setConfirmReset(false)} className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 transition">Cancel</button>
              <button onClick={doReset} className="px-4 py-2 rounded-xl text-xs font-semibold bg-red-600 hover:bg-red-500 text-white transition">Reset everything</button>
            </div>
          </div>
        </div>
      )}

      {/* EXPORT DIALOG */}
      {exportText !== null && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={() => setExportText(null)}>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Progress as Markdown</h3>
              <button onClick={() => setExportText(null)} className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <textarea readOnly value={exportText} onFocus={e => e.target.select()} className="flex-1 min-h-[300px] m-4 bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs font-mono text-slate-300 focus:outline-none" />
            <div className="flex items-center justify-between gap-2 p-4 pt-0">
              <span className="text-[11px] text-slate-500">Copy and paste into Notes, Obsidian or a GitHub README.</span>
              <button
                onClick={async () => setCopied(await copyText(exportText))}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-red-600 hover:bg-red-500 text-white transition inline-flex items-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5" /> {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}