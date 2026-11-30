import React from 'react';
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Badge,
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  Notification,
} from '@aeo-nexus/ui';
import { AdminShell } from '../components/layout/admin-shell';

export default function AdminWebPage() {
  return (
    <AdminShell>
      <div className="space-y-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#E6EBE9]">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#17212B]">Platform Administration</h1>
            <p className="text-xs text-[#667085] mt-0.5">
              Infrastructure node layout, tenant organization schema, and provider operations overview.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" className="border-[#E6EBE9] text-[#17212B] text-xs">
              Export Audit Trail (Planned)
            </Button>
          </div>
        </div>

        <Notification variant="info" title="Separation of Concerns">
          Platform administration permissions are strictly isolated from customer data spaces.
          Platform administrators do not have access to customer tenant data.
        </Notification>

        {/* Metrics Grid (Neutral Layout Placeholders) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-[#E6EBE9] shadow-xs">
            <CardHeader className="pb-2">
              <CardDescription className="text-xs text-[#667085]">Registered Tenants</CardDescription>
              <CardTitle className="text-2xl font-bold text-[#17212B]">--</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-[#667085]">Awaiting telemetry link</CardContent>
          </Card>

          <Card className="border-[#E6EBE9] shadow-xs">
            <CardHeader className="pb-2">
              <CardDescription className="text-xs text-[#667085]">API Gateway Telemetry</CardDescription>
              <CardTitle className="text-2xl font-bold text-[#17212B]">--</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-[#667085]">Gateway monitor pending</CardContent>
          </Card>

          <Card className="border-[#E6EBE9] shadow-xs">
            <CardHeader className="pb-2">
              <CardDescription className="text-xs text-[#667085]">Audit Log Entries</CardDescription>
              <CardTitle className="text-2xl font-bold text-[#17212B]">--</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-[#667085]">Audit log database pending</CardContent>
          </Card>

          <Card className="border-[#E6EBE9] shadow-xs">
            <CardHeader className="pb-2">
              <CardDescription className="text-xs text-[#667085]">Database Pool Connections</CardDescription>
              <CardTitle className="text-2xl font-bold text-[#17212B]">--</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-[#667085]">Pool telemetry offline</CardContent>
          </Card>
        </div>

        {/* Tenants Table (Clearly Labeled Schema Representation) */}
        <Card className="border-[#E6EBE9] shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base font-bold text-[#17212B]">Tenant Organization Schema Preview</CardTitle>
              <CardDescription className="text-xs text-[#667085]">
                Schema representation of customer partitions managed under platform governance
              </CardDescription>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#FAFBFA] border border-[#E6EBE9] text-[#667085]">
              Schema Sample
            </span>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Sample Tenant ID</TableHead>
                  <TableHead>Organization Name</TableHead>
                  <TableHead>Isolation Mode</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-mono text-xs text-[#087F75]">tenant_sample_01</TableCell>
                  <TableCell className="font-medium text-[#17212B]">Sample Enterprise Tenant</TableCell>
                  <TableCell>
                    <Badge variant="outline">Row-Level Strict</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="success">Registered</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" disabled className="text-xs text-[#667085]">
                      Preview Only
                    </Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-mono text-xs text-[#087F75]">tenant_sample_02</TableCell>
                  <TableCell className="font-medium text-[#17212B]">Sample Agency Tenant</TableCell>
                  <TableCell>
                    <Badge variant="outline">Multi-Seat Agency</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="success">Registered</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" disabled className="text-xs text-[#667085]">
                      Preview Only
                    </Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AdminShell>
  );
}
