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
import { AgencyShell } from '../components/layout/agency-shell';

export default function AgencyPortalPage() {
  return (
    <AgencyShell>
      <div className="space-y-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#E6EBE9]">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#17212B]">Agency Management Cockpit</h1>
            <p className="text-xs text-[#667085] mt-0.5">
              Multi-client orchestration layout and isolated client workspace navigation.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" className="border-[#E6EBE9] text-[#17212B] text-xs">
              + Onboard Client (Planned)
            </Button>
          </div>
        </div>

        <Notification variant="info" title="Agency Architectural Model">
          In production, each managed client operates within its own cryptographic and database partition.
          This view provides the navigation and management layout; live tenant telemetry connects in subsequent engineering waves.
        </Notification>

        {/* Metric Cards (Neutral Layout Placeholders) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-[#E6EBE9] shadow-xs">
            <CardHeader className="pb-2">
              <CardDescription className="text-xs text-[#667085]">Managed Client Portfolios</CardDescription>
              <CardTitle className="text-2xl font-bold text-[#17212B]">--</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-[#667085]">Awaiting API connection</CardContent>
          </Card>

          <Card className="border-[#E6EBE9] shadow-xs">
            <CardHeader className="pb-2">
              <CardDescription className="text-xs text-[#667085]">Autonomous Jobs</CardDescription>
              <CardTitle className="text-2xl font-bold text-[#17212B]">--</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-[#667085]">Queue monitor offline</CardContent>
          </Card>

          <Card className="border-[#E6EBE9] shadow-xs">
            <CardHeader className="pb-2">
              <CardDescription className="text-xs text-[#667085]">Agency Staff Seats</CardDescription>
              <CardTitle className="text-2xl font-bold text-[#17212B]">--</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-[#667085]">Member directory pending</CardContent>
          </Card>

          <Card className="border-[#E6EBE9] shadow-xs">
            <CardHeader className="pb-2">
              <CardDescription className="text-xs text-[#667085]">Client SLA Health</CardDescription>
              <CardTitle className="text-2xl font-bold text-[#17212B]">--</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-[#667085]">Telemetry not connected</CardContent>
          </Card>
        </div>

        {/* Managed Client Table (Clearly Labeled Sample Schema) */}
        <Card className="border-[#E6EBE9] shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base font-bold text-[#17212B]">Client Partition Schema Sample</CardTitle>
              <CardDescription className="text-xs text-[#667085]">
                Schema representation of cross-tenant accounts managed under agency governance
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
                  <TableHead>Sample Client Organization</TableHead>
                  <TableHead>Assigned Manager</TableHead>
                  <TableHead>Target Workspaces</TableHead>
                  <TableHead>Isolation Mode</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium text-[#17212B]">Sample Client Alpha</TableCell>
                  <TableCell className="text-[#667085]">Lead Architect</TableCell>
                  <TableCell className="text-[#667085]">Growth & Design</TableCell>
                  <TableCell>
                    <Badge variant="outline">Row-Level Strict</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" disabled className="text-xs text-[#667085]">
                      Preview Only
                    </Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium text-[#17212B]">Sample Client Beta</TableCell>
                  <TableCell className="text-[#667085]">Account Director</TableCell>
                  <TableCell className="text-[#667085]">Operations & CRM</TableCell>
                  <TableCell>
                    <Badge variant="outline">Row-Level Strict</Badge>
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
    </AgencyShell>
  );
}
