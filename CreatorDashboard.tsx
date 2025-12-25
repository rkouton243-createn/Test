import React, { useState } from 'react';

const CreatorDashboard: React.FC = () => {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  
  if (!isSubscribed) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="bg-white border border-zinc-100 rounded-[2.5rem] shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-12 space-y-8">
              <div className="space-y-4">
                <div className="inline-block px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  Premium Creator Program
                </div>
                <h1 className="text-4xl font-black italic tracking-tighter text-zinc-900">GAIGNEZ DE L'ARGENT</h1>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  Postez vos vidéos et soyez récompensé en fonction de votre audience. Rejoignez notre communauté d'élite et transformez vos vues en revenus réels.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center flex-shrink-0">✓</div>
                  <div>
                    <p className="text-sm font-bold text-zinc-900">Monétisation immédiate</p>
                    <p className="text-xs text-zinc-400">Gagnez jusqu'à 5$ pour 1000 vues.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center flex-shrink-0">✓</div>
                  <div>
                    <p className="text-sm font-bold text-zinc-900">Contenu Illimité</p>
                    <p className="text-xs text-zinc-400">Postez autant de vidéos que vous le souhaitez.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center flex-shrink-0">✓</div>
                  <div>
                    <p className="text-sm font-bold text-zinc-900">Support Prioritaire</p>
                    <p className="text-xs text-zinc-400">Assistance dédiée pour nos créateurs premiums.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-zinc-50 p-12 flex flex-col items-center justify-center text-center space-y-6 border-l border-zinc-100">
              <div className="space-y-1">
                <p className="text-zinc-400 font-bold uppercase text-[10px] tracking-widest">Adhésion Premium</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-6xl font-black text-zinc-900">10$</span>
                  <span className="text-zinc-400 font-bold">/mois</span>
                </div>
              </div>
              
              <button 
                onClick={() => setIsSubscribed(true)}
                className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl font-bold text-lg transition-all shadow-xl shadow-orange-200"
              >
                S'abonner Maintenant
              </button>
              
              <p className="text-[10px] text-zinc-400 uppercase tracking-tighter">
                Paiement sécurisé via Stripe ou Crypto. Annulation à tout moment.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-100 pb-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-black italic tracking-tighter text-zinc-900">TABLEAU DE BORD</h1>
          <p className="text-zinc-500 text-sm">Bienvenue, Créateur Premium. Suivez vos performances en temps réel.</p>
        </div>
        <button 
          onClick={() => setIsUploading(true)}
          className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2 shadow-lg shadow-orange-200"
        >
          <span className="text-xl">+</span> Post New Video
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white border border-zinc-100 rounded-2xl shadow-sm">
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Total Vues</p>
          <p className="text-3xl font-black text-zinc-900">0</p>
        </div>
        <div className="p-6 bg-white border border-zinc-100 rounded-2xl shadow-sm">
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Gains Estimés</p>
          <p className="text-3xl font-black text-green-600">0.00$</p>
        </div>
        <div className="p-6 bg-white border border-zinc-100 rounded-2xl shadow-sm">
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Prochain Paiement</p>
          <p className="text-3xl font-black text-zinc-900">--</p>
        </div>
      </div>

      <div className="p-12 bg-zinc-50 rounded-3xl border-2 border-dashed border-zinc-200 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4 text-zinc-300">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
        </div>
        <h3 className="text-lg font-bold text-zinc-900">Aucune vidéo publiée</h3>
        <p className="text-zinc-500 text-sm max-w-xs mx-auto mt-2">
          Commencez à poster vos vidéos intimes pour générer des revenus passifs dès aujourd'hui.
        </p>
      </div>

      {isUploading && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-white/90 backdrop-blur-sm">
          <div className="bg-white border border-zinc-200 w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-zinc-100 flex justify-between items-center text-zinc-900">
              <h2 className="text-xl font-bold">Uploader une vidéo</h2>
              <button onClick={() => setIsUploading(false)} className="text-zinc-400 hover:text-zinc-900 text-xl">✕</button>
            </div>
            <div className="p-12 flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-zinc-100 rounded-full flex items-center justify-center mb-6 text-zinc-400">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/></svg>
              </div>
              <h3 className="text-lg font-bold mb-2 text-zinc-900">Sélectionnez vos fichiers</h3>
              <p className="text-zinc-500 text-sm mb-8">Glissez-déposez vos vidéos intimes ici</p>
              <label className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-bold cursor-pointer transition-colors shadow-lg shadow-orange-200">
                Choisir les fichiers
                <input type="file" className="hidden" />
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatorDashboard;