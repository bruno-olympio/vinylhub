import { Edit, Eye, Heart, Trash2 } from 'lucide-react';

interface AlbumCardProps {
    title: string;
    artist: string;
    year?: number | null;
    genre?: string;
    coverUrl?: string | null;
    condition?: string;
    isRare?: boolean;
    isFavorite?: boolean;
    onEdit?: () => void;
    onDelete?: () => void;
    onToggleFavorite?: () => void;
    username?: string;
    userAvatar?: string;
    showUser?: boolean;
}

export function AlbumCard({
    title,
    artist,
    year,
    genre,
    coverUrl,
    condition,
    isRare,
    isFavorite,
    onEdit,
    onDelete,
    onToggleFavorite,
    username,
    userAvatar,
    showUser = false,
}: AlbumCardProps) {
    const defaultCover = 'https://via.placeholder.com/300?text=No+Cover';

    return (
        <div className="group flex flex-col gap-3">
            {/* Cover Image */}
            <div className="aspect-square rounded-lg overflow-hidden relative shadow-lg bg-surface-highlight">
                <div
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-300"
                    style={{ backgroundImage: `url("${coverUrl || defaultCover}")` }}
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3">
                    <div className="flex gap-2">
                        {onEdit && (
                            <button
                                onClick={(e) => { e.stopPropagation(); onEdit(); }}
                                className="size-10 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-black transition-all transform hover:scale-110"
                                title="Editar"
                            >
                                <Edit className="size-5" />
                            </button>
                        )}
                    </div>
                    <div className="flex gap-2">
                        {onToggleFavorite && (
                            <button
                                onClick={(e) => { e.stopPropagation(); onToggleFavorite(); }}
                                className={`size-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center transition-all transform hover:scale-110 ${isFavorite ? 'text-rose-500 bg-white' : 'text-white hover:bg-white hover:text-rose-500'
                                    }`}
                                title={isFavorite ? 'Remover dos favoritos' : 'Favoritar'}
                            >
                                <Heart className={`size-5 ${isFavorite ? 'fill-current' : ''}`} />
                            </button>
                        )}
                        {onDelete && (
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onDelete();
                                }}
                                className="size-10 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all transform hover:scale-110"
                                title="Excluir"
                            >
                                <Trash2 className="size-5" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Condition Badge */}
                {condition && !isRare && (
                    <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded border border-white/10 pointer-events-none">
                        {condition}
                    </div>
                )}

                {/* Rare Badge */}
                {isRare && (
                    <div className="absolute top-2 right-2 bg-amber-500/90 text-black text-[10px] font-bold px-2 py-0.5 rounded pointer-events-none">
                        Raro
                    </div>
                )}

                {/* Favorite Static Badge (Always visible if favorite) */}
                {isFavorite && (
                    <div className="absolute top-2 left-2 size-6 rounded-full bg-white/90 shadow-sm flex items-center justify-center text-rose-500 transition-opacity group-hover:opacity-0 pointer-events-none">
                        <Heart className="size-3.5 fill-current" />
                    </div>
                )}

                {/* Year Badge (Offset if favorite badge exists) */}
                {year && (
                    <div className={`absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded border border-white/10 pointer-events-none transition-opacity group-hover:opacity-0`}>
                        {year}
                    </div>
                )}
            </div>

            {/* Info */}
            <div className="flex flex-col">
                <h4 className="text-white font-bold leading-tight truncate group-hover:text-primary transition-colors">
                    {title}
                </h4>
                <p className="text-slate-400 text-sm truncate">
                    {artist}{year ? ` • ${year}` : ''}
                </p>
                {genre && (
                    <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-slate-500 border border-slate-700 px-1.5 rounded">
                            {genre}
                        </span>
                    </div>
                )}
            </div>

            {/* User Info (for catalog view) */}
            {showUser && username && (
                <div className="mt-auto pt-2 border-t border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        {userAvatar && (
                            <div
                                className="size-6 rounded-full bg-cover"
                                style={{ backgroundImage: `url("${userAvatar}")` }}
                            />
                        )}
                        <span className="text-xs text-text-secondary">@{username}</span>
                    </div>
                </div>
            )}
        </div>
    );
}
