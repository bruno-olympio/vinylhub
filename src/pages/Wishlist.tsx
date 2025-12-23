import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Share2, Bell, Plus, Search, Disc3, TrendingUp, Edit, Trash2 } from 'lucide-react';

const mockWishlistItems = [
    { id: 'w1', title: 'Abbey Road', artist: 'The Beatles', year: 1969, priority: 'high', coverUrl: 'https://via.placeholder.com/300?text=Abbey+Road' },
    { id: 'w2', title: 'Wish You Were Here', artist: 'Pink Floyd', year: 1975, priority: 'medium', coverUrl: 'https://via.placeholder.com/300?text=Wish+You+Were+Here' },
    { id: 'w3', title: 'Rumours', artist: 'Fleetwood Mac', year: 1977, priority: 'low', coverUrl: 'https://via.placeholder.com/300?text=Rumours' },
    { id: 'w4', title: 'OK Computer', artist: 'Radiohead', year: 1997, priority: 'high', coverUrl: 'https://via.placeholder.com/300?text=OK+Computer' },
];

export function Wishlist() {
    const navigate = useNavigate();
    const [items, setItems] = useState(mockWishlistItems);
    const [searchQuery, setSearchQuery] = useState('');
    const [itemToDelete, setItemToDelete] = useState<{ id: string, title: string } | null>(null);

    const handleEdit = (id: string) => {
        navigate(`/edit-item/${id}`);
    };

    const handleDeleteClick = (id: string, title: string) => {
        setItemToDelete({ id, title });
    };

    const confirmDelete = () => {
        if (itemToDelete) {
            setItems(prev => prev.filter(item => item.id !== itemToDelete.id));
            setItemToDelete(null);
        }
    };

    return (
        <div className="p-4 md:p-8">
            <div className="max-w-7xl mx-auto flex flex-col gap-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-2">Lista de Desejos</h2>
                        <p className="text-slate-400">Vinis que você está procurando para completar sua coleção.</p>
                    </div>
                    <div className="flex gap-3">
                        <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-surface-highlight hover:bg-slate-700 rounded-lg text-sm font-medium transition-all border border-slate-700">
                            <Share2 className="size-4" />
                            Compartilhar
                        </button>
                        <button className="hidden md:flex h-10 px-4 rounded-lg bg-surface-highlight border border-slate-700 hover:bg-slate-700 text-white font-medium text-sm items-center gap-2 transition-colors">
                            <Plus className="size-5" />
                            Adicionar Desejo
                        </button>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-surface-dark border border-surface-highlight rounded-xl p-5 flex items-center justify-between">
                        <div>
                            <p className="text-slate-400 text-sm font-medium mb-1">Itens na Lista</p>
                            <h3 className="text-3xl font-bold tracking-tight">{items.length}</h3>
                        </div>
                        <div className="size-10 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-500">
                            <Heart className="size-5" />
                        </div>
                    </div>
                </div>

                {/* Search */}
                <div className="relative w-full max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-slate-400" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-surface-highlight border-none rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-400 focus:ring-2 focus:ring-primary focus:bg-surface-dark transition-all outline-none"
                        placeholder="Buscar na wishlist..."
                    />
                </div>

                {/* Wishlist Items */}
                {items.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <div className="size-20 rounded-full bg-surface-highlight flex items-center justify-center mb-6">
                            <Disc3 className="size-10 text-slate-500" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Sua lista está vazia</h3>
                        <p className="text-slate-400 max-w-md mb-6">
                            Comece a adicionar vinis que você deseja encontrar. Vamos ajudá-lo a monitorar preços e disponibilidade.
                        </p>
                        <button className="px-6 py-3 bg-primary hover:bg-primary-dark text-white font-bold rounded-lg transition-colors">
                            Adicionar primeiro desejo
                        </button>
                    </div>
                ) : (
                    <div className="flex flex-col gap-4">
                        {items.filter(item =>
                            item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.artist.toLowerCase().includes(searchQuery.toLowerCase())
                        ).map((item) => (
                            <div key={item.id} className="bg-surface-dark border border-surface-highlight rounded-xl p-4 flex items-center gap-4 hover:border-slate-600 transition-all group">
                                {/* Cover Image */}
                                <div className="size-20 rounded-lg overflow-hidden flex-shrink-0 bg-surface-highlight border border-white/5">
                                    <img
                                        src={item.coverUrl}
                                        alt={item.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300?text=No+Cover';
                                        }}
                                    />
                                </div>

                                {/* Album Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-4 mb-1">
                                        <h4 className="text-lg font-bold text-white truncate">{item.title}</h4>
                                        <span className={`w-fit text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${item.priority === 'high'
                                            ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                                            : item.priority === 'medium'
                                                ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                                                : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                                            }`}>
                                            Prioridade {item.priority === 'high' ? 'Alta' : item.priority === 'medium' ? 'Média' : 'Baixa'}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                                        <span className="truncate">{item.artist}</span>
                                        <span className="size-1 rounded-full bg-slate-600"></span>
                                        <span>{item.year}</span>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex flex-col md:flex-row items-end md:items-center gap-4">
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => handleEdit(item.id)}
                                            className="size-10 rounded-lg bg-surface-highlight hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-all border border-slate-700/50"
                                            title="Editar"
                                        >
                                            <Edit className="size-4" />
                                        </button>
                                        <button
                                            onClick={() => handleDeleteClick(item.id, item.title)}
                                            className="size-10 rounded-lg bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white flex items-center justify-center transition-all border border-rose-500/20"
                                            title="Excluir"
                                        >
                                            <Trash2 className="size-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Delete Confirmation Modal */}
                {itemToDelete && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
                        <div className="bg-surface-dark border border-surface-highlight rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
                            <div className="p-6 flex flex-col items-center text-center">
                                <div className="size-16 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-500 mb-4">
                                    <Trash2 className="size-8" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Remover da Lista?</h3>
                                <p className="text-slate-400 text-sm mb-6">
                                    Tem certeza que deseja remover "{itemToDelete.title}" da sua lista de desejos?
                                </p>
                                <div className="flex w-full gap-3">
                                    <button
                                        onClick={() => setItemToDelete(null)}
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
