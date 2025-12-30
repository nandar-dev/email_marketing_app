// "use client";

// import { useState, useEffect } from "react";
// import { 
//   BarChart3, 
//   TrendingUp, 
//   Users, 
//   Mail,
//   Calendar,
//   Download,
//   Filter,
//   Target,
//   PieChart,
//   LineChart,
//   BarChart,
//   Activity
// } from "lucide-react";
// import {
//   LineChart as RechartsLineChart,
//   Line,
//   BarChart as RechartsBarChart,
//   Bar,
//   PieChart as RechartsPieChart,
//   Pie,
//   Cell,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer
// } from 'recharts';

// const analyticsData = {
//   overview: {
//     totalEmails: 12456,
//     totalOpens: 3245,
//     totalClicks: 892,
//     clickThroughRate: 7.2,
//     openRate: 26.1,
//     bounceRate: 2.3,
//     unsubscribeRate: 0.8,
//   },
//   timeline: [
//     { date: 'Jan 1', emails: 1200, opens: 320, clicks: 85 },
//     { date: 'Jan 8', emails: 1400, opens: 380, clicks: 92 },
//     { date: 'Jan 15', emails: 1100, opens: 290, clicks: 78 },
//     { date: 'Jan 22', emails: 1600, opens: 420, clicks: 105 },
//     { date: 'Jan 29', emails: 1800, opens: 480, clicks: 128 },
//   ],
//   campaignPerformance: [
//     { name: 'Welcome Series', opens: 45, clicks: 12, conversion: 4.8 },
//     { name: 'Weekly Newsletter', opens: 38, clicks: 8, conversion: 3.2 },
//     { name: 'Promotional', opens: 32, clicks: 6, conversion: 2.5 },
//     { name: 'Abandoned Cart', opens: 28, clicks: 5, conversion: 2.1 },
//   ],
//   deviceBreakdown: [
//     { name: 'Mobile', value: 65 },
//     { name: 'Desktop', value: 28 },
//     { name: 'Tablet', value: 7 },
//   ],
//   geographic: [
//     { country: 'USA', opens: 1245, clicks: 320 },
//     { country: 'UK', opens: 892, clicks: 210 },
//     { country: 'Canada', opens: 645, clicks: 158 },
//     { country: 'Australia', opens: 432, clicks: 98 },
//     { country: 'Germany', opens: 389, clicks: 76 },
//   ],
// };

// const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

// export default function AnalyticsPage() {
//   const [timeRange, setTimeRange] = useState('30d');
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     // Fetch analytics data based on timeRange
//     fetchAnalytics();
//   }, [timeRange]);

//   const fetchAnalytics = async () => {
//     setLoading(true);
//     // Simulate API call
//     setTimeout(() => setLoading(false), 500);
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
//           <p className="text-gray-600 mt-2">Track your email marketing performance</p>
//         </div>
//         <div className="flex gap-3">
//           <select
//             className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//             value={timeRange}
//             onChange={(e) => setTimeRange(e.target.value)}
//           >
//             <option value="7d">Last 7 days</option>
//             <option value="30d">Last 30 days</option>
//             <option value="90d">Last 90 days</option>
//             <option value="1y">Last year</option>
//           </select>
//           <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
//             <Download size={18} />
//             Export
//           </button>
//         </div>
//       </div>

//       {/* Overview Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-2xl p-6">
//           <div className="flex justify-between items-start">
//             <div>
//               <p className="text-sm text-blue-800 font-medium">Total Emails</p>
//               <p className="text-3xl font-bold text-blue-900 mt-2">
//                 {analyticsData.overview.totalEmails.toLocaleString()}
//               </p>
//               <div className="flex items-center gap-1 mt-2">
//                 <TrendingUp size={16} className="text-green-600" />
//                 <span className="text-sm text-green-600">+12.5%</span>
//                 <span className="text-sm text-blue-700">from last period</span>
//               </div>
//             </div>
//             <Mail className="text-blue-600" size={32} />
//           </div>
//         </div>

//         <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-2xl p-6">
//           <div className="flex justify-between items-start">
//             <div>
//               <p className="text-sm text-green-800 font-medium">Open Rate</p>
//               <p className="text-3xl font-bold text-green-900 mt-2">
//                 {analyticsData.overview.openRate}%
//               </p>
//               <div className="flex items-center gap-1 mt-2">
//                 <TrendingUp size={16} className="text-green-600" />
//                 <span className="text-sm text-green-600">+3.2%</span>
//                 <span className="text-sm text-green-700">from last period</span>
//               </div>
//             </div>
//             <Target className="text-green-600" size={32} />
//           </div>
//         </div>

//         <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-2xl p-6">
//           <div className="flex justify-between items-start">
//             <div>
//               <p className="text-sm text-purple-800 font-medium">Click Rate</p>
//               <p className="text-3xl font-bold text-purple-900 mt-2">
//                 {analyticsData.overview.clickThroughRate}%
//               </p>
//               <div className="flex items-center gap-1 mt-2">
//                 <TrendingUp size={16} className="text-green-600" />
//                 <span className="text-sm text-green-600">+1.7%</span>
//                 <span className="text-sm text-purple-700">from last period</span>
//               </div>
//             </div>
//             <Activity className="text-purple-600" size={32} />
//           </div>
//         </div>

//         <div className="bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200 rounded-2xl p-6">
//           <div className="flex justify-between items-start">
//             <div>
//               <p className="text-sm text-orange-800 font-medium">Bounce Rate</p>
//               <p className="text-3xl font-bold text-orange-900 mt-2">
//                 {analyticsData.overview.bounceRate}%
//               </p>
//               <div className="flex items-center gap-1 mt-2">
//                 <TrendingUp size={16} className="text-red-600" />
//                 <span className="text-sm text-red-600">-0.5%</span>
//                 <span className="text-sm text-orange-700">from last period</span>
//               </div>
//             </div>
//             <BarChart3 className="text-orange-600" size={32} />
//           </div>
//         </div>
//       </div>

//       {/* Charts */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Timeline Chart */}
//         <div className="bg-white rounded-2xl border border-gray-200 p-6">
//           <div className="flex justify-between items-center mb-6">
//             <div>
//               <h3 className="font-semibold text-gray-900">Email Performance Timeline</h3>
//               <p className="text-sm text-gray-600">Last 30 days performance</p>
//             </div>
//             <button className="p-2 hover:bg-gray-100 rounded-lg">
//               <Filter size={18} />
//             </button>
//           </div>
//           <div className="h-80">
//             <ResponsiveContainer width="100%" height="100%">
//               <RechartsLineChart data={analyticsData.timeline}>
//                 <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//                 <XAxis dataKey="date" />
//                 <YAxis />
//                 <Tooltip />
//                 <Legend />
//                 <Line type="monotone" dataKey="emails" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} />
//                 <Line type="monotone" dataKey="opens" stroke="#10B981" strokeWidth={2} dot={{ r: 4 }} />
//                 <Line type="monotone" dataKey="clicks" stroke="#8B5CF6" strokeWidth={2} dot={{ r: 4 }} />
//               </RechartsLineChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         {/* Campaign Performance */}
//         <div className="bg-white rounded-2xl border border-gray-200 p-6">
//           <div className="flex justify-between items-center mb-6">
//             <div>
//               <h3 className="font-semibold text-gray-900">Campaign Performance</h3>
//               <p className="text-sm text-gray-600">Top performing campaigns</p>
//             </div>
//             <select className="px-3 py-1 border rounded text-sm">
//               <option>By Opens</option>
//               <option>By Clicks</option>
//               <option>By Conversion</option>
//             </select>
//           </div>
//           <div className="h-80">
//             <ResponsiveContainer width="100%" height="100%">
//               <RechartsBarChart data={analyticsData.campaignPerformance}>
//                 <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//                 <XAxis dataKey="name" />
//                 <YAxis />
//                 <Tooltip />
//                 <Legend />
//                 <Bar dataKey="opens" fill="#3B82F6" radius={[4, 4, 0, 0]} />
//                 <Bar dataKey="clicks" fill="#10B981" radius={[4, 4, 0, 0]} />
//                 <Bar dataKey="conversion" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
//               </RechartsBarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         {/* Device Breakdown */}
//         <div className="bg-white rounded-2xl border border-gray-200 p-6">
//           <h3 className="font-semibold text-gray-900 mb-6">Device Breakdown</h3>
//           <div className="h-64">
//             <ResponsiveContainer width="100%" height="100%">
//               <RechartsPieChart>
//                 <Pie
//                   data={analyticsData.deviceBreakdown}
//                   cx="50%"
//                   cy="50%"
//                   labelLine={false}
//                   label={({ name, percent }) => `${name}: ${(percent! * 100).toFixed(0)}%`}
//                   outerRadius={80}
//                   fill="#8884d8"
//                   dataKey="value"
//                 >
//                   {analyticsData.deviceBreakdown.map((entry, index) => (
//                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                   ))}
//                 </Pie>
//                 <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
//               </RechartsPieChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         {/* Geographic Performance */}
//         <div className="bg-white rounded-2xl border border-gray-200 p-6">
//           <div className="flex justify-between items-center mb-6">
//             <div>
//               <h3 className="font-semibold text-gray-900">Geographic Performance</h3>
//               <p className="text-sm text-gray-600">Top countries by engagement</p>
//             </div>
//             <button className="text-sm text-blue-600 hover:text-blue-700">
//               View All
//             </button>
//           </div>
//           <div className="space-y-4">
//             {analyticsData.geographic.map((item, index) => (
//               <div key={item.country} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
//                 <div className="flex items-center gap-3">
//                   <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
//                     <span className="text-blue-600 font-medium">{index + 1}</span>
//                   </div>
//                   <div>
//                     <p className="font-medium">{item.country}</p>
//                     <p className="text-sm text-gray-600">
//                       {item.opens.toLocaleString()} opens
//                     </p>
//                   </div>
//                 </div>
//                 <div className="text-right">
//                   <p className="font-medium">{item.clicks.toLocaleString()}</p>
//                   <p className="text-sm text-gray-600">clicks</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Detailed Stats */}
//       <div className="bg-white rounded-2xl border border-gray-200 p-6">
//         <h3 className="font-semibold text-gray-900 mb-6">Detailed Statistics</h3>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           <div className="p-4 border border-gray-200 rounded-xl">
//             <div className="flex items-center gap-3 mb-3">
//               <div className="p-2 bg-blue-100 rounded-lg">
//                 <Users className="text-blue-600" size={20} />
//               </div>
//               <div>
//                 <p className="text-sm text-gray-600">Total Recipients</p>
//                 <p className="text-xl font-bold">47,892</p>
//               </div>
//             </div>
//             <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
//               <div className="h-full bg-blue-600" style={{ width: '85%' }}></div>
//             </div>
//           </div>

//           <div className="p-4 border border-gray-200 rounded-xl">
//             <div className="flex items-center gap-3 mb-3">
//               <div className="p-2 bg-green-100 rounded-lg">
//                 <Mail className="text-green-600" size={20} />
//               </div>
//               <div>
//                 <p className="text-sm text-gray-600">Avg. Open Time</p>
//                 <p className="text-xl font-bold">2.4 hours</p>
//               </div>
//             </div>
//             <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
//               <div className="h-full bg-green-600" style={{ width: '65%' }}></div>
//             </div>
//           </div>

//           <div className="p-4 border border-gray-200 rounded-xl">
//             <div className="flex items-center gap-3 mb-3">
//               <div className="p-2 bg-purple-100 rounded-lg">
//                 <Target className="text-purple-600" size={20} />
//               </div>
//               <div>
//                 <p className="text-sm text-gray-600">Conversion Rate</p>
//                 <p className="text-xl font-bold">4.8%</p>
//               </div>
//             </div>
//             <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
//               <div className="h-full bg-purple-600" style={{ width: '48%' }}></div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }