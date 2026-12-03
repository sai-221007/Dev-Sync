import {
  User,
  Workspace,
  WorkspaceMember,
  Project,
  ProjectFile,
  Task,
  CodeReview,
  CodeComment,
  NotificationItem,
  ActivityEvent,
  Achievement
} from '../types';

export const CURRENT_USER: User = {
  id: 'user-current',
  name: 'DevSync Architect',
  email: 'alex.vance@devsync.io',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  title: 'Principal Systems Architect',
  role: 'Owner',
  status: 'online',
  bio: 'Building low-latency collaborative infrastructure, distributed systems, and real-time state synchronization engines.',
  skills: ['TypeScript', 'Rust', 'WebRTC', 'React', 'Three.js', 'Distributed CRDTs'],
  streak: 24,
  location: 'San Francisco, CA',
  joinedAt: 'January 2025',
};

export const INITIAL_WORKSPACE: Workspace = {
  id: 'ws-apex',
  name: 'Apex Studio',
  slug: 'apex-studio',
  description: 'Next-generation engineering workspace for real-time collaborative development and high-throughput systems.',
  tier: 'Pro Studio',
  membersCount: 8,
  projectsCount: 4,
  currentSyncRegion: 'us-west (14ms latency)',
};

export const INITIAL_MEMBERS: WorkspaceMember[] = [
  {
    id: 'm-1',
    userId: 'user-current',
    name: 'DevSync Architect',
    email: 'alex.vance@devsync.io',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    role: 'Owner',
    status: 'online',
    activeProject: 'proj-sync-core',
    currentFile: 'src/engine/syncManager.ts',
    lastActive: 'Now',
  },
  {
    id: 'm-2',
    userId: 'user-elena',
    name: 'Elena Rostova',
    email: 'elena.r@devsync.io',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    role: 'Admin',
    status: 'busy',
    activeProject: 'proj-sync-core',
    currentFile: 'src/protocol/webrtcPeer.ts',
    lastActive: '2m ago',
  },
  {
    id: 'm-3',
    userId: 'user-marcus',
    name: 'Marcus Thorne',
    email: 'm.thorne@devsync.io',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    role: 'Member',
    status: 'online',
    activeProject: 'proj-quantum-ui',
    currentFile: 'src/components/EditorView.tsx',
    lastActive: 'Just now',
  },
  {
    id: 'm-4',
    userId: 'user-sarah',
    name: 'Sarah Lin',
    email: 'sarah.lin@devsync.io',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    role: 'Member',
    status: 'away',
    activeProject: 'proj-hyper-wasm',
    currentFile: 'src/lib.rs',
    lastActive: '25m ago',
  },
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-sync-core',
    name: 'DevSync Core WebRTC Engine',
    description: 'High-throughput peer mesh synchronization daemon with conflict-free replicated data types (CRDTs).',
    language: 'TypeScript',
    isStarred: true,
    isArchived: false,
    ownerId: 'user-current',
    createdAt: '2026-02-10',
    updatedAt: '2 minutes ago',
    activeCollaborators: ['DevSync Architect', 'Elena Rostova'],
    filesCount: 14,
    branch: 'main',
    openTasksCount: 5,
    pendingReviewsCount: 2,
  },
  {
    id: 'proj-quantum-ui',
    name: 'Quantum Design System',
    description: 'Hardware-accelerated reactive design system with fine-grained glassmorphic shaders and tokens.',
    language: 'React',
    isStarred: true,
    isArchived: false,
    ownerId: 'user-current',
    createdAt: '2026-03-01',
    updatedAt: '1 hour ago',
    activeCollaborators: ['Marcus Thorne'],
    filesCount: 28,
    branch: 'release/v2.4',
    openTasksCount: 3,
    pendingReviewsCount: 1,
  },
  {
    id: 'proj-hyper-wasm',
    name: 'HyperThread Rust Bundler',
    description: 'Sub-millisecond AST parser and streaming WASM linker for continuous background compilation.',
    language: 'Rust',
    isStarred: false,
    isArchived: false,
    ownerId: 'user-current',
    createdAt: '2026-03-12',
    updatedAt: 'Yesterday',
    activeCollaborators: ['Sarah Lin'],
    filesCount: 19,
    branch: 'feat/simd-acceleration',
    openTasksCount: 4,
    pendingReviewsCount: 0,
  },
  {
    id: 'proj-neural-graph',
    name: 'NeuralGraph Semantic Index',
    description: 'Vector-space semantic code embedding engine with local quantization and instant AST search.',
    language: 'Python',
    isStarred: false,
    isArchived: false,
    ownerId: 'user-current',
    createdAt: '2026-03-15',
    updatedAt: '3 days ago',
    activeCollaborators: [],
    filesCount: 22,
    branch: 'main',
    openTasksCount: 2,
    pendingReviewsCount: 1,
  },
];

export const INITIAL_FILES: Record<string, ProjectFile[]> = {
  'proj-sync-core': [
    {
      id: 'file-1',
      projectId: 'proj-sync-core',
      name: 'syncManager.ts',
      path: 'src/engine/syncManager.ts',
      language: 'typescript',
      isFolder: false,
      size: '3.4 KB',
      updatedAt: 'Just now',
      content: `/**
 * DevSync High-Throughput CRDT State Machine
 * Handles decentralized real-time document synchronization across peer nodes.
 */

import { WebRTCPeer } from '../protocol/webrtcPeer';
import { CRDTTree, Operation } from './crdtTree';

export interface SyncState {
  version: number;
  lamportClock: number;
  peersConnected: number;
  latencyMs: number;
}

export class DevSyncManager {
  private documentId: string;
  private crdtTree: CRDTTree;
  private peers: Map<string, WebRTCPeer> = new Map();
  private lamportClock: number = 0;

  constructor(documentId: string, initialText: string = '') {
    this.documentId = documentId;
    this.crdtTree = new CRDTTree(initialText);
  }

  /**
   * Broadcast local operation with monotonic Lamport timestamp
   */
  public applyLocalChange(op: Operation): SyncState {
    this.lamportClock++;
    op.timestamp = this.lamportClock;
    this.crdtTree.apply(op);
    this.broadcastToPeers(op);

    return {
      version: this.crdtTree.getVersion(),
      lamportClock: this.lamportClock,
      peersConnected: this.peers.size,
      latencyMs: 1.2,
    };
  }

  /**
   * Reconcile remote incoming delta with deterministic tie-breaking
   */
  public applyRemoteDelta(op: Operation): void {
    if (op.timestamp > this.lamportClock) {
      this.lamportClock = op.timestamp + 1;
    }
    this.crdtTree.apply(op);
  }

  private broadcastToPeers(op: Operation): void {
    const payload = JSON.stringify(op);
    this.peers.forEach((peer) => {
      if (peer.isOpen()) {
        peer.send(payload);
      }
    });
  }

  public getDocumentContent(): string {
    return this.crdtTree.toString();
  }
}
`,
    },
    {
      id: 'file-2',
      projectId: 'proj-sync-core',
      name: 'webrtcPeer.ts',
      path: 'src/protocol/webrtcPeer.ts',
      language: 'typescript',
      isFolder: false,
      size: '2.1 KB',
      updatedAt: '5m ago',
      content: `/**
 * WebRTC Mesh DataChannel wrapper
 * Guarantees zero-copy ordered packet streaming.
 */

export class WebRTCPeer {
  public readonly peerId: string;
  private dataChannel: RTCDataChannel | null = null;
  private connectionState: 'connecting' | 'open' | 'closed' = 'connecting';

  constructor(peerId: string) {
    this.peerId = peerId;
    this.initDataChannel();
  }

  private initDataChannel() {
    // Simulated low-latency SCTP transport layer
    this.connectionState = 'open';
  }

  public isOpen(): boolean {
    return this.connectionState === 'open';
  }

  public send(data: string): void {
    if (this.isOpen()) {
      // Stream buffer via WebRTC SCTP
      console.debug(\`[WebRTC Sync \${this.peerId}] Sent \${data.length} bytes\`);
    }
  }
}
`,
    },
    {
      id: 'file-3',
      projectId: 'proj-sync-core',
      name: 'crdtTree.ts',
      path: 'src/engine/crdtTree.ts',
      language: 'typescript',
      isFolder: false,
      size: '1.8 KB',
      updatedAt: '2h ago',
      content: `export interface Operation {
  type: 'insert' | 'delete' | 'retain';
  position: number;
  text?: string;
  timestamp: number;
  originNodeId: string;
}

export class CRDTTree {
  private content: string;
  private version: number = 1;

  constructor(initial: string) {
    this.content = initial;
  }

  public apply(op: Operation): void {
    if (op.type === 'insert' && op.text) {
      this.content = 
        this.content.slice(0, op.position) + 
        op.text + 
        this.content.slice(op.position);
      this.version++;
    } else if (op.type === 'delete') {
      const length = op.text ? op.text.length : 1;
      this.content = 
        this.content.slice(0, op.position) + 
        this.content.slice(op.position + length);
      this.version++;
    }
  }

  public getVersion(): number {
    return this.version;
  }

  public toString(): string {
    return this.content;
  }
}
`,
    },
    {
      id: 'file-4',
      projectId: 'proj-sync-core',
      name: 'package.json',
      path: 'package.json',
      language: 'json',
      isFolder: false,
      size: '640 B',
      updatedAt: 'Yesterday',
      content: `{
  "name": "@devsync/core-engine",
  "version": "2.4.0",
  "description": "High-throughput CRDT peer-mesh synchronization engine",
  "main": "dist/index.js",
  "scripts": {
    "test": "vitest run",
    "bench": "node --expose-gc bench/sync-throughput.js"
  },
  "dependencies": {
    "lib0": "^0.2.98",
    "yjs": "^13.6.23"
  }
}
`,
    },
    {
      id: 'file-5',
      projectId: 'proj-sync-core',
      name: 'README.md',
      path: 'README.md',
      language: 'markdown',
      isFolder: false,
      size: '1.2 KB',
      updatedAt: '3d ago',
      content: `# DevSync Core WebRTC Engine

> Code Together. Build Beyond.

DevSync Core powers distributed real-time multi-peer code collaboration.

## Features
- **Deterministic CRDT Reconciler**: Zero merge conflicts on concurrent keystrokes.
- **Sub-5ms Latency Mesh**: Peer-to-peer WebRTC data channels with automatic relay fallback.
- **State Compression**: Efficient LZ4 binary delta transmissions.
`,
    },
  ],
};

export const INITIAL_TASKS: Task[] = [
  {
    id: 'task-1',
    projectId: 'proj-sync-core',
    title: 'Implement adaptive delta compression for WebRTC data frames',
    description: 'Compress outgoing CRDT operation batches using snappy/lz4 when buffer queue exceeds 16KB.',
    status: 'in_progress',
    priority: 'urgent',
    assigneeId: 'user-current',
    assigneeName: 'DevSync Architect',
    assigneeAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    dueDate: '2026-10-18',
    tags: ['WebRTC', 'Optimization', 'Core'],
    createdAt: '2026-10-12',
  },
  {
    id: 'task-2',
    projectId: 'proj-sync-core',
    title: 'Simulate packet drop and jitter recovery benchmarks',
    description: 'Stress-test peer mesh with 5% simulated packet loss and assert zero document divergence.',
    status: 'todo',
    priority: 'high',
    assigneeId: 'user-elena',
    assigneeName: 'Elena Rostova',
    assigneeAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    dueDate: '2026-10-20',
    tags: ['Benchmarking', 'QA'],
    createdAt: '2026-10-13',
  },
  {
    id: 'task-3',
    projectId: 'proj-sync-core',
    title: 'Multi-cursor presence synchronization smoothing',
    description: 'Add cubic bezier interpolation to collaborator cursor positions to prevent visual stutter.',
    status: 'in_review',
    priority: 'medium',
    assigneeId: 'user-marcus',
    assigneeName: 'Marcus Thorne',
    assigneeAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    dueDate: '2026-10-17',
    tags: ['Frontend', 'UX'],
    createdAt: '2026-10-11',
  },
  {
    id: 'task-4',
    projectId: 'proj-sync-core',
    title: 'Audit SCTP channel encryption parameters',
    description: 'Ensure DTLS 1.3 handshake uses AES-256-GCM cipher suite for all peer-to-peer tunnels.',
    status: 'done',
    priority: 'high',
    assigneeId: 'user-sarah',
    assigneeName: 'Sarah Lin',
    assigneeAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    dueDate: '2026-10-14',
    tags: ['Security', 'Cryptography'],
    createdAt: '2026-10-09',
  },
  {
    id: 'task-5',
    projectId: 'proj-sync-core',
    title: 'Add support for offline reconciliation snapshots',
    description: 'Serialize pending operations to IndexedDB when network disconnect occurs and replay on reconnect.',
    status: 'todo',
    priority: 'low',
    assigneeId: 'user-current',
    assigneeName: 'DevSync Architect',
    assigneeAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    dueDate: '2026-10-25',
    tags: ['Offline', 'PWA'],
    createdAt: '2026-10-14',
  },
];

export const INITIAL_REVIEWS: CodeReview[] = [
  {
    id: 'rev-101',
    projectId: 'proj-sync-core',
    title: 'feat(crdt): Lamport clock vector expansion & zero-latency tie breaker',
    description: 'Refactors the monotonic timestamp vector to support up to 64 concurrent peers per file room without hash collisions.',
    branch: 'feat/crdt-lamport-v2',
    authorId: 'user-elena',
    authorName: 'Elena Rostova',
    authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    status: 'open',
    filesChanged: 3,
    additions: 142,
    deletions: 28,
    commentsCount: 3,
    reviewers: [
      { name: 'DevSync Architect', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', status: 'approved' },
      { name: 'Marcus Thorne', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', status: 'pending' },
    ],
    createdAt: '4 hours ago',
  },
  {
    id: 'rev-102',
    projectId: 'proj-sync-core',
    title: 'perf(webrtc): Enable zero-copy SCTP binary buffers',
    description: 'Reduces GC pressure during high-frequency typing sessions by reusing pooled ArrayBuffers.',
    branch: 'perf/sctp-buffer-pool',
    authorId: 'user-current',
    authorName: 'DevSync Architect',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    status: 'approved',
    filesChanged: 2,
    additions: 89,
    deletions: 41,
    commentsCount: 1,
    reviewers: [
      { name: 'Sarah Lin', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80', status: 'approved' },
    ],
    createdAt: 'Yesterday',
  },
];

export const INITIAL_COMMENTS: CodeComment[] = [
  {
    id: 'comment-1',
    projectId: 'proj-sync-core',
    fileId: 'file-1',
    fileName: 'syncManager.ts',
    lineNumber: 34,
    authorId: 'user-elena',
    authorName: 'Elena Rostova',
    authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    content: 'Should we add an LRU cache here for recent operation hashes to avoid reprocessing duplicate SCTP datagrams?',
    createdAt: '2 hours ago',
    isResolved: false,
    replies: [
      {
        id: 'reply-1',
        authorName: 'DevSync Architect',
        authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        content: 'Great point. We can allocate a fixed ring-buffer of 256 uint32 hashes for instant O(1) deduplication.',
        createdAt: '1 hour ago',
      },
    ],
  },
  {
    id: 'comment-2',
    projectId: 'proj-sync-core',
    fileId: 'file-2',
    fileName: 'webrtcPeer.ts',
    lineNumber: 22,
    authorId: 'user-marcus',
    authorName: 'Marcus Thorne',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    content: 'Verified that the ICE candidate gathering timeout falls back gracefully to TURN relays.',
    createdAt: '3 hours ago',
    isResolved: true,
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    type: 'sync',
    title: 'High-Speed Peer Mesh Connected',
    message: 'Synchronized with 3 active developers on DevSync Core.',
    time: '2 minutes ago',
    isRead: false,
  },
  {
    id: 'notif-2',
    type: 'review',
    title: 'Code Review Approved',
    message: 'Sarah Lin approved your review: perf(webrtc): Enable zero-copy SCTP binary buffers.',
    time: '1 hour ago',
    isRead: false,
  },
  {
    id: 'notif-3',
    type: 'comment',
    title: 'New Discussion in syncManager.ts',
    message: 'Elena Rostova commented on line 34: "Should we add an LRU cache here..."',
    time: '2 hours ago',
    isRead: false,
  },
  {
    id: 'notif-4',
    type: 'task',
    title: 'Task Assigned',
    message: 'You were assigned to "Implement adaptive delta compression".',
    time: 'Yesterday',
    isRead: true,
  },
];

export const INITIAL_ACTIVITIES: ActivityEvent[] = [
  {
    id: 'act-1',
    userId: 'user-current',
    userName: 'DevSync Architect',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    action: 'pushed commit to',
    target: 'proj-sync-core (main)',
    time: '2m ago',
    category: 'code',
  },
  {
    id: 'act-2',
    userId: 'user-elena',
    userName: 'Elena Rostova',
    userAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    action: 'opened review request',
    target: 'feat(crdt): Lamport clock vector expansion',
    time: '4h ago',
    category: 'review',
  },
  {
    id: 'act-3',
    userId: 'user-marcus',
    userName: 'Marcus Thorne',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    action: 'moved task to In Review',
    target: 'Multi-cursor presence synchronization smoothing',
    time: '6h ago',
    category: 'task',
  },
  {
    id: 'act-4',
    userId: 'user-sarah',
    userName: 'Sarah Lin',
    userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    action: 'completed audit for',
    target: 'SCTP channel encryption parameters',
    time: 'Yesterday',
    category: 'team',
  },
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-1',
    title: 'Quantum Synced',
    description: 'Maintained 0-conflict real-time synchronization across 500+ collaborative edits.',
    icon: '⚡',
    category: 'sync',
    unlockedAt: 'Unlocked Oct 2026',
    rarity: 'Legendary',
  },
  {
    id: 'ach-2',
    title: 'Code Velocity Master',
    description: 'Reviewed and merged 25+ sprint pull requests within a single development cycle.',
    icon: '🚀',
    category: 'review',
    unlockedAt: 'Unlocked Sep 2026',
    rarity: 'Epic',
  },
  {
    id: 'ach-3',
    title: 'Architectural Pillar',
    description: 'Authored core foundational protocols and workspace system documentation.',
    icon: '🏛️',
    category: 'code',
    unlockedAt: 'Unlocked Aug 2026',
    rarity: 'Rare',
  },
  {
    id: 'ach-4',
    title: 'Pair Programming Ace',
    description: 'Spent over 100 hours in live paired coding sessions with teammates.',
    icon: '👥',
    category: 'team',
    unlockedAt: 'Unlocked Jul 2026',
    rarity: 'Epic',
  },
];
