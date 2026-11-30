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
import { SuperAdminShell } from '../components/layout/superadmin-shell';

export default function SuperadminPage() {
  return (
    <SuperAdminShell>
      <div className="space-y-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#E6EBE9]">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#17212B]">
              Superadmin Infrastructure Cockpit
            </h1>
            <p className="text-xs text-[#667085] mt-0.5">
              Root authority operational surface: global 28-studio topology, AI model routing, and cluster telemetry.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              Preview Mode
            </Badge>
          </div>
        </div>

        <Notification variant="info" title="Preview Operational Surface">
          This layout establishes the Superadmin cockpit shell. Live service probes, database migration triggers,
          and cluster telemetry will be connected via internal telemetry endpoints in subsequent implementation stages.
        </Notification>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-[#E6EBE9] shadow-xs">
            <CardHeader className="pb-2">
              <CardDescription className="text-xs text-[#667085]">PostgreSQL Cluster</CardDescription>
              <CardTitle className="text-2xl font-bold text-[#17212B]">--</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-[#667085]">
              Telemetry probe pending
            </CardContent>
          </Card>

          <Card className="border-[#E6EBE9] shadow-xs">
            <CardHeader className="pb-2">
              <CardDescription className="text-xs text-[#667085]">Redis BullMQ Nodes</CardDescription>
              <CardTitle className="text-2xl font-bold text-[#17212B]">--</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-[#667085]">Telemetry probe pending</CardContent>
          </Card>

          <Card className="border-[#E6EBE9] shadow-xs">
            <CardHeader className="pb-2">
              <CardDescription className="text-xs text-[#667085]">Microservices Online</CardDescription>
              <CardTitle className="text-2xl font-bold text-[#17212B]">--</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-[#667085]">
              Health checks pending
            </CardContent>
          </Card>

          <Card className="border-[#E6EBE9] shadow-xs">
            <CardHeader className="pb-2">
              <CardDescription className="text-xs text-[#667085]">Global Error Rate</CardDescription>
              <CardTitle className="text-2xl font-bold text-[#17212B]">--</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-[#667085]">Aggregated telemetry pending</CardContent>
          </Card>
        </div>

        {/* System Services Table */}
        <Card className="border-[#E6EBE9] shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base font-bold text-[#17212B]">System Services Status</CardTitle>
              <CardDescription className="text-xs text-[#667085]">Infrastructure node telemetry and connection status</CardDescription>
            </div>
            <Badge variant="outline" className="text-xs">
              Sample Schema
            </Badge>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Port</TableHead>
                  <TableHead>Telemetry Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium text-[#17212B]">apps/api</TableCell>
                  <TableCell className="text-[#667085]">NestJS Core Backend</TableCell>
                  <TableCell className="font-mono text-xs text-[#087F75]">4000</TableCell>
                  <TableCell>
                    <Badge variant="secondary">Pending Connection</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" disabled className="text-xs text-[#667085]">
                      Logs →
                    </Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium text-[#17212B]">apps/worker</TableCell>
                  <TableCell className="text-[#667085]">BullMQ Asynchronous Worker</TableCell>
                  <TableCell className="font-mono text-xs text-[#667085]">-</TableCell>
                  <TableCell>
                    <Badge variant="secondary">Pending Connection</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" disabled className="text-xs text-[#667085]">
                      Logs →
                    </Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium text-[#17212B]">apps/customer-web</TableCell>
                  <TableCell className="text-[#667085]">Next.js Customer App (28 Studios)</TableCell>
                  <TableCell className="font-mono text-xs text-[#087F75]">3001</TableCell>
                  <TableCell>
                    <Badge variant="secondary">Pending Connection</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" disabled className="text-xs text-[#667085]">
                      Logs →
                    </Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium text-[#17212B]">apps/public-web</TableCell>
                  <TableCell className="text-[#667085]">Next.js Marketing Portal</TableCell>
                  <TableCell className="font-mono text-xs text-[#087F75]">3000</TableCell>
                  <TableCell>
                    <Badge variant="secondary">Pending Connection</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" disabled className="text-xs text-[#667085]">
                      Logs →
                    </Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </SuperAdminShell>
  );
}
