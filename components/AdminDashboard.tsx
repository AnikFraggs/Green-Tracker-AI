import React from 'react';
import { User } from '../types';
import { INDIAN_STATES } from '../constants';

interface Props {
  user: User;
  onLogout: () => void;
}

const AdminDashboard: React.FC<Props> = ({ user, onLogout }) => {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
       <header className="flex justify-between items-center mb-8 glass-panel p-6 rounded-2xl border-l-4 border-purple-500">
        <div>
          <h1 className="text-2xl font-bold">Admin Console</h1>
          <p className="text-slate-400 text-sm">ID: {user.adminId} | System Status: <span className="text-emerald-400">Online</span></p>
        </div>
        <button 
          onClick={onLogout}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-lg transition-colors"
        >
          Logout
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* State Data Management */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Live State Data Monitoring</h2>
            <button className="text-xs bg-purple-600 px-3 py-1 rounded-full hover:bg-purple-500">Refresh Data</button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-slate-400 border-b border-slate-700">
                <tr>
                  <th className="pb-3 pl-2">State</th>
                  <th className="pb-3">AQI</th>
                  <th className="pb-3">CO2 (ppm)</th>
                  <th className="pb-3">Tree Density</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {Object.entries(INDIAN_STATES).map(([name, data]) => (
                  <tr key={name} className="hover:bg-slate-800/50 transition-colors">
                    <td className="py-3 pl-2 font-medium">{name}</td>
                    <td className={`py-3 ${data.aqi > 200 ? 'text-red-400 font-bold' : 'text-slate-300'}`}>{data.aqi}</td>
                    <td className="py-3 text-slate-300">{data.co2}</td>
                    <td className="py-3 text-slate-300">{data.trees}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded text-xs ${data.aqi > 200 ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                        {data.aqi > 200 ? 'Critical' : 'Stable'}
                      </span>
                    </td>
                    <td className="py-3">
                      <button className="text-blue-400 hover:text-blue-300">Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sidebar Actions */}
        <div className="space-y-6">
           <div className="glass-panel p-6 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900">
             <h3 className="font-semibold mb-4 text-purple-400">Global Actions</h3>
             <div className="space-y-3">
               <button className="w-full py-3 bg-purple-600/20 border border-purple-500/50 hover:bg-purple-600/30 text-purple-200 rounded-xl transition-all text-left px-4 flex justify-between items-center group">
                 <span>Update AI Model</span>
                 <span className="text-lg group-hover:rotate-180 transition-transform">↻</span>
               </button>
               <button className="w-full py-3 bg-blue-600/20 border border-blue-500/50 hover:bg-blue-600/30 text-blue-200 rounded-xl transition-all text-left px-4 flex justify-between items-center">
                 <span>Export Reports (CSV)</span>
                 <span className="text-lg">↓</span>
               </button>
               <button className="w-full py-3 bg-red-600/20 border border-red-500/50 hover:bg-red-600/30 text-red-200 rounded-xl transition-all text-left px-4 flex justify-between items-center">
                 <span>Alert All Users</span>
                 <span className="text-lg">!</span>
               </button>
             </div>
           </div>

           <div className="glass-panel p-6 rounded-2xl">
             <h3 className="font-semibold mb-2">System Health</h3>
             <div className="space-y-4 mt-4">
                <div>
                  <div className="flex justify-between text-xs mb-1 text-slate-400">
                    <span>Server Load</span>
                    <span>42%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[42%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1 text-slate-400">
                    <span>Database Storage</span>
                    <span>78%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-yellow-500 w-[78%]"></div>
                  </div>
                </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;