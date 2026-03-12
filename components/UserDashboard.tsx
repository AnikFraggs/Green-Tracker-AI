import React, { useState } from 'react';
import { User, StateData, AIAnalysisResult } from '../types';
import { INDIAN_STATES } from '../constants';
import { analyzeStateEnvironment } from '../services/geminiService';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface Props {
  user: User;
  onLogout: () => void;
}

const UserDashboard: React.FC<Props> = ({ user, onLogout }) => {
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AIAnalysisResult | null>(null);
  const [comments, setComments] = useState([
    { user: "Priya S.", text: "The air feels heavier today.", time: "2h ago" },
    { user: "Rahul M.", text: "Planted 5 trees in Block A!", time: "5h ago" },
  ]);
  const [newComment, setNewComment] = useState("");

  const stateName = user.state || 'Delhi';
  const data: StateData = INDIAN_STATES[stateName];

  const handleAnalysis = async () => {
    setAnalyzing(true);
    try {
      const result = await analyzeStateEnvironment(stateName, data);
      setAnalysis(result);
    } catch (e) {
      console.error(e);
    } finally {
      setAnalyzing(false);
    }
  };

  const postComment = () => {
    if (!newComment.trim()) return;
    setComments([{ user: user.username, text: newComment, time: "Just now" }, ...comments]);
    setNewComment("");
  };

  const chartData = [
    { name: 'AQI', value: data.aqi, fill: '#ef4444' },
    { name: 'CO2', value: data.co2 / 2, fill: '#f59e0b' }, // Scaled down for visual
    { name: 'Trees', value: data.trees / 10, fill: '#10b981' }, // Scaled
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 md:p-8">
      {/* Header */}
      <header className="flex justify-between items-center mb-8 glass-panel p-4 rounded-2xl">
        <div>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-blue-500">
            {stateName} Dashboard
          </h1>
          <p className="text-slate-400 text-sm">Welcome, {user.username}</p>
        </div>
        <button 
          onClick={onLogout}
          className="px-4 py-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20 rounded-lg transition-colors"
        >
          Logout
        </button>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Left Column: Metrics */}
        <div className="md:col-span-8 space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <MetricCard label="AQI" value={data.aqi} unit="" color={data.aqi > 150 ? "text-red-400" : "text-emerald-400"} icon="🌫️" />
            <MetricCard label="CO2" value={data.co2} unit="ppm" color="text-yellow-400" icon="☁️" />
            <MetricCard label="Temp" value={data.temp} unit="°C" color="text-orange-400" icon="🌡️" />
            <MetricCard label="Trees" value={data.trees} unit="/400km²" color="text-green-400" icon="🌳" />
          </div>

          <div className="glass-panel p-6 rounded-2xl h-80">
            <h3 className="text-lg font-semibold mb-4">Environmental Overview</h3>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* AI Section */}
          <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
            
            {!analysis ? (
              <div className="text-center py-8">
                <h3 className="text-xl font-bold mb-2">AI Carbon Footprint Analysis</h3>
                <p className="text-slate-400 mb-6">Analyze the 400 sq km block data for specific safety requirements.</p>
                <button 
                  onClick={handleAnalysis}
                  disabled={analyzing}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-xl font-semibold shadow-lg shadow-blue-900/20 transition-all flex items-center gap-2 mx-auto"
                >
                  {analyzing ? (
                    <><span className="animate-spin text-xl">✨</span> Analyzing...</>
                  ) : (
                    <>✨ Generate AI Report</>
                  )}
                </button>
              </div>
            ) : (
              <div className="animate-fade-in space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold text-blue-300">Analysis Result</h3>
                  <button onClick={() => setAnalysis(null)} className="text-sm text-slate-500 hover:text-white">Reset</button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className={`p-4 rounded-xl border ${analysis.riskScore > 70 ? 'bg-red-500/10 border-red-500/30' : 'bg-emerald-500/10 border-emerald-500/30'}`}>
                    <div className="text-sm uppercase tracking-wider opacity-70">Risk Score</div>
                    <div className="text-3xl font-bold">{analysis.riskScore}/100</div>
                    <div className="text-sm font-medium mt-1">{analysis.safetyStatus}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700">
                    <p className="text-sm italic text-slate-300">"{analysis.blockAnalysis}"</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-orange-300">⚠️ Immediate Requirements</h4>
                  <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                    {analysis.immediateActions.map((action, i) => (
                      <li key={i}>{action}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-emerald-300">🌱 Long-term Strategy</h4>
                  <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                    {analysis.longTermStrategy.map((action, i) => (
                      <li key={i}>{action}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Community */}
        <div className="md:col-span-4 space-y-6">
          <div className="glass-panel p-6 rounded-2xl h-full flex flex-col">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span>💬</span> Community Pulse
            </h3>
            
            <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
              {comments.map((c, idx) => (
                <div key={idx} className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-medium text-blue-300 text-sm">{c.user}</span>
                    <span className="text-xs text-slate-500">{c.time}</span>
                  </div>
                  <p className="text-sm text-slate-300">{c.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-auto pt-4 border-t border-slate-700">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Share a report..."
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-sm focus:outline-none focus:border-blue-500 mb-2 resize-none h-20"
              />
              <button 
                onClick={postComment}
                className="w-full py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-sm font-semibold transition-colors"
              >
                Post Update
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MetricCard = ({ label, value, unit, color, icon }: { label: string, value: number, unit: string, color: string, icon: string }) => (
  <div className="glass-panel p-4 rounded-xl flex flex-col items-center justify-center text-center hover:scale-105 transition-transform duration-200">
    <span className="text-2xl mb-1">{icon}</span>
    <span className={`text-2xl font-bold ${color}`}>{value}{unit}</span>
    <span className="text-xs text-slate-400 uppercase tracking-wide mt-1">{label}</span>
  </div>
);

export default UserDashboard;