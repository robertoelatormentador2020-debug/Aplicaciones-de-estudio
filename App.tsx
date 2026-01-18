
import React, { useState } from 'react';
import { Compass, Sparkles, ScrollText, Star, Shield, Send, Loader2, RefreshCw, Globe, ChevronRight, Zap, Target, Briefcase, Wand2, Info, Layers, DoorOpen, LayoutGrid, Triangle, Sword, Eye, BrainCircuit, Waves, Landmark, Mountain, Snowflake, CircleUser, Dna, Fingerprint, Binary, Orbit } from 'lucide-react';
import { BirthData, EsotericReport, Tab, PlanetPosition, OriginCard } from './types';
import { generateEsotericReport, chatWithAkashicRecords, analyzeWorkService } from './services/gemini';
import { SEVEN_RAYS, PLANET_SYMBOLS } from './constants';
import ChartWheel from './components/ChartWheel';
import TabButton from './components/TabButton';

const OriginIcon = ({ name }: { name: string }) => {
  const n = (name || "").toLowerCase();
  if (n.includes('atlántida')) return <Waves className="text-blue-400" size={32} />;
  if (n.includes('lemuria')) return <Landmark className="text-green-400" size={32} />;
  if (n.includes('agartha')) return <Mountain className="text-orange-400" size={32} />;
  if (n.includes('hiperbórea')) return <Snowflake className="text-white" size={32} />;
  if (n.includes('starseed')) return <Star className="text-yellow-400" size={32} />;
  return <Globe className="text-slate-400" size={32} />;
};

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('Consultando los Registros Superiores...');
  const [report, setReport] = useState<EsotericReport | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>(Tab.CHART);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{ role: string, text: string }[]>([]);
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Work States
  const [workInput, setWorkInput] = useState('');
  const [isAnalyzingWork, setIsAnalyzingWork] = useState(false);

  // Form States
  const [inputName, setInputName] = useState('');
  const [inputDate, setInputDate] = useState('1994-01-21'); 
  const [inputTime, setInputTime] = useState('10:12'); 
  const [inputLocation, setInputLocation] = useState('Caracas, Venezuela'); 
  const [isHeliocentric, setIsHeliocentric] = useState(false);
  const [inputWork, setInputWork] = useState('');

  const loadingSteps = [
    "Alineando con el Rayo Monádico...",
    "Escaneando la Cronosfera Akáshica...",
    "Activando Protocolos de Carta Maestra...",
    "Desencriptando nudos kármicos saturninos...",
    "Manifestando el Diseño Divino..."
  ];

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    let step = 0;
    const interval = setInterval(() => {
      setLoadingMessage(loadingSteps[step % loadingSteps.length]);
      step++;
    }, 2000);

    const birthData: BirthData = { 
      name: inputName, 
      date: inputDate, 
      time: inputTime, 
      location: inputLocation,
      isHeliocentric,
      workDescription: inputWork
    };
    
    try {
      const result = await generateEsotericReport(birthData);
      
      // Safety checks for indices
      const getRay = (num: number) => {
        const idx = (num || 1) - 1;
        return SEVEN_RAYS[Math.max(0, Math.min(idx, 6))];
      };

      setReport({
        monadicRay: getRay(result.monadicRayNumber),
        soulRay: getRay(result.soulRayNumber),
        personalityRay: getRay(result.personalityRayNumber),
        ashram: result.ashram || 'Ashram General',
        starseedOrigin: result.starseedOrigin || 'Origen Cósmico',
        karmicLessons: result.karmicLessons || [],
        akashicOverview: result.akashicOverview || '',
        fixedStars: result.fixedStars || [],
        isHeliocentric,
        planets: result.planets || [],
        ascendant: result.ascendant || '',
        midheaven: result.midheaven || '',
        isMasterChart: !!result.isMasterChart,
        rectificationDiff: result.rectificationDiff || '',
        initiaticSynthesis: result.initiaticSynthesis || '',
        workText: inputWork,
        workAnalysis: result.initialWorkAnalysis || '',
        archetype: result.archetype,
        soulArchitecture: result.soulArchitecture,
        logiaBlanca: result.logiaBlanca,
        primordialOrigins: result.primordialOrigins || [],
        starseedDNA: result.starseedDNA
      });
      setWorkInput(inputWork);
      if (result.isMasterChart) {
        setActiveTab(Tab.INITIATIC);
      } else {
        setActiveTab(Tab.CHART);
      }
    } catch (error: any) {
      console.error(error);
      alert(`Error en la conexión cósmica: ${error.message || "Por favor, intente de nuevo."}`);
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  const handleAnalyzeWork = async () => {
    if (!report || !workInput.trim()) return;
    setIsAnalyzingWork(true);
    try {
      const analysis = await analyzeWorkService(workInput, report);
      setReport({ ...report, workAnalysis: analysis });
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzingWork(false);
    }
  };

  const handleChat = async () => {
    if (!chatMessage.trim()) return;
    setIsChatLoading(true);
    setChatHistory(prev => [...prev, { role: 'user', text: chatMessage }]);
    setChatMessage('');

    try {
      const response = await chatWithAkashicRecords([], chatMessage);
      setChatHistory(prev => [...prev, { role: 'assistant', text: response }]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsChatLoading(false);
    }
  };

  if (!report) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-slate-950/80">
        <div className="glass p-10 rounded-3xl w-full max-w-lg space-y-6 gold-glow border-yellow-500/20 relative overflow-hidden">
          {loading && (
            <div className="absolute inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex flex-col items-center justify-center p-8 text-center space-y-6">
              <div className="relative">
                <Loader2 className="animate-spin text-yellow-500" size={48} />
                <div className="absolute inset-0 blur-xl bg-yellow-500 opacity-20"></div>
              </div>
              <p className="font-cinzel text-xl text-yellow-500 animate-pulse">{loadingMessage}</p>
            </div>
          )}

          <div className="text-center space-y-2">
            <h1 className="text-4xl font-cinzel text-yellow-500 tracking-widest">ASTRA MONADICA</h1>
            <p className="text-slate-400 text-xs uppercase tracking-[0.3em]">Cálculo de Carta Natal Esotérica</p>
          </div>

          <form onSubmit={handleCalculate} className="space-y-4">
            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-1 uppercase tracking-widest">Nombre del Recipiente</label>
              <input 
                type="text" 
                value={inputName} 
                onChange={(e) => setInputName(e.target.value)}
                placeholder="Nombre Completo" 
                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500/50 text-white placeholder:text-slate-600 text-sm"
                required
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-semibold text-slate-500 mb-1 uppercase tracking-widest">Día / Mes / Año</label>
                <input 
                  type="date" 
                  value={inputDate}
                  onChange={(e) => setInputDate(e.target.value)}
                  className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500/50 text-white text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-slate-500 mb-1 uppercase tracking-widest">Hora y Minuto</label>
                <input 
                  type="time" 
                  value={inputTime}
                  onChange={(e) => setInputTime(e.target.value)}
                  className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500/50 text-white text-sm"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-1 uppercase tracking-widest">Ciudad y País de Origen</label>
              <input 
                type="text" 
                value={inputLocation}
                onChange={(e) => setInputLocation(e.target.value)}
                placeholder="Ej. Caracas, Venezuela" 
                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500/50 text-white placeholder:text-slate-600 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-1 uppercase tracking-widest">TRABAJO: Labor o Vocación de Servicio</label>
              <textarea 
                value={inputWork}
                onChange={(e) => setInputWork(e.target.value)}
                placeholder="Describa su labor, estudios o servicio actual..." 
                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500/50 text-white placeholder:text-slate-600 text-sm h-24 resize-none"
              />
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-900/30 rounded-xl border border-slate-800">
              <div className="flex items-center gap-3">
                <Globe size={16} className={isHeliocentric ? 'text-yellow-500' : 'text-slate-500'} />
                <span className="text-xs text-slate-300 font-cinzel">Enfoque Heliocéntrico (Alma)</span>
              </div>
              <button 
                type="button"
                onClick={() => setIsHeliocentric(!isHeliocentric)}
                className={`w-10 h-5 rounded-full transition-colors relative flex items-center px-1 ${isHeliocentric ? 'bg-yellow-500' : 'bg-slate-700'}`}
              >
                <div className={`w-3.5 h-3.5 bg-white rounded-full transition-transform ${isHeliocentric ? 'translate-x-4.5' : 'translate-x-0'}`}></div>
              </button>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-gradient-to-r from-yellow-600 to-yellow-500 text-black font-bold py-3.5 rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group shadow-xl shadow-yellow-500/10"
            >
              <Sparkles size={18} className="group-hover:rotate-12 transition-transform" />
              <span className="font-cinzel tracking-wider text-sm uppercase">Iniciar Despertar</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-1000 ${report.isMasterChart ? 'bg-black' : 'bg-slate-950'}`}>
      <header className="glass px-8 py-4 flex flex-col md:flex-row justify-between items-center sticky top-0 z-50 gap-4">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-slate-900 shadow-lg ${report.isMasterChart ? 'bg-purple-500 animate-pulse' : 'bg-yellow-500'}`}>
            <Compass size={24} />
          </div>
          <div>
            <h1 className="text-xl font-cinzel text-yellow-500 leading-none">ASTRA MONADICA</h1>
            <p className="text-[9px] tracking-[0.4em] text-slate-500 uppercase mt-1">
              {report.isMasterChart ? 'PROTOCOLOS DE CARTA MAESTRA' : 'Sincronización de Conciencia'}
            </p>
          </div>
        </div>
        
        <nav className="flex overflow-x-auto max-w-full no-scrollbar">
          {report.isMasterChart && (
            <TabButton label="Iniciático" active={activeTab === Tab.INITIATIC} onClick={() => setActiveTab(Tab.INITIATIC)} icon={<Target size={18} className="text-purple-500" />} />
          )}
          <TabButton label="Mapa Natal" active={activeTab === Tab.CHART} onClick={() => setActiveTab(Tab.CHART)} icon={<Compass size={18} />} />
          <TabButton label="ADN Starseed" active={activeTab === Tab.DNA} onClick={() => setActiveTab(Tab.DNA)} icon={<Dna size={18} />} />
          <TabButton label="Orígenes" active={activeTab === Tab.ORIGINS} onClick={() => setActiveTab(Tab.ORIGINS)} icon={<Waves size={18} />} />
          <TabButton label="Sistema" active={activeTab === Tab.METHODOLOGY} onClick={() => setActiveTab(Tab.METHODOLOGY)} icon={<Info size={18} />} />
          <TabButton label="Trabajo" active={activeTab === Tab.WORK} onClick={() => setActiveTab(Tab.WORK)} icon={<Briefcase size={18} />} />
          <TabButton label="Siete Rayos" active={activeTab === Tab.RAYS} onClick={() => setActiveTab(Tab.RAYS)} icon={<Sparkles size={18} />} />
          <TabButton label="Karma" active={activeTab === Tab.KARMA} onClick={() => setActiveTab(Tab.KARMA)} icon={<Shield size={18} />} />
          <TabButton label="Starseed" active={activeTab === Tab.STARSEED} onClick={() => setActiveTab(Tab.STARSEED)} icon={<Star size={18} />} />
          <TabButton label="Akáshico" active={activeTab === Tab.AKASHIC} onClick={() => setActiveTab(Tab.AKASHIC)} icon={<ScrollText size={18} />} />
        </nav>

        <button 
          onClick={() => setReport(null)}
          className="px-4 py-2 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 transition-all text-xs flex items-center gap-2 font-cinzel uppercase tracking-widest"
        >
          <RefreshCw size={14} /> Nueva Carta
        </button>
      </header>

      <main className="flex-1 container mx-auto p-6 md:p-12 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-12 pb-20">
          
          {activeTab === Tab.INITIATIC && report.isMasterChart && (
            <div className="space-y-10 animate-in fade-in zoom-in duration-1000">
               {/* Hero Initiatic Section */}
               <div className="glass p-12 rounded-[3rem] border-2 border-purple-500/20 bg-gradient-to-br from-purple-900/10 to-transparent shadow-[0_0_80px_rgba(168,85,247,0.1)]">
                 <div className="flex flex-col lg:flex-row gap-12 items-center">
                   <div className="relative shrink-0">
                      <div className="w-56 h-56 bg-purple-500/20 rounded-full flex items-center justify-center animate-pulse">
                         <Target size={100} className="text-purple-400" />
                      </div>
                      <div className="absolute inset-0 border-2 border-dashed border-purple-500/50 rounded-full animate-orbit"></div>
                      <div className="absolute -bottom-4 -right-4 px-4 py-2 bg-purple-600 text-white text-[10px] font-cinzel rounded-full shadow-xl">ARQUETIPO MAESTRO</div>
                   </div>
                   <div className="space-y-6 flex-1">
                      <div className="flex flex-wrap gap-4">
                         <span className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded-full text-[10px] font-bold font-cinzel tracking-widest border border-purple-500/30 uppercase">Carta Maestra del Sistema</span>
                         <span className="px-4 py-2 bg-yellow-500/20 text-yellow-400 rounded-full text-[10px] font-bold font-cinzel tracking-widest border border-yellow-500/30 uppercase">Alineación Monádica</span>
                      </div>
                      <h2 className="text-6xl font-cinzel text-white leading-tight">Módulo: {report.archetype?.title || 'Guerrero del Espíritu'}</h2>
                      <p className="text-xl text-slate-300 font-light leading-relaxed italic">
                        "{report.initiaticSynthesis}"
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                         <div className="p-4 bg-slate-900/60 rounded-2xl border border-slate-800 text-center space-y-2">
                            <Eye size={24} className="mx-auto text-blue-400" />
                            <p className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Ascendente</p>
                            <p className="text-sm font-cinzel text-white">Piscis (Psíquico)</p>
                         </div>
                         <div className="p-4 bg-slate-900/60 rounded-2xl border border-slate-800 text-center space-y-2">
                            <Globe size={24} className="mx-auto text-yellow-500" />
                            <p className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Sol</p>
                            <p className="text-sm font-cinzel text-white">Acuario (H11)</p>
                         </div>
                         <div className="p-4 bg-slate-900/60 rounded-2xl border border-slate-800 text-center space-y-2">
                            <Layers size={24} className="mx-auto text-green-400" />
                            <p className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Luna</p>
                            <p className="text-sm font-cinzel text-white">Tauro (H2)</p>
                         </div>
                         <div className="p-4 bg-slate-900/60 rounded-2xl border border-slate-800 text-center space-y-2">
                            <Target size={24} className="mx-auto text-red-500" />
                            <p className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">MC</p>
                            <p className="text-sm font-cinzel text-white">Sagitario (Misión)</p>
                         </div>
                      </div>
                   </div>
                 </div>
               </div>

               {/* Soul Architecture & Archetype Cards */}
               <div className="grid lg:grid-cols-3 gap-8">
                  {/* Narrative Card */}
                  <div className="lg:col-span-2 glass p-10 rounded-[2.5rem] border-b-8 border-purple-500 space-y-8 relative overflow-hidden group">
                     <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Sword size={160} />
                     </div>
                     <h3 className="text-3xl font-cinzel text-white flex items-center gap-4">
                        <Sword className="text-purple-400" /> Perfil de Encarnación
                     </h3>
                     <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                           <div className="space-y-1">
                              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Arma Energética</p>
                              <p className="text-xl font-cinzel text-purple-400">{report.archetype?.weapon}</p>
                           </div>
                           <div className="space-y-1">
                              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Habilidad Pasiva</p>
                              <p className="text-xl font-cinzel text-blue-400">{report.archetype?.ability}</p>
                           </div>
                        </div>
                        <div className="p-6 bg-slate-950/40 rounded-3xl border border-slate-800/50">
                           <p className="text-slate-400 text-sm leading-relaxed italic">
                              {report.archetype?.description || "Su alma ha encarnado con el propósito de estructurar nuevos sistemas de luz bajo el Rayo 7, actuando como un puente psíquico entre la forma y el espíritu."}
                           </p>
                        </div>
                     </div>
                     <div className="pt-6 border-t border-slate-800 flex items-center gap-4">
                        <BrainCircuit size={20} className="text-yellow-500" />
                        <p className="text-xs text-slate-500 leading-relaxed">
                           <b>Nota de Rectificación:</b> Basado en el eje 10:12/10:14, su carta confirma una dominancia extrema en Capricornio-Acuario, señalando un arquitecto de realidades futuras.
                        </p>
                     </div>
                  </div>

                  {/* Soul Architecture Card */}
                  <div className="glass p-10 rounded-[2.5rem] border-b-8 border-yellow-500 flex flex-col space-y-8 shadow-2xl">
                     <h3 className="text-2xl font-cinzel text-white text-center">Arquitectura del Alma</h3>
                     <div className="space-y-6 flex-1 flex flex-col justify-center">
                        <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-2xl border border-slate-800">
                           <div className="flex flex-col">
                              <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Rayo Mental</span>
                              <span className="text-lg font-cinzel text-white">Rayo {(report.soulArchitecture?.mentalRay || 5)} (Mente)</span>
                           </div>
                           <div className="w-10 h-10 rounded-full border-2 border-pink-500/30 flex items-center justify-center text-pink-500 text-xs font-bold">#{(report.soulArchitecture?.mentalRay || 5)}</div>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-2xl border border-slate-800">
                           <div className="flex flex-col">
                              <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Rayo Astral</span>
                              <span className="text-lg font-cinzel text-white">Rayo {(report.soulArchitecture?.astralRay || 2)} (Emoción)</span>
                           </div>
                           <div className="w-10 h-10 rounded-full border-2 border-blue-500/30 flex items-center justify-center text-blue-500 text-xs font-bold">#{(report.soulArchitecture?.astralRay || 2)}</div>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-2xl border border-slate-800">
                           <div className="flex flex-col">
                              <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Rayo Físico</span>
                              <span className="text-lg font-cinzel text-white">Rayo {(report.soulArchitecture?.physicalRay || 7)} (Físico)</span>
                           </div>
                           <div className="w-10 h-10 rounded-full border-2 border-purple-500/30 flex items-center justify-center text-purple-500 text-xs font-bold">#{(report.soulArchitecture?.physicalRay || 7)}</div>
                        </div>
                     </div>
                     <p className="text-[9px] text-slate-500 uppercase tracking-widest text-center font-bold">Integración de Vehículos</p>
                  </div>
               </div>
            </div>
          )}

          {activeTab === Tab.DNA && report.starseedDNA && (
            <div className="space-y-12 animate-in slide-in-from-bottom duration-700">
               <div className="text-center space-y-4">
                <h2 className="text-5xl font-cinzel text-white tracking-tight">ADN Starseed</h2>
                <p className="text-slate-400 max-w-2xl mx-auto font-light tracking-wide italic">"Traducimos su configuración planetaria en hebras de memoria estelar y códigos de activación del alma."</p>
              </div>

              <div className="glass p-12 rounded-[3rem] border border-blue-500/20 bg-slate-950/40 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-5">
                   <Dna size={160} className="text-blue-500" />
                </div>
                <div className="space-y-6 max-w-3xl relative z-10">
                   <h3 className="text-3xl font-cinzel text-white flex items-center gap-4">
                      <Fingerprint size={32} className="text-blue-400" /> Síntesis del Holograma Álmico
                   </h3>
                   <p className="text-slate-300 text-lg leading-relaxed font-light italic border-l-4 border-blue-500/30 pl-6">
                      "{report.starseedDNA.summary}"
                   </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mt-16 relative z-10">
                   {report.starseedDNA.strands.map((strand, i) => (
                     <div key={i} className="glass p-8 rounded-[2rem] border-l-8 hover:bg-slate-900/40 transition-all group" style={{ borderColor: SEVEN_RAYS[strand.ray - 1]?.color || '#fff' }}>
                        <div className="flex justify-between items-center mb-6">
                           <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-blue-500 group-hover:rotate-12 transition-transform">
                                 <Binary size={20} />
                              </div>
                              <span className="text-[10px] font-bold font-cinzel tracking-widest text-slate-500 uppercase">{strand.name}</span>
                           </div>
                           <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 border border-slate-700 font-cinzel text-slate-400">RAYO {strand.ray}</span>
                        </div>
                        <div className="space-y-4">
                           <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-1">
                                 <p className="text-[9px] uppercase tracking-widest text-slate-600 font-bold">Origen</p>
                                 <p className="text-sm font-cinzel text-white">{strand.origin}</p>
                              </div>
                              <div className="space-y-1">
                                 <p className="text-[9px] uppercase tracking-widest text-slate-600 font-bold">Conciencia</p>
                                 <p className="text-sm font-cinzel text-blue-400">{strand.consciousness}</p>
                              </div>
                           </div>
                           <div className="space-y-1">
                              <p className="text-[9px] uppercase tracking-widest text-slate-600 font-bold">Función Álmica</p>
                              <p className="text-sm text-slate-300 italic">{strand.function}</p>
                           </div>
                        </div>
                     </div>
                   ))}
                </div>
              </div>

              <div className="glass p-12 rounded-[3rem] text-center border border-blue-500/10 max-w-4xl mx-auto bg-slate-950/40 flex flex-col items-center gap-6">
                <Orbit size={48} className="text-blue-500/40 animate-spin-slow" />
                <p className="text-slate-500 leading-relaxed italic text-sm font-light max-w-2xl">
                  "Tu carta natal no solo describe quién eres. Revela de dónde vienes… y por qué regresaste para participar en la activación de la Red de Luz planetaria."
                </p>
              </div>
            </div>
          )}

          {activeTab === Tab.ORIGINS && (
            <div className="space-y-12 animate-in slide-in-from-bottom duration-700">
              <div className="text-center space-y-4">
                <h2 className="text-5xl font-cinzel text-white tracking-tight">Logia Blanca & Orígenes</h2>
                <p className="text-slate-400 max-w-2xl mx-auto font-light tracking-wide italic">"Identificación de la conexión con la red de custodios planetarios y memorias primordiales."</p>
              </div>

              {/* Logia Blanca Status */}
              <div className="glass p-12 rounded-[3rem] border-2 border-white/10 bg-gradient-to-r from-slate-900/40 to-slate-800/20 shadow-2xl">
                <div className="flex flex-col md:flex-row gap-10 items-center">
                   <div className="relative shrink-0">
                      <div className="w-40 h-40 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                        <CircleUser size={80} className="text-white opacity-20" />
                        <div className="absolute inset-0 flex items-center justify-center">
                           <Shield size={100} className="text-white/10 animate-pulse" />
                        </div>
                      </div>
                   </div>
                   <div className="space-y-4 flex-1">
                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-white/10 text-white text-[10px] font-bold font-cinzel tracking-widest rounded-full border border-white/20 uppercase">Conexión Logia Blanca</span>
                        <span className="px-3 py-1 bg-yellow-500/20 text-yellow-500 text-[10px] font-bold font-cinzel tracking-widest rounded-full border border-yellow-500/20 uppercase">Nivel: {report.logiaBlanca?.level || 'Iniciado'}</span>
                      </div>
                      <h3 className="text-3xl font-cinzel text-white">Rol: {report.logiaBlanca?.role || 'Buscador de la Verdad'}</h3>
                      <p className="text-slate-400 leading-relaxed font-light text-base italic">
                        "{report.logiaBlanca?.description || 'Su alma resuena con los principios de la Fraternidad de la Luz, preparándose para el servicio consciente al Plan.'}"
                      </p>
                   </div>
                </div>
              </div>

              {/* Primordial Origins Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {(report.primordialOrigins || []).map((origin, idx) => (
                  <div key={idx} className="glass p-8 rounded-[2.5rem] space-y-6 hover:scale-[1.02] transition-all border-b-4 border-slate-800 hover:border-white/20 group relative overflow-hidden">
                    <div className="flex justify-between items-start relative z-10">
                      <OriginIcon name={origin.name} />
                      <div className={`px-3 py-1 rounded-full text-[9px] font-bold font-cinzel tracking-widest border uppercase ${
                        origin.activation === 'Alta' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                        origin.activation === 'Media' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                        origin.activation === 'Latente' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' :
                        'bg-slate-800 text-slate-500 border-slate-700'
                      }`}>
                        Activación: {origin.activation}
                      </div>
                    </div>
                    <div className="space-y-2 relative z-10">
                      <h4 className="text-2xl font-cinzel text-white">{origin.name}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed italic">"{origin.description}"</p>
                    </div>
                    
                    <div className="space-y-4 pt-4 border-t border-slate-800 relative z-10">
                       <div className="space-y-1">
                          <p className="text-[9px] uppercase tracking-widest text-slate-500 font-bold">Rasgos Activos</p>
                          <div className="flex flex-wrap gap-2">
                            {(origin.traits || []).map((trait, tIdx) => (
                              <span key={tIdx} className="text-[10px] text-slate-300 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">{trait}</span>
                            ))}
                          </div>
                       </div>
                       <div className="space-y-1">
                          <p className="text-[9px] uppercase tracking-widest text-red-500/60 font-bold">Karma / Desafío</p>
                          <p className="text-[11px] text-slate-500 italic">{origin.karma}</p>
                       </div>
                    </div>

                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl -z-0"></div>
                  </div>
                ))}
              </div>

              <div className="glass p-12 rounded-[3rem] text-center border border-white/5 max-w-4xl mx-auto bg-slate-950/40">
                <p className="text-slate-500 leading-relaxed italic text-sm font-light">
                  "No todos pertenecen a una orden. Pero algunos recuerdan haber servido a la Luz antes del tiempo."
                </p>
              </div>
            </div>
          )}

          {activeTab === Tab.METHODOLOGY && (
            <div className="space-y-12 animate-in slide-in-from-top duration-700">
              <div className="text-center space-y-4">
                <h2 className="text-5xl font-cinzel text-white tracking-tight">Arquitectura del Sistema</h2>
                <p className="text-slate-400 max-w-2xl mx-auto font-light tracking-wide uppercase text-[10px] tracking-[0.5em]">Metodología de Análisis Astra Monadica</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Planetas */}
                <div className="glass p-8 rounded-[2.5rem] space-y-6 hover:border-yellow-500/30 transition-all border-b-4 border-yellow-500">
                  <div className="w-14 h-14 bg-yellow-500/10 rounded-2xl flex items-center justify-center text-yellow-500">
                    <Layers size={32} />
                  </div>
                  <h3 className="text-2xl font-cinzel text-white">Planetas</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">Interpretación en tres niveles: Personal (psicología), Alma (propósito y rayo) y Kármico (lecciones y memorias pasadas).</p>
                  <ul className="space-y-2 pt-4">
                    <li className="flex items-center gap-2 text-[10px] text-slate-500 uppercase tracking-widest"><ChevronRight size={12} /> Signo: Modo de expresión</li>
                    <li className="flex items-center gap-2 text-[10px] text-slate-500 uppercase tracking-widest"><ChevronRight size={12} /> Casa: Área de actividad</li>
                    <li className="flex items-center gap-2 text-[10px] text-slate-500 uppercase tracking-widest"><ChevronRight size={12} /> Aspectos: Interacción energética</li>
                  </ul>
                </div>

                {/* Cúspides */}
                <div className="glass p-8 rounded-[2.5rem] space-y-6 hover:border-purple-500/30 transition-all border-b-4 border-purple-500">
                  <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-500">
                    <DoorOpen size={32} />
                  </div>
                  <h3 className="text-2xl font-cinzel text-white">Puertas de Experiencia</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">Las cúspides de las casas son puntos de activación vital donde la energía zodiacal entra en la manifestación física.</p>
                  <div className="p-4 bg-slate-900/50 rounded-xl text-[11px] text-slate-400 italic">
                    "Identificamos el signo en la cúspide y su regente para revelar cómo el alma inicia su experiencia terrestre."
                  </div>
                </div>

                {/* Casas */}
                <div className="glass p-8 rounded-[2.5rem] space-y-6 hover:border-blue-500/30 transition-all border-b-4 border-blue-500">
                  <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500">
                    <LayoutGrid size={32} />
                  </div>
                  <h3 className="text-2xl font-cinzel text-white">Campos Álmicos</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">Las casas inferiores construyen la personalidad, mientras las superiores expanden la conciencia hacia el servicio grupal.</p>
                  <div className="flex gap-2">
                    <span className="px-2 py-1 bg-slate-800 rounded text-[9px] text-blue-400 border border-blue-500/20">STELLIUMS</span>
                    <span className="px-2 py-1 bg-slate-800 rounded text-[9px] text-blue-400 border border-blue-500/20">EJES KÁRMICOS</span>
                  </div>
                </div>

                {/* Signos */}
                <div className="glass p-8 rounded-[2.5rem] space-y-6 hover:border-red-500/30 transition-all border-b-4 border-red-500">
                  <div className="w-14 h-14 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-500">
                    <Star size={32} />
                  </div>
                  <h3 className="text-2xl font-cinzel text-white">Modos de Energía</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">Análisis de distribución elemental (fuego, tierra, aire, agua) y modalidades (cardinal, fija, mutable) vinculadas a los Siete Rayos.</p>
                </div>

                {/* Geometría */}
                <div className="glass p-8 rounded-[2.5rem] space-y-6 hover:border-yellow-400/30 transition-all border-b-4 border-yellow-400">
                  <div className="w-14 h-14 bg-yellow-400/10 rounded-2xl flex items-center justify-center text-yellow-400">
                    <Triangle size={32} />
                  </div>
                  <h3 className="text-2xl font-cinzel text-white">Geometría de Aspectos</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">Estudiamos las figuras geométricas complejas como etapas del desarrollo del alma y pruebas de iniciación monádica.</p>
                </div>

                {/* Síntesis AI */}
                <div className="glass p-8 rounded-[2.5rem] space-y-6 border-2 border-dashed border-slate-700 bg-slate-900/20 flex flex-col justify-center items-center text-center">
                  <Wand2 size={40} className="text-slate-600 mb-2" />
                  <h3 className="text-xl font-cinzel text-slate-400 tracking-widest uppercase">Síntesis IA</h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed">Nuestra Inteligencia Artificial integra cada capa planetaria para ofrecer una guía clara hacia el despertar iniciático.</p>
                </div>
              </div>

              <div className="glass p-12 rounded-[3rem] text-center border border-yellow-500/10 shadow-inner max-w-4xl mx-auto">
                <h3 className="text-3xl font-cinzel text-yellow-500 mb-6">El Valor del Mapa Iniciático</h3>
                <p className="text-slate-300 leading-relaxed italic text-lg font-light">
                  "Astra Monadica no solo predice el destino, sino que revela el propósito de encarnación, 
                  transformando la astrología convencional en un puente hacia la Luz del Alma."
                </p>
              </div>
            </div>
          )}

          {activeTab === Tab.WORK && (
            <div className="space-y-10 animate-in slide-in-from-bottom duration-700">
               <div className="text-center space-y-4">
                 <h2 className="text-5xl font-cinzel text-white tracking-tight">Labor & Servicio</h2>
                 <p className="text-slate-400 max-w-2xl mx-auto font-light tracking-wide italic">"El trabajo es el amor hecho visible en el plano de la forma."</p>
               </div>

               <div className="grid lg:grid-cols-2 gap-10">
                 <div className="glass p-10 rounded-[2.5rem] flex flex-col space-y-6 shadow-2xl">
                    <div className="flex items-center justify-between">
                       <h3 className="text-2xl font-cinzel text-yellow-500 flex items-center gap-3">
                         <Briefcase size={24} /> Registro de Labor
                       </h3>
                    </div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Describa su ocupación, estudios o vocación actual</p>
                    <textarea 
                      value={workInput}
                      onChange={(e) => setWorkInput(e.target.value)}
                      placeholder="Escriba aquí sobre su servicio en el mundo..."
                      className="flex-1 min-h-[300px] bg-slate-900/50 border border-slate-800 rounded-2xl p-6 text-slate-200 focus:outline-none focus:border-yellow-500/50 resize-none scrollbar-hide text-base leading-relaxed"
                    />
                    <button 
                      onClick={handleAnalyzeWork}
                      disabled={isAnalyzingWork || !workInput.trim()}
                      className="w-full py-4 bg-yellow-500 text-slate-950 font-bold font-cinzel rounded-2xl flex items-center justify-center gap-3 hover:bg-yellow-400 transition-all disabled:opacity-50"
                    >
                      {isAnalyzingWork ? <Loader2 className="animate-spin" /> : <Wand2 size={20} />}
                      ANALIZAR ALINEACIÓN VOCACIONAL
                    </button>
                 </div>

                 <div className="glass p-10 rounded-[2.5rem] flex flex-col space-y-6 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                       <Sparkles size={120} />
                    </div>
                    <h3 className="text-2xl font-cinzel text-purple-400 flex items-center gap-3">
                      <Sparkles size={24} /> Análisis de Propósito
                    </h3>
                    <div className="flex-1 bg-slate-950/40 border border-slate-800 rounded-2xl p-8 overflow-y-auto scrollbar-hide">
                       {report.workAnalysis ? (
                         <div className="space-y-6">
                            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-purple-500">
                               <div className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse"></div>
                               Análisis Iniciático Completado
                            </div>
                            <p className="text-slate-300 text-lg leading-relaxed font-light italic">
                               "{report.workAnalysis}"
                            </p>
                            {report.isMasterChart && (
                              <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl text-purple-200 text-xs italic">
                                <b>Nota Monádica:</b> Su labor está directamente vinculada al despertar colectivo de la Red Crística. Siga la vibración del Rayo 2.
                              </div>
                            )}
                         </div>
                       ) : (
                         <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-slate-600">
                            <Wand2 size={48} className="opacity-10" />
                            <p className="font-cinzel tracking-widest">Ingrese su labor para recibir la guía del alma.</p>
                         </div>
                       )}
                    </div>
                 </div>
               </div>
            </div>
          )}

          {activeTab === Tab.CHART && (
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div className="animate-in fade-in zoom-in duration-1000 sticky top-24">
                <ChartWheel planets={report.planets || []} isMaster={report.isMasterChart} />
                <div className="mt-8 flex justify-center gap-12">
                   <div className="text-center">
                     <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Ascendente</p>
                     <p className={`font-cinzel ${report.isMasterChart ? 'text-purple-500' : 'text-yellow-500'}`}>{report.ascendant}</p>
                   </div>
                   <div className="text-center">
                     <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Medio Cielo</p>
                     <p className="font-cinzel text-purple-500">{report.midheaven}</p>
                   </div>
                </div>
              </div>

              <div className="space-y-6 animate-in slide-in-from-right duration-700">
                <div className={`glass p-8 rounded-3xl border-l-4 shadow-2xl ${report.isMasterChart ? 'border-purple-500' : 'border-yellow-500'}`}>
                  <div className="flex justify-between items-start mb-4">
                    <h2 className={`text-3xl font-cinzel ${report.isMasterChart ? 'text-purple-400' : 'text-yellow-500'}`}>
                      {report.isMasterChart ? 'EXCEPCIÓN NATAL MAESTRA' : `Configuración ${report.isHeliocentric ? 'Heliocéntrica' : 'Esotérica'}`}
                    </h2>
                    <span className="px-3 py-1 bg-yellow-500/10 text-yellow-500 text-[10px] rounded-full border border-yellow-500/20 font-cinzel uppercase tracking-widest">
                      Nivel Iniciático
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800 shadow-inner">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">Ashram Monádico</span>
                      <p className="text-lg font-cinzel text-purple-400 mt-1">{report.ashram}</p>
                    </div>
                    <div className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800 shadow-inner">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">Rayo del Alma</span>
                      <p className="text-lg font-cinzel text-blue-400 mt-1">Rayo {report.soulRay?.number}: {report.soulRay?.name}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                   <h3 className="text-xs uppercase tracking-[0.4em] text-slate-500 font-bold ml-2">Identificación de Centros de Conciencia</h3>
                   {(report.planets || []).map((p, i) => {
                      const ray = p.rayAssignment ? SEVEN_RAYS[p.rayAssignment - 1] : null;
                      return (
                        <div key={i} className={`glass rounded-2xl overflow-hidden hover:border-yellow-500/30 transition-all group ${report.isMasterChart ? 'border-purple-500/10' : ''}`}>
                          <div className="flex items-center justify-between p-4 bg-slate-900/40">
                            <div className="flex items-center gap-4">
                              <span className="text-3xl transition-transform group-hover:scale-110" style={{ color: ray?.color || '#eab308' }}>{p.symbol}</span>
                              <div>
                                <p className="font-semibold text-sm flex items-center gap-2">
                                  {p.name} {p.isRetrograde && <span className="text-red-500 text-[10px]">℞</span>}
                                  {ray && <span className="text-[9px] px-2 py-0.5 rounded bg-slate-800 border border-slate-700" style={{ color: ray.color }}>RAYO {ray.number}</span>}
                                </p>
                                <p className="text-[10px] text-slate-500 uppercase tracking-widest">{p.signDegree}° {p.minutes}' {p.sign}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className="text-[10px] text-slate-500 font-bold block">CASA</span>
                              <span className="text-xl font-cinzel text-white">{p.house}</span>
                            </div>
                          </div>
                          <div className="p-4 bg-slate-950/20 text-[11px] leading-relaxed text-slate-400 italic flex gap-2">
                            <ChevronRight size={12} className="text-yellow-500 shrink-0 mt-0.5" />
                            {p.esotericMeaning || "Interpreting planetary vibration..."}
                          </div>
                        </div>
                      );
                   })}
                </div>
              </div>
            </div>
          )}

          {activeTab === Tab.RAYS && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-in zoom-in duration-700">
              {[
                { label: 'Mónada', ray: report.monadicRay, icon: <Star className="text-yellow-400" /> },
                { label: 'Alma', ray: report.soulRay, icon: <Sparkles className="text-blue-400" /> },
                { label: 'Personalidad', ray: report.personalityRay, icon: <Shield className="text-red-400" /> }
              ].map((item, idx) => (
                <div key={idx} className="glass p-8 rounded-[2rem] border-t-8 transition-all hover:-translate-y-2 shadow-2xl" style={{ borderColor: item.ray?.color || '#ccc' }}>
                  <div className="flex justify-between items-center mb-8">
                    <div className="p-3 bg-slate-900 rounded-2xl shadow-lg">{item.icon}</div>
                    <span className="text-5xl font-cinzel opacity-10 leading-none">#{item.ray?.number}</span>
                  </div>
                  <h3 className="text-[10px] uppercase tracking-[0.4em] text-slate-500 mb-2 font-bold">{item.label}</h3>
                  <h4 className="text-2xl font-cinzel text-white mb-4 leading-tight">{item.ray?.name}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed min-h-[60px]">{item.ray?.description}</p>
                  <div className="mt-8 pt-8 border-t border-slate-800/50">
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-3 font-bold">Propósito Evolutivo</p>
                    <p className="text-sm text-slate-300 italic">"Transformación a través de {item.ray?.name?.toLowerCase()} para el servicio del Plan."</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === Tab.KARMA && (
            <div className="space-y-10 animate-in slide-in-from-bottom duration-700">
              <div className="text-center space-y-4">
                <h2 className="text-5xl font-cinzel text-white tracking-tight">Carga Kármica & Monádica</h2>
                <p className="text-slate-400 max-w-2xl mx-auto font-light tracking-wide">Descodificación de contratos antiguos y lecciones de Saturno, Plutón y los Nodos Lunares.</p>
              </div>
              <div className="grid md:grid-cols-2 gap-10">
                <div className="glass p-10 rounded-[2.5rem] space-y-8 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Shield size={120} />
                  </div>
                  <h3 className="text-2xl font-cinzel text-yellow-500 flex items-center gap-3">
                    <Shield size={24} /> Contratos del Pasado
                  </h3>
                  <div className="space-y-5 relative">
                    {(report.karmicLessons || []).map((lesson, i) => (
                      <div key={i} className="flex gap-6 p-6 bg-slate-950/40 border border-slate-800/50 rounded-3xl hover:border-yellow-500/20 transition-all">
                        <span className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500 text-lg font-bold font-cinzel shadow-lg">{i+1}</span>
                        <p className="text-slate-300 text-base leading-relaxed italic">"{lesson}"</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="glass p-10 rounded-[2.5rem] flex flex-col items-center justify-center text-center space-y-8 shadow-2xl border-b-4 border-slate-800">
                  <div className="relative">
                    <div className="w-32 h-32 bg-slate-900 rounded-full flex items-center justify-center border-4 border-slate-800 shadow-2xl ring-8 ring-slate-900/50">
                      <span className="text-7xl">♄</span>
                    </div>
                    <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center text-slate-950 font-bold shadow-xl">☊</div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-3xl font-cinzel text-white">El Rigor de Saturno</h3>
                    <p className="text-slate-400 leading-relaxed text-lg font-light max-w-md">
                      Su Saturno actúa como el 'Señor del Karma', guiando su voluntad desde el ego personal hacia el sacrificio altruista. 
                      La iniciación actual requiere la disolución de viejos patrones de control.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === Tab.STARSEED && (
            <div className="space-y-12 animate-in slide-in-from-top duration-700">
              <div className="glass p-16 rounded-[3rem] text-center space-y-8 border-2 border-yellow-500/10 shadow-[0_0_50px_rgba(234,179,8,0.05)]">
                <div className="relative inline-block">
                  <Star size={80} className="text-yellow-500 animate-pulse mx-auto" />
                  <div className="absolute inset-0 bg-yellow-500 blur-[80px] opacity-20 scale-150"></div>
                </div>
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.6em] text-yellow-500/60 font-bold">Linaje Estelar Identificado</p>
                  <h2 className="text-6xl font-cinzel text-white">Origen: {report.starseedOrigin}</h2>
                </div>
                <p className="text-xl text-slate-400 font-light tracking-[0.2em] max-w-xl mx-auto italic">
                  "Usted porta los códigos de los Constructores de Luz, vinculando la Tierra con la conciencia de {report.starseedOrigin}."
                </p>
                
                <div className="max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-slate-800/50">
                  {(report.fixedStars || []).map((star, i) => (
                    <div key={i} className="p-6 bg-slate-900/40 rounded-3xl border border-slate-800 hover:border-yellow-500/40 hover:scale-105 transition-all group cursor-default shadow-lg">
                      <div className="w-2 h-2 rounded-full bg-yellow-500 mb-3 opacity-50 group-hover:opacity-100 group-hover:scale-150 transition-all"></div>
                      <p className="text-sm font-cinzel text-slate-200 tracking-wider">{star}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === Tab.AKASHIC && (
            <div className="grid lg:grid-cols-3 gap-10 h-[700px] animate-in fade-in duration-700">
              <div className="lg:col-span-1 glass p-10 rounded-[2.5rem] flex flex-col shadow-2xl">
                <h3 className="text-2xl font-cinzel text-yellow-500 mb-8 flex items-center gap-3">
                  <ScrollText size={24} /> El Pergamino Álmico
                </h3>
                <div className="flex-1 overflow-y-auto pr-4 space-y-6 text-slate-300 text-base leading-relaxed font-light scrollbar-hide">
                   <p className="first-letter:text-5xl first-letter:font-cinzel first-letter:text-yellow-500 first-letter:mr-3 first-letter:float-left">{report.akashicOverview}</p>
                   <div className="p-6 bg-yellow-500/5 rounded-3xl border border-yellow-500/10 text-yellow-200/70 text-sm italic relative">
                     <span className="absolute -top-3 left-6 px-3 bg-slate-900 text-[9px] uppercase tracking-widest text-yellow-500 font-bold border border-slate-800 rounded-full">Nota del Guardián</span>
                     "Sus registros indican una presencia recurrente en los Misterios de la Luz Interior durante las iniciaciones de la 3ra sub-raza."
                   </div>
                </div>
              </div>

              <div className="lg:col-span-2 glass rounded-[2.5rem] flex flex-col relative overflow-hidden shadow-2xl border border-slate-800/50">
                <div className="p-8 border-b border-slate-800 flex justify-between items-center bg-slate-900/30 backdrop-blur-md">
                  <div>
                    <h3 className="font-cinzel text-white text-lg tracking-[0.2em] leading-none">DIÁLOGO CON EL GUARDIÁN</h3>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Conexión con el Plano Akáshico Central</p>
                  </div>
                  <div className="flex items-center gap-3 bg-slate-950 px-4 py-2 rounded-full border border-slate-800">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Vínculo Activo</span>
                  </div>
                </div>
                
                <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
                  {chatHistory.length === 0 && (
                    <div className="text-center text-slate-600 mt-24 space-y-6">
                      <div className="w-20 h-20 bg-slate-900 rounded-full mx-auto flex items-center justify-center opacity-20 ring-4 ring-slate-800">
                        <Send size={40} />
                      </div>
                      <p className="font-cinzel text-lg tracking-widest max-w-sm mx-auto">Los Salones de los Registros están abiertos. Consulte sobre su dharma, karma o misión monádica.</p>
                    </div>
                  )}
                  {chatHistory.map((chat, i) => (
                    <div key={i} className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-${chat.role === 'user' ? 'right' : 'left'} duration-300`}>
                      <div className={`max-w-[85%] p-6 rounded-3xl text-sm leading-relaxed ${
                        chat.role === 'user' 
                          ? 'bg-yellow-500/10 border border-yellow-500/20 text-yellow-100 rounded-tr-none shadow-lg' 
                          : 'bg-slate-900/80 border border-slate-800 text-slate-300 rounded-tl-none shadow-lg'
                      }`}>
                        <div className="text-[9px] uppercase tracking-widest opacity-40 mb-2 font-bold">{chat.role === 'user' ? 'Iniciado' : 'Guardián del Registro'}</div>
                        {chat.text}
                      </div>
                    </div>
                  ))}
                  {isChatLoading && (
                    <div className="flex justify-start">
                      <div className="bg-slate-900 p-6 rounded-3xl flex gap-3 shadow-lg">
                        <div className="w-2.5 h-2.5 bg-yellow-500/50 rounded-full animate-bounce"></div>
                        <div className="w-2.5 h-2.5 bg-yellow-500/50 rounded-full animate-bounce delay-100"></div>
                        <div className="w-2.5 h-2.5 bg-yellow-500/50 rounded-full animate-bounce delay-200"></div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-8 bg-slate-950/50 border-t border-slate-800/50">
                  <div className="relative group">
                    <input 
                      type="text" 
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleChat()}
                      placeholder="Consulte a los registros..."
                      className="w-full bg-slate-900 border border-slate-700/50 rounded-2xl px-8 py-5 pr-20 focus:outline-none focus:border-yellow-500/50 text-white placeholder:text-slate-600 transition-all shadow-inner"
                    />
                    <button 
                      onClick={handleChat}
                      disabled={isChatLoading}
                      className="absolute right-3 top-3 w-14 h-14 bg-yellow-500 rounded-xl flex items-center justify-center text-slate-950 hover:bg-yellow-400 active:scale-95 transition-all shadow-lg shadow-yellow-500/20 group-hover:rotate-6"
                    >
                      <Send size={24} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>

      <footer className="glass p-6 text-center border-t border-slate-900/50">
        <div className="flex justify-center gap-8 mb-4 opacity-30">
          <div className="flex flex-col items-center gap-1">
             <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
             <span className="text-[8px] font-bold tracking-widest text-slate-400">VOLUNTAD</span>
          </div>
          <div className="flex flex-col items-center gap-1">
             <div className="w-3 h-3 rounded-full bg-blue-500"></div>
             <span className="text-[8px] font-bold tracking-widest text-slate-400">AMOR</span>
          </div>
          <div className="flex flex-col items-center gap-1">
             <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
             <span className="text-[8px] font-bold tracking-widest text-slate-400">INTELIGENCIA</span>
          </div>
        </div>
        <p className="text-[10px] tracking-[0.8em] text-slate-600 uppercase font-cinzel">
          MMXXV Astra Monadica &bull; El Despertar de la Conciencia
        </p>
      </footer>
    </div>
  );
};

export default App;
