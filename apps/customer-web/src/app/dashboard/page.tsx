'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CustomerShell } from '../../components/layout/customer-shell';
import { DashboardSummaryDto } from '@aeo-nexus/contracts';
import {
  FolderKanban,
  CheckCircle2,
  BarChart3,
  Globe,
  Plus,
  Play,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  Search,
  FileSpreadsheet,
  Users,
  FileText,
  MoreHorizontal,
  Check,
  Building,
} from 'lucide-react';
import {
  HeroWelcomeIllustration,
  MountainTrailIllustration,
  TeamGrowthIllustration,
  ProjectPhotoThumbnail,
} from '../../components/illustrations/dashboard-illustrations';

export default function CustomerDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [summary, setSummary] = useState<DashboardSummaryDto | null>(null);
  const [userName, setUserName] = useState<string>('Sarah');

  const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('aeo_access_token') : null;
    const workspaceId = typeof window !== 'undefined' ? localStorage.getItem('aeo_active_workspace_id') : null;

    const storedUser = typeof window !== 'undefined' ? localStorage.getItem('aeo_user') : null;
    if (storedUser) {
      try {
        const u = JSON.parse(storedUser);
        if (u.firstName) setUserName(u.firstName);
      } catch {
        // Ignore
      }
    }

    if (!token || !workspaceId) {
      // Friendly interactive demo mode enabled for instant previewing
      setLoading(false);
      return;
    }

    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(`${API_BASE}/workspaces/${workspaceId}/dashboard-summary`, {
          headers: {
            Authorization: `Bearer ${token}`,
            'x-workspace-id': workspaceId,
          },
        });

        const json = await res.json();
        if (!res.ok || json.success === false) {
          throw new Error(json.error?.message || 'Failed to load dashboard summary');
        }

        setSummary(json.data);
      } catch (err: any) {
        // Soft fallback to permit previewing dashboard UI even during offline or dev setup
        setError(err.message || 'Unable to connect to AEO Nexus API');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [router, API_BASE]);

  const workspaceName = summary?.workspace?.name || 'Acme Marketing';

  return (
    <CustomerShell>
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Top Hero Row: Welcome Banner (Left) + Growth Goal Card (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Welcome Banner Card with Friendly Digital Art & Warm Green Ambience */}
          <div className="lg:col-span-2 bg-white border border-[#E6EBE9] rounded-2xl p-6 sm:p-8 shadow-card flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="space-y-4 max-w-md z-10 text-center md:text-left">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#087F75] bg-[#EFF7F5] border border-[#DCEFE9] px-3 py-1 rounded-full mb-3">
                  Dashboard
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#17212B]">
                  Welcome back, {userName} <span className="inline-block animate-pulse-subtle">👋</span>
                </h1>
                <p className="text-sm text-[#667085] mt-2 leading-relaxed">
                  Here&apos;s what&apos;s happening in <span className="font-semibold text-[#17212B]">{workspaceName}</span>. Keep your strategy, content, and website growth all in one place.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
                <Link href="/projects">
                  <button className="flex items-center gap-2 bg-[#087F75] hover:bg-[#066A63] text-white px-5 py-2.5 rounded-xl font-semibold text-xs shadow-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]">
                    <Plus className="w-4 h-4" />
                    <span>New Project</span>
                  </button>
                </Link>
                <Link href="/discover">
                  <button className="flex items-center gap-2 bg-white hover:bg-[#EFF7F5] border border-[#E6EBE9] hover:border-[#087F75]/40 text-[#17212B] px-5 py-2.5 rounded-xl font-semibold text-xs transition-all duration-200">
                    <Play className="w-3.5 h-3.5 fill-[#17212B] text-[#17212B]" />
                    <span>Explore Product</span>
                  </button>
                </Link>
              </div>
            </div>

            {/* Illustration with Floating Leaf, Tea Steam, and Warm Woman Figure */}
            <div className="w-full md:w-auto flex justify-center shrink-0 z-10">
              <HeroWelcomeIllustration className="w-64 sm:w-72" />
            </div>

            {/* Soft Ambient Corner Gradient */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-[#EFF7F5]/80 via-transparent to-transparent pointer-events-none rounded-2xl" />
          </div>

          {/* Turn Your Ideas Into Measurable Growth Card */}
          <div className="bg-white border border-[#E6EBE9] rounded-2xl p-6 shadow-card flex flex-col justify-between overflow-hidden relative group">
            <div className="space-y-2 z-10">
              <h2 className="text-lg font-bold text-[#17212B] leading-snug">
                Turn your ideas into measurable growth
              </h2>
              <p className="text-xs text-[#667085] leading-relaxed">
                Plan, create, and publish with a connected workflow — from research to a live website.
              </p>
              <div className="pt-3">
                <Link href="/projects">
                  <button className="flex items-center gap-2 bg-[#087F75] hover:bg-[#066A63] text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-xs transition-all duration-150 group-hover:translate-x-0.5">
                    <span>Start a Project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </Link>
              </div>
            </div>

            {/* Scenic Mountain Trail with Waving Flag Illustration */}
            <div className="mt-4 pt-2 -mx-6 -mb-6 z-0">
              <MountainTrailIllustration />
            </div>
          </div>
        </div>

        {/* Productivity KPI Overview Cards (4 Columns) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Active Projects */}
          <div className="bg-white border border-[#E6EBE9] rounded-2xl p-4 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-[#EFF7F5] border border-[#DCEFE9] flex items-center justify-center text-[#087F75] shrink-0">
                <FolderKanban className="w-4 h-4" />
              </div>
              <span className="text-xs font-medium text-[#667085]">Active Projects</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold text-[#17212B]">8</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#16865D]">
                <TrendingUp className="w-3 h-3" />
                <span>+2 this month</span>
              </span>
            </div>
          </div>

          {/* Card 2: Open Tasks */}
          <div className="bg-white border border-[#E6EBE9] rounded-2xl p-4 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-[#EFF7F5] border border-[#DCEFE9] flex items-center justify-center text-[#16865D] shrink-0">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span className="text-xs font-medium text-[#667085]">Open Tasks</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold text-[#17212B]">24</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#16865D]">
                <TrendingDown className="w-3 h-3" />
                <span>-3 from last week</span>
              </span>
            </div>
          </div>

          {/* Card 3: Research Items */}
          <div className="bg-white border border-[#E6EBE9] rounded-2xl p-4 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-[#FEF7EC] border border-[#FDE6BA] flex items-center justify-center text-[#D99A32] shrink-0">
                <BarChart3 className="w-4 h-4" />
              </div>
              <span className="text-xs font-medium text-[#667085]">Research Items</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold text-[#17212B]">12</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#16865D]">
                <TrendingUp className="w-3 h-3" />
                <span>+4 this month</span>
              </span>
            </div>
          </div>

          {/* Card 4: Websites */}
          <div className="bg-white border border-[#E6EBE9] rounded-2xl p-4 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-[#EFF7F5] border border-[#DCEFE9] flex items-center justify-center text-[#087F75] shrink-0">
                <Globe className="w-4 h-4" />
              </div>
              <span className="text-xs font-medium text-[#667085]">Websites</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold text-[#17212B]">3</span>
              <span className="inline-block text-[11px] font-semibold text-[#087F75] bg-[#EFF7F5] border border-[#DCEFE9] px-2 py-0.5 rounded-full">
                2 published
              </span>
            </div>
          </div>
        </div>

        {/* Main Work Area: Recent Projects & Team Banner (Left) vs Quick Actions & Activity (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Left Column (2 Cols): Projects + Bottom Banner */}
          <div className="lg:col-span-2 space-y-6">
            {/* Recent Projects Card */}
            <div className="bg-white border border-[#E6EBE9] rounded-2xl p-5 shadow-card">
              <div className="flex items-center justify-between pb-4 border-b border-[#E6EBE9]">
                <h3 className="text-base font-bold text-[#17212B]">Recent Projects</h3>
                <Link
                  href="/projects"
                  className="text-xs font-semibold text-[#087F75] hover:text-[#066A63] hover:underline flex items-center gap-1"
                >
                  <span>View All Projects</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Project Items with Animated Photo Thumbnails */}
              <div className="divide-y divide-[#E6EBE9]">
                {/* Project 1 */}
                <div className="group py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAFBFA] -mx-5 px-5 transition duration-150 rounded-lg">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <ProjectPhotoThumbnail type="strategy" />
                    <div className="truncate">
                      <h4 className="text-xs font-bold text-[#17212B] group-hover:text-[#087F75] transition truncate">
                        AEO Growth Strategy
                      </h4>
                      <p className="text-[11px] text-[#667085] truncate">
                        Improve visibility and organic growth
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0 sm:ml-auto">
                    <span className="bg-[#FEF7EC] text-[#D99A32] border border-[#FDE6BA] font-semibold text-[11px] px-2.5 py-0.5 rounded-full">
                      In Progress
                    </span>
                    {/* Progress Bar */}
                    <div className="w-24 sm:w-28 flex items-center gap-2">
                      <div className="flex-1 h-2 bg-[#E6EBE9] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#087F75] rounded-full transition-all duration-500"
                          style={{ width: '70%' }}
                        />
                      </div>
                      <span className="text-[11px] font-semibold text-[#667085] w-7 text-right">
                        70%
                      </span>
                    </div>
                    <button className="p-1 text-[#667085] hover:text-[#17212B] rounded-lg">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Project 2 */}
                <div className="group py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAFBFA] -mx-5 px-5 transition duration-150 rounded-lg">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <ProjectPhotoThumbnail type="website" />
                    <div className="truncate">
                      <h4 className="text-xs font-bold text-[#17212B] group-hover:text-[#087F75] transition truncate">
                        Website Redesign
                      </h4>
                      <p className="text-[11px] text-[#667085] truncate">
                        New website and content structure
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0 sm:ml-auto">
                    <span className="bg-[#FEF7EC] text-[#D99A32] border border-[#FDE6BA] font-semibold text-[11px] px-2.5 py-0.5 rounded-full">
                      In Progress
                    </span>
                    {/* Progress Bar */}
                    <div className="w-24 sm:w-28 flex items-center gap-2">
                      <div className="flex-1 h-2 bg-[#E6EBE9] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#087F75] rounded-full transition-all duration-500"
                          style={{ width: '45%' }}
                        />
                      </div>
                      <span className="text-[11px] font-semibold text-[#667085] w-7 text-right">
                        45%
                      </span>
                    </div>
                    <button className="p-1 text-[#667085] hover:text-[#17212B] rounded-lg">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Project 3 */}
                <div className="group py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAFBFA] -mx-5 px-5 transition duration-150 rounded-lg">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <ProjectPhotoThumbnail type="content" />
                    <div className="truncate">
                      <h4 className="text-xs font-bold text-[#17212B] group-hover:text-[#087F75] transition truncate">
                        Content & Authority Hub
                      </h4>
                      <p className="text-[11px] text-[#667085] truncate">
                        Build topical content and knowledge assets
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0 sm:ml-auto">
                    <span className="bg-[#F3F0FF] text-[#7C3AED] border border-[#DDD6FE] font-semibold text-[11px] px-2.5 py-0.5 rounded-full">
                      Planning
                    </span>
                    {/* Progress Bar */}
                    <div className="w-24 sm:w-28 flex items-center gap-2">
                      <div className="flex-1 h-2 bg-[#E6EBE9] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#087F75] rounded-full transition-all duration-500"
                          style={{ width: '20%' }}
                        />
                      </div>
                      <span className="text-[11px] font-semibold text-[#667085] w-7 text-right">
                        20%
                      </span>
                    </div>
                    <button className="p-1 text-[#667085] hover:text-[#17212B] rounded-lg">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Feature Banner ("A simpler way to grow your brand") */}
            <div className="bg-white border border-[#E6EBE9] rounded-2xl p-6 shadow-card flex flex-col sm:flex-row items-center gap-6 overflow-hidden relative">
              {/* Left Friendly Team Illustration */}
              <div className="shrink-0 w-full sm:w-auto flex justify-center">
                <TeamGrowthIllustration />
              </div>

              {/* Right Content & Checkmarks */}
              <div className="space-y-3 flex-1 text-center sm:text-left">
                <h3 className="text-base sm:text-lg font-bold text-[#17212B]">
                  A simpler way to grow your brand
                </h3>
                <div className="space-y-2 text-xs text-[#17212B]">
                  <div className="flex items-center gap-2.5 justify-center sm:justify-start">
                    <div className="w-4 h-4 rounded-full bg-[#EFF7F5] border border-[#DCEFE9] flex items-center justify-center text-[#087F75] shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span>Research opportunities and market insights</span>
                  </div>
                  <div className="flex items-center gap-2.5 justify-center sm:justify-start">
                    <div className="w-4 h-4 rounded-full bg-[#EFF7F5] border border-[#DCEFE9] flex items-center justify-center text-[#087F75] shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span>Turn strategy into clear, actionable plans</span>
                  </div>
                  <div className="flex items-center gap-2.5 justify-center sm:justify-start">
                    <div className="w-4 h-4 rounded-full bg-[#EFF7F5] border border-[#DCEFE9] flex items-center justify-center text-[#087F75] shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span>Build and publish high-converting websites</span>
                  </div>
                </div>
              </div>

              {/* Ambient Decorative Light Teal Corner */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#EFF7F5]/40 rounded-full blur-2xl pointer-events-none" />
            </div>
          </div>

          {/* Right Column (1 Col): Quick Actions + Recent Activity */}
          <div className="space-y-6">
            {/* Quick Actions (2x2 Grid) */}
            <div className="bg-white border border-[#E6EBE9] rounded-2xl p-5 shadow-card">
              <h3 className="text-base font-bold text-[#17212B] mb-3">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/projects"
                  className="flex flex-col items-center justify-center text-center p-4 rounded-xl border border-[#E6EBE9] hover:border-[#087F75]/40 bg-[#FAFBFA] hover:bg-[#EFF7F5] transition duration-150 group"
                >
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#E6EBE9] flex items-center justify-center text-[#D99A32] group-hover:scale-105 transition-transform duration-200 mb-2 shadow-xs">
                    <FolderKanban className="w-4 h-4 text-[#D99A32]" />
                  </div>
                  <span className="text-xs font-semibold text-[#17212B] group-hover:text-[#087F75] transition">
                    Create Project
                  </span>
                </Link>

                <Link
                  href="/discover"
                  className="flex flex-col items-center justify-center text-center p-4 rounded-xl border border-[#E6EBE9] hover:border-[#087F75]/40 bg-[#FAFBFA] hover:bg-[#EFF7F5] transition duration-150 group"
                >
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#E6EBE9] flex items-center justify-center text-[#087F75] group-hover:scale-105 transition-transform duration-200 mb-2 shadow-xs">
                    <Search className="w-4 h-4 text-[#087F75]" />
                  </div>
                  <span className="text-xs font-semibold text-[#17212B] group-hover:text-[#087F75] transition">
                    Run Research
                  </span>
                </Link>

                <Link
                  href="/plan"
                  className="flex flex-col items-center justify-center text-center p-4 rounded-xl border border-[#E6EBE9] hover:border-[#087F75]/40 bg-[#FAFBFA] hover:bg-[#EFF7F5] transition duration-150 group"
                >
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#E6EBE9] flex items-center justify-center text-[#087F75] group-hover:scale-105 transition-transform duration-200 mb-2 shadow-xs">
                    <FileSpreadsheet className="w-4 h-4 text-[#087F75]" />
                  </div>
                  <span className="text-xs font-semibold text-[#17212B] group-hover:text-[#087F75] transition">
                    Build a Plan
                  </span>
                </Link>

                <Link
                  href="/build"
                  className="flex flex-col items-center justify-center text-center p-4 rounded-xl border border-[#E6EBE9] hover:border-[#087F75]/40 bg-[#FAFBFA] hover:bg-[#EFF7F5] transition duration-150 group"
                >
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#E6EBE9] flex items-center justify-center text-[#3B82F6] group-hover:scale-105 transition-transform duration-200 mb-2 shadow-xs">
                    <Globe className="w-4 h-4 text-[#3B82F6]" />
                  </div>
                  <span className="text-xs font-semibold text-[#17212B] group-hover:text-[#087F75] transition">
                    Create Website
                  </span>
                </Link>
              </div>
            </div>

            {/* Recent Activity Card */}
            <div className="bg-white border border-[#E6EBE9] rounded-2xl p-5 shadow-card">
              <div className="flex items-center justify-between pb-3 border-b border-[#E6EBE9]">
                <h3 className="text-base font-bold text-[#17212B]">Recent Activity</h3>
                <Link
                  href="/plan"
                  className="text-xs font-semibold text-[#087F75] hover:text-[#066A63] hover:underline flex items-center gap-0.5"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Activity Timeline Items */}
              <div className="divide-y divide-[#E6EBE9]">
                <div className="py-3.5 flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-[#EFF7F5] border border-[#DCEFE9] flex items-center justify-center text-[#16865D] shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#17212B]">
                      Emma completed a task <span className="font-semibold">&ldquo;Competitor Analysis&rdquo;</span>
                    </p>
                    <span className="text-[11px] text-[#667085] mt-0.5 block">2 hours ago</span>
                  </div>
                </div>

                <div className="py-3.5 flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-[#EFF7F5] border border-[#DCEFE9] flex items-center justify-center text-[#087F75] shrink-0 mt-0.5">
                    <FileText className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#17212B]">
                      New research report is ready
                    </p>
                    <span className="text-[11px] text-[#667085] mt-0.5 block">4 hours ago</span>
                  </div>
                </div>

                <div className="py-3.5 flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-[#EFF7F5] border border-[#DCEFE9] flex items-center justify-center text-[#087F75] shrink-0 mt-0.5">
                    <Users className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#17212B]">
                      James joined the workspace
                    </p>
                    <span className="text-[11px] text-[#667085] mt-0.5 block">Yesterday</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CustomerShell>
  );
}
