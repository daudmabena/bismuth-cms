"use client";

import type { MockSiteUser, SiteRole } from "@/lib/admin/mock-users";
import { ROLE_LABELS } from "@/lib/admin/mock-users";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const ROLE_STYLES: Record<SiteRole, string> = {
  OWNER: "bg-purple-50 text-purple-700 ring-purple-600/20",
  ADMINISTRATOR: "bg-blue-50 text-blue-700 ring-blue-600/20",
  EDITOR: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  AUTHOR: "bg-amber-50 text-amber-700 ring-amber-600/20",
  VIEWER: "bg-slate-100 text-slate-600 ring-slate-500/20",
};

function RoleBadge({ role }: { role: SiteRole }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${ROLE_STYLES[role]}`}
    >
      {ROLE_LABELS[role]}
    </span>
  );
}

function StatusDot({ status }: { status: MockSiteUser["status"] }) {
  const color =
    status === "active"
      ? "bg-emerald-500"
      : status === "invited"
        ? "bg-amber-500"
        : "bg-slate-400";
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-slate-600 capitalize">
      <span className={`h-2 w-2 rounded-full ${color}`} />
      {status}
    </span>
  );
}

type UsersTableProps = {
  users: MockSiteUser[];
};

export function UsersTable({ users }: UsersTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/80 hover:bg-slate-50/80">
              <TableHead className="font-semibold text-slate-500">Member</TableHead>
              <TableHead className="font-semibold text-slate-500">Role</TableHead>
              <TableHead className="font-semibold text-slate-500">Status</TableHead>
              <TableHead className="font-semibold text-slate-500">Last active</TableHead>
              <TableHead className="font-semibold text-slate-500">Role (edit)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id} className="hover:bg-slate-50/60">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold text-slate-700">
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{user.name}</p>
                      <p className="text-xs text-slate-500">{user.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <RoleBadge role={user.role} />
                </TableCell>
                <TableCell>
                  <StatusDot status={user.status} />
                </TableCell>
                <TableCell className="text-slate-500">
                  {user.lastActive ?? "—"}
                </TableCell>
                <TableCell>
                  <select
                    disabled
                    defaultValue={user.role}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-sm text-slate-500 cursor-not-allowed"
                    aria-label={`Role for ${user.name} (preview only)`}
                  >
                    {(Object.keys(ROLE_LABELS) as SiteRole[]).map((role) => (
                      <option key={role} value={role}>
                        {ROLE_LABELS[role]}
                      </option>
                    ))}
                  </select>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
