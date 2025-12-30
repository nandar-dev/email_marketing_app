// components/EmailEditor.tsx
"use client";

import { forwardRef, useImperativeHandle, useState } from "react";
import {
  Type,
  Image as ImageIcon,
  Link as LinkIcon,
  Heading,
  List,
  Quote,
  Code,
  Palette,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Table
} from "lucide-react";

const EmailEditor = forwardRef((props, ref) => {
  const [content, setContent] = useState(`
    <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px; color: white; text-align: center;">
        <h1 style="margin: 0; font-size: 36px;">Welcome to Our Newsletter</h1>
        <p style="margin-top: 10px; opacity: 0.9;">Stay updated with our latest news and offers</p>
      </div>
      
      <div style="padding: 40px; background: white;">
        <h2 style="color: #333; margin-top: 0;">Special Announcement</h2>
        <p style="color: #666; line-height: 1.6;">
          We're excited to announce our biggest sale of the year! Don't miss out on amazing discounts across all our products.
        </p>
        
        <div style="margin: 30px 0; text-align: center;">
          <a href="#" style="background: #4f46e5; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; display: inline-block;">
            Shop Now
          </a>
        </div>
        
        <div style="border-top: 1px solid #eee; margin-top: 40px; padding-top: 20px;">
          <p style="color: #999; font-size: 14px;">
            You're receiving this email because you subscribed to our newsletter.<br>
            <a href="#" style="color: #4f46e5;">Unsubscribe</a> | 
            <a href="#" style="color: #4f46e5; margin-left: 10px;">Update Preferences</a>
          </p>
        </div>
      </div>
    </div>
  `);

  const toolbarButtons = [
    { icon: <Heading size={16} />, action: 'heading', title: 'Heading' },
    { icon: <Bold size={16} />, action: 'bold', title: 'Bold' },
    { icon: <Italic size={16} />, action: 'italic', title: 'Italic' },
    { icon: <Underline size={16} />, action: 'underline', title: 'Underline' },
    { separator: true },
    { icon: <AlignLeft size={16} />, action: 'alignLeft', title: 'Align Left' },
    { icon: <AlignCenter size={16} />, action: 'alignCenter', title: 'Align Center' },
    { icon: <AlignRight size={16} />, action: 'alignRight', title: 'Align Right' },
    { separator: true },
    { icon: <List size={16} />, action: 'list', title: 'List' },
    { icon: <Table size={16} />, action: 'table', title: 'Table' },
    { icon: <Quote size={16} />, action: 'quote', title: 'Quote' },
    { icon: <Code size={16} />, action: 'code', title: 'Code' },
    { separator: true },
    { icon: <ImageIcon size={16} />, action: 'image', title: 'Insert Image' },
    { icon: <LinkIcon size={16} />, action: 'link', title: 'Insert Link' },
    { icon: <Palette size={16} />, action: 'color', title: 'Color Picker' },
  ];

  const templates = [
    { name: 'Newsletter', description: 'Professional newsletter template' },
    { name: 'Promotional', description: 'Sales and promotions' },
    { name: 'Welcome', description: 'Welcome email series' },
    { name: 'Transactional', description: 'Order confirmations' },
  ];

  const handleToolbarClick = (action: string) => {
    // Implement toolbar actions
    console.log('Toolbar action:', action);
  };

  useImperativeHandle(ref, () => ({
    getHtml: () => content,
    setHtml: (html: string) => setContent(html),
  }));

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
        <div className="flex items-center gap-2 flex-wrap">
          {toolbarButtons.map((btn, index) => (
            btn.separator ? (
              <div key={`sep-${index}`} className="w-px h-6 bg-gray-300 mx-1"></div>
            ) : (
              <button
                key={btn.action}
                onClick={() => handleToolbarClick(btn.action!)}
                className="p-2 hover:bg-white rounded border border-transparent hover:border-gray-300 transition-colors"
                title={btn.title}
              >
                {btn.icon}
              </button>
            )
          ))}
        </div>
      </div>

      {/* Editor Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Templates Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-3">Templates</h4>
            <div className="space-y-3">
              {templates.map((template) => (
                <button
                  key={template.name}
                  className="w-full text-left p-3 bg-white border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all"
                  onClick={() => {
                    // Load template
                    console.log('Load template:', template.name);
                  }}
                >
                  <p className="font-medium text-gray-900">{template.name}</p>
                  <p className="text-sm text-gray-600">{template.description}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Editor */}
        <div className="lg:col-span-2">
          <div className="border border-gray-300 rounded-lg overflow-hidden">
            <div className="border-b border-gray-300 bg-gray-50 px-4 py-3">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Type size={14} />
                <span>Email Content Editor</span>
              </div>
            </div>
            <div className="min-h-[400px] bg-white">
              <div className="p-4">
                <div
                  contentEditable
                  dangerouslySetInnerHTML={{ __html: content }}
                  className="min-h-[350px] focus:outline-none"
                  onInput={(e) => setContent(e.currentTarget.innerHTML)}
                  style={{
                    fontFamily: 'Arial, sans-serif',
                    lineHeight: '1.6',
                    color: '#333',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Editor Status */}
          <div className="mt-3 flex justify-between items-center text-sm text-gray-600">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                Auto-saved
              </span>
              <span>Word count: {content.split(' ').length}</span>
            </div>
            <div className="flex gap-3">
              <button className="text-blue-600 hover:text-blue-700">
                Preview
              </button>
              <button className="text-blue-600 hover:text-blue-700">
                Save as Template
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

EmailEditor.displayName = 'EmailEditor';
export default EmailEditor;