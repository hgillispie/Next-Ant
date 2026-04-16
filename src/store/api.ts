import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Tenant, User, Role, Permission, Application, AuditLog } from '../lib/types';
import {
  mockTenants,
  mockUsers,
  mockRoles,
  mockPermissions,
  mockApplications,
  mockAuditLogs,
  userGrowthData,
  tenantDistributionData,
} from '../lib/mockData';

// Simulated delay for realistic loading states
const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const adminApi = createApi({
  reducerPath: 'adminApi',
  baseQuery: fakeBaseQuery(),
  tagTypes: ['Tenant', 'User', 'Role', 'Permission', 'Application', 'AuditLog'],
  endpoints: (builder) => ({
    // ── Tenants ──
    getTenants: builder.query<Tenant[], void>({
      queryFn: async () => {
        await delay(300);
        return { data: mockTenants };
      },
      providesTags: ['Tenant'],
    }),
    addTenant: builder.mutation<Tenant, Partial<Tenant>>({
      queryFn: async (newTenant) => {
        await delay(200);
        const tenant: Tenant = {
          id: `tenant-${Date.now()}`,
          name: newTenant.name || '',
          domain: newTenant.domain || '',
          status: 'trial',
          users: 0,
          applications: newTenant.applications || [],
          createdAt: new Date().toISOString().split('T')[0],
          plan: newTenant.plan || 'starter',
          contactEmail: newTenant.contactEmail || '',
        };
        mockTenants.unshift(tenant);
        return { data: tenant };
      },
      invalidatesTags: ['Tenant'],
    }),
    deleteTenant: builder.mutation<string, string>({
      queryFn: async (id) => {
        await delay(200);
        const idx = mockTenants.findIndex((t) => t.id === id);
        if (idx >= 0) mockTenants.splice(idx, 1);
        return { data: id };
      },
      invalidatesTags: ['Tenant'],
    }),

    // ── Users ──
    getUsers: builder.query<User[], void>({
      queryFn: async () => {
        await delay(300);
        return { data: mockUsers };
      },
      providesTags: ['User'],
    }),
    addUser: builder.mutation<User, Partial<User>>({
      queryFn: async (newUser) => {
        await delay(200);
        const user: User = {
          id: `user-${Date.now()}`,
          name: newUser.name || '',
          email: newUser.email || '',
          tenantId: newUser.tenantId || 'system',
          role: newUser.role || 'User',
          status: 'active',
          appAccess: [],
          createdAt: new Date().toISOString().split('T')[0],
          lastActive: new Date().toISOString().split('T')[0],
        };
        mockUsers.unshift(user);
        return { data: user };
      },
      invalidatesTags: ['User'],
    }),
    deleteUser: builder.mutation<string, string>({
      queryFn: async (id) => {
        await delay(200);
        const idx = mockUsers.findIndex((u) => u.id === id);
        if (idx >= 0) mockUsers.splice(idx, 1);
        return { data: id };
      },
      invalidatesTags: ['User'],
    }),

    // ── Roles ──
    getRoles: builder.query<Role[], void>({
      queryFn: async () => {
        await delay(250);
        return { data: mockRoles };
      },
      providesTags: ['Role'],
    }),
    addRole: builder.mutation<Role, Partial<Role>>({
      queryFn: async (newRole) => {
        await delay(200);
        const role: Role = {
          id: `role-${Date.now()}`,
          name: newRole.name || '',
          description: newRole.description || '',
          permissions: newRole.permissions || [],
          scope: newRole.scope || 'system',
          tenantId: newRole.tenantId,
        };
        mockRoles.unshift(role);
        return { data: role };
      },
      invalidatesTags: ['Role'],
    }),
    deleteRole: builder.mutation<string, string>({
      queryFn: async (id) => {
        await delay(200);
        const idx = mockRoles.findIndex((r) => r.id === id);
        if (idx >= 0) mockRoles.splice(idx, 1);
        return { data: id };
      },
      invalidatesTags: ['Role'],
    }),

    // ── Permissions ──
    getPermissions: builder.query<Permission[], void>({
      queryFn: async () => {
        await delay(200);
        return { data: mockPermissions };
      },
      providesTags: ['Permission'],
    }),

    // ── Applications ──
    getApplications: builder.query<Application[], void>({
      queryFn: async () => {
        await delay(250);
        return { data: mockApplications };
      },
      providesTags: ['Application'],
    }),
    addApplication: builder.mutation<Application, Partial<Application>>({
      queryFn: async (newApp) => {
        await delay(200);
        const app: Application = {
          id: `app-${Date.now()}`,
          name: newApp.name || '',
          description: newApp.description || '',
          color: newApp.color || '#1890ff',
          activeTenants: 0,
          status: 'active',
        };
        mockApplications.unshift(app);
        return { data: app };
      },
      invalidatesTags: ['Application'],
    }),

    // ── Audit Logs ──
    getAuditLogs: builder.query<AuditLog[], void>({
      queryFn: async () => {
        await delay(300);
        return { data: mockAuditLogs };
      },
      providesTags: ['AuditLog'],
    }),

    // ── Dashboard stats ──
    getDashboardStats: builder.query<
      { userGrowth: typeof userGrowthData; tenantDistribution: typeof tenantDistributionData },
      void
    >({
      queryFn: async () => {
        await delay(200);
        return { data: { userGrowth: userGrowthData, tenantDistribution: tenantDistributionData } };
      },
    }),
  }),
});

export const {
  useGetTenantsQuery,
  useAddTenantMutation,
  useDeleteTenantMutation,
  useGetUsersQuery,
  useAddUserMutation,
  useDeleteUserMutation,
  useGetRolesQuery,
  useAddRoleMutation,
  useDeleteRoleMutation,
  useGetPermissionsQuery,
  useGetApplicationsQuery,
  useAddApplicationMutation,
  useGetAuditLogsQuery,
  useGetDashboardStatsQuery,
} = adminApi;
