import React, { useState, useMemo } from 'react';
import { BarChart, Bar, ScatterChart, Scatter, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { TrendingUp, Users, ShoppingCart, DollarSign, Layers, Target } from 'lucide-react';

const PCADashboard = () => {
  const [selectedCluster, setSelectedCluster] = useState('all');
  const [selectedView, setSelectedView] = useState('overview');

  // Simulated PCA-transformed customer data
  const pcaData = useMemo(() => [
    { id: 1, pc1: 2.5, pc2: 1.8, cluster: 'High Value', frequency: 45, recency: 5, monetary: 2500, age: 35, purchases: 28 },
    { id: 2, pc1: -1.2, pc2: 2.3, cluster: 'Occasional', frequency: 12, recency: 45, monetary: 450, age: 28, purchases: 8 },
    { id: 3, pc1: 3.1, pc2: -0.5, cluster: 'High Value', frequency: 52, recency: 3, monetary: 3200, age: 42, purchases: 35 },
    { id: 4, pc1: -2.1, pc2: -1.8, cluster: 'At Risk', frequency: 5, recency: 120, monetary: 200, age: 31, purchases: 3 },
    { id: 5, pc1: 1.5, pc2: 2.1, cluster: 'Growing', frequency: 25, recency: 15, monetary: 1200, age: 26, purchases: 18 },
    { id: 6, pc1: -1.8, pc2: 1.2, cluster: 'Occasional', frequency: 8, recency: 60, monetary: 320, age: 33, purchases: 5 },
    { id: 7, pc1: 2.8, pc2: 0.8, cluster: 'High Value', frequency: 48, recency: 7, monetary: 2800, age: 38, purchases: 32 },
    { id: 8, pc1: -0.5, pc2: -2.2, cluster: 'At Risk', frequency: 15, recency: 90, monetary: 550, age: 29, purchases: 10 },
    { id: 9, pc1: 0.8, pc2: 1.5, cluster: 'Growing', frequency: 22, recency: 20, monetary: 980, age: 24, purchases: 15 },
    { id: 10, pc1: 3.5, pc2: -1.2, cluster: 'High Value', frequency: 58, recency: 2, monetary: 3800, age: 45, purchases: 42 },
    { id: 11, pc1: -2.5, pc2: -0.8, cluster: 'At Risk', frequency: 6, recency: 100, monetary: 280, age: 36, purchases: 4 },
    { id: 12, pc1: 1.2, pc2: 2.8, cluster: 'Growing', frequency: 28, recency: 12, monetary: 1450, age: 27, purchases: 20 },
    { id: 13, pc1: -1.5, pc2: 1.8, cluster: 'Occasional', frequency: 10, recency: 55, monetary: 380, age: 30, purchases: 7 },
    { id: 14, pc1: 2.2, pc2: 1.2, cluster: 'High Value', frequency: 42, recency: 8, monetary: 2200, age: 40, purchases: 30 },
    { id: 15, pc1: -0.8, pc2: -1.5, cluster: 'At Risk', frequency: 12, recency: 85, monetary: 420, age: 32, purchases: 8 },
    { id: 16, pc1: 1.8, pc2: 2.5, cluster: 'Growing', frequency: 30, recency: 10, monetary: 1600, age: 25, purchases: 22 },
    { id: 17, pc1: -2.8, pc2: 0.5, cluster: 'At Risk', frequency: 4, recency: 110, monetary: 180, age: 34, purchases: 2 },
    { id: 18, pc1: 3.2, pc2: 0.2, cluster: 'High Value', frequency: 55, recency: 4, monetary: 3500, age: 43, purchases: 38 },
    { id: 19, pc1: -1.2, pc2: 2.5, cluster: 'Occasional', frequency: 14, recency: 50, monetary: 520, age: 29, purchases: 9 },
    { id: 20, pc1: 0.5, pc2: 1.8, cluster: 'Growing', frequency: 20, recency: 18, monetary: 880, age: 26, purchases: 14 },
  ], []);

  // PCA component variance
  const varianceData = [
    { component: 'PC1', variance: 42.3, cumulative: 42.3, label: 'Purchase Value & Frequency' },
    { component: 'PC2', variance: 28.7, cumulative: 71.0, label: 'Engagement & Recency' },
    { component: 'PC3', variance: 15.2, cumulative: 86.2, label: 'Customer Tenure' },
    { component: 'PC4', variance: 8.5, cumulative: 94.7, label: 'Product Diversity' },
    { component: 'PC5', variance: 5.3, cumulative: 100.0, label: 'Other Factors' },
  ];

  // Feature contributions to PCA
  const featureLoadings = [
    { feature: 'Monetary Value', pc1: 0.89, pc2: 0.12, pc3: -0.08 },
    { feature: 'Purchase Frequency', pc1: 0.85, pc2: 0.22, pc3: 0.15 },
    { feature: 'Recency', pc1: -0.15, pc2: 0.91, pc3: -0.05 },
    { feature: 'Avg Order Value', pc1: 0.78, pc2: -0.18, pc3: 0.32 },
    { feature: 'Customer Tenure', pc1: 0.42, pc2: 0.35, pc3: 0.78 },
    { feature: 'Product Categories', pc1: 0.68, pc2: -0.25, pc3: 0.52 },
  ];

  // Cluster statistics
  const clusterStats = [
    { cluster: 'High Value', customers: 5, avgMonetary: 3040, avgFrequency: 51, avgRecency: 4.8, color: '#10b981' },
    { cluster: 'Growing', customers: 5, avgMonetary: 1222, avgFrequency: 25, avgRecency: 15, color: '#3b82f6' },
    { cluster: 'Occasional', customers: 4, avgMonetary: 417.5, avgFrequency: 11, avgRecency: 52.5, color: '#f59e0b' },
    { cluster: 'At Risk', customers: 6, avgMonetary: 335, avgFrequency: 8.67, avgRecency: 100.8, color: '#ef4444' },
  ];

  const clusterColors = {
    'High Value': '#10b981',
    'Growing': '#3b82f6',
    'Occasional': '#f59e0b',
    'At Risk': '#ef4444',
  };

  const filteredData = selectedCluster === 'all' 
    ? pcaData 
    : pcaData.filter(d => d.cluster === selectedCluster);

  // Key metrics
  const totalCustomers = pcaData.length;
  const avgMonetary = Math.round(pcaData.reduce((sum, d) => sum + d.monetary, 0) / totalCustomers);
  const avgFrequency = Math.round(pcaData.reduce((sum, d) => sum + d.frequency, 0) / totalCustomers);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-3 sm:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-8 mb-4 sm:mb-6 border-l-4 border-indigo-600">
          <div className="flex items-start sm:items-center justify-between mb-4 flex-col sm:flex-row gap-3">
            <div>
              <h1 className="text-2xl sm:text-4xl font-bold text-slate-800 mb-2">
                Customer Purchase Behavior Analysis
              </h1>
              <p className="text-slate-600 text-base sm:text-lg">Using Principal Component Analysis (PCA)</p>
            </div>
            <Layers className="text-indigo-600" size={40} />
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mt-6">
            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-3 sm:p-4 rounded-lg border border-indigo-200">
              <div className="flex items-center justify-between">
                <Users className="text-indigo-600" size={20} />
                <span className="text-xl sm:text-2xl font-bold text-indigo-700">{totalCustomers}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">Total Customers</p>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-3 sm:p-4 rounded-lg border border-green-200">
              <div className="flex items-center justify-between">
                <DollarSign className="text-green-600" size={20} />
                <span className="text-xl sm:text-2xl font-bold text-green-700">${avgMonetary}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">Avg Monetary Value</p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-3 sm:p-4 rounded-lg border border-blue-200">
              <div className="flex items-center justify-between">
                <ShoppingCart className="text-blue-600" size={20} />
                <span className="text-xl sm:text-2xl font-bold text-blue-700">{avgFrequency}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">Avg Frequency</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-3 sm:p-4 rounded-lg border border-purple-200">
              <div className="flex items-center justify-between">
                <Target className="text-purple-600" size={20} />
                <span className="text-xl sm:text-2xl font-bold text-purple-700">71%</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">Variance Explained</p>
            </div>
          </div>
        </div>

        {/* View Selector */}
        <div className="bg-white rounded-xl shadow-md p-3 sm:p-4 mb-4 sm:mb-6">
          <div className="flex gap-2 sm:gap-4 overflow-x-auto">
            <button
              onClick={() => setSelectedView('overview')}
              className={`px-4 sm:px-6 py-2 rounded-lg font-semibold transition-all whitespace-nowrap text-sm sm:text-base ${
                selectedView === 'overview'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setSelectedView('components')}
              className={`px-4 sm:px-6 py-2 rounded-lg font-semibold transition-all whitespace-nowrap text-sm sm:text-base ${
                selectedView === 'components'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              PCA Components
            </button>
            <button
              onClick={() => setSelectedView('clusters')}
              className={`px-4 sm:px-6 py-2 rounded-lg font-semibold transition-all whitespace-nowrap text-sm sm:text-base ${
                selectedView === 'clusters'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Cluster Analysis
            </button>
          </div>
        </div>

        {selectedView === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {/* PCA Scatter Plot */}
            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-4">PCA Biplot (PC1 vs PC2)</h3>
              <div className="mb-4">
                <label className="text-sm font-semibold text-slate-600 mb-2 block">Filter by Cluster:</label>
                <select
                  value={selectedCluster}
                  onChange={(e) => setSelectedCluster(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg text-sm sm:text-base"
                >
                  <option value="all">All Clusters</option>
                  <option value="High Value">High Value</option>
                  <option value="Growing">Growing</option>
                  <option value="Occasional">Occasional</option>
                  <option value="At Risk">At Risk</option>
                </select>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <ScatterChart margin={{ top: 20, right: 10, bottom: 20, left: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    type="number" 
                    dataKey="pc1" 
                    name="PC1 (Purchase Value)" 
                    domain={[-4, 4]}
                    label={{ value: 'PC1', position: 'bottom', style: { fontSize: '12px' } }}
                    tick={{ fontSize: 10 }}
                  />
                  <YAxis 
                    type="number" 
                    dataKey="pc2" 
                    name="PC2 (Engagement)" 
                    domain={[-3, 3]}
                    label={{ value: 'PC2', angle: -90, position: 'left', style: { fontSize: '12px' } }}
                    tick={{ fontSize: 10 }}
                  />
                  <Tooltip 
                    cursor={{ strokeDasharray: '3 3' }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-white p-2 sm:p-3 border border-slate-300 rounded-lg shadow-lg text-xs sm:text-sm">
                            <p className="font-semibold text-slate-800">{data.cluster}</p>
                            <p className="text-slate-600">PC1: {data.pc1.toFixed(2)}</p>
                            <p className="text-slate-600">PC2: {data.pc2.toFixed(2)}</p>
                            <p className="text-slate-600">Monetary: ${data.monetary}</p>
                            <p className="text-slate-600">Frequency: {data.frequency}</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Scatter data={filteredData} fill="#8884d8">
                    {filteredData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={clusterColors[entry.cluster]} />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
            </div>

            {/* Variance Explained */}
            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-4">Explained Variance by Component</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={varianceData} margin={{ top: 20, right: 10, left: 10, bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="component" 
                    angle={-45}
                    textAnchor="end"
                    height={80}
                    tick={{ fontSize: 10 }}
                  />
                  <YAxis label={{ value: 'Variance (%)', angle: -90, position: 'insideLeft', style: { fontSize: '12px' } }} tick={{ fontSize: 10 }} />
                  <Tooltip 
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-white p-2 sm:p-3 border border-slate-300 rounded-lg shadow-lg text-xs sm:text-sm">
                            <p className="font-semibold text-slate-800">{data.component}</p>
                            <p className="text-slate-600">{data.label}</p>
                            <p className="text-indigo-600">Variance: {data.variance}%</p>
                            <p className="text-green-600">Cumulative: {data.cumulative}%</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="variance" fill="#6366f1" />
                  <Line type="monotone" dataKey="cumulative" stroke="#10b981" strokeWidth={2} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Cluster Distribution */}
            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-4">Customer Segments Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={clusterStats} margin={{ top: 20, right: 10, left: 10, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="cluster" tick={{ fontSize: 10 }} angle={-15} textAnchor="end" height={60} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Bar dataKey="customers" fill="#8b5cf6" radius={[8, 8, 0, 0]}>
                    {clusterStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Average Metrics by Cluster */}
            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-4">Average Monetary Value by Segment</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={clusterStats} layout="vertical" margin={{ top: 20, right: 10, left: 80, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" tick={{ fontSize: 10 }} />
                  <YAxis type="category" dataKey="cluster" tick={{ fontSize: 10 }} width={70} />
                  <Tooltip />
                  <Bar dataKey="avgMonetary" radius={[0, 8, 8, 0]}>
                    {clusterStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {selectedView === 'components' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {/* Feature Loadings Heatmap */}
            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 lg:col-span-2">
              <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-4">Feature Loadings on Principal Components</h3>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px]">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="p-2 sm:p-3 text-left font-semibold text-slate-700 text-xs sm:text-sm">Feature</th>
                      <th className="p-2 sm:p-3 text-center font-semibold text-slate-700 text-xs sm:text-sm">PC1 (42.3%)</th>
                      <th className="p-2 sm:p-3 text-center font-semibold text-slate-700 text-xs sm:text-sm">PC2 (28.7%)</th>
                      <th className="p-2 sm:p-3 text-center font-semibold text-slate-700 text-xs sm:text-sm">PC3 (15.2%)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {featureLoadings.map((row, idx) => (
                      <tr key={idx} className="border-b border-slate-200">
                        <td className="p-2 sm:p-3 font-medium text-slate-700 text-xs sm:text-sm">{row.feature}</td>
                        <td className="p-2 sm:p-3 text-center">
                          <div 
                            className="inline-block px-2 sm:px-3 py-1 rounded text-xs sm:text-sm"
                            style={{
                              backgroundColor: `rgba(99, 102, 241, ${Math.abs(row.pc1)})`,
                              color: Math.abs(row.pc1) > 0.5 ? 'white' : 'black'
                            }}
                          >
                            {row.pc1.toFixed(2)}
                          </div>
                        </td>
                        <td className="p-2 sm:p-3 text-center">
                          <div 
                            className="inline-block px-2 sm:px-3 py-1 rounded text-xs sm:text-sm"
                            style={{
                              backgroundColor: `rgba(16, 185, 129, ${Math.abs(row.pc2)})`,
                              color: Math.abs(row.pc2) > 0.5 ? 'white' : 'black'
                            }}
                          >
                            {row.pc2.toFixed(2)}
                          </div>
                        </td>
                        <td className="p-2 sm:p-3 text-center">
                          <div 
                            className="inline-block px-2 sm:px-3 py-1 rounded text-xs sm:text-sm"
                            style={{
                              backgroundColor: `rgba(245, 158, 11, ${Math.abs(row.pc3)})`,
                              color: Math.abs(row.pc3) > 0.5 ? 'white' : 'black'
                            }}
                          >
                            {row.pc3.toFixed(2)}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Component Interpretation */}
            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-4">Component 1: Purchase Value</h3>
              <div className="space-y-4">
                <div className="p-3 sm:p-4 bg-indigo-50 rounded-lg border border-indigo-200">
                  <h4 className="font-semibold text-indigo-900 mb-2 text-sm sm:text-base">Key Drivers:</h4>
                  <ul className="space-y-1 text-xs sm:text-sm text-slate-700">
                    <li>• <strong>Monetary Value</strong> (0.89) - Highest loading</li>
                    <li>• <strong>Purchase Frequency</strong> (0.85) - Very strong</li>
                    <li>• <strong>Average Order Value</strong> (0.78) - Strong</li>
                  </ul>
                </div>
                <div className="p-3 sm:p-4 bg-slate-50 rounded-lg">
                  <h4 className="font-semibold text-slate-900 mb-2 text-sm sm:text-base">Interpretation:</h4>
                  <p className="text-xs sm:text-sm text-slate-700">
                    This component represents overall customer spending power and purchase activity. 
                    High PC1 scores indicate high-value, frequent purchasers.
                  </p>
                </div>
                <div className="p-3 sm:p-4 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-semibold text-green-900 mb-2 text-sm sm:text-base">Variance Explained:</h4>
                  <p className="text-xl sm:text-2xl font-bold text-green-700">42.3%</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-4">Component 2: Engagement</h3>
              <div className="space-y-4">
                <div className="p-3 sm:p-4 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-semibold text-green-900 mb-2 text-sm sm:text-base">Key Drivers:</h4>
                  <ul className="space-y-1 text-xs sm:text-sm text-slate-700">
                    <li>• <strong>Recency</strong> (0.91) - Dominant factor</li>
                    <li>• <strong>Customer Tenure</strong> (0.35) - Moderate</li>
                    <li>• <strong>Purchase Frequency</strong> (0.22) - Minor</li>
                  </ul>
                </div>
                <div className="p-3 sm:p-4 bg-slate-50 rounded-lg">
                  <h4 className="font-semibold text-slate-900 mb-2 text-sm sm:text-base">Interpretation:</h4>
                  <p className="text-xs sm:text-sm text-slate-700">
                    This component captures customer engagement and activity level. 
                    High PC2 indicates recently active and engaged customers.
                  </p>
                </div>
                <div className="p-3 sm:p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-blue-900 mb-2 text-sm sm:text-base">Variance Explained:</h4>
                  <p className="text-xl sm:text-2xl font-bold text-blue-700">28.7%</p>
                </div>
              </div>
            </div>

            {/* Scree Plot */}
            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 lg:col-span-2">
              <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-4">Scree Plot - Component Selection</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={varianceData} margin={{ top: 20, right: 10, left: 10, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="component" tick={{ fontSize: 10 }} />
                  <YAxis label={{ value: 'Variance (%)', angle: -90, position: 'insideLeft', style: { fontSize: '12px' } }} tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Line 
                    type="monotone" 
                    dataKey="variance" 
                    stroke="#6366f1" 
                    strokeWidth={3}
                    dot={{ r: 6, fill: '#6366f1' }}
                    name="Individual Variance"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="cumulative" 
                    stroke="#10b981" 
                    strokeWidth={3}
                    strokeDasharray="5 5"
                    dot={{ r: 6, fill: '#10b981' }}
                    name="Cumulative Variance"
                  />
                </LineChart>
              </ResponsiveContainer>
              <div className="mt-4 p-3 sm:p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-xs sm:text-sm text-slate-700">
                  <strong>Note:</strong> The first two principal components explain 71% of the total variance, 
                  making them sufficient for effective dimensionality reduction and visualization.
                </p>
              </div>
            </div>
          </div>
        )}

        {selectedView === 'clusters' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {/* Cluster Comparison Table */}
            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 lg:col-span-2">
              <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-4">Cluster Characteristics Comparison</h3>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px]">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="p-2 sm:p-3 text-left font-semibold text-slate-700 text-xs sm:text-sm">Segment</th>
                      <th className="p-2 sm:p-3 text-center font-semibold text-slate-700 text-xs sm:text-sm">Customers</th>
                      <th className="p-2 sm:p-3 text-center font-semibold text-slate-700 text-xs sm:text-sm">Avg Monetary</th>
                      <th className="p-2 sm:p-3 text-center font-semibold text-slate-700 text-xs sm:text-sm">Avg Frequency</th>
                      <th className="p-2 sm:p-3 text-center font-semibold text-slate-700 text-xs sm:text-sm">Avg Recency (days)</th>
                      <th className="p-2 sm:p-3 text-left font-semibold text-slate-700 text-xs sm:text-sm">Strategy</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clusterStats.map((cluster, idx) => (
                      <tr key={idx} className="border-b border-slate-200">
                        <td className="p-2 sm:p-3">
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-3 h-3 sm:w-4 sm:h-4 rounded-full flex-shrink-0"
                              style={{ backgroundColor: cluster.color }}
                            />
                            <span className="font-semibold text-slate-800 text-xs sm:text-sm">{cluster.cluster}</span>
                          </div>
                        </td>
                        <td className="p-2 sm:p-3 text-center font-medium text-xs sm:text-sm">{cluster.customers}</td>
                        <td className="p-2 sm:p-3 text-center font-medium text-green-600 text-xs sm:text-sm">${cluster.avgMonetary}</td>
                        <td className="p-2 sm:p-3 text-center font-medium text-blue-600 text-xs sm:text-sm">{cluster.avgFrequency}</td>
                        <td className="p-2 sm:p-3 text-center font-medium text-purple-600 text-xs sm:text-sm">{cluster.avgRecency.toFixed(1)}</td>
                        <td className="p-2 sm:p-3 text-xs sm:text-sm text-slate-600">
                          {cluster.cluster === 'High Value' && 'VIP treatment, loyalty rewards'}
                          {cluster.cluster === 'Growing' && 'Nurture with personalized offers'}
                          {cluster.cluster === 'Occasional' && 'Re-engagement campaigns'}
                          {cluster.cluster === 'At Risk' && 'Win-back strategies, surveys'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Radar Chart for Cluster Profiles */}
            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-4">High Value Segment Profile</h3>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={[
                  { metric: 'Monetary', value: 95, fullMark: 100 },
                  { metric: 'Frequency', value: 90, fullMark: 100 },
                  { metric: 'Recency', value: 98, fullMark: 100 },
                  { metric: 'Engagement', value: 92, fullMark: 100 },
                  { metric: 'Loyalty', value: 88, fullMark: 100 },
                ]}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10 }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10 }} />
                  <Radar name="High Value" dataKey="value" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-4">At Risk Segment Profile</h3>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={[
                  { metric: 'Monetary', value: 25, fullMark: 100 },
                  { metric: 'Frequency', value: 20, fullMark: 100 },
                  { metric: 'Recency', value: 15, fullMark: 100 },
                  { metric: 'Engagement', value: 18, fullMark: 100 },
                  { metric: 'Loyalty', value: 22, fullMark: 100 },
                ]}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10 }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10 }} />
                  <Radar name="At Risk" dataKey="value" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Action Recommendations */}
            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 lg:col-span-2">
              <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                <TrendingUp className="text-indigo-600" size={20} />
                Actionable Insights & Recommendations
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="p-3 sm:p-4 bg-green-50 border-l-4 border-green-500 rounded">
                  <h4 className="font-bold text-green-900 mb-2 text-sm sm:text-base">High Value Customers (25%)</h4>
                  <ul className="text-xs sm:text-sm text-slate-700 space-y-1">
                    <li>✓ Implement VIP loyalty program</li>
                    <li>✓ Personalized concierge service</li>
                    <li>✓ Early access to new products</li>
                    <li>✓ Premium customer support</li>
                  </ul>
                </div>

                <div className="p-3 sm:p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                  <h4 className="font-bold text-blue-900 mb-2 text-sm sm:text-base">Growing Customers (25%)</h4>
                  <ul className="text-xs sm:text-sm text-slate-700 space-y-1">
                    <li>✓ Targeted upsell campaigns</li>
                    <li>✓ Product recommendations</li>
                    <li>✓ Educational content marketing</li>
                    <li>✓ Referral incentives</li>
                  </ul>
                </div>

                <div className="p-3 sm:p-4 bg-amber-50 border-l-4 border-amber-500 rounded">
                  <h4 className="font-bold text-amber-900 mb-2 text-sm sm:text-base">Occasional Customers (20%)</h4>
                  <ul className="text-xs sm:text-sm text-slate-700 space-y-1">
                    <li>✓ Re-engagement email campaigns</li>
                    <li>✓ Special discount offers</li>
                    <li>✓ Product trial programs</li>
                    <li>✓ Feedback surveys</li>
                  </ul>
                </div>

                <div className="p-3 sm:p-4 bg-red-50 border-l-4 border-red-500 rounded">
                  <h4 className="font-bold text-red-900 mb-2 text-sm sm:text-base">At Risk Customers (30%)</h4>
                  <ul className="text-xs sm:text-sm text-slate-700 space-y-1">
                    <li>✓ Win-back campaigns</li>
                    <li>✓ Personalized outreach</li>
                    <li>✓ Understanding pain points</li>
                    <li>✓ Competitive pricing analysis</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-4 sm:mt-6 bg-white rounded-xl shadow-md p-3 sm:p-4 text-center text-xs sm:text-sm text-slate-600">
          <p>
            <strong>Methodology:</strong> PCA reduces customer behavioral data dimensions while preserving 71% variance. 
            K-means clustering on principal components identifies distinct customer segments for targeted strategies.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PCADashboard;
