import { useState } from 'react';
import {
    Search, 
import {
        Trophy,
        Lock,
        TrendingUp,
        TrendingDown,
        Favorite,
        Library,
        Heart,
        Globe,
        Tag,
        ArrowForward,
        Verified,
        Diamond,
        Mic,
        MusicNote,
        ExpandMore,
        LockOpen,
        AdUnits
    } from '@mui/icons-material'; // Note: Mockup uses Material Symbols, I will map to lucide-react or keep as span for now to match exactly what user sent
// Actually, the project uses lucide-react. I'll use lucide-react equivalents where possible to keep consistency,
// but since the user provided a full HTML with Material Symbols, I'll use spans with material-symbols-outlined class
// as the index.html likely has the font loaded based on the head tag in the prompt.
import { useAuth } from '../contexts/AuthContext';

export function Catalog() {
    const { profile } = useAuth();
    const [searchQuery, setSearchQuery] = useState('');

    const navItems = [
        { icon: Library, label: 'Minha Coleção', href: '/collection' },
        { icon: Globe, label: 'Catálogo Global', href: '/catalog' },
        { icon: Heart, label: 'Desejados', href: '/wishlist' },
    ];

    return (
        <div className="flex-1 w-full max-w-[1400px] mx-auto px-4 md:px-10 py-6 lg:py-8">
            {/* Achievements Banner */}
            <div className="w-full mb-8">
                <div className="bg-gradient-to-r from-[#1c242c] via-[#1e262f] to-[#161d24] p-6 rounded-2xl border border-white/5 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
                    <div className="flex flex-col gap-2 relative z-10 max-w-lg">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="material-symbols-outlined text-yellow-500">emoji_events</span>
                            <h2 className="text-white text-2xl font-bold">Suas Conquistas</h2>
                        </div>
                        <p className="text-text-secondary text-sm">Você está no top 5% dos colecionadores esta semana! Continue expandindo sua coleção para desbloquear o distintivo "Lenda do Vinil".</p>
                        <div className="mt-2">
                            <a className="text-primary text-sm font-bold hover:text-blue-400 transition-colors inline-flex items-center gap-1" href="#">
                                Ver todas as conquistas
                                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                            </a>
                        </div>
                    </div>
                    <div className="flex items-center gap-6 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto relative z-10 no-scrollbar pr-4">
                        <div className="flex flex-col items-center gap-2 group cursor-pointer min-w-[80px]">
                            <div className="size-16 rounded-full bg-gradient-to-tr from-yellow-600 to-yellow-300 p-[2px] shadow-[0_0_15px_rgba(234,179,8,0.3)] group-hover:scale-110 transition-transform duration-300">
                                <div className="w-full h-full rounded-full bg-[#111921] flex items-center justify-center">
                                    <span className="material-symbols-outlined text-yellow-500 text-[32px]">verified</span>
                                </div>
                            </div>
                            <span className="text-xs text-white font-medium text-center leading-tight">Membro<br />Fundador</span>
                        </div>
                        <div className="flex flex-col items-center gap-2 group cursor-pointer min-w-[80px]">
                            <div className="size-16 rounded-full bg-gradient-to-tr from-blue-700 to-cyan-400 p-[2px] shadow-[0_0_15px_rgba(6,182,212,0.3)] group-hover:scale-110 transition-transform duration-300">
                                <div className="w-full h-full rounded-full bg-[#111921] flex items-center justify-center">
                                    <span className="material-symbols-outlined text-cyan-400 text-[32px]">diamond</span>
                                </div>
                            </div>
                            <span className="text-xs text-white font-medium text-center leading-tight">Colecionador<br />Elite</span>
                        </div>
                        <div className="flex flex-col items-center gap-2 group cursor-pointer min-w-[80px]">
                            <div className="size-16 rounded-full bg-gradient-to-tr from-purple-700 to-purple-400 p-[2px] shadow-[0_0_10px_rgba(168,85,247,0.2)] group-hover:scale-110 transition-transform duration-300">
                                <div className="w-full h-full rounded-full bg-[#111921] flex items-center justify-center">
                                    <span className="material-symbols-outlined text-purple-400 text-[32px]">mic</span>
                                </div>
                            </div>
                            <span className="text-xs text-white font-medium text-center leading-tight">Crítico<br />Musical</span>
                        </div>
                        <div className="flex flex-col items-center gap-2 group cursor-pointer min-w-[80px] opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
                            <div className="size-16 rounded-full bg-gradient-to-tr from-pink-700 to-rose-400 p-[2px]">
                                <div className="w-full h-full rounded-full bg-[#111921] flex items-center justify-center">
                                    <span className="material-symbols-outlined text-rose-400 text-[32px]">music_note</span>
                                </div>
                            </div>
                            <span className="text-xs text-text-secondary group-hover:text-white font-medium text-center leading-tight">Mestre do<br />Jazz</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
                <div className="lg:col-span-7 flex flex-col gap-6">
                    <div className="flex flex-wrap justify-between items-end gap-4 pb-2">
                        <div>
                            <h1 className="text-white text-2xl font-bold flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">history</span>
                                Adicionados Recentemente
                            </h1>
                            <p className="text-text-secondary text-sm mt-1">O que a comunidade está ouvindo agora.</p>
                        </div>
                        <button className="flex h-9 px-4 items-center justify-center gap-2 rounded-lg bg-surface-highlight hover:bg-[#354050] text-white text-sm font-bold transition-colors">
                            <span className="material-symbols-outlined text-[18px]">add</span>
                            <span>Novo Vinil</span>
                        </button>
                    </div>
                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                        <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-surface-highlight border border-primary/30 px-3 hover:bg-surface-highlight/80 transition-colors">
                            <p className="text-white text-xs font-bold uppercase tracking-wide">Tudo</p>
                        </button>
                        <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-transparent border border-surface-highlight px-3 hover:border-primary/50 transition-colors">
                            <p className="text-text-secondary text-xs font-medium uppercase tracking-wide">Seguindo</p>
                        </button>
                        <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-transparent border border-surface-highlight px-3 hover:border-primary/50 transition-colors">
                            <p className="text-text-secondary text-xs font-medium uppercase tracking-wide">Em Alta</p>
                        </button>
                        <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-transparent border border-surface-highlight px-3 hover:border-primary/50 transition-colors">
                            <span className="material-symbols-outlined text-text-secondary text-[18px]">tune</span>
                        </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-5">
                        {/* Pink Floyd */}
                        <div className="group flex flex-col gap-3 bg-surface-dark p-3 rounded-xl border border-transparent hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-black/40">
                            <div className="relative w-full aspect-square bg-surface-highlight rounded-lg overflow-hidden shadow-md">
                                <div className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBenQh31Pj75cC6DJQ5ZvIk8rPVvutVeqHdVoXmlcRvLIYoMony04bzGUJq6iJcPNTN9DOsV5NuQG4VudgmJt58H3ztVQ2UaNnsMwh5e2gf25vbpnVM95B465V9Sg8Sp6ZdKjtgyr-TDzSuTOVFSbuF6kVWed1JSJGtvkSzpMvUjs0W1WifEjctJNkQyS4D5Xvdw73k3K6T4KDNpFt898Co4OUVCygFiMXnjVXlgbP9O7sqUAZyDootkzIstJ30wqTDX2MLusneBlM")' }}></div>
                                <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm rounded-md px-2 py-1 text-xs font-bold text-white">1973</div>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-white text-base font-bold leading-tight truncate">Dark Side of the Moon</p>
                                <p className="text-text-secondary text-sm font-medium truncate">Pink Floyd</p>
                            </div>
                            <div className="mt-auto pt-2 border-t border-white/5 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="size-6 rounded-full bg-cover" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBQ0YHRrYfb83NfZdFfgFNFiqEp9uVIWVZS5CbI_AViJVJit2EdHGIraNIBgbxFxtPJ7Ryz9Q9MMJ0PDEKsLfkD-KRfKlg5Xf7S7dNYMac1ZgFt6MzsRmzsxtnTUgD53b0fZ6EmeRgpjJr3eClKT319EbYnuDFBV9KfLiN3RsljhJmaJbEASSVtz_gkGVwUkibY9jlJAWORrXfTEusB7vttJRJmbz-QnRygwwfRsRg3TAPjWeba4U-6dbL-UhznxZCEJLO74LaUJsU")' }}></div>
                                    <span className="text-xs text-text-secondary">@carlos_m</span>
                                </div>
                                <button className="text-text-secondary hover:text-primary transition-colors">
                                    <span className="material-symbols-outlined text-[20px]">favorite</span>
                                </button>
                            </div>
                        </div>
                        {/* Miles Davis */}
                        <div className="group flex flex-col gap-3 bg-surface-dark p-3 rounded-xl border border-transparent hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-black/40">
                            <div className="relative w-full aspect-square bg-surface-highlight rounded-lg overflow-hidden shadow-md">
                                <div className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCaldZj8Bue_CcidQDZ_UsfsqTjZijzky8yN_aN7DZ7Y-3Ndwf2iFOzZlgazptNfIY7XHV4mzPDl8yfwZvCMIaTCTaS8RSCzTt0k062jlOPNXM2qJBbzpm_l7tG-HKxkF--TtC1TnnozL2Z5ao678WNzZrh2KIzIrXdWrfixnsMHoY23NqtQIW1EHM-7BhZqaajw7P9YssCYXJxqcXvv7PN4QBrv5VWLw3-x74-xyDiDTcHVe2SVeIT8V5oRH8ECQWmEc99q3JJorw")' }}></div>
                                <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm rounded-md px-2 py-1 text-xs font-bold text-white">1959</div>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-white text-base font-bold leading-tight truncate">Kind of Blue</p>
                                <p className="text-text-secondary text-sm font-medium truncate">Miles Davis</p>
                            </div>
                            <div className="mt-auto pt-2 border-t border-white/5 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="size-6 rounded-full bg-cover" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDs3Ql0a-s3xoWM8zb3MGAcI5EgqVqFKCW9ojiRqlpZZeeYlDHgEoZm0SmytpY2pn7ABQN2pal16fqQ7kM94BvKWhvpCislrc287IfK69eZOBkwZaiIarlZ3TarkJFJ_JEN3otoVk2f_GgoAE2-E27wkcEoW2nkiz_BkaD9GsFrdzxSd8l7c0IUdhKhw1EwbPoKor1CjQ2k7aoIhl_Gc9ccaUCxKpqFflDO5EJzxOO80xADfLitDwfuDpboJEMmOf_oDqtjwbBcPdk")' }}></div>
                                    <span className="text-xs text-text-secondary">@sarah_jazz</span>
                                </div>
                                <button className="text-text-secondary hover:text-primary transition-colors">
                                    <span className="material-symbols-outlined text-[20px]">favorite</span>
                                </button>
                            </div>
                        </div>
                    </div>
                    <button className="w-full py-3 rounded-xl bg-surface-dark border border-white/5 text-text-secondary text-sm font-medium hover:text-white hover:border-primary/30 transition-all flex items-center justify-center gap-2 group">
                        Carregar mais atividades
                        <span className="material-symbols-outlined group-hover:translate-y-0.5 transition-transform">expand_more</span>
                    </button>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-6">
                    <div className="bg-surface-dark rounded-2xl border border-white/5 shadow-lg overflow-hidden flex flex-col h-full">
                        <div className="p-5 border-b border-white/5 bg-[#1e262f] flex justify-between items-center">
                            <div>
                                <h3 className="text-white font-bold text-lg flex items-center gap-2">
                                    <span className="material-symbols-outlined text-yellow-500">trophy</span>
                                    Top Discos Mais Raros
                                </h3>
                                <p className="text-text-secondary text-xs mt-1">Baseado no valor médio de mercado</p>
                            </div>
                            <div className="bg-white/5 rounded-lg p-1 flex">
                                <button className="px-2 py-1 rounded bg-white/10 text-white text-xs font-bold">Global</button>
                                <button className="px-2 py-1 rounded text-text-secondary text-xs hover:text-white transition-colors">Local</button>
                            </div>
                        </div>
                        <div className="flex flex-col divide-y divide-white/5">
                            <div className="flex items-center gap-4 p-4 bg-white/[0.02] hover:bg-white/5 transition-colors cursor-pointer group relative overflow-hidden">
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-yellow-500"></div>
                                <span className="text-3xl font-black text-yellow-500 w-8 text-center">1</span>
                                <div className="size-16 shrink-0 rounded-lg bg-cover bg-center shadow-lg" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA6jd1WcrRAEW9uMAOJg7TLDaGElgiTD211aLb_Lh7_hVrSZyJGZGm7LXjo9DvbwrUBz3VGylc6ADtmrMOqIt2IqGPmgkPhQ2ZGJge6tbN-1Q17H6DydZ-DAuRa2zCF0hNeTicpTWoldFQ2PKg9Surso4m7th7IYiT_uiMk5s-dbQz2jahPtqT2r8EkS4cKiupBOj51munPbP_cd3UiZRqL65ryFs-Cw6W58QlpQAs5G4pU8LbYBqfL_j3Uos4HNwI05nwH3ToDxRc")' }}></div>
                                <div className="flex flex-col flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <span className="text-white text-base font-bold truncate group-hover:text-primary transition-colors">Yesterday and Today</span>
                                        <span className="px-1.5 py-0.5 rounded bg-yellow-500/20 text-yellow-500 text-[10px] font-bold border border-yellow-500/20">RARE</span>
                                    </div>
                                    <span className="text-text-secondary text-sm truncate">The Beatles</span>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-xs text-text-secondary">Última venda: <span className="text-white">2h atrás</span></span>
                                    </div>
                                </div>
                                <div className="text-right flex flex-col items-end">
                                    <span className="block text-white text-lg font-bold tracking-tight">$2,500</span>
                                    <span className="flex items-center text-xs text-green-400 bg-green-400/10 px-1.5 py-0.5 rounded">
                                        <span className="material-symbols-outlined text-[12px] mr-0.5">trending_up</span> 5%
                                    </span>
                                </div>
                            </div>
                            {/* Prince */}
                            <div className="flex items-center gap-4 p-4 hover:bg-white/5 transition-colors cursor-pointer group">
                                <span className="text-2xl font-black text-text-secondary w-8 text-center group-hover:text-white transition-colors">2</span>
                                <div className="size-14 shrink-0 rounded-lg bg-cover bg-center shadow-md" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD3CsHLlJakdO4gHKr4tLahCRBcX7Rlvm_3_Ep9KG47AZYsXJxkXvWtdqe_P5RPp_NsG2gyDFO_-RHL-l0VrAJyLP_na5aTkkU9n06PqXYFcY6BwcJB7j_865vpuML9_ip_sggP2iT7MU3eoz4LSuERlmZ4haHDkJaqdhNzFjiLlA_BXbVJIbWztFetdJGBTIIVEEG_XubuUWCWSniUinlprylWfp1DBjybwKY083D7rUyexY75M63e6e7v7vpyuRRWwnliKCStmPU")' }}></div>
                                <div className="flex flex-col flex-1 min-w-0">
                                    <span className="text-white text-sm font-bold truncate group-hover:text-primary transition-colors">The Black Album</span>
                                    <span className="text-text-secondary text-xs truncate">Prince</span>
                                </div>
                                <div className="text-right">
                                    <span className="block text-white text-base font-bold">$1,800</span>
                                </div>
                            </div>
                            {/* Premium Section */}
                            <div className="relative p-6 flex flex-col items-center justify-center gap-4 bg-[#161d24] flex-1 min-h-[180px]">
                                <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
                                    <div className="flex items-center gap-4 p-3 border-b border-white/10 blur-[2px]">
                                        <span className="text-xl w-8 text-center">5</span>
                                        <div className="size-12 bg-gray-600 rounded"></div>
                                        <div className="h-3 w-24 bg-gray-600 rounded"></div>
                                    </div>
                                </div>
                                <div className="z-10 flex flex-col items-center text-center">
                                    <div className="size-12 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white mb-2 shadow-[0_0_20px_rgba(25,127,230,0.5)]">
                                        <span className="material-symbols-outlined">lock_open</span>
                                    </div>
                                    <h4 className="text-white font-bold text-base">Acesso Premium</h4>
                                    <p className="text-text-secondary text-xs mt-1 mb-3 max-w-[220px]">Visualize o ranking completo de 100 itens e análise de preços em tempo real.</p>
                                    <button className="h-9 px-6 cursor-pointer rounded-lg bg-white text-[#111921] text-xs font-bold uppercase tracking-wider hover:bg-gray-200 transition-colors shadow-lg">
                                        Desbloquear
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Ad Space */}
                    <div className="w-full h-64 rounded-xl bg-surface-dark border-2 border-dashed border-white/10 flex flex-col items-center justify-center text-center relative overflow-hidden group hover:border-white/20 transition-colors">
                        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
                        <span className="material-symbols-outlined text-white/20 text-3xl mb-2 group-hover:scale-110 transition-transform">ad_units</span>
                        <p className="text-text-secondary text-sm font-medium z-10">Seu anúncio aqui (728x90)</p>
                        <div className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider text-white/20 border border-white/10 px-1.5 py-0.5 rounded">Ad</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
