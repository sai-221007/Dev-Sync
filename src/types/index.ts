export type Role = 'Owner' | 'Admin' | 'Member';
export type UserStatus = 'online' | 'busy' | 'away' | 'offline';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  title: string;
  role: Role;
  status: UserStatus;
  bio: string;
  skills: string[];
  streak: number;
  location: string;
  joinedAt: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'sync' | 'code' | 'review' | 'team';
  unlockedAt: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
}

export interface Workspace {
  id: string;
  name: string;
  slug: string;
  description: string;
  tier: 'Developer' | 'Pro Studio' | 'Enterprise';
  membersCount: number;
  projectsCount: number;
  currentSyncRegion: string;
}

export interface WorkspaceMember {
  id: string;
  userId: string;
  name: string;
  email: string;
  avatar: string;
  role: Role;
  status: UserStatus;
  activeProject?: string;
  currentFile?: string;
  lastActive: string;
}

export interface ProjectFile {
  id: string;
  projectId: string;
  name: string;
  path: string;
  content: string;
  language: string;
  isFolder: boolean;
  parentId?: string | null;
  size?: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  language: 'TypeScript' | 'JavaScript' | 'Python' | 'Rust' | 'Go' | 'React' | 'Fullstack';
  isStarred: boolean;
  isArchived: boolean;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  activeCollaborators: string[];
  filesCount: number;
  branch: string;
  openTasksCount: number;
  pendingReviewsCount: number;
}

export type TaskStatus = 'todo' | 'in_progress' | 'in_review' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assigneeId: string;
  assigneeName: string;
  assigneeAvatar: string;
  dueDate: string;
  tags: string[];
  createdAt: string;
}

export interface CodeComment {
  id: string;
  projectId: string;
  fileId?: string;
  fileName?: string;
  lineNumber?: number;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
  isResolved: boolean;
  replies?: {
    id: string;
    authorName: string;
    authorAvatar: string;
    content: string;
    createdAt: string;
  }[];
}

export interface CodeReview {
  id: string;
  projectId: string;
  title: string;
  description: string;
  branch: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  status: 'open' | 'approved' | 'changes_requested' | 'merged';
  filesChanged: number;
  additions: number;
  deletions: number;
  commentsCount: number;
  reviewers: {
    name: string;
    avatar: string;
    status: 'approved' | 'pending' | 'changes_requested';
  }[];
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  type: 'invite' | 'task' | 'review' | 'comment' | 'system' | 'sync';
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  link?: string;
}

export interface ActivityEvent {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  action: string;
  target: string;
  time: string;
  category: 'code' | 'task' | 'review' | 'team' | 'sync';
}

export interface CollaboratorCursor {
  userId: string;
  userName: string;
  color: string;
  fileId: string;
  lineNumber: number;
  columnNumber: number;
  selection?: string;
}
