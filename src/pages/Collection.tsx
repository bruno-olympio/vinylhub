import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { AlbumCard } from '../components/ui/AlbumCard';
import { StatCard } from '../components/ui/StatCard';
import { Disc3, Share2, Lock, X, Copy, Check, ExternalLink, Trash2, Search, List } from 'lucide-react';

// Mock data for demo
const mockAlbums = [
    { id: '1', title: 'The Dark Side of the Moon', artist: 'Pink Floyd', year: 1973, genre: 'Rock Prog', condition: 'NM', coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBxSHIH7Fknx8-wYluHRN1lBLflNS4y5O07OClzZDfL3zAGKTMXr_pLGdpFez3M_2XIEzDKuwmm8NghkrlAlPhcHOZhZaAtVCxxUQjedSWXhRnBPa6XcdKROxrHwUoTgFD7D4h9gU-UU3ujmO15BZm3F9ADsNnvn6O9frp2yZhpHoFBrxNDXdcY-yTtxP2dfKzzmsMZmwLFVwRO-uD3liG2ZAPOMjV8egi9tBHdZs2-l_LhVuyfuREuej9j7wp80iJ1NRZqXjG99s', isFavorite: false },
    { id: '2', title: 'Random Access Memories', artist: 'Daft Punk', year: 2013, genre: 'Electronic', condition: 'VG+', coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTbNFDDRFVQFfvxhezr2Mz-tUl4EhB_VECvecf7NxXelmizXE3wLf32HjhuLrHCVlBvFgjJPet-Q3DViMqLKS4iLB-FUTs2QiZCsioTK2HjX6HlfGhVKlrM_KBzKoD_ZFHnMteatszAKexa8cxt5K8J6nM9EI029DZhmkaFkB89l_ZnVUfuOt9zTiCcpG9P3ZSEKPGK44HDjPkaskqCEIpUflFp8Y8plxVyJ9wsvooD1UQ3bzr-vff4XJAOBaFZATgh2ZICDP7mjU', isFavorite: false },
    { id: '3', title: 'Kind of Blue', artist: 'Miles Davis', year: 1959, genre: 'Jazz', condition: 'M', coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4hMnyfF_p9wH7boshJxhDbv40jc8E3iPy4N3nLlJcdWbxteLjmi_867mRHk4CKP1pwOS1zaZcY_ECWrX1mLJilgCK9ofWvHHJAQHlOKMkmHlI0YzVjBWL61L6AYqpoIzrQRgW_YaMxmxuCdLYTwA46Jm0XwXS13nfCETaHdwdWnFt39fkafhWkbbz9CiCS0w11-1ZOFmgmlyhIkdW4On39_u5WzpRei3sQKgcy_n7dPN4u30X9ORw3TjzVg5Z9jJVx9BJd_esWwM', isFavorite: false },
    { id: '4', title: 'Unknown Pleasures', artist: 'Joy Division', year: 1979, genre: 'Post-Punk', condition: 'VG', isRare: true, coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDnkwUojHnyiKFksBT-0ZSfw2Yj6btWCeEYwGZ3BY7TUwn3uEDuR6VG3PG8rBSJkyNycRiUlPganDA_gqyQ8Khdzvg-AauYZHC1Hdt5S4pT52uv7d2p9VBQ2o7A9un1LL1n8D-5K5goqzRQh5UtCS_-Q37rIg6-fp8OMcpQX9JxLESRqoLHSbeT-ydOCDnZh2k5PJ4rTMOybRNNAN4z06gp8Z9Ce9YxaOSXVKfx5Zd_T5QANHS5Dsrl3p6U8DF5XNN-LS7H6CwoLZU', isFavorite: false },
    { id: '5', title: 'Currents', artist: 'Tame Impala', year: 2015, genre: 'Indie', condition: 'VG', coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBq-fh3Iqc46g228FAozXeCi828xZkG3EZC4lG2bar3FlQ6hYlfjX7JSZbJf5eRCRqgFBvRyzhhZWviepPDj__gwBZA3LIX30SFBMmYdhf8G6JPNJyYrpBRPcUs7AYQ421FN06QzarCKs2qVmAcrzxoGyEWRtO4utpNjlpzlNFyy2sGoPzEsGU9duJIXhjUr_WTAENAxm8CSVNqOSxA3rEuL4VWkCEProy54vnsXrIDDY02VB1jaWSKeXKelw5H6gR-IVl35HE2qak', isFavorite: false },
    { id: '6', title: 'IGOR', artist: 'Tyler, The Creator', year: 2019, genre: 'Hip Hop', condition: 'M', coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnUY5mgVAKyr8TAvt9cP43pe3K7eqrUvOjdjSnDAqyvCcC7zXY9wVftELs9rS5xBmMQ-ysNKVK1BA4bpLT8p1r_P9gvwtOpeS1_oL6UnazU1Si_TxIz6dFjND7iu4_Ihnm_WHnuEIq_XXV4MphMG2ZdtdifBy40KOfFp-0pJpva9u1mGY-RfzDY18G48AxCE1MA3pjS_ucEoGEjgd_-jutLFoOB34YXBUy61ott3O5aEaD6bukU8jPBV-YL4oPxE75fWRa0Xr8b_k', isFavorite: false },
];

export function Collection() {
    const { profile } = useAuth();
    const navigate = useNavigate();
    const isPro = profile?.is_pro ?? false;
    const [showShareModal, setShowShareModal] = useState(false);
    const [linkCopied, setLinkCopied] = useState(false);
    const [albums, setAlbums] = useState(mockAlbums);
    const [albumToDelete, setAlbumToDelete] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    const handleToggleFavorite = (id: string) => {
        setAlbums(prev => prev.map(album =>
            album.id === id ? { ...album, isFavorite: !album.isFavorite } : album
        ));
    };

    const handleDeleteClick = (id: string) => {
        setAlbumToDelete(id);
    };

    const confirmDelete = () => {
        if (albumToDelete) {
            setAlbums(prev => prev.filter(album => album.id !== albumToDelete));
            setAlbumToDelete(null);
            // In a real app we'd call Supabase here
        }
    };

    const handleEdit = (id: string) => {
        navigate(`/edit-item/${id}`);
    };

    // Generate public collection URL
    const publicLink = `${window.location.origin}/c/${profile?.username || 'demo'}`;
    const shareText = `Confira minha coleção de vinis no VinilBlue! 🎵💿`;

    const copyLink = () => {
        navigator.clipboard.writeText(publicLink);
        setLinkCopied(true);
        setTimeout(() => setLinkCopied(false), 2000);
    };

    const shareOnWhatsApp = () => {
        window.open(`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + publicLink)}`, '_blank');
    };

    const shareOnTwitter = () => {
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(publicLink)}`, '_blank');
    };

    const shareOnFacebook = () => {
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(publicLink)}`, '_blank');
    };

    const shareOnTelegram = () => {
        window.open(`https://t.me/share/url?url=${encodeURIComponent(publicLink)}&text=${encodeURIComponent(shareText)}`, '_blank');
    };

    return (
        <div className="p-4 md:p-8">
            <div className="max-w-7xl mx-auto flex flex-col gap-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-2">Minha Coleção</h2>
                        <p className="text-slate-400">Visão geral do seu acervo e estatísticas de valorização.</p>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={() => navigate('/lists')}
                            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-surface-highlight hover:bg-slate-700 rounded-lg text-sm font-medium transition-all border border-slate-700"
                        >
                            <List className="size-4" />
                            Gerenciar Listas
                        </button>
                        <button
                            onClick={() => setShowShareModal(true)}
                            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-surface-highlight hover:bg-slate-700 rounded-lg text-sm font-medium transition-all border border-slate-700"
                        >
                            <Share2 className="size-4" />
                            Compartilhar
                        </button>
                    </div>
                </div>

                {/* Share Modal */}
                {showShareModal && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <div className="bg-surface-dark border border-surface-highlight rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
                            {/* Modal Header */}
                            <div className="flex items-center justify-between p-5 border-b border-surface-highlight">
                                <h3 className="text-xl font-bold">Compartilhar Coleção</h3>
                                <button
                                    onClick={() => setShowShareModal(false)}
                                    className="p-2 hover:bg-surface-highlight rounded-full transition-colors"
                                >
                                    <X className="size-5" />
                                </button>
                            </div>

                            {/* Modal Content */}
                            <div className="p-5 flex flex-col gap-5">
                                {/* Public Link Section */}
                                <div>
                                    <label className="text-sm text-slate-400 font-medium mb-2 block">Link público da sua coleção</label>
                                    <div className="flex gap-2">
                                        <div className="flex-1 bg-surface-highlight border border-slate-600 rounded-lg px-4 py-3 text-sm text-slate-300 truncate">
                                            {publicLink}
                                        </div>
                                        <button
                                            onClick={copyLink}
                                            className={`px-4 py-3 rounded-lg font-medium text-sm transition-all flex items-center gap-2 ${linkCopied
                                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                                : 'bg-primary hover:bg-primary-dark text-white'
                                                }`}
                                        >
                                            {linkCopied ? (
                                                <>
                                                    <Check className="size-4" />
                                                    Copiado!
                                                </>
                                            ) : (
                                                <>
                                                    <Copy className="size-4" />
                                                    Copiar
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {/* Divider */}
                                <div className="flex items-center gap-3">
                                    <div className="flex-1 h-px bg-surface-highlight"></div>
                                    <span className="text-xs text-slate-500 font-medium">OU COMPARTILHE NAS REDES</span>
                                    <div className="flex-1 h-px bg-surface-highlight"></div>
                                </div>

                                {/* Social Share Buttons */}
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={shareOnWhatsApp}
                                        className="flex items-center justify-center gap-3 px-4 py-3.5 bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 rounded-xl text-[#25D366] font-medium transition-all"
                                    >
                                        <svg className="size-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                        </svg>
                                        WhatsApp
                                    </button>
                                    <button
                                        onClick={shareOnTwitter}
                                        className="flex items-center justify-center gap-3 px-4 py-3.5 bg-[#1DA1F2]/10 hover:bg-[#1DA1F2]/20 border border-[#1DA1F2]/30 rounded-xl text-[#1DA1F2] font-medium transition-all"
                                    >
                                        <svg className="size-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                        </svg>
                                        Twitter / X
                                    </button>
                                    <button
                                        onClick={shareOnFacebook}
                                        className="flex items-center justify-center gap-3 px-4 py-3.5 bg-[#1877F2]/10 hover:bg-[#1877F2]/20 border border-[#1877F2]/30 rounded-xl text-[#1877F2] font-medium transition-all"
                                    >
                                        <svg className="size-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                        </svg>
                                        Facebook
                                    </button>
                                    <button
                                        onClick={shareOnTelegram}
                                        className="flex items-center justify-center gap-3 px-4 py-3.5 bg-[#0088CC]/10 hover:bg-[#0088CC]/20 border border-[#0088CC]/30 rounded-xl text-[#0088CC] font-medium transition-all"
                                    >
                                        <svg className="size-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                                        </svg>
                                        Telegram
                                    </button>
                                </div>

                                {/* Open Public Page */}
                                <button
                                    onClick={() => window.open(publicLink, '_blank')}
                                    className="flex items-center justify-center gap-2 px-4 py-3 bg-surface-highlight hover:bg-slate-700 rounded-xl text-sm font-medium transition-all border border-slate-600"
                                >
                                    <ExternalLink className="size-4" />
                                    Ver página pública da coleção
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Stats Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="flex flex-col gap-4 lg:col-span-1">
                        <StatCard
                            title="Valor Estimado"
                            value="R$ 12.450"
                            trend={{ value: '12%', positive: true }}
                            subtitle="Baseado no preço médio do Discogs"
                            isLocked={!isPro}
                            onUnlock={() => navigate('/subscribe')}
                        />

                        {/* Total de Discos - Custom Card */}
                        <div className="bg-surface-dark border border-surface-highlight rounded-xl overflow-hidden">
                            {/* Main content */}
                            <div className="p-6">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="text-slate-400 text-sm font-medium mb-1">Total de Discos</p>
                                        <h3 className="text-3xl font-bold text-white tracking-tight">342</h3>
                                    </div>
                                    <div className="size-10 rounded-full bg-surface-highlight flex items-center justify-center text-slate-300">
                                        <Disc3 className="size-5" />
                                    </div>
                                </div>
                            </div>

                            {/* Divider and yearly/monthly stats */}
                            <div className="border-t border-surface-highlight bg-surface-highlight/30 px-6 py-4">
                                <div className="flex flex-col gap-3">
                                    {/* Monthly stats */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <span className="text-slate-400 text-sm">Este mês:</span>
                                            <span className="text-white font-bold">7</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <span className="flex items-center text-sm font-medium px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500">
                                                ↑ 40%
                                            </span>
                                            <span className="text-slate-500 text-xs">vs mês anterior</span>
                                        </div>
                                    </div>

                                    {/* Yearly stats */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <span className="text-slate-400 text-sm">Este ano:</span>
                                            <span className="text-white font-bold">48</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <span className="flex items-center text-sm font-medium px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500">
                                                ↑ 23%
                                            </span>
                                            <span className="text-slate-500 text-xs">vs ano anterior</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Chart Area (Pro Feature) */}
                    <div className="bg-surface-dark border border-surface-highlight rounded-xl p-6 lg:col-span-2 flex flex-col relative overflow-hidden">
                        <div className="flex items-center justify-between mb-6 z-20 relative">
                            <div>
                                <h3 className="text-lg font-bold">Crescimento da Coleção</h3>
                                <p className="text-sm text-slate-400">Exibindo dados limitados</p>
                            </div>
                            {!isPro && (
                                <div className="px-3 py-1 bg-gradient-to-r from-amber-500/10 to-amber-600/10 border border-amber-500/30 rounded-lg flex items-center gap-2">
                                    <Lock className="size-4 text-amber-500" />
                                    <span className="text-xs font-bold text-amber-500">Recurso Pro</span>
                                </div>
                            )}
                        </div>

                        {!isPro && (
                            <div className="absolute inset-x-0 bottom-0 top-[100px] bg-gradient-to-b from-surface-dark/0 via-surface-dark/80 to-surface-dark z-10 flex flex-col items-center justify-end pb-8">
                                <p className="text-slate-300 text-sm font-medium mb-3">Desbloqueie o gráfico histórico completo</p>
                                <Link
                                    to="/subscribe"
                                    className="px-5 py-2.5 bg-primary hover:bg-primary-dark text-white text-sm font-bold rounded-full transition-all shadow-lg shadow-primary/20"
                                >
                                    Upgrade para Pro
                                </Link>
                            </div>
                        )}

                        <div className={`flex-1 w-full h-[200px] relative ${!isPro ? 'opacity-40' : ''}`}>
                            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 800 200">
                                <defs>
                                    <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                                        <stop offset="0%" stopColor="#197fe6" stopOpacity="0.3" />
                                        <stop offset="100%" stopColor="#197fe6" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                {[0, 50, 100, 150].map(y => (
                                    <line key={y} stroke="#293038" strokeDasharray="4" x1="0" x2="800" y1={y} y2={y} />
                                ))}
                                <path d="M0,150 C50,140 100,145 150,120 C200,95 250,110 300,90 C350,70 400,85 450,60 C500,35 550,50 600,40 C650,30 700,20 800,10 L800,200 L0,200 Z" fill="url(#chartGradient)" />
                                <path d="M0,150 C50,140 100,145 150,120 C200,95 250,110 300,90 C350,70 400,85 450,60 C500,35 550,50 600,40 C650,30 700,20 800,10" fill="none" stroke="#197fe6" strokeLinecap="round" strokeWidth="3" />
                            </svg>
                        </div>

                        <div className="flex justify-between mt-4 text-xs text-slate-600 font-medium px-2 opacity-50">
                            {['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'].map(m => (
                                <span key={m}>{m}</span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Search Block */}
                <div className="bg-surface-dark border border-surface-highlight p-5 rounded-2xl shadow-sm">
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-slate-500 group-focus-within:text-primary transition-colors" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Buscar por título, artista ou gênero..."
                            className="w-full bg-surface-highlight border border-slate-700 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-surface-dark transition-all outline-none"
                        />
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-col gap-4 bg-surface-dark border border-surface-highlight p-4 rounded-xl sticky top-20 z-10">
                    {/* Quick filters row */}
                    <div className="flex flex-wrap items-center gap-2">
                        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary text-white text-sm font-medium whitespace-nowrap">
                            Todos
                            <span className="bg-white/20 px-1.5 rounded text-[10px]">342</span>
                        </button>
                        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-surface-highlight text-slate-400 hover:text-white text-sm font-medium whitespace-nowrap transition-colors">
                            Recentes
                        </button>
                        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-surface-highlight text-slate-400 hover:text-white text-sm font-medium whitespace-nowrap transition-colors">
                            Favoritos
                        </button>
                        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-surface-highlight text-slate-400 hover:text-white text-sm font-medium whitespace-nowrap transition-colors">
                            Raros
                        </button>
                    </div>

                    {/* Filter dropdowns row */}
                    <div className="flex flex-wrap items-center gap-3">
                        {/* Genre filter */}
                        <div className="flex flex-col gap-1">
                            <label className="text-xs text-slate-500 font-medium">Gênero</label>
                            <select className="bg-surface-highlight border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:border-primary focus:outline-none min-w-[140px]">
                                <option value="">Todos os gêneros</option>
                                <option value="rock">Rock</option>
                                <option value="rock-prog">Rock Progressivo</option>
                                <option value="jazz">Jazz</option>
                                <option value="electronic">Eletrônica</option>
                                <option value="mpb">MPB</option>
                                <option value="hip-hop">Hip Hop</option>
                                <option value="indie">Indie</option>
                                <option value="post-punk">Post-Punk</option>
                                <option value="classical">Clássica</option>
                            </select>
                        </div>

                        {/* Decade filter */}
                        <div className="flex flex-col gap-1">
                            <label className="text-xs text-slate-500 font-medium">Década</label>
                            <select className="bg-surface-highlight border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:border-primary focus:outline-none min-w-[120px]">
                                <option value="">Todas</option>
                                <option value="2020">2020s</option>
                                <option value="2010">2010s</option>
                                <option value="2000">2000s</option>
                                <option value="1990">1990s</option>
                                <option value="1980">1980s</option>
                                <option value="1970">1970s</option>
                                <option value="1960">1960s</option>
                                <option value="1950">1950s</option>
                            </select>
                        </div>

                        {/* Media type filter */}
                        <div className="flex flex-col gap-1">
                            <label className="text-xs text-slate-500 font-medium">Tipo de Mídia</label>
                            <select className="bg-surface-highlight border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:border-primary focus:outline-none min-w-[130px]">
                                <option value="">Todos</option>
                                <option value="lp">LP (12")</option>
                                <option value="ep">EP</option>
                                <option value="single">Single (7")</option>
                                <option value="10">10"</option>
                                <option value="2lp">2xLP</option>
                                <option value="3lp">3xLP</option>
                                <option value="box">Box Set</option>
                                <option value="picture">Picture Disc</option>
                                <option value="colored">Vinil Colorido</option>
                            </select>
                        </div>

                        {/* Condition filter */}
                        <div className="flex flex-col gap-1">
                            <label className="text-xs text-slate-500 font-medium">Condição</label>
                            <select className="bg-surface-highlight border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:border-primary focus:outline-none min-w-[120px]">
                                <option value="">Todas</option>
                                <option value="M">Mint (M)</option>
                                <option value="NM">Near Mint (NM)</option>
                                <option value="VG+">Very Good+ (VG+)</option>
                                <option value="VG">Very Good (VG)</option>
                                <option value="G+">Good+ (G+)</option>
                                <option value="G">Good (G)</option>
                                <option value="F">Fair (F)</option>
                            </select>
                        </div>

                        {/* Sort by */}
                        <div className="flex flex-col gap-1 ml-auto">
                            <label className="text-xs text-slate-500 font-medium">Ordenar por</label>
                            <select className="bg-surface-highlight border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:border-primary focus:outline-none min-w-[160px]">
                                <option value="recent">Adicionados recentemente</option>
                                <option value="title-asc">Título (A-Z)</option>
                                <option value="title-desc">Título (Z-A)</option>
                                <option value="artist-asc">Artista (A-Z)</option>
                                <option value="artist-desc">Artista (Z-A)</option>
                                <option value="year-desc">Ano (mais recente)</option>
                                <option value="year-asc">Ano (mais antigo)</option>
                                <option value="value-desc">Valor (maior)</option>
                                <option value="value-asc">Valor (menor)</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Album Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mb-12">
                    {albums
                        .filter(album => {
                            const query = searchQuery.toLowerCase();
                            return (
                                album.title.toLowerCase().includes(query) ||
                                album.artist.toLowerCase().includes(query) ||
                                album.genre.toLowerCase().includes(query)
                            );
                        })
                        .map((album) => (
                            <AlbumCard
                                key={album.id}
                                title={album.title}
                                artist={album.artist}
                                year={album.year}
                                genre={album.genre}
                                coverUrl={album.coverUrl}
                                condition={album.condition}
                                isRare={album.isRare}
                                isFavorite={album.isFavorite}
                                onEdit={() => handleEdit(album.id)}
                                onDelete={() => handleDeleteClick(album.id)}
                                onToggleFavorite={() => handleToggleFavorite(album.id)}
                            />
                        ))}
                </div>

                {/* Delete Confirmation Modal */}
                {albumToDelete && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
                        <div className="bg-surface-dark border border-surface-highlight rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
                            <div className="p-6 flex flex-col items-center text-center">
                                <div className="size-16 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-500 mb-4">
                                    <Trash2 className="size-8" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Excluir Álbum?</h3>
                                <p className="text-slate-400 text-sm mb-6">
                                    Tem certeza que deseja remover este item da sua coleção? Esta ação não pode ser desfeita.
                                </p>
                                <div className="flex w-full gap-3">
                                    <button
                                        onClick={() => setAlbumToDelete(null)}
                                        className="flex-1 px-4 py-2.5 bg-surface-highlight hover:bg-slate-700 rounded-lg text-sm font-medium transition-all"
                                    >
                                        Cancelar
                                    </button>
                                    <button
                                        onClick={confirmDelete}
                                        className="flex-1 px-4 py-2.5 bg-rose-500 hover:bg-rose-600 text-white rounded-lg text-sm font-bold transition-all shadow-lg shadow-rose-500/20"
                                    >
                                        Excluir
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
