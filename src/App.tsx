/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Database } from 'lucide-react';

export default function App() {
  return (
    <div className="bg-[#0B0E14] text-[#E0E0E0] h-screen w-full flex flex-col font-sans overflow-hidden">
      {/* Top Navigation / Header */}
      <header className="h-14 border-b border-[#2D2D2D] flex items-center justify-between px-6 bg-[#0F1219] shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <Database className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight">LMS_ANALYTICS_PLATFORM</h1>
            <p className="text-[10px] text-blue-400 font-mono leading-none uppercase">Data Warehouse & ETL Pipeline v1.0.4</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-gray-500 uppercase font-semibold tracking-wider">Last Pipeline Run</span>
            <span className="text-xs font-mono text-green-400">2023-10-27 14:02:11 [SUCCESS]</span>
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 bg-[#1F2937] border border-[#374151] rounded text-[11px] font-medium hover:bg-[#4B5563] transition-colors cursor-pointer">RE-RUN ETL</button>
            <button className="px-3 py-1.5 bg-blue-600 rounded text-[11px] font-bold hover:bg-blue-500 transition-colors cursor-pointer">EXPORT DATA</button>
          </div>
        </div>
      </header>

      {/* Main Content Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar: Project Structure */}
        <aside className="w-64 border-r border-[#2D2D2D] flex flex-col bg-[#0D1016] shrink-0">
          <div className="p-4 border-b border-[#2D2D2D]">
            <span className="text-[10px] font-bold text-gray-500 uppercase">Project Explorer</span>
          </div>
          <div className="p-2 flex-1 font-mono text-[11px] text-gray-400 overflow-y-auto">
            <div className="flex items-center gap-2 px-2 py-1 hover:bg-white/5 rounded cursor-pointer text-gray-200">
              <span>▼</span> <span className="text-yellow-500">∟</span> lms-data-warehouse
            </div>
            <div className="pl-6 py-0.5 flex items-center gap-2 hover:text-white cursor-pointer italic text-gray-500">README.md</div>
            <div className="pl-6 py-0.5 flex items-center gap-2 hover:text-white cursor-pointer">setup_oltp.py</div>
            <div className="pl-6 py-0.5 flex items-center gap-2 hover:text-white cursor-pointer">generate_data.py</div>
            <div className="pl-6 py-0.5 flex items-center gap-2 bg-blue-500/10 text-blue-400 border-l-2 border-blue-500">etl_process.py</div>
            <div className="pl-6 py-0.5 flex items-center gap-2 hover:text-white cursor-pointer">dw_schema.sql</div>
            <div className="pl-6 py-0.5 flex items-center gap-2 hover:text-white cursor-pointer text-gray-500">.etl_log</div>
          </div>
          <div className="p-4 bg-[#0F1219] border-t border-[#2D2D2D]">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-gray-500">DB_DISK_USAGE</span>
                <span className="text-[10px] font-mono text-gray-300">142.8 MB</span>
              </div>
              <div className="w-full h-1 bg-[#2D2D2D] rounded-full overflow-hidden">
                <div className="w-[35%] h-full bg-blue-500"></div>
              </div>
            </div>
          </div>
        </aside>

        {/* Central Panel: ETL Dashboard */}
        <main className="flex-1 flex flex-col bg-[#0B0E14] overflow-y-auto min-w-0">
          {/* Top Dashboard Section */}
          <section className="p-6 border-b border-[#2D2D2D] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
            <div className="col-span-full flex justify-between items-center mb-2">
              <h2 className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">Pipeline Visualizer & Health Monitoring</h2>
            </div>
            
            <div className="bg-[#161B22] border border-[#30363D] p-4 rounded-lg flex flex-col justify-between min-h-[100px]">
              <span className="text-[10px] text-blue-400 font-bold uppercase tracking-tighter">Extraction</span>
              <div className="text-2xl font-mono font-bold">12,402</div>
              <span className="text-[10px] text-gray-500">Rows extracted from OLTP</span>
              <div className="mt-2 h-1 w-full bg-green-500/20 rounded-full overflow-hidden">
                <div className="w-full h-full bg-green-500"></div>
              </div>
            </div>

            <div className="bg-[#161B22] border border-[#30363D] p-4 rounded-lg flex flex-col justify-between min-h-[100px]">
              <span className="text-[10px] text-purple-400 font-bold uppercase tracking-tighter">Transformation</span>
              <div className="text-2xl font-mono font-bold text-purple-300">843ms</div>
              <span className="text-[10px] text-gray-500">Student performance grading</span>
              <div className="mt-2 h-1 w-full bg-purple-500/20 rounded-full overflow-hidden">
                <div className="w-4/5 h-full bg-purple-500"></div>
              </div>
            </div>

            <div className="bg-[#161B22] border border-[#30363D] p-4 rounded-lg flex flex-col justify-between min-h-[100px]">
              <span className="text-[10px] text-orange-400 font-bold uppercase tracking-tighter">At-Risk Students</span>
              <div className="text-2xl font-mono font-bold text-orange-500">12.4%</div>
              <span className="text-[10px] text-gray-500">Performance threshold alert</span>
              <div className="mt-2 h-1 w-full bg-orange-500/20 rounded-full overflow-hidden">
                <div className="w-1/4 h-full bg-orange-500"></div>
              </div>
            </div>

            <div className="bg-[#161B22] border border-[#30363D] p-4 rounded-lg flex flex-col justify-between min-h-[100px]">
              <span className="text-[10px] text-green-400 font-bold uppercase tracking-tighter">Loading</span>
              <div className="text-2xl font-mono font-bold">32ms</div>
              <span className="text-[10px] text-gray-500">Warehouse upsert latency</span>
              <div className="mt-2 h-1 w-full bg-blue-500/20 rounded-full overflow-hidden">
                <div className="w-full h-full bg-blue-500"></div>
              </div>
            </div>

            {/* Schematic View */}
            <div className="col-span-full mt-2 flex items-center justify-between text-[10px] font-mono text-gray-500 py-4">
              <div className="flex items-center gap-2 border border-[#30363D] px-4 py-2 rounded bg-[#0D1117]">
                 <div className="w-2 h-2 rounded-full bg-blue-500"></div> lms_operational.db
              </div>
              <div className="h-px flex-1 bg-[#30363D] mx-4 relative">
                <div className="absolute left-1/2 -top-2 transform -translate-x-1/2 bg-[#161B22] px-2 text-[#E0E0E0]">Python_ETL</div>
              </div>
              <div className="flex items-center gap-2 border border-[#30363D] px-4 py-2 rounded bg-[#0D1117]">
                 <div className="w-2 h-2 rounded-full bg-purple-500"></div> lms_analytics.db
              </div>
            </div>
          </section>

          {/* Data Explorer / Query View */}
          <section className="flex-1 grid grid-cols-1 lg:grid-cols-2 p-6 gap-6 min-h-[350px]">
            <div className="flex flex-col h-full">
              <h3 className="text-[10px] font-bold text-gray-500 uppercase mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-yellow-500 rounded-sm"></span> Dim_Students Sample (Snapshot)
              </h3>
              <div className="flex-1 bg-[#0D1117] border border-[#30363D] rounded overflow-auto">
                <table className="w-full text-[11px] font-mono text-left whitespace-nowrap">
                  <thead className="bg-[#161B22] text-gray-400 sticky top-0">
                    <tr>
                      <th className="p-2 border-b border-[#30363D] font-normal">ID</th>
                      <th className="p-2 border-b border-[#30363D] font-normal">Name</th>
                      <th className="p-2 border-b border-[#30363D] font-normal">Risk_Level</th>
                      <th className="p-2 border-b border-[#30363D] font-normal">Avg_Score</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-300">
                    <tr className="border-b border-[#21262d]"><td className="p-2">STU_0041</td><td className="p-2">Marcus Chen</td><td className="p-2 text-green-400">LOW</td><td className="p-2">92.4</td></tr>
                    <tr className="border-b border-[#21262d] bg-[#1F2937]/30"><td className="p-2">STU_0092</td><td className="p-2">Elena Rodriguez</td><td className="p-2 text-red-400">HIGH</td><td className="p-2">41.8</td></tr>
                    <tr className="border-b border-[#21262d]"><td className="p-2">STU_0114</td><td className="p-2">Sarah Jenkins</td><td className="p-2 text-yellow-400">MID</td><td className="p-2">76.2</td></tr>
                    <tr className="border-b border-[#21262d]"><td className="p-2">STU_0201</td><td className="p-2">David Kim</td><td className="p-2 text-green-400">LOW</td><td className="p-2">88.9</td></tr>
                    <tr className="border-b border-[#21262d]"><td className="p-2">STU_0245</td><td className="p-2">Aisha Mohammed</td><td className="p-2 text-green-400">LOW</td><td className="p-2">95.1</td></tr>
                    <tr className="border-b border-[#21262d]"><td className="p-2">STU_0302</td><td className="p-2">Sam Wilson</td><td className="p-2 text-red-400">HIGH</td><td className="p-2">32.4</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-col h-full">
              <h3 className="text-[10px] font-bold text-gray-500 uppercase mb-3 flex items-center justify-between">
                <span>Analytics Query Preview</span>
                <span className="text-blue-500 lowercase font-normal cursor-pointer hover:underline">analytics_reports.sql</span>
              </h3>
              <div className="flex-1 bg-[#161B22] border border-[#30363D] rounded flex flex-col min-h-0">
                <div className="p-3 bg-[#0d1117] border-b border-[#30363D] text-[11px] font-mono text-blue-300 overflow-x-auto whitespace-nowrap">
                  <span className="text-purple-400">SELECT</span> course_name, <span className="text-purple-400">AVG</span>(final_score)<br/>
                  <span className="text-purple-400">FROM</span> Fact_Student_Performance<br/>
                  <span className="text-purple-400">JOIN</span> Dim_Courses <span className="text-purple-400">USING</span>(course_id)<br/>
                  <span className="text-purple-400">GROUP BY</span> course_name<br/>
                  <span className="text-purple-400">ORDER BY</span> 2 <span className="text-purple-400">DESC</span>;
                </div>
                <div className="flex-1 p-4 flex flex-col justify-end min-h-0 pt-8">
                  <div className="flex items-end gap-3 h-full pb-2">
                    <div className="flex flex-col items-center flex-1 gap-2 h-full justify-end">
                      <span className="text-[9px] text-gray-500">88%</span>
                      <div className="w-full bg-blue-500/80 rounded-t" style={{height: '88%'}}></div>
                      <span className="text-[8px] truncate w-full text-center">CS101</span>
                    </div>
                    <div className="flex flex-col items-center flex-1 gap-2 h-full justify-end">
                      <span className="text-[9px] text-gray-500">72%</span>
                      <div className="w-full bg-blue-500/60 rounded-t" style={{height: '72%'}}></div>
                      <span className="text-[8px] truncate w-full text-center">DATA202</span>
                    </div>
                    <div className="flex flex-col items-center flex-1 gap-2 h-full justify-end">
                      <span className="text-[9px] text-gray-500">94%</span>
                      <div className="w-full bg-blue-500 rounded-t" style={{height: '94%'}}></div>
                      <span className="text-[8px] truncate w-full text-center">MATH110</span>
                    </div>
                    <div className="flex flex-col items-center flex-1 gap-2 h-full justify-end">
                      <span className="text-[9px] text-gray-500">65%</span>
                      <div className="w-full bg-blue-500/40 rounded-t" style={{height: '65%'}}></div>
                      <span className="text-[8px] truncate w-full text-center">BIO400</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Bottom Status Bar */}
      <footer className="h-8 border-t border-[#2D2D2D] bg-[#0D1016] px-4 flex items-center justify-between text-[10px] font-mono text-gray-500 shrink-0">
        <div className="flex gap-4">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> System: ONLINE
          </div>
          <div>Threads: 16/16 Active</div>
          <div>Memory: 2.1 GB / 8.0 GB</div>
        </div>
        <div className="flex gap-4 uppercase">
          <span className="text-blue-500">UTF-8</span>
          <span>Py 3.10.12</span>
          <span>LN 142, COL 12</span>
        </div>
      </footer>
    </div>
  );
}
