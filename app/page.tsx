// app/page.tsx - DASHBOARD
"use client";

import { useState, useEffect } from "react";
import { 
  Users, 
  Mail, 
  BarChart3, 
  TrendingUp, 
  Clock,
  Target,
  Zap,
  ArrowUpRight,
  MailOpen,
  MousePointerClick
} from "lucide-react";
import CampaignCard from "@/components/CampaignCard";
import StatsCard from "@/components/StatsCard";
import Link from "next/link";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalCustomers: 0,
    activeCampaigns: 0,
    openRate: 0,
    clickRate: 0,
    unsubscribed: 0,
    bounceRate: 0
  });

  const [recentCampaigns, setRecentCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch dashboard stats
      const statsRes = await fetch('/api/dashboard/stats');
      const statsData = await statsRes.json();
      setStats(statsData);

      // Fetch recent campaigns
      const campaignsRes = await fetch('/api/campaigns?limit=3');
      const campaignsData = await campaignsRes.json();
      setRecentCampaigns(campaignsData);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statsData = [
    { 
      label: "Total Subscribers", 
      value: stats.totalCustomers.toLocaleString(), 
      icon: <Users className="text-blue-500" size={24} />, 
      change: "+12%", 
      color: "blue" 
    },
    { 
      label: "Active Campaigns", 
      value: stats.activeCampaigns, 
      icon: <Mail className="text-green-500" size={24} />, 
      change: "+5%", 
      color: "green" 
    },
    { 
      label: "Open Rate", 
      value: `${stats.openRate}%`, 
      icon: <MailOpen className="text-purple-500" size={24} />, 
      change: "+3.2%", 
      color: "purple" 
    },
    { 
      label: "Click Rate", 
      value: `${stats.clickRate}%`, 
      icon: <MousePointerClick className="text-orange-500" size={24} />, 
      change: "+1.7%", 
      color: "orange" 
    },
    { 
      label: "Unsubscribed", 
      value: stats.unsubscribed, 
      icon: <TrendingUp className="text-red-500" size={24} />, 
      change: "-0.5%", 
      color: "red" 
    },
    { 
      label: "Bounce Rate", 
      value: `${stats.bounceRate}%`, 
      icon: <Zap className="text-yellow-500" size={24} />, 
      change: "-1.2%", 
      color: "yellow" 
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back! Here's your marketing overview.</p>
        </div>
        <Link
          href="/campaigns/new"
          className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:opacity-90 transition-all"
        >
          <Mail size={20} />
          Create Campaign
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statsData.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Campaigns */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Recent Campaigns</h2>
              <Link href="/campaigns" className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                View All <ArrowUpRight size={16} />
              </Link>
            </div>
            
            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="animate-pulse">
                    <div className="h-20 bg-gray-200 rounded-lg"></div>
                  </div>
                ))}
              </div>
            ) : recentCampaigns.length > 0 ? (
              <div className="space-y-4">
                {recentCampaigns.map((campaign: any) => (
                  <CampaignCard key={campaign.id} campaign={campaign} />
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Mail className="mx-auto text-gray-400 mb-4" size={48} />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No campaigns yet</h3>
                <p className="text-gray-600 mb-4">Create your first email campaign</p>
                <Link href="/campaigns/new" className="text-blue-600 hover:text-blue-700 font-medium">
                  Create Campaign →
                </Link>
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-800 font-medium">Avg. Open Time</p>
                  <p className="text-2xl font-bold text-blue-900 mt-2">2.4 hours</p>
                  <p className="text-sm text-blue-700 mt-1">After sending</p>
                </div>
                <Clock className="text-blue-600" size={32} />
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-purple-800 font-medium">Conversion Rate</p>
                  <p className="text-2xl font-bold text-purple-900 mt-2">4.8%</p>
                  <p className="text-sm text-purple-700 mt-1">From clicks to purchases</p>
                </div>
                <Target className="text-purple-600" size={32} />
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <h2 className="text-xl font-semibold mb-6">Quick Actions</h2>
            <div className="space-y-4">
              <Link href="/customers/new" className="flex items-center gap-4 p-4 bg-blue-50 text-blue-700 rounded-xl hover:bg-blue-100 transition-all group">
                <div className="p-3 bg-blue-100 rounded-lg group-hover:bg-blue-200">
                  <Users className="text-blue-600" size={20} />
                </div>
                <div>
                  <h3 className="font-medium">Add Customer</h3>
                  <p className="text-sm opacity-75">Import or manually add</p>
                </div>
              </Link>
              
              <Link href="/campaigns/new" className="flex items-center gap-4 p-4 bg-purple-50 text-purple-700 rounded-xl hover:bg-purple-100 transition-all group">
                <div className="p-3 bg-purple-100 rounded-lg group-hover:bg-purple-200">
                  <Mail className="text-purple-600" size={20} />
                </div>
                <div>
                  <h3 className="font-medium">Create Campaign</h3>
                  <p className="text-sm opacity-75">Design and send emails</p>
                </div>
              </Link>
              
              <Link href="/templates/new" className="flex items-center gap-4 p-4 bg-green-50 text-green-700 rounded-xl hover:bg-green-100 transition-all group">
                <div className="p-3 bg-green-100 rounded-lg group-hover:bg-green-200">
                  <FileText className="text-green-600" size={20} />
                </div>
                <div>
                  <h3 className="font-medium">New Template</h3>
                  <p className="text-sm opacity-75">Design email template</p>
                </div>
              </Link>
            </div>
          </div>

          {/* Performance Tips */}
          <div className="bg-gradient-to-br from-gray-900 to-black text-white rounded-2xl p-6">
            <h3 className="font-semibold mb-4">💡 Performance Tip</h3>
            <p className="text-sm text-gray-300 mb-4">
              Send campaigns between 10 AM - 12 PM on weekdays for 22% higher open rates.
            </p>
            <div className="flex items-center justify-between text-xs text-gray-400">
              <span>Based on your audience data</span>
              <BarChart3 size={16} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { FileText } from "lucide-react";