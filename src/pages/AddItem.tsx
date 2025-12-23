import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
    Album,
    Search,
    Lock,
    Sparkles,
    ChevronDown,
    CloudUpload,
    Check,
    X,
    Camera
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';

// Mock data search function (simulating a DB fetch)
const getAlbumById = (id: string) => {
    const mockCollection = [
        { id: '1', title: 'The Dark Side of the Moon', artist: 'Pink Floyd', year: '1973', genre: 'Rock Progressivo', condition: 'NM', mediaType: 'vinil', notes: 'Prensagem original.' },
        { id: '2', title: 'Random Access Memories', artist: 'Daft Punk', year: '2013', genre: 'Electronic', condition: 'M', mediaType: 'vinil', notes: 'Edição de 10 anos.' },
        { id: '3', title: 'Thriller', artist: 'Michael Jackson', year: '1982', genre: 'Pop', condition: 'VG+', mediaType: 'vinil', notes: '' },
        { id: '4', title: 'Back to Black', artist: 'Amy Winehouse', year: '2006', genre: 'Soul', condition: 'NM', mediaType: 'vinil', notes: '' },
    ];

    const mockWishlist = [
        { id: 'w1', title: 'Abbey Road', artist: 'The Beatles', year: '1969', genre: 'Rock', condition: '', mediaType: 'vinil', notes: 'Desejo prioridade alta', priority: 'high' },
        { id: 'w2', title: 'Wish You Were Here', artist: 'Pink Floyd', year: '1975', genre: 'Rock Progressivo', condition: '', mediaType: 'vinil', notes: 'Desejo prioridade média', priority: 'medium' },
        { id: 'w3', title: 'Rumours', artist: 'Fleetwood Mac', year: '1977', genre: 'Rock', condition: '', mediaType: 'vinil', notes: 'Desejo prioridade baixa', priority: 'low' },
        { id: 'w4', title: 'OK Computer', artist: 'Radiohead', year: '1997', genre: 'Rock Alternativo', condition: '', mediaType: 'vinil', notes: 'Desejo prioridade alta', priority: 'high' },
    ];

    return [...mockCollection, ...mockWishlist].find(a => a.id === id);
};

export function AddItem() {
    const { profile } = useAuth();
    const navigate = useNavigate();
    const { id } = useParams();
    const isPro = profile?.is_pro ?? false;
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        mediaType: '',
        artist: '',
        title: '',
        year: '',
        genre: '',
        condition: '',
        notes: '',
        priority: 'medium' as 'high' | 'medium' | 'low'
    });
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const isWishlistItem = id?.startsWith('w');

    useEffect(() => {
        if (isEditMode && id) {
            const album = getAlbumById(id);
            if (album) {
                setFormData({
                    mediaType: album.mediaType,
                    artist: album.artist,
                    title: album.title,
                    year: album.year,
                    genre: album.genre,
                    condition: album.condition,
                    notes: album.notes,
                    priority: (album as any).priority || 'medium'
                });
                if ((album as any).coverUrl) {
                    setPreviewUrl((album as any).coverUrl);
                }
            }
        }
    }, [isEditMode, id]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewUrl(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveImage = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setPreviewUrl(null);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In demo mode, we just simulate adding/updating and redirect back to collection
        if (isEditMode) {
            console.log('Updating item:', id, formData);
            alert('Item atualizado com sucesso!');
        } else {
            console.log('Adding item:', formData);
            alert('Item adicionado com sucesso!');
        }
        navigate(isWishlistItem ? '/wishlist' : '/collection');
    };

    return (
        <div className="p-4 md:p-8">
            <div className="max-w-4xl mx-auto flex flex-col gap-8">
                {/* Header */}
                <div className="flex flex-col gap-2">
                    <h1 className="text-3xl md:text-4xl font-black leading-tight tracking-tight text-white">
                        {isEditMode ? 'Editar Item' : 'Adicionar Novo Item'}
                    </h1>
                    <p className="text-slate-400 text-base font-normal">
                        {isEditMode
                            ? 'Atualize as informações do item na sua coleção.'
                            : 'Preencha os detalhes da sua nova aquisição de mídia.'}
                    </p>
                </div>

                {/* Automation Section (Pro Feature) - Only show in Add mode */}
                {!isEditMode && (
                    <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-surface-dark p-1">
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none"></div>
                        <div className="flex flex-col gap-4 p-5 md:p-6 relative z-10">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                    <Sparkles className="size-5 text-primary" />
                                    <h3 className="text-base font-bold text-white">Importação Automática (Discogs - Vinil)</h3>
                                </div>
                                <span className="rounded bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary border border-primary/20">PRO</span>
                            </div>

                            <div className="flex w-full items-stretch rounded-xl opacity-70 cursor-not-allowed select-none group overflow-hidden border border-surface-highlight">
                                <div className="relative flex-1">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                                        <Search className="size-5" />
                                    </span>
                                    <input
                                        className="w-full bg-[#111418] border-none h-12 md:h-14 pl-12 pr-4 text-base font-normal text-slate-500 placeholder:text-slate-600 focus:ring-0 cursor-not-allowed"
                                        disabled
                                        placeholder="Digite código de barras ou nome do álbum..."
                                    />
                                </div>
                                <button className="flex items-center justify-center bg-surface-highlight px-6 text-slate-500 cursor-not-allowed" disabled>
                                    <Lock className="size-5" />
                                </button>
                            </div>

                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl bg-[#111418]/50 p-4 border border-surface-highlight/50">
                                <p className="text-sm text-slate-400 max-w-lg">
                                    <strong className="text-white font-medium">Economize tempo.</strong>
                                    Usuários Pro importam capas, lista de faixas e ano de lançamento automaticamente (apenas Vinil).
                                </p>
                                <Button
                                    variant="primary"
                                    size="sm"
                                    onClick={() => navigate('/subscribe')}
                                    className="shrink-0"
                                >
                                    Desbloquear Pro
                                </Button>
                            </div>

                            <div className="h-20 w-full flex items-center justify-center rounded-xl border-2 border-dashed border-surface-highlight bg-[#1c2126]/30 transition-all hover:bg-[#1c2126]/50 cursor-pointer">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">Espaço Reservado</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Manual Entry */}
                <div className="flex flex-col gap-6">
                    <div className="flex items-center justify-between border-b border-surface-highlight pb-3">
                        <h3 className="text-xl font-bold text-white">Entrada Manual</h3>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-surface-highlight/50 px-2 py-0.5 rounded">Modo Gratuito</span>
                    </div>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            <div className="flex flex-col gap-2 md:col-span-1">
                                <label className="text-sm font-medium text-slate-300">Tipo de Mídia <span className="text-primary">*</span></label>
                                <div className="relative">
                                    <select
                                        name="mediaType"
                                        required
                                        value={formData.mediaType}
                                        onChange={handleInputChange}
                                        className="w-full appearance-none rounded-xl border border-surface-highlight bg-surface-dark px-4 py-3 text-base text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                    >
                                        <option value="" disabled>Selecione...</option>
                                        <option value="vinil">Vinil</option>
                                        <option value="cassete">Fita Cassete</option>
                                        <option value="cd">CD</option>
                                        <option value="dvd">DVD</option>
                                    </select>
                                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 size-5" />
                                </div>
                            </div>
                            <div className="flex flex-col gap-2 md:col-span-3">
                                <label className="text-sm font-medium text-slate-300">Nome do Artista <span className="text-primary">*</span></label>
                                <input
                                    name="artist"
                                    required
                                    value={formData.artist}
                                    onChange={handleInputChange}
                                    className="w-full rounded-xl border border-surface-highlight bg-surface-dark px-4 py-3 text-base text-white placeholder:text-slate-600 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                    placeholder="Ex: Pink Floyd"
                                    type="text"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            <div className="flex flex-col gap-2 md:col-span-3">
                                <label className="text-sm font-medium text-slate-300">Título do Álbum <span className="text-primary">*</span></label>
                                <input
                                    name="title"
                                    required
                                    value={formData.title}
                                    onChange={handleInputChange}
                                    className="w-full rounded-xl border border-surface-highlight bg-surface-dark px-4 py-3 text-base text-white placeholder:text-slate-600 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                    placeholder="Ex: The Dark Side of the Moon"
                                    type="text"
                                />
                            </div>
                            <div className="flex flex-col gap-2 md:col-span-1">
                                <label className="text-sm font-medium text-slate-300">Ano Lançamento</label>
                                <input
                                    name="year"
                                    value={formData.year}
                                    onChange={handleInputChange}
                                    className="w-full rounded-xl border border-surface-highlight bg-surface-dark px-4 py-3 text-base text-white placeholder:text-slate-600 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                    placeholder="Ex: 1973"
                                    type="number"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {!isWishlistItem && (
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-slate-300">Gênero</label>
                                    <input
                                        name="genre"
                                        value={formData.genre}
                                        onChange={handleInputChange}
                                        className="w-full rounded-xl border border-surface-highlight bg-surface-dark px-4 py-3 text-base text-white placeholder:text-slate-600 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                        placeholder="Ex: Rock Progressivo"
                                        type="text"
                                    />
                                </div>
                            )}
                            {isWishlistItem && (
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-slate-300">Prioridade <span className="text-primary">*</span></label>
                                    <div className="relative">
                                        <select
                                            name="priority"
                                            required
                                            value={formData.priority}
                                            onChange={handleInputChange}
                                            className="w-full appearance-none rounded-xl border border-surface-highlight bg-surface-dark px-4 py-3 text-base text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                        >
                                            <option value="high">Alta Prioridade</option>
                                            <option value="medium">Média Prioridade</option>
                                            <option value="low">Baixa Prioridade</option>
                                        </select>
                                        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 size-5" />
                                    </div>
                                </div>
                            )}
                            {!isWishlistItem && (
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-slate-300">Condição da Mídia</label>
                                    <div className="relative">
                                        <select
                                            name="condition"
                                            value={formData.condition}
                                            onChange={handleInputChange}
                                            className="w-full appearance-none rounded-xl border border-surface-highlight bg-surface-dark px-4 py-3 text-base text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                        >
                                            <option value="" disabled>Selecione...</option>
                                            <option value="M">Mint (M) - Novo</option>
                                            <option value="NM">Near Mint (NM)</option>
                                            <option value="VG+">Very Good Plus (VG+)</option>
                                            <option value="VG">Very Good (VG)</option>
                                            <option value="G">Good (G)</option>
                                            <option value="P">Poor (P)</option>
                                        </select>
                                        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 size-5" />
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div className="lg:col-span-1 flex flex-col gap-2">
                                <label className="text-sm font-medium text-slate-300">Capa do Álbum</label>
                                <div className="group relative flex aspect-square w-full cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-surface-highlight bg-[#1c2126]/30 hover:border-primary hover:bg-primary/5 transition-all overflow-hidden">
                                    {previewUrl ? (
                                        <div className="relative w-full h-full">
                                            <img
                                                src={previewUrl}
                                                alt="Capa do Álbum"
                                                className="w-full h-full object-cover"
                                            />
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <div className="flex flex-col items-center gap-2">
                                                    <Camera className="size-8 text-white" />
                                                    <span className="text-white text-xs font-bold uppercase tracking-wider">Alterar Capa</span>
                                                </div>
                                            </div>
                                            <button
                                                onClick={handleRemoveImage}
                                                className="absolute top-2 right-2 size-8 bg-rose-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-rose-600 transition-colors z-20"
                                                title="Remover Imagem"
                                            >
                                                <X className="size-4" />
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center gap-2 text-center p-4">
                                            <div className="rounded-full bg-surface-highlight p-3 group-hover:bg-white group-hover:text-primary transition-colors text-slate-400">
                                                <CloudUpload className="size-6" />
                                            </div>
                                            <p className="text-xs font-medium text-slate-400 group-hover:text-primary">
                                                Clique para enviar<br />ou arraste a imagem
                                            </p>
                                        </div>
                                    )}
                                    <input
                                        accept="image/*"
                                        className="absolute inset-0 opacity-0 cursor-pointer"
                                        type="file"
                                        onChange={handleImageChange}
                                    />
                                </div>
                            </div>
                            {!isWishlistItem && (
                                <div className="lg:col-span-2 flex flex-col gap-2">
                                    <label className="text-sm font-medium text-slate-300">Notas Pessoais</label>
                                    <textarea
                                        name="notes"
                                        value={formData.notes}
                                        onChange={handleInputChange}
                                        className="w-full flex-1 min-h-[160px] resize-none rounded-xl border border-surface-highlight bg-surface-dark px-4 py-3 text-base text-white placeholder:text-slate-600 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                        placeholder="Ex: Edição limitada em vinil colorido, comprado em Londres..."
                                    ></textarea>
                                </div>
                            )}
                        </div>

                        <div className="mt-4 flex flex-col-reverse sm:flex-row items-center justify-end gap-4 pt-6 border-t border-surface-highlight">
                            <button
                                type="button"
                                onClick={() => navigate(isWishlistItem ? '/wishlist' : '/collection')}
                                className="w-full sm:w-auto rounded-xl px-6 py-3 text-sm font-bold text-slate-400 hover:text-white transition-colors"
                            >
                                Cancelar
                            </button>
                            <Button
                                type="submit"
                                variant="primary"
                                size="lg"
                                className="w-full sm:w-auto flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
                            >
                                <Check className="size-5" />
                                {isEditMode ? 'Salvar Alterações' : 'Adicionar à Coleção'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>

            <footer className="mt-12 py-8 text-center">
                <p className="text-xs text-slate-600">© 2024 VinilBlue. Todos os direitos reservados.</p>
            </footer>
        </div>
    );
}
