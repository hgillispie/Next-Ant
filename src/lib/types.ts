export interface AppAccess {
  appId: string;
  roles: string[];
  status: 'active' | 'inactive';
}

export interface Tenant {
  id: string;
  name: string;
  domain: string;
  status: 'active' | 'trial' | 'suspended';
  users: number;
  applications: string[];
  createdAt: string;
  plan: 'starter' | 'professional' | 'enterprise';
  contactEmail: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  tenantId: string;
  role: 'Super Admin' | 'Tenant Admin' | 'User';
  status: 'active' | 'inactive' | 'suspended';
  appAccess: AppAccess[];
  createdAt: string;
  lastActive: string;
}

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  tenantId?: string;
  scope: 'system' | 'tenant';
}

export interface Permission {
  id: string;
  name: string;
  description: string;
  category: string;
  roleCount: number;
  userCount: number;
}

export interface Application {
  id: string;
  name: string;
  description: string;
  color: string;
  activeTenants: number;
  status: 'active' | 'maintenance' | 'deprecated';
}

export interface AuditLog {
  id: string;
  timestamp: string;
  action: string;
  actor: string;
  target: string;
  tenantId: string;
  details: string;
  ipAddress: string;
}
