"use client";

import React, { createContext, useContext, useState } from 'react';
import type { Tenant, User, Role, Permission, Application, AuditLog } from '@/types';
import {
  mockTenants,
  mockUsers,
  mockRoles,
  mockPermissions,
  mockApplications,
  mockAuditLogs,
} from '@/mocks/data';

interface AppContextValue {
  tenants: Tenant[];
  users: User[];
  roles: Role[];
  permissions: Permission[];
  applications: Application[];
  auditLogs: AuditLog[];
  currentUser: User;
  addTenant: (tenant: Tenant) => void;
  addUser: (user: User) => void;
  addRole: (role: Role) => void;
  addApplication: (app: Application) => void;
  updateUser: (user: User) => void;
  deleteUser: (id: string) => void;
  deleteTenant: (id: string) => void;
  deleteRole: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [tenants, setTenants] = useState<Tenant[]>(mockTenants);
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [roles, setRoles] = useState<Role[]>(mockRoles);
  const [permissions] = useState<Permission[]>(mockPermissions);
  const [applications, setApplications] = useState<Application[]>(mockApplications);
  const [auditLogs] = useState<AuditLog[]>(mockAuditLogs);

  const currentUser = users[0];

  const addTenant = (tenant: Tenant) => setTenants((prev) => [tenant, ...prev]);
  const addUser = (user: User) => setUsers((prev) => [user, ...prev]);
  const addRole = (role: Role) => setRoles((prev) => [role, ...prev]);
  const addApplication = (app: Application) => setApplications((prev) => [app, ...prev]);
  const updateUser = (updated: User) =>
    setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
  const deleteUser = (id: string) => setUsers((prev) => prev.filter((u) => u.id !== id));
  const deleteTenant = (id: string) => setTenants((prev) => prev.filter((t) => t.id !== id));
  const deleteRole = (id: string) => setRoles((prev) => prev.filter((r) => r.id !== id));

  return (
    <AppContext.Provider
      value={{
        tenants,
        users,
        roles,
        permissions,
        applications,
        auditLogs,
        currentUser,
        addTenant,
        addUser,
        addRole,
        addApplication,
        updateUser,
        deleteUser,
        deleteTenant,
        deleteRole,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}
