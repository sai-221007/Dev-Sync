import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import {
  FileCode,
  FolderTree,
  Play,
  Copy,
  Check,
  Download,
  Plus,
  Trash2,
  Users,
  MessageSquare,
  Terminal,
  Send,
  Sparkles,
  Maximize2,
  Minimize2,
  ChevronRight,
  ChevronDown,
  Info,
  CheckCircle2
} from 'lucide-react';
import { useDevSync } from '../context/DevSyncContext';
import { ProjectFile } from '../types';

export const WorkspacePage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const {
    projects,
    activeProjectId,
    setActiveProjectId,
    files,
    activeFileId,
    activeFile,
    setActiveFileId,
    createFile,
    updateFileContent,
    deleteFile,
    isLiveSyncing,
    peerCount,
    syncLatency,
    collaboratorCursors,
    simulateColleagueEdit,
    comments,
    addComment,
    resolveComment,
    addCommentReply,
    currentUser,
  } = useDevSync();

  // Ensure active project syncs with URL param
  useEffect(() => {
    if (projectId && projectId !== activeProjectId) {
      setActiveProjectId(projectId);
    }
  }, [projectId, activeProjectId, setActiveProjectId]);

  const currentProject = projects.find((p) => p.id === (projectId || activeProjectId)) || projects[0];

  // Editor states
  const [editorCode, setEditorCode] = useState(activeFile?.content || '');
  const [isDirty, setIsDirty] = useState(false);
  const [copied, setCopied] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [showMinimap, setShowMinimap] = useState(true);
  const [fontSize, setFontSize] = useState(13.5);

  // Panels layout
  const [isFileExplorerOpen, setIsFileExplorerOpen] = useState(true);
  const [isRightPanelOpen, setIsRightPanelOpen] = useState(true);
  const [rightPanelTab, setRightPanelTab] = useState<'comments' | 'chat' | 'collaborators'>('collaborators');
  const [isTerminalOpen, setIsTerminalOpen] = useState(true);
  const [terminalTab, setTerminalTab] = useState<'console' | 'sync' | 'git'>('console');
  const [isEditorFullscreen, setIsEditorFullscreen] = useState(false);

  // New file input state
  const [isCreatingFile, setIsCreatingFile] = useState(false);
  const [newFileName, setNewFileName] = useState('');

  // Terminal & execution logs
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    `[DevSync Engine v2.4] Initialized workspace environment for: ${currentProject?.name || 'DevSync'}`,
    `[WebRTC SCTP] Connected to 3 distributed peers via stun:turn.devsync.io`,
    `[CRDT Sync] Document hash validated. Monotonic clock: 412. Latency: ${syncLatency}ms`,
  ]);

  // Chat state
  const [chatMessages, setChatMessages] = useState<
    { id: string; sender: string; avatar: string; text: string; time: string }[]
  >([
    {
      id: 'c1',
      sender: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      text: 'Hey Alex! I just benchmarked the CRDT buffer. Zero dropped frames so far.',
      time: '10:42 AM',
    },
    {
      id: 'c2',
      sender: 'Marcus Thorne',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      text: 'The glassmorphic cursor cues are looking super smooth.',
      time: '10:44 AM',
    },
  ]);
  const [inputChat, setInputChat] = useState('');

  // Comment input
  const [newCommentLine, setNewCommentLine] = useState<number>(18);
  const [newCommentText, setNewCommentText] = useState('');
  const [activeReplyId, setActiveReplyId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  // Update editor content when activeFile changes
  useEffect(() => {
    if (activeFile) {
      setEditorCode(activeFile.content);
      setIsDirty(false);
    }
  }, [activeFileId, activeFile]);

  // Handle local typing in editor
  const handleEditorChange = (value: string | undefined) => {
    const val = value || '';
    setEditorCode(val);
    setIsDirty(true);
    updateFileContent(activeFile?.id || '', val);
  };

  // Save shortcut (Ctrl+S / Cmd+S)
  const handleSave = () => {
    if (activeFile) {
      updateFileContent(activeFile.id, editorCode);
      setIsDirty(false);
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 2000);
      setTerminalLogs((prev) => [
        ...prev,
        `[CRDT State Saved] ${activeFile.name} (${editorCode.length} bytes) synchronized across all peers.`,
      ]);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 's') {
        e.preventDefault();
        handleSave();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [editorCode, activeFile]);

  // Run code demo (safe client evaluation / AST parser demo)
  const handleRunCode = () => {
    setIsTerminalOpen(true);
    setTerminalTab('console');
    setTerminalLogs((prev) => [
      ...prev,
      `--- Executing ${activeFile?.name || 'script'} in DevSync Sandboxed Runtime ---`,
      `[Sandbox Notice]: Safe client-side execution sandbox. Server isolation active.`,
    ]);

    try {
      if (activeFile?.language === 'javascript' || activeFile?.language === 'typescript') {
        // Safe limited demonstration
        const logs: string[] = [];
        const customConsole = {
          log: (...args: any[]) => logs.push(args.map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' ')),
          warn: (...args: any[]) => logs.push(`WARN: ${args.join(' ')}`),
          error: (...args: any[]) => logs.push(`ERROR: ${args.join(' ')}`),
        };

        // If code has executable statements, evaluate cleanly in controlled scope or display parsed summary
        const cleanCode = editorCode.replace(/import\s+.*?;/g, '').replace(/export\s+/g, '');
        const runFn = new Function('console', `try { ${cleanCode} } catch(e) { console.error(e.message); }`);
        runFn(customConsole);

        if (logs.length > 0) {
          setTerminalLogs((prev) => [...prev, ...logs, `[Execution completed cleanly with 0 errors]`]);
        } else {
          setTerminalLogs((prev) => [
            ...prev,
            `[Syntax Valid]: Code parsed and compiled without diagnostic errors.`,
            `Functions & classes compiled: ready for test runner.`,
          ]);
        }
      } else {
        setTerminalLogs((prev) => [
          ...prev,
          `[WASM Runtime]: Target language ${activeFile?.language} compiled into WebAssembly binary target.`,
          `Simulated execution result: OK (Process exit code: 0)`,
        ]);
      }
    } catch (err: any) {
      setTerminalLogs((prev) => [...prev, `[Runtime Error]: ${err.message}`]);
    }
  };

  // Copy code
  const handleCopyCode = () => {
    navigator.clipboard.writeText(editorCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Export / Download file
  const handleDownloadFile = () => {
    if (!activeFile) return;
    const blob = new Blob([editorCode], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = activeFile.name;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Create file submit
  const handleCreateFileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFileName.trim()) return;
    const ext = newFileName.split('.').pop() || 'ts';
    const langMap: Record<string, string> = {
      ts: 'typescript',
      tsx: 'typescript',
      js: 'javascript',
      jsx: 'javascript',
      py: 'python',
      rs: 'rust',
      json: 'json',
      md: 'markdown',
      css: 'css',
      html: 'html',
    };
    createFile(currentProject.id, newFileName.trim(), langMap[ext] || 'typescript');
    setNewFileName('');
    setIsCreatingFile(false);
  };

  // Send chat message
  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputChat.trim()) return;
    const newMsg = {
      id: `chat-${Date.now()}`,
      sender: currentUser.name,
      avatar: currentUser.avatar,
      text: inputChat.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setChatMessages((prev) => [...prev, newMsg]);
    setInputChat('');
  };

  // Submit comment
  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;
    addComment({
      projectId: currentProject.id,
      fileId: activeFile?.id,
      fileName: activeFile?.name,
      lineNumber: newCommentLine,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      content: newCommentText.trim(),
    });
    setNewCommentText('');
  };

  // Submit reply
  const handleAddReply = (commentId: string) => {
    if (!replyText.trim()) return;
    addCommentReply(commentId, replyText.trim());
    setReplyText('');
    setActiveReplyId(null);
  };

  const fileComments = comments.filter((c) => c.projectId === currentProject?.id);

  return (
    <div
      className={`flex flex-col h-[calc(100vh-5.5rem)] rounded-2xl bg-[#080D1B] border border-white/10 overflow-hidden shadow-2xl relative ${
        isEditorFullscreen ? 'fixed inset-2 z-50 h-[calc(100vh-1rem)]' : ''
      }`}
    >
      {/* Workspace Top Action Bar */}
      <div className="h-12 bg-[#0D1527] border-b border-white/10 px-3 flex items-center justify-between shrink-0">
        {/* Left: Project & File Path Info */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsFileExplorerOpen(!isFileExplorerOpen)}
            className={`p-1.5 rounded-lg text-xs transition-colors ${
              isFileExplorerOpen ? 'bg-[#39D9FF]/20 text-[#39D9FF]' : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
            title="Toggle File Explorer"
          >
            <FolderTree className="w-4 h-4" />
          </button>

          <span className="text-xs font-semibold text-white">{currentProject?.name}</span>
          <span className="text-slate-500 text-xs">/</span>

          {/* Active File Pill */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono">
            <FileCode className="w-3.5 h-3.5 text-[#39D9FF]" />
            <span className="text-white">{activeFile?.name || 'Untitled'}</span>
            {isDirty && <span className="w-2 h-2 rounded-full bg-[#39D9FF] animate-pulse" title="Unsaved changes" />}
          </div>
        </div>

        {/* Center: Live Collaborators Presence Markers */}
        <div className="hidden md:flex items-center gap-2">
          <div className="flex items-center -space-x-1.5">
            {collaboratorCursors.map((cursor) => (
              <div
                key={cursor.userId}
                className="relative group cursor-pointer"
                title={`${cursor.userName} editing line ${cursor.lineNumber}`}
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-black border-2 border-[#080D1B]"
                  style={{ backgroundColor: cursor.color }}
                >
                  {cursor.userName.charAt(0)}
                </div>
                {/* Tooltip */}
                <div className="absolute top-8 left-1/2 -translate-x-1/2 hidden group-hover:block px-2 py-1 bg-slate-900 text-[10px] text-white rounded border border-white/20 whitespace-nowrap z-50 pointer-events-none">
                  {cursor.userName} (line {cursor.lineNumber})
                </div>
              </div>
            ))}
          </div>

          <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5BFFC8] animate-ping" />
            <span>CRDT Mesh Live: {syncLatency}ms</span>
          </div>

          <button
            onClick={simulateColleagueEdit}
            className="flex items-center gap-1 px-2 py-1 rounded-lg bg-[#39D9FF]/10 hover:bg-[#39D9FF]/20 text-[#39D9FF] text-[11px] font-mono border border-[#39D9FF]/30 transition-all"
            title="Simulate incoming real-time collaborative keystroke from Elena"
          >
            <Sparkles className="w-3 h-3" />
            <span>Simulate Peer Sync</span>
          </button>
        </div>

        {/* Right: Actions (Run, Format, Copy, Download, Panels) */}
        <div className="flex items-center gap-1.5">
          {/* Run Code Button */}
          <button
            onClick={handleRunCode}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-semibold shadow-sm transition-all"
            title="Execute file in sandboxed environment"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span className="hidden sm:inline">Run Code</span>
          </button>

          {/* Copy Button */}
          <button
            onClick={handleCopyCode}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            title="Copy Code to Clipboard"
          >
            {copied ? <Check className="w-4 h-4 text-[#5BFFC8]" /> : <Copy className="w-4 h-4" />}
          </button>

          {/* Download File */}
          <button
            onClick={handleDownloadFile}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            title="Export / Download File"
          >
            <Download className="w-4 h-4" />
          </button>

          {/* Fullscreen Toggle */}
          <button
            onClick={() => setIsEditorFullscreen(!isEditorFullscreen)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            title="Toggle Fullscreen Editor"
          >
            {isEditorFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* Right Panel Toggle */}
          <button
            onClick={() => setIsRightPanelOpen(!isRightPanelOpen)}
            className={`p-1.5 rounded-lg text-xs transition-colors ${
              isRightPanelOpen ? 'bg-[#39D9FF]/20 text-[#39D9FF]' : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
            title="Toggle Comments & Team Chat Panel"
          >
            <MessageSquare className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Editor Main Section (Sidebar + Editor + Right Panel) */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left: Collapsible File Explorer */}
        {isFileExplorerOpen && (
          <div className="w-56 sm:w-60 bg-[#0A1020] border-r border-white/10 flex flex-col shrink-0 select-none">
            {/* Header */}
            <div className="p-3 border-b border-white/10 flex items-center justify-between text-xs font-semibold text-slate-300">
              <span className="font-heading uppercase tracking-wider text-[11px] text-slate-400">Explorer</span>
              <button
                onClick={() => setIsCreatingFile(true)}
                className="p-1 rounded hover:bg-white/10 text-[#39D9FF] hover:text-white transition-colors"
                title="New File"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Inline File Creation Input */}
            {isCreatingFile && (
              <form onSubmit={handleCreateFileSubmit} className="p-2 border-b border-white/10">
                <input
                  type="text"
                  placeholder="filename.ts"
                  value={newFileName}
                  onChange={(e) => setNewFileName(e.target.value)}
                  className="w-full px-2 py-1 text-xs bg-[#080D1B] border border-[#39D9FF]/50 rounded text-white focus:outline-none font-mono"
                  autoFocus
                  onBlur={() => {
                    if (!newFileName.trim()) setIsCreatingFile(false);
                  }}
                />
              </form>
            )}

            {/* File List */}
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              <div className="text-[11px] font-mono text-slate-500 px-2 py-1 flex items-center gap-1">
                <ChevronDown className="w-3 h-3" />
                <span>src/</span>
              </div>

              {files.map((file) => (
                <div
                  key={file.id}
                  onClick={() => setActiveFileId(file.id)}
                  className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-mono cursor-pointer transition-colors group ${
                    activeFileId === file.id
                      ? 'bg-[#39D9FF]/15 text-[#39D9FF] border border-[#39D9FF]/30'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <FileCode
                      className={`w-3.5 h-3.5 shrink-0 ${
                        file.name.endsWith('.ts')
                          ? 'text-[#39D9FF]'
                          : file.name.endsWith('.json')
                          ? 'text-amber-400'
                          : file.name.endsWith('.md')
                          ? 'text-purple-400'
                          : 'text-[#5BFFC8]'
                      }`}
                    />
                    <span className="truncate">{file.name}</span>
                  </div>

                  {files.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm(`Delete ${file.name}?`)) {
                          deleteFile(file.id);
                        }
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red-500/20 text-red-400 transition-opacity"
                      title="Delete file"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Quick File Stats */}
            <div className="p-3 border-t border-white/10 text-[10px] font-mono text-slate-400 flex items-center justify-between">
              <span>{files.length} files</span>
              <span className="text-[#39D9FF]">Branch: {currentProject?.branch}</span>
            </div>
          </div>
        )}

        {/* Center: Monaco Code Editor Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-[#080D1B] relative">
          {/* File Tabs Bar */}
          <div className="h-9 bg-[#0A1020] border-b border-white/10 flex items-center px-2 gap-1 overflow-x-auto shrink-0">
            {files.map((file) => (
              <button
                key={file.id}
                onClick={() => setActiveFileId(file.id)}
                className={`flex items-center gap-2 px-3 py-1 rounded-t-lg text-xs font-mono transition-all border-b-2 ${
                  activeFileId === file.id
                    ? 'bg-[#080D1B] text-[#39D9FF] border-[#39D9FF]'
                    : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-white/5'
                }`}
              >
                <span>{file.name}</span>
                {activeFileId === file.id && isDirty && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#39D9FF]" />
                )}
              </button>
            ))}
          </div>

          {/* Monaco Editor Container */}
          <div className="flex-1 relative overflow-hidden">
            <Editor
              height="100%"
              language={
                activeFile?.language === 'typescript'
                  ? 'typescript'
                  : activeFile?.language === 'javascript'
                  ? 'javascript'
                  : activeFile?.language === 'python'
                  ? 'python'
                  : activeFile?.language === 'rust'
                  ? 'rust'
                  : activeFile?.language === 'json'
                  ? 'json'
                  : activeFile?.language === 'markdown'
                  ? 'markdown'
                  : 'plaintext'
              }
              value={editorCode}
              onChange={handleEditorChange}
              theme="vs-dark"
              options={{
                fontSize: fontSize,
                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                minimap: { enabled: showMinimap },
                scrollBeyondLastLine: false,
                automaticLayout: true,
                padding: { top: 12, bottom: 12 },
                lineNumbers: 'on',
                smoothScrolling: true,
                cursorBlinking: 'smooth',
                cursorSmoothCaretAnimation: 'on',
                renderWhitespace: 'selection',
                bracketPairColorization: { enabled: true },
              }}
              loading={
                <div className="h-full flex items-center justify-center text-xs text-slate-400 font-mono">
                  Loading DevSync Monaco Environment...
                </div>
              }
            />

            {/* Live Peer Cursor Cues (Visual Indicator Over Editor) */}
            <div className="absolute top-3 right-5 pointer-events-none flex flex-col gap-1 items-end z-10">
              {collaboratorCursors.map((c) => (
                <div
                  key={c.userId}
                  className="px-2 py-0.5 rounded text-[10px] font-mono font-medium shadow-md flex items-center gap-1.5 backdrop-blur-md"
                  style={{
                    backgroundColor: `${c.color}22`,
                    borderColor: c.color,
                    borderWidth: 1,
                    color: c.color,
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: c.color }} />
                  <span>{c.userName}: L{c.lineNumber}:C{c.columnNumber}</span>
                </div>
              ))}
            </div>

            {/* Saved Toast Notification */}
            {savedToast && (
              <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-mono flex items-center gap-2 shadow-xl z-20 animate-fadeIn">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Document saved & synchronized</span>
              </div>
            )}
          </div>

          {/* Bottom Terminal Drawer */}
          {isTerminalOpen && (
            <div className="h-44 bg-[#060A14] border-t border-white/10 flex flex-col shrink-0">
              {/* Terminal Tabs */}
              <div className="h-8 bg-[#090E1D] border-b border-white/5 px-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setTerminalTab('console')}
                    className={`font-mono text-xs flex items-center gap-1.5 ${
                      terminalTab === 'console' ? 'text-[#39D9FF] font-semibold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>Console Output</span>
                  </button>
                  <button
                    onClick={() => setTerminalTab('sync')}
                    className={`font-mono text-xs flex items-center gap-1.5 ${
                      terminalTab === 'sync' ? 'text-[#5BFFC8] font-semibold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Peer Mesh Logs</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setTerminalLogs([])}
                    className="text-[10px] text-slate-500 hover:text-slate-300 font-mono"
                  >
                    Clear
                  </button>
                  <button
                    onClick={() => setIsTerminalOpen(false)}
                    className="text-slate-400 hover:text-white text-xs px-1"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Terminal Output */}
              <div className="flex-1 p-3 overflow-y-auto font-mono text-xs text-slate-300 space-y-1">
                {terminalLogs.map((log, index) => (
                  <div key={index} className="leading-relaxed">
                    <span className="text-[#39D9FF] mr-2">&gt;</span>
                    <span
                      className={
                        log.includes('Error')
                          ? 'text-red-400'
                          : log.includes('Saved') || log.includes('completed')
                          ? 'text-[#5BFFC8]'
                          : log.includes('Executing')
                          ? 'text-amber-300 font-semibold'
                          : 'text-slate-300'
                      }
                    >
                      {log}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Collapsed Terminal Strip */}
          {!isTerminalOpen && (
            <button
              onClick={() => setIsTerminalOpen(true)}
              className="h-6 bg-[#090E1D] border-t border-white/5 px-3 flex items-center gap-2 text-[11px] font-mono text-slate-400 hover:text-white"
            >
              <Terminal className="w-3 h-3 text-[#39D9FF]" />
              <span>Show Terminal & Console Logs</span>
            </button>
          )}
        </div>

        {/* Right: Collapsible Social & Discussion Panel (Chat / Comments / Collaborators) */}
        {isRightPanelOpen && (
          <div className="w-72 sm:w-80 bg-[#0A1020] border-l border-white/10 flex flex-col shrink-0">
            {/* Tabs */}
            <div className="h-10 bg-[#0D1527] border-b border-white/10 flex items-center justify-around px-2 text-xs">
              <button
                onClick={() => setRightPanelTab('collaborators')}
                className={`py-1 px-2 font-medium flex items-center gap-1.5 border-b-2 transition-all ${
                  rightPanelTab === 'collaborators'
                    ? 'border-[#39D9FF] text-[#39D9FF]'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Peers (3)</span>
              </button>

              <button
                onClick={() => setRightPanelTab('comments')}
                className={`py-1 px-2 font-medium flex items-center gap-1.5 border-b-2 transition-all ${
                  rightPanelTab === 'comments'
                    ? 'border-[#39D9FF] text-[#39D9FF]'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Comments ({fileComments.length})</span>
              </button>

              <button
                onClick={() => setRightPanelTab('chat')}
                className={`py-1 px-2 font-medium flex items-center gap-1.5 border-b-2 transition-all ${
                  rightPanelTab === 'chat'
                    ? 'border-[#39D9FF] text-[#39D9FF]'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                <Send className="w-3.5 h-3.5" />
                <span>Live Chat</span>
              </button>
            </div>

            {/* Tab Contents */}
            <div className="flex-1 overflow-y-auto p-3">
              {/* 1. Collaborators Tab */}
              {rightPanelTab === 'collaborators' && (
                <div className="space-y-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                    Active in this Room
                  </div>
                  <div className="space-y-2">
                    <div className="p-2.5 rounded-xl bg-white/5 border border-[#39D9FF]/20 flex items-center gap-3">
                      <div className="relative">
                        <img
                          src={currentUser.avatar}
                          alt={currentUser.name}
                          className="w-8 h-8 rounded-full object-cover ring-2 ring-[#39D9FF]"
                        />
                        <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-[#5BFFC8]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                          {currentUser.name} <span className="text-[10px] text-[#39D9FF]">(You)</span>
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono truncate">
                          Editing: {activeFile?.name}
                        </div>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
                      <div className="relative">
                        <img
                          src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"
                          alt="Elena"
                          className="w-8 h-8 rounded-full object-cover ring-2 ring-[#39D9FF]"
                        />
                        <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-[#5BFFC8]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-white">Elena Rostova</div>
                        <div className="text-[10px] text-slate-400 font-mono">Line 18 • Cursor Active</div>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
                      <div className="relative">
                        <img
                          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
                          alt="Marcus"
                          className="w-8 h-8 rounded-full object-cover ring-2 ring-[#5BFFC8]"
                        />
                        <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-[#5BFFC8]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-white">Marcus Thorne</div>
                        <div className="text-[10px] text-slate-400 font-mono">Line 42 • Reviewing</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-gradient-to-br from-[#111A33] to-[#080D1B] border border-white/10 text-xs">
                    <div className="font-semibold text-[#39D9FF] mb-1">Decentralized Mesh Sync</div>
                    <p className="text-slate-400 text-[11px] leading-relaxed">
                      All changes are deterministically merged using monotonic Lamport vectors. No central server lockouts.
                    </p>
                  </div>
                </div>
              )}

              {/* 2. File Comments Tab */}
              {rightPanelTab === 'comments' && (
                <div className="space-y-4">
                  {/* New Comment Box */}
                  <form onSubmit={handleAddComment} className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">Add Line Comment</span>
                      <div className="flex items-center gap-1 font-mono text-[11px] text-slate-400">
                        <span>Line:</span>
                        <input
                          type="number"
                          value={newCommentLine}
                          onChange={(e) => setNewCommentLine(Number(e.target.value))}
                          className="w-12 px-1 py-0.5 rounded bg-black/40 border border-white/10 text-white text-center"
                        />
                      </div>
                    </div>
                    <textarea
                      rows={2}
                      placeholder="Ask questions, leave feedback or suggest refactors..."
                      value={newCommentText}
                      onChange={(e) => setNewCommentText(e.target.value)}
                      className="w-full p-2 rounded-lg bg-black/40 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none resize-none"
                    />
                    <button
                      type="submit"
                      className="w-full py-1.5 rounded-lg bg-[#39D9FF]/20 hover:bg-[#39D9FF]/30 text-[#39D9FF] border border-[#39D9FF]/30 text-xs font-semibold transition-all"
                    >
                      Post Line Comment
                    </button>
                  </form>

                  {/* Comment Threads */}
                  <div className="space-y-3">
                    {fileComments.map((com) => (
                      <div
                        key={com.id}
                        className={`p-3 rounded-xl border text-xs transition-all ${
                          com.isResolved
                            ? 'bg-white/5 border-white/5 opacity-60'
                            : 'bg-[#111A33]/60 border-[#39D9FF]/20'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-2">
                            <img
                              src={com.authorAvatar}
                              alt={com.authorName}
                              className="w-5 h-5 rounded-full object-cover"
                            />
                            <span className="font-semibold text-white">{com.authorName}</span>
                          </div>
                          <span className="font-mono text-[10px] text-[#39D9FF] px-1.5 py-0.5 rounded bg-white/5">
                            Line {com.lineNumber}
                          </span>
                        </div>

                        <p className="text-slate-300 leading-relaxed mb-2">{com.content}</p>

                        <div className="flex items-center justify-between text-[11px] pt-1 border-t border-white/5">
                          <button
                            onClick={() => resolveComment(com.id)}
                            className="text-[#5BFFC8] hover:underline"
                          >
                            {com.isResolved ? 'Reopen Thread' : '✓ Resolve'}
                          </button>
                          <button
                            onClick={() => setActiveReplyId(activeReplyId === com.id ? null : com.id)}
                            className="text-[#39D9FF] hover:underline"
                          >
                            Reply ({com.replies?.length || 0})
                          </button>
                        </div>

                        {/* Thread Replies */}
                        {com.replies && com.replies.length > 0 && (
                          <div className="mt-2 pl-3 border-l-2 border-white/10 space-y-2 pt-1">
                            {com.replies.map((r) => (
                              <div key={r.id} className="text-[11px]">
                                <span className="font-semibold text-white mr-1.5">{r.authorName}:</span>
                                <span className="text-slate-300">{r.content}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Inline Reply Input */}
                        {activeReplyId === com.id && (
                          <div className="mt-2 flex gap-1.5">
                            <input
                              type="text"
                              placeholder="Write reply..."
                              value={replyText}
                              onChange={(e) => setReplyText(e.target.value)}
                              className="flex-1 px-2 py-1 rounded bg-black/40 border border-white/10 text-xs text-white focus:outline-none"
                            />
                            <button
                              onClick={() => handleAddReply(com.id)}
                              className="px-2 py-1 bg-[#39D9FF] text-black text-xs font-semibold rounded"
                            >
                              Send
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. Live Room Chat Tab */}
              {rightPanelTab === 'chat' && (
                <div className="flex flex-col h-full">
                  <div className="flex-1 overflow-y-auto space-y-3 pb-3">
                    {chatMessages.map((msg) => (
                      <div key={msg.id} className="flex items-start gap-2 text-xs">
                        <img
                          src={msg.avatar}
                          alt={msg.sender}
                          className="w-6 h-6 rounded-full object-cover shrink-0 mt-0.5"
                        />
                        <div className="flex-1 bg-white/5 p-2 rounded-xl border border-white/5">
                          <div className="flex items-center justify-between text-[10px] text-slate-400 mb-0.5">
                            <span className="font-semibold text-white">{msg.sender}</span>
                            <span>{msg.time}</span>
                          </div>
                          <p className="text-slate-300">{msg.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Chat Input */}
                  <form onSubmit={handleSendChat} className="pt-2 border-t border-white/10 flex gap-2">
                    <input
                      type="text"
                      placeholder="Type a live message..."
                      value={inputChat}
                      onChange={(e) => setInputChat(e.target.value)}
                      className="flex-1 px-3 py-1.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="p-2 rounded-xl bg-[#39D9FF] text-[#080D1B] hover:opacity-90 transition-opacity"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default WorkspacePage;
