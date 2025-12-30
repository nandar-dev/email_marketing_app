"use client";

import { useState, useEffect } from "react";
import { 
  Search, 
  Plus, 
  Grid, 
  List,
  Star,
  Copy,
  Trash2,
  Edit,
  Eye,
  Download,
  Folder
} from "lucide-react";
import Link from "next/link";

type Template = {
  id: string;
  name: string;
  category: string;
  thumbnail: string;
  uses: number;
  favorite: boolean;
  createdAt: string;
  tags: string[];
};

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchTemplates();
  }, []);

  const fetchTemplates = async () => {
    try {
      const res = await fetch('/api/templates');
      const data = await res.json();
      setTemplates(data);
    } catch (error) {
      console.error('Error fetching templates:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { id: 'all', name: 'All Templates', count: 24 },
    { id: 'newsletter', name: 'Newsletters', count: 8 },
    { id: 'promotional', name: 'Promotional', count: 6 },
    { id: 'transactional', name: 'Transactional', count: 5 },
    { id: 'welcome', name: 'Welcome Series', count: 3 },
    { id: 'abandoned', name: 'Abandoned Cart', count: 2 },
  ];

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(search.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Templates</h1>
          <p className="text-gray-600 mt-2">Browse and manage your email templates</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            {viewMode === 'grid' ? <List size={20} /> : <Grid size={20} />}
            {viewMode === 'grid' ? 'List View' : 'Grid View'}
          </button>
          <Link
            href="/templates/new"
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:opacity-90"
          >
            <Plus size={20} />
            New Template
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Categories Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`w-full flex justify-between items-center px-4 py-3 rounded-lg text-left transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-blue-50 text-blue-600'
                      : 'hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <span className="font-medium">{category.name}</span>
                  <span className={`text-sm px-2 py-1 rounded-full ${
                    selectedCategory === category.id
                      ? 'bg-blue-100 text-blue-600'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {category.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Recent Tags */}
            <div className="mt-8">
              <h4 className="font-medium text-gray-900 mb-3">Popular Tags</h4>
              <div className="flex flex-wrap gap-2">
                {['sale', 'newsletter', 'welcome', 'promotion', 'holiday', 'update'].map((tag) => (
                  <button
                    key={tag}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200"
                    onClick={() => setSearch(tag)}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Templates Grid/List */}
        <div className="lg:col-span-3">
          {/* Search Bar */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search templates..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="animate-pulse">
                  <div className="h-64 bg-gray-200 rounded-xl"></div>
                </div>
              ))}
            </div>
          ) : filteredTemplates.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <Folder className="mx-auto text-gray-400 mb-4" size={48} />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No templates found</h3>
              <p className="text-gray-600 mb-6">Create your first email template</p>
              <Link href="/templates/new" className="text-blue-600 hover:text-blue-700 font-medium">
                Create Template →
              </Link>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTemplates.map((template) => (
                <div key={template.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="h-48 bg-gradient-to-br from-blue-50 to-purple-50 relative">
                    {/* Template thumbnail preview */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-white rounded-lg shadow-sm mx-auto mb-4 flex items-center justify-center">
                          <Grid className="text-blue-600" size={24} />
                        </div>
                        <p className="text-sm text-gray-600">Template Preview</p>
                      </div>
                    </div>
                    <button className="absolute top-3 right-3 p-2 bg-white rounded-lg shadow-sm hover:bg-gray-50">
                      <Star className={`${template.favorite ? 'text-yellow-500 fill-yellow-500' : 'text-gray-400'}`} size={18} />
                    </button>
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{template.name}</h3>
                        <p className="text-sm text-gray-600 capitalize">{template.category}</p>
                      </div>
                      <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                        {template.uses} uses
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {template.tags.slice(0, 3).map((tag, i) => (
                        <span key={i} className="text-xs px-2 py-1 bg-blue-50 text-blue-600 rounded">
                          #{tag}
                        </span>
                      ))}
                      {template.tags.length > 3 && (
                        <span className="text-xs px-2 py-1 text-gray-500">
                          +{template.tags.length - 3}
                        </span>
                      )}
                    </div>
                    <div className="flex justify-between items-center">
                      <button className="text-sm text-gray-600 hover:text-gray-900">
                        <Eye size={16} className="inline mr-1" />
                        Preview
                      </button>
                      <div className="flex gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded" title="Use Template">
                          <Edit size={16} />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded" title="Duplicate">
                          <Copy size={16} />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded text-red-600" title="Delete">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left py-4 px-6 font-medium text-gray-700">Template</th>
                    <th className="text-left py-4 px-6 font-medium text-gray-700">Category</th>
                    <th className="text-left py-4 px-6 font-medium text-gray-700">Uses</th>
                    <th className="text-left py-4 px-6 font-medium text-gray-700">Tags</th>
                    <th className="text-left py-4 px-6 font-medium text-gray-700">Created</th>
                    <th className="text-left py-4 px-6 font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredTemplates.map((template) => (
                    <tr key={template.id} className="hover:bg-gray-50">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <button>
                            <Star className={`${template.favorite ? 'text-yellow-500 fill-yellow-500' : 'text-gray-400'}`} size={16} />
                          </button>
                          <div>
                            <p className="font-medium">{template.name}</p>
                            <p className="text-sm text-gray-600">ID: {template.id.slice(0, 8)}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="capitalize px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                          {template.category}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="font-medium">{template.uses}</span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex flex-wrap gap-1">
                          {template.tags.slice(0, 2).map((tag, i) => (
                            <span key={i} className="text-xs px-2 py-1 bg-blue-50 text-blue-600 rounded">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <p className="text-sm text-gray-600">
                          {new Date(template.createdAt).toLocaleDateString()}
                        </p>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex gap-2">
                          <button className="p-2 hover:bg-gray-100 rounded" title="Use">
                            <Edit size={16} />
                          </button>
                          <button className="p-2 hover:bg-gray-100 rounded" title="Duplicate">
                            <Copy size={16} />
                          </button>
                          <button className="p-2 hover:bg-gray-100 rounded" title="Download">
                            <Download size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}