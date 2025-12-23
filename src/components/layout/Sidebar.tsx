import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
    Disc3,
    LayoutDashboard,
    Library,
    Heart,
    Tag,
    Settings,
    LogOut,
} from 'lucide-react';

const navItems = [
    { icon: Library, label: 'Minha Coleção', href: '/collection' },
    { icon: Heart, label: 'Desejados', href: '/wishlist' },
];

const lists = [
    { color: 'bg-purple-500', label: 'Favoritos dos anos 80' },
    { color: 'bg-green-500', label: 'Jazz Essentials' },
];

export function Sidebar() {
    const location = useLocation();
    const { profile, signOut } = useAuth();

    return (
        <aside className="hidden md:flex flex-col w-72 h-full bg-surface-dark border-r border-surface-highlight flex-shrink-0">
            {/* Logo */}
            <div className="p-6 flex items-center gap-3">
                <div className="size-10 rounded-full bg-gradient-to-br from-primary to-blue-400 flex items-center justify-center text-white shadow-lg shadow-primary/20">
                    <Disc3 className="size-6" />
                </div>
                <div className="flex flex-col">
                    <h1 className="text-white text-lg font-bold leading-tight">VinilBlue</h1>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full w-fit ${profile?.is_pro
                        ? 'text-primary bg-primary/10'
                        : 'text-slate-400 bg-slate-700/50'
                        }`}>
                        {profile?.is_pro ? 'PRO' : 'FREE'}
                    </span>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto px-4 py-2 space-y-1">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            to={item.href}
                            className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors group ${isActive
                                ? 'bg-primary/10 text-primary border border-primary/20'
                                : 'text-slate-400 hover:text-white hover:bg-surface-highlight'
                                }`}
                        >
                            <item.icon className={`size-5 ${isActive ? '' : 'group-hover:text-primary'} transition-colors`} />
                            <span className="text-sm font-medium">{item.label}</span>
                        </Link>
                    );
                })}

                {/* Lists Section */}
                <div className="pt-4 pb-2">
                    <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Listas
                    </p>
                </div>
                {lists.map((list) => (
                    <a
                        key={list.label}
                        href="#"
                        className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-surface-highlight transition-colors"
                    >
                        <div className={`size-2 rounded-full ${list.color}`} />
                        <span className="text-sm font-medium">{list.label}</span>
                    </a>
                ))}
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-surface-highlight">
                <Link
                    to="/profile"
                    className="flex items-center gap-3 px-3 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-surface-highlight transition-colors"
                >
                    <Settings className="size-5" />
                    <span className="text-sm font-medium">Configurações</span>
                </Link>

                <button
                    onClick={signOut}
                    className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-slate-400 hover:text-red-400 hover:bg-surface-highlight transition-colors"
                >
                    <LogOut className="size-5" />
                    <span className="text-sm font-medium">Sair</span>
                </button>

                {/* User Info */}
                <div className="mt-4 flex items-center gap-3 px-3">
                    <div
                        className="bg-center bg-cover rounded-full size-10 ring-2 ring-surface-highlight"
                        style={{ backgroundImage: `url("${profile?.avatar_url || ''}")` }}
                    />
                    <div className="flex flex-col overflow-hidden">
                        <span className="text-sm font-medium text-white truncate">
                            {profile?.full_name || 'Usuário'}
                        </span>
                        <span className="text-xs text-slate-400 truncate">
                            {profile?.email}
                        </span>
                    </div>
                </div>
            </div>
        </aside>
    );
}
