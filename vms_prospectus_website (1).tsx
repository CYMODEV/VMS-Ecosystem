import React, { useState } from 'react';
import { 
  BrainCircuit, Activity, Eye, Cpu, Globe, Coins, Shield, Zap, 
  BarChart, Layers, SmartphoneNfc, Wifi, ChevronRight, CheckCircle2, 
  Building2, Map as MapIcon, Users, Clock
} from 'lucide-react';

const DynamicLogo = ({ small = false }) => (
  <div className={`relative flex items-center justify-center ${small ? 'w-10 h-10' : 'w-32 h-32'}`}>
    <div className="absolute inset-0 rounded-full border-t-2 border-cyan-400 animate-spin" style={{ animationDuration: '3s' }}></div>
    <div className="absolute inset-0 rounded-full border-b-2 border-indigo-500 animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }}></div>
    <div className={`rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-[0_0_15px_rgba(34,211,238,0.4)] ${small ? 'w-8 h-8' : 'w-24 h-24'}`}>
      <Eye className={`${small ? 'w-5 h-5' : 'w-12 h-12'} text-cyan-300`} />
    </div>
  </div>
);

const FeatureCard = ({ icon: Icon, title, description, colorClass }) => (
  <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors group">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${colorClass} bg-opacity-20 border border-white/10 group-hover:scale-110 transition-transform`}>
      <Icon className={`w-6 h-6 ${colorClass.replace('bg-', 'text-')}`} />
    </div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
  </div>
);

export default function ProspectusApp() {
  const [activeTab, setActiveTab] = useState('investors');

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200 selection:bg-cyan-500/30">
      {/* Inject Global Styles for Hidden Scrollbars */}
      <style dangerouslySetInnerHTML={{__html: `
        html, body {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }
        ::-webkit-scrollbar {
          display: none; /* Chrome, Safari and Opera */
        }
      `}} />
      
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-cyan-900/20 blur-[120px]"></div>
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[60%] rounded-full bg-indigo-900/20 blur-[120px]"></div>
        <div className="absolute -bottom-[20%] left-[20%] w-[60%] h-[50%] rounded-full bg-purple-900/20 blur-[120px]"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-5 mix-blend-screen"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-slate-950/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <DynamicLogo small />
            <span className="text-xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">
              VMS ECOSYSTEM
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold">
            <a href="#vision" className="text-slate-300 hover:text-cyan-400 transition-colors">Vision</a>
            <a href="#markets" className="text-slate-300 hover:text-cyan-400 transition-colors">Target Markets</a>
            <a href="#creators" className="text-slate-300 hover:text-cyan-400 transition-colors">Creators</a>
            <button className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-2.5 rounded-full transition-all flex items-center gap-2">
              Launch App <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-32 pb-24">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-20 md:py-32 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-sm font-mono mb-8 animate-pulse">
            <Activity size={16} /> Web4 Spatial Intelligence Protocol Live
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight tracking-tight">
            The Nervous System of the <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400">
              Physical Web4 World.
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mb-12 leading-relaxed">
            VMS transforms static locations into living, predictive 4D assets. We empower creators to map the world's 9-Axis Hyper-Sensory data, feeding enterprise APIs and autonomous machine-to-machine (M2M) smart infrastructure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a href="#investors" className="bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-[0_0_30px_rgba(99,102,241,0.3)] flex items-center justify-center gap-2 text-lg">
              Investor Deck <BarChart size={20} />
            </a>
            <a href="#partners" className="bg-white/5 hover:bg-white/10 border border-white/20 text-white font-bold px-8 py-4 rounded-xl transition-all flex items-center justify-center gap-2 text-lg">
              Partner SDK <Cpu size={20} />
            </a>
          </div>
        </section>

        {/* The Technology (9-Axis & 4D) */}
        <section id="vision" className="max-w-7xl mx-auto px-6 py-20">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Beyond Visuals. Beyond 3D.</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">VMS pioneers the shift from static imagery to the 9-Axis Hyper-Sensory Matrix and 4D Temporal modeling, creating a comprehensive digital twin of physical space.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard 
              icon={Layers} 
              title="9-Axis Hyper-Sensory Matrix" 
              description="Tracking Visual Magnitude, Acoustic Purity, Olfactory, Microclimate, Privacy, EMF Purity, Haptics, Seasonal Variance, and Bio-Resonance."
              colorClass="bg-cyan-500"
            />
            <FeatureCard 
              icon={Clock} 
              title="4D Temporal Forecasting" 
              description="Living Geo-Tags track view degradation and appreciation over 10-year forecasts using AI-analyzed municipal zoning and historical data."
              colorClass="bg-indigo-500"
            />
            <FeatureCard 
              icon={BrainCircuit} 
              title="Agentic Data Brokering" 
              description="Users deploy AI Oracles that autonomously negotiate smart contracts, licensing real-time spatial data to enterprise algorithms for passive income."
              colorClass="bg-purple-500"
            />
          </div>
        </section>

        {/* Value Proposition Tabs (Investors, Partners, Creators) */}
        <section id="markets" className="max-w-7xl mx-auto px-6 py-20">
          <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-md">
            
            {/* Tab Headers */}
            <div className="flex flex-col md:flex-row border-b border-white/10">
              <button 
                onClick={() => setActiveTab('investors')}
                className={`flex-1 py-6 px-6 text-center font-bold text-lg transition-colors flex items-center justify-center gap-2 ${activeTab === 'investors' ? 'bg-indigo-500/20 text-indigo-300 border-b-2 border-indigo-400' : 'text-slate-400 hover:bg-white/5'}`}
              >
                <BarChart size={20} /> For Investors
              </button>
              <button 
                onClick={() => setActiveTab('partners')}
                className={`flex-1 py-6 px-6 text-center font-bold text-lg transition-colors flex items-center justify-center gap-2 ${activeTab === 'partners' ? 'bg-cyan-500/20 text-cyan-300 border-b-2 border-cyan-400' : 'text-slate-400 hover:bg-white/5'}`}
              >
                <Building2 size={20} /> Enterprise Partners
              </button>
              <button 
                onClick={() => setActiveTab('creators')}
                className={`flex-1 py-6 px-6 text-center font-bold text-lg transition-colors flex items-center justify-center gap-2 ${activeTab === 'creators' ? 'bg-purple-500/20 text-purple-300 border-b-2 border-purple-400' : 'text-slate-400 hover:bg-white/5'}`}
              >
                <Users size={20} /> Creator Economy
              </button>
            </div>

            {/* Tab Content */}
            <div className="p-8 md:p-12">
              
              {/* INVESTORS TAB */}
              {activeTab === 'investors' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-3xl font-black text-white mb-6">Massive TAM & DaaS Monetization</h3>
                  <p className="text-slate-400 mb-8 text-lg leading-relaxed">
                    VMS targets the intersection of the $40B+ Geospatial Analytics market, the $30B+ PropTech data sector, and the hyper-growth Web3 DePIN (Decentralized Physical Infrastructure Network) industry.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div className="bg-black/40 rounded-2xl p-6 border border-white/5">
                      <h4 className="text-indigo-400 font-bold mb-4 flex items-center gap-2"><Coins size={18}/> Revenue Streams (Valuation Drivers)</h4>
                      <ul className="space-y-4">
                        <li className="flex items-start gap-3"><CheckCircle2 className="text-emerald-400 mt-1 shrink-0 w-5 h-5"/> <div><strong className="text-white">B2B SDK API Calls:</strong> Volume-based billing for PropTech algorithms querying the 9-Axis data.</div></li>
                        <li className="flex items-start gap-3"><CheckCircle2 className="text-emerald-400 mt-1 shrink-0 w-5 h-5"/> <div><strong className="text-white">Bounty Escrow Fees:</strong> Platform percentage taken from enterprise bounties placed on the Discover Map.</div></li>
                        <li className="flex items-start gap-3"><CheckCircle2 className="text-emerald-400 mt-1 shrink-0 w-5 h-5"/> <div><strong className="text-white">Smart Contract Licensing:</strong> Micro-transaction fees generated by the Autonomous Broker Engine.</div></li>
                      </ul>
                    </div>
                    <div className="bg-black/40 rounded-2xl p-6 border border-white/5">
                      <h4 className="text-indigo-400 font-bold mb-4 flex items-center gap-2"><Shield size={18}/> Intellectual Property (IP) Moat</h4>
                      <ul className="space-y-4">
                        <li className="flex items-start gap-3"><CheckCircle2 className="text-emerald-400 mt-1 shrink-0 w-5 h-5"/> <span className="text-slate-300">Patented Multi-Sensory Spatial Tokenization (Genesis Geo-Tags).</span></li>
                        <li className="flex items-start gap-3"><CheckCircle2 className="text-emerald-400 mt-1 shrink-0 w-5 h-5"/> <span className="text-slate-300">Agentic Data Brokering process matching physical attributes to logic endpoints.</span></li>
                        <li className="flex items-start gap-3"><CheckCircle2 className="text-emerald-400 mt-1 shrink-0 w-5 h-5"/> <span className="text-slate-300">Proof-of-Environment DePIN distributed consensus mechanisms.</span></li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* PARTNERS TAB */}
              {activeTab === 'partners' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-3xl font-black text-white mb-6">M2M Symbiosis & Target Markets</h3>
                  <p className="text-slate-400 mb-8 text-lg leading-relaxed">
                    The VMS Sentinel SDK allows enterprise partners and smart infrastructure to programmatically access live, crowdsourced environmental data, ending reliance on outdated, static municipal records.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-cyan-900/10 border border-cyan-500/20 rounded-2xl p-6">
                      <h4 className="text-cyan-400 font-bold mb-2">PropTech (Zillow/Redfin)</h4>
                      <p className="text-sm text-slate-400">Power algorithmic valuation models with our 10-year view degradation forecasting and exact acoustic/microclimate metrics.</p>
                    </div>
                    <div className="bg-cyan-900/10 border border-cyan-500/20 rounded-2xl p-6">
                      <h4 className="text-cyan-400 font-bold mb-2">Hospitality (Airbnb)</h4>
                      <p className="text-sm text-slate-400">Match guests using Bio-Resonance and Neuro-Aesthetic data, optimizing sleep quality via EMF and Acoustic purity scores.</p>
                    </div>
                    <div className="bg-cyan-900/10 border border-cyan-500/20 rounded-2xl p-6">
                      <h4 className="text-cyan-400 font-bold mb-2">Smart Cities & AVs</h4>
                      <p className="text-sm text-slate-400">Autonomous M2M API routing for self-driving vehicles or municipal HVAC/lighting adjustments based on real-time environmental triggers.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* CREATORS TAB */}
              {activeTab === 'creators' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-3xl font-black text-white mb-6">Gamified Proof-of-Environment</h3>
                  <p className="text-slate-400 mb-8 text-lg leading-relaxed">
                    VMS utilizes a TikTok-style spatial feed to gamify data collection. Anyone with a smartphone or wearable becomes a critical node in our decentralized environmental sensor network.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex flex-col justify-center">
                      <ul className="space-y-6">
                        <li className="flex gap-4">
                          <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0 border border-purple-500/30"><SmartphoneNfc className="text-purple-400 w-5 h-5"/></div>
                          <div>
                            <h4 className="text-white font-bold text-lg mb-1">Mint Genesis Geo-Tags</h4>
                            <p className="text-sm text-slate-400">Use native LiDAR and device sensors to scan and permanently spatialize your view as an owned digital asset.</p>
                          </div>
                        </li>
                        <li className="flex gap-4">
                          <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0 border border-purple-500/30"><MapIcon className="text-purple-400 w-5 h-5"/></div>
                          <div>
                            <h4 className="text-white font-bold text-lg mb-1">Temporal Bounties</h4>
                            <p className="text-sm text-slate-400">Earn immediate $VIEW token yields by fulfilling enterprise requests to map specific locations at specific times (e.g. Golden Hour).</p>
                          </div>
                        </li>
                        <li className="flex gap-4">
                          <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0 border border-purple-500/30"><Zap className="text-purple-400 w-5 h-5"/></div>
                          <div>
                            <h4 className="text-white font-bold text-lg mb-1">Agentic Passive Income</h4>
                            <p className="text-sm text-slate-400">Toggle your Autonomous AI Broker to negotiate licensing deals for your data in the background, earning passive yield continuously.</p>
                          </div>
                        </li>
                      </ul>
                    </div>
                    <div className="bg-black/50 rounded-3xl p-6 border border-white/10 flex items-center justify-center relative overflow-hidden group">
                       <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 to-transparent"></div>
                       <div className="relative text-center">
                         <div className="w-24 h-24 mx-auto bg-purple-600/20 border border-purple-500/50 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                           <Coins size={40} className="text-yellow-400" />
                         </div>
                         <h4 className="text-xl font-bold text-white mb-2">The $VIEW Token Economy</h4>
                         <p className="text-xs text-slate-400 max-w-xs mx-auto">Fueling the DePIN ecosystem. Staked by nodes, earned by creators, and utilized by enterprise APIs.</p>
                       </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer / SSDR Summary */}
      <footer className="bg-black border-t border-white/5 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <Eye className="text-cyan-500 w-6 h-6" />
            <span className="text-white font-black tracking-widest text-sm">VMS ECOSYSTEM</span>
          </div>
          
          <div className="text-[10px] text-slate-500 max-w-3xl text-center md:text-right leading-relaxed font-mono">
            <strong>Summary Statement of Disclosure and Risk (SSDR):</strong> This prospectus contains forward-looking statements regarding the 36-month roadmap, including Web4 M2M API integrations and Hyper-Sensory BCI capabilities. $VIEW is a utility token intended for ecosystem participation (DePIN verification, API access) and is subject to spatial data market risks and regulatory compliance regarding user biometric privacy.
          </div>
        </div>
      </footer>
    </div>
  );
}