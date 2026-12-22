// Sample data only. Replace with your API.
export type Role = 'Owner' | 'Manager' | 'Sales' | 'Warehouse' | 'Support';
export type MemberStatus = 'Active' | 'Pending' | 'Suspended';

export interface Member {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: MemberStatus;
  joined: string;
  lastActive: string;
}

export const ROLES: Role[] = ['Owner', 'Manager', 'Sales', 'Warehouse', 'Support'];
export const STATUSES: MemberStatus[] = ['Active', 'Pending', 'Suspended'];

export const currentUser = { name: 'Wren Ellis', email: 'wren@linenclay.shop' };

export const members: Member[] = [
  { id: 'm1', name: 'Wren Ellis', email: 'wren@linenclay.shop', role: 'Owner', status: 'Active', joined: '2026-02-03', lastActive: '2026-12-21T09:40:00' },
  { id: 'm2', name: 'Mai Tran', email: 'mai@linenclay.shop', role: 'Manager', status: 'Active', joined: '2026-03-14', lastActive: '2026-12-21T08:12:00' },
  { id: 'm3', name: 'Jonas Berg', email: 'jonas@linenclay.shop', role: 'Sales', status: 'Active', joined: '2026-04-22', lastActive: '2026-12-20T17:05:00' },
  { id: 'm4', name: 'Priya Nair', email: 'priya@linenclay.shop', role: 'Sales', status: 'Pending', joined: '2026-12-18', lastActive: '2026-12-18T10:00:00' },
  { id: 'm5', name: 'Lucas Moreau', email: 'lucas@linenclay.shop', role: 'Warehouse', status: 'Active', joined: '2026-05-09', lastActive: '2026-12-21T07:30:00' },
  { id: 'm6', name: 'Hana Sato', email: 'hana@linenclay.shop', role: 'Support', status: 'Active', joined: '2026-06-30', lastActive: '2026-12-19T15:45:00' },
  { id: 'm7', name: 'Diego Alvarez', email: 'diego@linenclay.shop', role: 'Warehouse', status: 'Suspended', joined: '2026-07-11', lastActive: '2026-11-02T12:00:00' },
  { id: 'm8', name: 'Zoe Clarke', email: 'zoe@linenclay.shop', role: 'Support', status: 'Pending', joined: '2026-12-20', lastActive: '2026-12-20T11:20:00' },
];
