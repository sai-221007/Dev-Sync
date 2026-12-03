import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  Workspace,
  WorkspaceMember,
  Project,
  ProjectFile,
  Task,
  TaskStatus,
  CodeReview,
  CodeComment,
  NotificationItem,
  ActivityEvent,
  CollaboratorCursor,
  Achievement
} from '../types';
import {
  CURRENT_USER,
  INITIAL_WORKSPACE,
  INITIAL_MEMBERS,
  INITIAL_PROJECTS,
  INITIAL_FILES,
  INITIAL_TASKS,
  INITIAL_REVIEWS,
  INITIAL_COMMENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ACTIVITIES,
  INITIAL_ACHIEVEMENTS
} from '../services/mockData';

interface SearchResults {
  projects: Project[];
  files: ProjectFile[];
  tasks: Task[];
  members: WorkspaceMember[];
}

interface DevSyncContextType {
  // User & Workspace
  currentUser: User;
  updateUser: (updates: Partial<User>) => void;
  workspace: Workspace;
  members: WorkspaceMember[];
  inviteMember: (email: string, role: 'Admin' | 'Member') => void;
  removeMember: (memberId: string) => void;

  // Projects
  projects: Project[];
  activeProjectId: string;
  activeProject: Project | undefined;
  setActiveProjectId: (id: string) => void;
  createProject: (newProject: Omit<Project, 'id' | 'createdAt' | 'updatedAt' | 'ownerId' | 'openTasksCount' | 'pendingReviewsCount'>) => Project;
  updateProject: (id: string, updates: Partial<Project>) => void;
  toggleStarProject: (id: string) => void;
  archiveProject: (id: string) => void;
  deleteProject: (id: string) => void;

  // Files & Editor
  files: ProjectFile[];
  activeFileId: string;
  activeFile: ProjectFile | undefined;
  setActiveFileId: (id: string) => void;
  createFile: (projectId: string, name: string, language: string, content?: string) => ProjectFile;
  updateFileContent: (fileId: string, content: string) => void;
  deleteFile: (fileId: string) => void;

  // Real-time Collaboration Engine
  isLiveSyncing: boolean;
  toggleLiveSync: () => void;
  peerCount: number;
  syncLatency: number;
  collaboratorCursors: CollaboratorCursor[];
  simulateColleagueEdit: () => void;

  // Tasks (Kanban)
  tasks: Task[];
  createTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  moveTask: (id: string, status: TaskStatus) => void;
  deleteTask: (id: string) => void;

  // Code Reviews & Discussions
  reviews: CodeReview[];
  createReview: (review: Omit<CodeReview, 'id' | 'createdAt' | 'commentsCount'>) => void;
  updateReviewStatus: (id: string, status: 'open' | 'approved' | 'changes_requested' | 'merged') => void;
  comments: CodeComment[];
  addComment: (comment: Omit<CodeComment, 'id' | 'createdAt' | 'isResolved'>) => void;
  resolveComment: (id: string) => void;
  addCommentReply: (commentId: string, content: string) => void;

  // Notifications & Activity
  notifications: NotificationItem[];
  unreadNotificationCount: number;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  activities: ActivityEvent[];
  achievements: Achievement[];

  // Global Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  searchResults: SearchResults;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;

  // Theme & Appearance
  theme: 'deep-space' | 'midnight' | 'light';
  setTheme: (theme: 'deep-space' | 'midnight' | 'light') => void;
}

const DevSyncContext = createContext<DevSyncContextType | undefined>(undefined);

export const DevSyncProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // LocalStorage initialization helper
  const loadState = <T,>(key: string, fallback: T): T => {
    try {
      const stored = localStorage.getItem(`devsync_${key}`);
      return stored ? JSON.parse(stored) : fallback;
    } catch {
      return fallback;
    }
  };

  const saveState = <T,>(key: string, value: T) => {
    try {
      localStorage.setItem(`devsync_${key}`, JSON.stringify(value));
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
  };

  // State initialization
  const [currentUser, setCurrentUser] = useState<User>(() => loadState('currentUser', CURRENT_USER));
  const [workspace] = useState<Workspace>(() => loadState('workspace', INITIAL_WORKSPACE));
  const [members, setMembers] = useState<WorkspaceMember[]>(() => loadState('members', INITIAL_MEMBERS));
  const [projects, setProjects] = useState<Project[]>(() => loadState('projects', INITIAL_PROJECTS));
  const [activeProjectId, setActiveProjectId] = useState<string>(() => projects[0]?.id || 'proj-sync-core');
  const [allFiles, setAllFiles] = useState<Record<string, ProjectFile[]>>(() => loadState('allFiles', INITIAL_FILES));
  const [activeFileId, setActiveFileId] = useState<string>('file-1');

  const [tasks, setTasks] = useState<Task[]>(() => loadState('tasks', INITIAL_TASKS));
  const [reviews, setReviews] = useState<CodeReview[]>(() => loadState('reviews', INITIAL_REVIEWS));
  const [comments, setComments] = useState<CodeComment[]>(() => loadState('comments', INITIAL_COMMENTS));
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => loadState('notifications', INITIAL_NOTIFICATIONS));
  const [activities, setActivities] = useState<ActivityEvent[]>(() => loadState('activities', INITIAL_ACTIVITIES));
  const [achievements] = useState<Achievement[]>(INITIAL_ACHIEVEMENTS);

  const [theme, setTheme] = useState<'deep-space' | 'midnight' | 'light'>('deep-space');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Real-time Collaboration Simulation
  const [isLiveSyncing, setIsLiveSyncing] = useState(true);
  const [peerCount] = useState(3);
  const [syncLatency, setSyncLatency] = useState(1.4);
  const [collaboratorCursors, setCollaboratorCursors] = useState<CollaboratorCursor[]>([
    {
      userId: 'user-elena',
      userName: 'Elena Rostova',
      color: '#39D9FF',
      fileId: 'file-1',
      lineNumber: 18,
      columnNumber: 24,
    },
    {
      userId: 'user-marcus',
      userName: 'Marcus Thorne',
      color: '#5BFFC8',
      fileId: 'file-1',
      lineNumber: 42,
      columnNumber: 15,
    },
  ]);

  // Persist important data changes
  useEffect(() => { saveState('currentUser', currentUser); }, [currentUser]);
  useEffect(() => { saveState('members', members); }, [members]);
  useEffect(() => { saveState('projects', projects); }, [projects]);
  useEffect(() => { saveState('allFiles', allFiles); }, [allFiles]);
  useEffect(() => { saveState('tasks', tasks); }, [tasks]);
  useEffect(() => { saveState('reviews', reviews); }, [reviews]);
  useEffect(() => { saveState('comments', comments); }, [comments]);
  useEffect(() => { saveState('notifications', notifications); }, [notifications]);

  // Sync simulated cursor movements & jitter every few seconds
  useEffect(() => {
    if (!isLiveSyncing) return;
    const interval = setInterval(() => {
      setSyncLatency(Number((1.0 + Math.random() * 0.8).toFixed(1)));
      setCollaboratorCursors((prev) =>
        prev.map((c) => ({
          ...c,
          lineNumber: Math.max(5, Math.min(60, c.lineNumber + (Math.random() > 0.5 ? 1 : -1))),
          columnNumber: Math.max(1, Math.min(40, c.columnNumber + Math.floor(Math.random() * 5 - 2))),
        }))
      );
    }, 4500);

    return () => clearInterval(interval);
  }, [isLiveSyncing]);

  // Active Project & Files derivation
  const activeProject = projects.find((p) => p.id === activeProjectId);
  const currentProjectFiles = allFiles[activeProjectId] || [];
  const activeFile = currentProjectFiles.find((f) => f.id === activeFileId) || currentProjectFiles[0];

  // Helper actions
  const updateUser = (updates: Partial<User>) => {
    setCurrentUser((prev) => ({ ...prev, ...updates }));
  };

  const inviteMember = (email: string, role: 'Admin' | 'Member') => {
    const newMember: WorkspaceMember = {
      id: `m-${Date.now()}`,
      userId: `user-${Date.now()}`,
      name: email.split('@')[0],
      email,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      role,
      status: 'offline',
      lastActive: 'Invited just now',
    };
    setMembers((prev) => [...prev, newMember]);
    addActivity('invited teammate', email, 'team');
  };

  const removeMember = (memberId: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== memberId));
  };

  const createProject = (
    newProjectData: Omit<Project, 'id' | 'createdAt' | 'updatedAt' | 'ownerId' | 'openTasksCount' | 'pendingReviewsCount'>
  ): Project => {
    const id = `proj-${Date.now()}`;
    const newProject: Project = {
      ...newProjectData,
      id,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: 'Just now',
      ownerId: currentUser.id,
      openTasksCount: 0,
      pendingReviewsCount: 0,
    };

    setProjects((prev) => [newProject, ...prev]);
    // Seed initial files for new project
    const defaultFile: ProjectFile = {
      id: `file-${Date.now()}`,
      projectId: id,
      name: newProject.language === 'Python' ? 'main.py' : 'index.ts',
      path: newProject.language === 'Python' ? 'src/main.py' : 'src/index.ts',
      language: newProject.language === 'Python' ? 'python' : 'typescript',
      isFolder: false,
      size: '180 B',
      updatedAt: 'Just now',
      content: `// Welcome to ${newProject.name}\n// Built with DevSync Collaborative Workspace\n\nconsole.log("DevSync: Code Together. Build Beyond.");\n`,
    };

    setAllFiles((prev) => ({
      ...prev,
      [id]: [defaultFile],
    }));

    setActiveProjectId(id);
    setActiveFileId(defaultFile.id);
    addActivity('created new project', newProject.name, 'code');
    return newProject;
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates, updatedAt: 'Just now' } : p)));
  };

  const toggleStarProject = (id: string) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, isStarred: !p.isStarred } : p)));
  };

  const archiveProject = (id: string) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, isArchived: !p.isArchived } : p)));
  };

  const deleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    if (activeProjectId === id) {
      const remaining = projects.filter((p) => p.id !== id);
      if (remaining.length > 0) {
        setActiveProjectId(remaining[0].id);
      }
    }
  };

  const createFile = (projectId: string, name: string, language: string, content: string = ''): ProjectFile => {
    const newFile: ProjectFile = {
      id: `file-${Date.now()}`,
      projectId,
      name,
      path: `src/${name}`,
      language: language.toLowerCase(),
      isFolder: false,
      size: `${content.length} B`,
      updatedAt: 'Just now',
      content: content || `// ${name} - DevSync Collaborative Module\n`,
    };

    setAllFiles((prev) => ({
      ...prev,
      [projectId]: [...(prev[projectId] || []), newFile],
    }));

    setActiveFileId(newFile.id);
    addActivity('created file', name, 'code');
    return newFile;
  };

  const updateFileContent = (fileId: string, content: string) => {
    setAllFiles((prev) => {
      const currentList = prev[activeProjectId] || [];
      const updatedList = currentList.map((f) =>
        f.id === fileId ? { ...f, content, updatedAt: 'Just now', size: `${content.length} B` } : f
      );
      return { ...prev, [activeProjectId]: updatedList };
    });
  };

  const deleteFile = (fileId: string) => {
    setAllFiles((prev) => {
      const currentList = prev[activeProjectId] || [];
      const updatedList = currentList.filter((f) => f.id !== fileId);
      return { ...prev, [activeProjectId]: updatedList };
    });
  };

  const toggleLiveSync = () => {
    setIsLiveSyncing((prev) => !prev);
  };

  const simulateColleagueEdit = () => {
    if (!activeFile) return;
    const addition = `\n// [Elena Rostova @ DevSync CRDT]: Verified peer connection tick\n`;
    updateFileContent(activeFile.id, activeFile.content + addition);
    addActivity('Elena Rostova synchronized changes to', activeFile.name, 'sync');
  };

  // Task Kanban management
  const createTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: `task-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setTasks((prev) => [newTask, ...prev]);
    addActivity('created task', newTask.title, 'task');
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  };

  const moveTask = (id: string, status: TaskStatus) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // Code Reviews
  const createReview = (reviewData: Omit<CodeReview, 'id' | 'createdAt' | 'commentsCount'>) => {
    const newRev: CodeReview = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      createdAt: 'Just now',
      commentsCount: 0,
    };
    setReviews((prev) => [newRev, ...prev]);
    addActivity('opened review request', newRev.title, 'review');
  };

  const updateReviewStatus = (id: string, status: 'open' | 'approved' | 'changes_requested' | 'merged') => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    addActivity(`marked review as ${status}`, id, 'review');
  };

  // Comments
  const addComment = (commentData: Omit<CodeComment, 'id' | 'createdAt' | 'isResolved'>) => {
    const newComment: CodeComment = {
      ...commentData,
      id: `comment-${Date.now()}`,
      createdAt: 'Just now',
      isResolved: false,
    };
    setComments((prev) => [newComment, ...prev]);
    addActivity('commented on', newComment.fileName || 'document', 'code');
  };

  const resolveComment = (id: string) => {
    setComments((prev) => prev.map((c) => (c.id === id ? { ...c, isResolved: !c.isResolved } : c)));
  };

  const addCommentReply = (commentId: string, content: string) => {
    setComments((prev) =>
      prev.map((c) => {
        if (c.id !== commentId) return c;
        const newReply = {
          id: `reply-${Date.now()}`,
          authorName: currentUser.name,
          authorAvatar: currentUser.avatar,
          content,
          createdAt: 'Just now',
        };
        return { ...c, replies: [...(c.replies || []), newReply] };
      })
    );
  };

  // Notifications
  const unreadNotificationCount = notifications.filter((n) => !n.isRead).length;

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  // Activities Helper
  const addActivity = (action: string, target: string, category: 'code' | 'task' | 'review' | 'team' | 'sync') => {
    const newAct: ActivityEvent = {
      id: `act-${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      action,
      target,
      time: 'Just now',
      category,
    };
    setActivities((prev) => [newAct, ...prev.slice(0, 19)]);
  };

  // Search Results
  const searchResults: SearchResults = {
    projects: searchQuery
      ? projects.filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase()))
      : [],
    files: searchQuery
      ? currentProjectFiles.filter((f) => f.name.toLowerCase().includes(searchQuery.toLowerCase()))
      : [],
    tasks: searchQuery
      ? tasks.filter((t) => t.title.toLowerCase().includes(searchQuery.toLowerCase()) || t.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())))
      : [],
    members: searchQuery
      ? members.filter((m) => m.name.toLowerCase().includes(searchQuery.toLowerCase()) || m.email.toLowerCase().includes(searchQuery.toLowerCase()))
      : [],
  };

  return (
    <DevSyncContext.Provider
      value={{
        currentUser,
        updateUser,
        workspace,
        members,
        inviteMember,
        removeMember,
        projects,
        activeProjectId,
        activeProject,
        setActiveProjectId,
        createProject,
        updateProject,
        toggleStarProject,
        archiveProject,
        deleteProject,
        files: currentProjectFiles,
        activeFileId,
        activeFile,
        setActiveFileId,
        createFile,
        updateFileContent,
        deleteFile,
        isLiveSyncing,
        toggleLiveSync,
        peerCount,
        syncLatency,
        collaboratorCursors,
        simulateColleagueEdit,
        tasks,
        createTask,
        updateTask,
        moveTask,
        deleteTask,
        reviews,
        createReview,
        updateReviewStatus,
        comments,
        addComment,
        resolveComment,
        addCommentReply,
        notifications,
        unreadNotificationCount,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        activities,
        achievements,
        searchQuery,
        setSearchQuery,
        searchResults,
        isSearchOpen,
        setIsSearchOpen,
        theme,
        setTheme,
      }}
    >
      {children}
    </DevSyncContext.Provider>
  );
};

export const useDevSync = () => {
  const context = useContext(DevSyncContext);
  if (!context) {
    throw new Error('useDevSync must be used within a DevSyncProvider');
  }
  return context;
};
