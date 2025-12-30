"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  Send,
  Calendar,
  Users,
  Code,
  Eye,
  Palette,
  Type,
  Image as ImageIcon,
  Link as LinkIcon,
  Layout,
  Smartphone,
  Monitor
} from "lucide-react";
import dynamic from 'next/dynamic';

// Dynamically import the editor to avoid SSR issues
const EmailEditor = dynamic(() => import('@/components/EmailEditor'), {
  ssr: false,
  loading: () => <div className="h-96 bg-gray-100 rounded-lg animate-pulse"></div>
});

export default function NewCampaignPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('content');
  const [campaign, setCampaign] = useState({
    name: '',
    subject: '',
    previewText: '',
    fromName: '',
    fromEmail: '',
    replyTo: '',
    segment: 'all',
    scheduleType: 'immediate',
    scheduledFor: '',
  });

  const editorRef = useRef<any>(null);

  const handleSave = async (draft: boolean = true) => {
    setLoading(true);
    try {
      const html = editorRef.current?.getHtml();
      
      const res = await fetch('/api/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...campaign,
          content: html,
          status: draft ? 'draft' : 'scheduled',
        }),
      });

      if (res.ok) {
        router.push('/campaigns');
      }
    } catch (error) {
      console.error('Error saving campaign:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendTest = async () => {
    const html = editorRef.current?.getHtml();
    // Implement test email sending
    alert('Test email would be sent with current content');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-2"
          >
            <ArrowLeft size={18} />
            Back to Campaigns
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Create New Campaign</h1>
          <p className="text-gray-600 mt-2">Design and schedule your email campaign</p>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={handleSendTest}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Send size={18} />
            Send Test
          </button>
          <button
            onClick={() => handleSave(true)}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 disabled:opacity-50"
          >
            <Save size={18} />
            Save Draft
          </button>
          <button
            onClick={() => handleSave(false)}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:opacity-90 disabled:opacity-50"
          >
            <Calendar size={18} />
            Schedule Send
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Sidebar - Campaign Settings */}
        <div className="lg:col-span-1 space-y-6">
          {/* Campaign Details */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Campaign Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Campaign Name *
                </label>
                <input
                  type="text"
                  value={campaign.name}
                  onChange={(e) => setCampaign({...campaign, name: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Summer Sale 2024"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject Line *
                </label>
                <input
                  type="text"
                  value={campaign.subject}
                  onChange={(e) => setCampaign({...campaign, subject: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Don't miss our summer sale!"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preview Text
                </label>
                <input
                  type="text"
                  value={campaign.previewText}
                  onChange={(e) => setCampaign({...campaign, previewText: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Check out our amazing deals..."
                />
              </div>
            </div>
          </div>

          {/* Sender Info */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Sender Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  From Name *
                </label>
                <input
                  type="text"
                  value={campaign.fromName}
                  onChange={(e) => setCampaign({...campaign, fromName: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your Company"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  From Email *
                </label>
                <input
                  type="email"
                  value={campaign.fromEmail}
                  onChange={(e) => setCampaign({...campaign, fromEmail: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="noreply@company.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reply To
                </label>
                <input
                  type="email"
                  value={campaign.replyTo}
                  onChange={(e) => setCampaign({...campaign, replyTo: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="support@company.com"
                />
              </div>
            </div>
          </div>

          {/* Audience */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">
              <Users className="inline mr-2" size={18} />
              Audience
            </h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Send to Segment
              </label>
              <select
                value={campaign.segment}
                onChange={(e) => setCampaign({...campaign, segment: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Subscribers</option>
                <option value="active">Active Customers</option>
                <option value="inactive">Inactive Customers</option>
                <option value="new">New Customers (Last 30 days)</option>
              </select>
              <p className="text-sm text-gray-600 mt-2">
                Estimated recipients: 12,345
              </p>
            </div>
          </div>

          {/* Schedule */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">
              <Calendar className="inline mr-2" size={18} />
              Schedule
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  When to send
                </label>
                <select
                  value={campaign.scheduleType}
                  onChange={(e) => setCampaign({...campaign, scheduleType: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="immediate">Send immediately</option>
                  <option value="scheduled">Schedule for later</option>
                </select>
              </div>
              
              {campaign.scheduleType === 'scheduled' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    value={campaign.scheduledFor}
                    onChange={(e) => setCampaign({...campaign, scheduledFor: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Content - Email Editor */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            {/* Editor Tabs */}
            <div className="border-b border-gray-200">
              <div className="flex">
                <button
                  className={`px-6 py-3 font-medium text-sm ${activeTab === 'content' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
                  onClick={() => setActiveTab('content')}
                >
                  <Palette className="inline mr-2" size={16} />
                  Design
                </button>
                <button
                  className={`px-6 py-3 font-medium text-sm ${activeTab === 'code' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
                  onClick={() => setActiveTab('code')}
                >
                  <Code className="inline mr-2" size={16} />
                  HTML Code
                </button>
                <button
                  className={`px-6 py-3 font-medium text-sm ${activeTab === 'preview' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
                  onClick={() => setActiveTab('preview')}
                >
                  <Eye className="inline mr-2" size={16} />
                  Preview
                </button>
                <div className="flex-1"></div>
                <div className="px-6 py-3 flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-100 rounded" title="Mobile">
                    <Smartphone size={16} />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded" title="Desktop">
                    <Monitor size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Editor Area */}
            <div className="p-4">
              {activeTab === 'content' && (
                <EmailEditor ref={editorRef} />
              )}
              
              {activeTab === 'code' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium">HTML Editor</h4>
                    <button className="text-sm text-blue-600 hover:text-blue-700">
                      Import HTML
                    </button>
                  </div>
                  <textarea
                    className="w-full h-96 font-mono text-sm p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Paste your HTML code here..."
                    spellCheck="false"
                  />
                </div>
              )}
              
              {activeTab === 'preview' && (
                <div className="space-y-4">
                  <div className="border rounded-lg p-4">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <p className="font-medium">Preview</p>
                        <p className="text-sm text-gray-600">How your email will look</p>
                      </div>
                      <select className="px-3 py-1 border rounded text-sm">
                        <option>Desktop</option>
                        <option>Mobile</option>
                        <option>Tablet</option>
                      </select>
                    </div>
                    <div className="border-t pt-4">
                      <div className="max-w-2xl mx-auto bg-white p-6 border rounded-lg">
                        {/* Email preview would go here */}
                        <div className="text-center py-12 text-gray-500">
                          <Type size={48} className="mx-auto mb-4 opacity-20" />
                          <p>Design your email in the Design tab to see preview</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Editor Tools */}
          <div className="mt-4 bg-white rounded-xl border border-gray-200 p-4">
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <ImageIcon size={18} />
                Insert Image
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <LinkIcon size={18} />
                Add Link
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Layout size={18} />
                Add Block
              </button>
              <div className="flex-1"></div>
              <button className="text-sm text-gray-600 hover:text-gray-900">
                Save as Template
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}