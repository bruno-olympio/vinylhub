import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Search, Bell, Plus, Menu, Disc3 } from 'lucide-react';

interface HeaderProps {
    onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
    const { profile } = useAuth();

    return (
        <header className="flex items-center justify-between px-6 py-4 border-b border-surface-highlight bg-background-dark/80 backdrop-blur-md sticky top-0 z-20">
            {/* Mobile Menu Button */}
            <div className="flex items-center gap-4 md:hidden">
                <button onClick={onMenuClick} className="text-slate-400">
                    <Menu className="size-6" />
                </button>
                <Link to="/" className="flex items-center gap-2">
                    <Disc3 className="size-6 text-primary" />
                    <span className="text-white font-bold text-lg">VinilBlue</span>
                </Link>
            </div>



            {/* Actions */}
            <div className="flex items-center gap-3 ml-auto">
                <button className="size-10 rounded-full bg-surface-highlight text-slate-300 hover:text-white hover:bg-slate-700 flex items-center justify-center transition-colors relative">
                    <Bell className="size-5" />
                    <span className="absolute top-2.5 right-2.5 size-2 bg-red-500 rounded-full border border-background-dark" />
                </button>

                <Link to="/add-item" className="hidden md:flex h-10 px-4 rounded-lg bg-primary hover:bg-primary-dark text-white font-medium text-sm items-center gap-2 transition-colors">
                    <Plus className="size-5" />
                    Adicionar Vinil
                </Link>

                {/* Mobile Add Button */}
                <Link to="/add-item" className="md:hidden flex size-10 items-center justify-center bg-primary text-white rounded-full shadow-lg shadow-primary/30">
                    <Plus className="size-5" />
                </Link>

                {/* Profile Avatar */}
                <Link to="/profile" className="hidden md:block">
                    <div
                        className="size-9 rounded-full bg-cover bg-center ring-2 ring-transparent hover:ring-primary transition-all"
                        style={{ backgroundImage: `url("${profile?.avatar_url || ''}")` }}
                    />
                </Link>
            </div>
        </header>
    );
}
