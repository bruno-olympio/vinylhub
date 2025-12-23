import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { User, Mail, MapPin, Camera, Eye, LogOut, Bell, Star, Award, Music, Library } from 'lucide-react';

const tabs = ['Dados Pessoais', 'Conta', 'Notificações'];

const achievements = [
    { icon: Award, color: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20', label: 'Pioneiro' },
    { icon: Music, color: 'text-purple-500 bg-purple-500/10 border-purple-500/20', label: 'Jazz Lover' },
    { icon: Library, color: 'text-green-500 bg-green-500/10 border-green-500/20', label: '+100 Álbuns' },
];

export function Profile() {
    const { profile, signOut } = useAuth();
    const [activeTab, setActiveTab] = useState(0);
    const [formData, setFormData] = useState({
        fullName: profile?.full_name || '',
        username: profile?.username || '',
        email: profile?.email || '',
        location: profile?.location || '',
        bio: profile?.bio || '',
        publicProfile: true,
        showCollectionValue: true,
    });

    const handleChange = (field: string, value: string | boolean) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: Save to Supabase
        console.log('Saving profile:', formData);
    };

    return (
        <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
            {/* Breadcrumb & Title */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                    <nav className="flex text-sm text-gray-500 mb-2">
                        <a href="#" className="hover:text-primary transition-colors">Dashboard</a>
                        <span className="mx-2 text-gray-600">/</span>
                        <span className="text-white font-medium">Configurações de Perfil</span>
                    </nav>
                    <h1 className="text-3xl font-bold tracking-tight">Meu Perfil</h1>
                </div>
                <div className="flex gap-3">
                    <Button variant="secondary" className="gap-2">
                        <Eye className="size-4" />
                        Ver como Público
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Column - Profile Card */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-surface-dark rounded-2xl border border-surface-highlight shadow-sm overflow-hidden group">
                        {/* Cover Image */}
                        <div className="h-28 bg-gradient-to-r from-slate-800 to-slate-900 relative">
                            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                            <button className="absolute top-2 right-2 p-1.5 bg-black/30 text-white rounded-lg hover:bg-black/50 transition-colors backdrop-blur-sm">
                                <Camera className="size-4" />
                            </button>
                        </div>

                        <div className="px-6 pb-6 relative">
                            {/* Avatar */}
                            <div className="flex justify-between items-end -mt-10 mb-4">
                                <div className="relative">
                                    <div
                                        className="size-24 rounded-full border-4 border-surface-dark bg-gray-800 overflow-hidden shadow-lg bg-cover bg-center"
                                        style={{ backgroundImage: `url("${profile?.avatar_url || ''}")` }}
                                    />
                                    <button className="absolute bottom-0 right-0 p-1.5 bg-primary text-white rounded-full hover:bg-blue-600 transition-transform hover:scale-105 shadow-md ring-2 ring-surface-dark">
                                        <Camera className="size-4" />
                                    </button>
                                </div>
                            </div>

                            {/* Name & Username */}
                            <div className="mb-5">
                                <h2 className="text-xl font-bold flex items-center gap-2">
                                    {profile?.full_name || 'Usuário'}
                                    <Star className="size-5 text-primary fill-primary" />
                                </h2>
                                <p className="text-sm text-gray-500 font-medium">@{profile?.username || 'user'}</p>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-2 py-4 border-t border-b border-surface-highlight">
                                <div className="text-center">
                                    <span className="block text-lg font-bold">428</span>
                                    <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">Vinis</span>
                                </div>
                                <div className="text-center">
                                    <span className="block text-lg font-bold">12</span>
                                    <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">Listas</span>
                                </div>
                                <div className="text-center">
                                    <span className="block text-lg font-bold">85</span>
                                    <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">Seguidores</span>
                                </div>
                            </div>

                            {/* Achievements */}
                            <div className="mt-5">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">Conquistas</h3>
                                    <a href="#" className="text-xs text-primary hover:underline font-medium">Ver todas</a>
                                </div>
                                <div className="flex gap-2">
                                    {achievements.map((achievement, i) => (
                                        <div key={i} className={`size-10 rounded-xl ${achievement.color} border flex items-center justify-center`}>
                                            <achievement.icon className="size-5" />
                                        </div>
                                    ))}
                                    <div className="size-10 rounded-xl bg-gray-800 border border-gray-700 flex items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-700 transition-colors">
                                        <span className="text-xs font-bold">+5</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Pro Upsell */}
                    {!profile?.is_pro && (
                        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 shadow-xl text-white">
                            <div className="absolute top-0 right-0 -mr-8 -mt-8 size-32 bg-white/10 rounded-full blur-2xl" />
                            <div className="relative p-6">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-white/20 rounded-xl backdrop-blur-md shadow-inner">
                                        <Star className="size-7" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg leading-tight">Assinar Pro</h3>
                                        <p className="text-blue-100 text-sm mt-1 font-medium">
                                            Desbloqueie estatísticas avançadas e modo escuro total.
                                        </p>
                                    </div>
                                </div>
                                <button className="mt-5 w-full py-3 px-4 bg-white text-blue-700 font-bold rounded-xl hover:bg-blue-50 transition-colors shadow-lg">
                                    Começar Agora
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Column - Form */}
                <div className="lg:col-span-8">
                    <div className="bg-surface-dark rounded-2xl border border-surface-highlight shadow-sm flex flex-col h-full">
                        {/* Tabs */}
                        <div className="border-b border-surface-highlight px-6 sm:px-8">
                            <nav className="flex gap-8">
                                {tabs.map((tab, i) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(i)}
                                        className={`py-5 text-sm font-semibold border-b-2 transition-colors ${activeTab === i
                                                ? 'text-primary border-primary'
                                                : 'text-gray-400 border-transparent hover:text-gray-200 hover:border-gray-300'
                                            }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                                <button
                                    onClick={signOut}
                                    className="py-5 text-sm font-medium text-red-400 hover:text-red-300 border-b-2 border-transparent ml-auto flex items-center gap-2"
                                >
                                    <LogOut className="size-4" />
                                    Sair
                                </button>
                            </nav>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-8 flex-1">
                            <div className="space-y-6">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-lg font-bold">Informações Básicas</h3>
                                        <p className="text-sm text-gray-500 mt-1">Essas informações serão exibidas publicamente no seu perfil.</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Input
                                        label="Nome Completo"
                                        value={formData.fullName}
                                        onChange={(e) => handleChange('fullName', e.target.value)}
                                        icon={<User className="size-5" />}
                                    />
                                    <Input
                                        label="Nome de Usuário"
                                        value={formData.username}
                                        onChange={(e) => handleChange('username', e.target.value)}
                                        icon={<span className="text-slate-400">@</span>}
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Input
                                        label="E-mail"
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => handleChange('email', e.target.value)}
                                        icon={<Mail className="size-5" />}
                                    />
                                    <Input
                                        label="Localização"
                                        value={formData.location}
                                        onChange={(e) => handleChange('location', e.target.value)}
                                        icon={<MapPin className="size-5" />}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <label className="text-sm font-medium">Biografia</label>
                                        <span className="text-xs text-gray-500">{formData.bio.length}/500</span>
                                    </div>
                                    <textarea
                                        className="w-full bg-background-dark border border-surface-highlight rounded-xl focus:ring-2 focus:ring-primary/50 focus:border-primary block p-3 transition-all resize-none placeholder-text-secondary text-sm"
                                        rows={4}
                                        value={formData.bio}
                                        onChange={(e) => handleChange('bio', e.target.value)}
                                        placeholder="Conte um pouco sobre sua coleção..."
                                        maxLength={500}
                                    />
                                </div>
                            </div>

                            <div className="h-px bg-surface-highlight" />

                            {/* Privacy Settings */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-bold">Privacidade & Preferências</h3>
                                <div className="space-y-3">
                                    <label className="flex items-start p-3 rounded-xl border border-surface-highlight hover:bg-surface-highlight/50 cursor-pointer transition-colors group">
                                        <input
                                            type="checkbox"
                                            checked={formData.publicProfile}
                                            onChange={(e) => handleChange('publicProfile', e.target.checked)}
                                            className="w-4 h-4 text-primary bg-background-dark border-gray-600 rounded focus:ring-primary mt-0.5"
                                        />
                                        <div className="ml-3">
                                            <span className="block font-medium group-hover:text-primary transition-colors">Perfil Público</span>
                                            <span className="block text-gray-500 text-xs mt-0.5">Permitir que outros usuários encontrem seu perfil na busca global.</span>
                                        </div>
                                    </label>
                                    <label className="flex items-start p-3 rounded-xl border border-surface-highlight hover:bg-surface-highlight/50 cursor-pointer transition-colors group">
                                        <input
                                            type="checkbox"
                                            checked={formData.showCollectionValue}
                                            onChange={(e) => handleChange('showCollectionValue', e.target.checked)}
                                            className="w-4 h-4 text-primary bg-background-dark border-gray-600 rounded focus:ring-primary mt-0.5"
                                        />
                                        <div className="ml-3">
                                            <span className="block font-medium group-hover:text-primary transition-colors">Exibir valor da coleção</span>
                                            <span className="block text-gray-500 text-xs mt-0.5">Mostrar o valor estimado total da sua coleção para visitantes.</span>
                                        </div>
                                    </label>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center justify-end gap-3 pt-6 border-t border-surface-highlight">
                                <Button type="button" variant="ghost">Cancelar</Button>
                                <Button type="submit">Salvar Alterações</Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
