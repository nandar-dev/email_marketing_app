"use client";

import { Mail, Users, MousePointerClick, Calendar, Clock, Send } from "lucide-react";
import { format } from "date-fns";

interface CampaignCardProps {
  campaign: {
    id: string;
    name: string;
    status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'failed';
    subject: string;
    recipients: number;
    sent: number;
    opens: number;
    clicks: number;
    scheduledFor: string | null;
    createdAt: string;
  };
}

export default function CampaignCard({ campaign }: CampaignCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sent': return 'bg-green-100 text-green-800';
      case 'sending': return 'bg-blue-100 text-blue-800';
      case 'scheduled': return 'bg-yellow-100 text-yellow-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'sent': return <Send size={12} />;
      case 'sending': return <Clock size={12} />;
      case 'scheduled': return <Calendar size={12} />;
      case 'draft': return <Mail size={12} />;
      default: return null;
    }
  };

  const openRate = campaign.sent > 0 ? (campaign.opens / campaign.sent) * 100 : 0;
  const clickRate = campaign.sent > 0 ? (campaign.clicks / campaign.sent) * 100 : 0;

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-sm transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-semibold text-gray-900">{campaign.name}</h3>
          <p className="text-sm text-gray-600 mt-1">{campaign.subject}</p>
        </div>
        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(campaign.status)}`}>
          {getStatusIcon(campaign.status)}
          {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <div>
          <p className="text-sm text-gray-600 mb-1">Recipients</p>
          <div className="flex items-center gap-2">
            <Users size={16} className="text-gray-400" />
            <span className="font-medium">{campaign.recipients.toLocaleString()}</span>
          </div>
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-1">Open Rate</p>
          <div className="flex items-center gap-2">
            <Mail size={16} className="text-gray-400" />
            <span className="font-medium">{openRate.toFixed(1)}%</span>
          </div>
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-1">Click Rate</p>
          <div className="flex items-center gap-2">
            <MousePointerClick size={16} className="text-gray-400" />
            <span className="font-medium">{clickRate.toFixed(1)}%</span>
          </div>
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-1">Scheduled</p>
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-gray-400" />
            <span className="font-medium">
              {campaign.scheduledFor ? format(new Date(campaign.scheduledFor), 'MMM d') : 'Now'}
            </span>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
        <div className="text-sm text-gray-600">
          Created {format(new Date(campaign.createdAt), 'MMM d, yyyy')}
        </div>
        <div className="flex gap-2">
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            View Details
          </button>
          <button className="text-sm text-gray-600 hover:text-gray-900 font-medium">
            Duplicate
          </button>
        </div>
      </div>
    </div>
  );
}