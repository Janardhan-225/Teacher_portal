export interface Admin {
  admin_id: string;
  username: string;
  email: string;
  role: 'super_admin' | 'admin' | 'moderator';
  lastLogin: Date;
}

export interface User {
  user_id: string;
  username: string;
  email: string;
  role: 'teacher' | 'student' | 'institute';
  status: 'active' | 'suspended' | 'banned';
  registrationDate: Date;
  lastActivity: Date;
}

export interface Job {
  job_id: string;
  institute_id: string;
  title: string;
  description: string;
  status: 'active' | 'pending' | 'flagged' | 'closed';
  postedDate: Date;
  applicationsCount: number;
}

export interface Report {
  report_id: string;
  reportedBy_id: string;
  reportedAgainst_id: string;
  type: 'session' | 'message' | 'user' | 'content' | 'other';
  reason: string;
  status: 'open' | 'in_review' | 'resolved' | 'escalated';
  reportedDate: Date;
  resolvedDate?: Date;
}

export interface SiteSettings {
  setting_id: string;
  theme: 'light' | 'dark';
  featureFlags: FeatureFlag[];
  notificationSettings: any; // Placeholder for detailed notification settings
  integrations: any; // Placeholder for detailed integration settings
  maintenanceMode: boolean;
}

export interface Transaction {
  transaction_id: string;
  user_id: string;
  type: 'payout' | 'refund' | 'booking' | 'subscription';
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'disputed';
  transactionDate: Date;
}

export interface AuditLog {
  log_id: string;
  admin_id: string;
  action: string;
  target_id: string;
  target_type: 'user' | 'job' | 'content' | 'setting' | 'payment';
  timestamp: Date;
  details: any; // More detailed JSON of changes
}

export interface FeatureFlag {
  flag_id: string;
  name: string;
  enabled: boolean;
  description: string;
}

export interface Permission {
  permission_id: string;
  name: string;
  description: string;
}

export interface Role {
  role_id: string;
  name: string;
  permissions: string[]; // Array of permission_ids
}

export interface ContentFlag {
  flag_id: string;
  content_id: string;
  content_type: 'teacher_profile' | 'review' | 'message' | 'job_post';
  reason: string;
  status: 'active' | 'resolved';
  flaggedBy_id: string;
  flaggedDate: Date;
}

export interface DashboardStats {
  activeUsers: number;
  revenue: number;
  totalBookings: number;
  pendingPayouts: number;
  disputes: number;
  jobsPosted: number;
  jobFillRate: number;
  growthTrends: { date: string; users: number; revenue: number }[];
} 