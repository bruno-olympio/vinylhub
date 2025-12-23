import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Disc3, ArrowLeft, CreditCard, Calendar, Lock, User, ChevronDown, Star, Check, Shield } from 'lucide-react';

export function Subscribe() {
    const { profile } = useAuth();
    const [email, setEmail] = useState(profile?.email || '');

    return (
        <div className="bg-background-dark text-white min-h-screen flex flex-col relative">
            {/* Header */}
            <header className="flex items-center justify-between border-b border-surface-highlight px-6 py-4 lg:px-10 bg-background-dark z-10">
                <Link to="/" className="flex items-center gap-3">
                    <Disc3 className="size-7 text-primary" />
                    <h2 className="text-lg font-bold">VinilBlue</h2>
                </Link>
                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-highlight border border-surface-highlight">
                    <span className="size-2 rounded-full bg-slate-400" />
                    <span className="text-xs font-semibold text-slate-300 uppercase tracking-wide">Plano Free</span>
                </div>
            </header>

            {/* Main Content (Blurred Background) */}
            <main aria-hidden="true" className="flex-1 relative flex flex-col items-center pt-10 px-4 md:px-10 blur-[2px] opacity-40 select-none pointer-events-none">
                <div className="max-w-5xl w-full flex flex-col gap-8">
                    <div className="text-center space-y-3">
                        <h1 className="text-3xl md:text-5xl font-black tracking-tight">Leve sua coleção para o próximo nível</h1>
                        <p className="text-slate-400 text-lg max-w-2xl mx-auto">Gerencie, avalie e descubra raridades com as ferramentas profissionais do VinilBlue Pro.</p>
                    </div>
                </div>
            </main>

            {/* Modal */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

                <div className="relative w-full max-w-4xl bg-[#161b22] rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-[#30363d]">
                    {/* Left Side: Summary */}
                    <div className="w-full md:w-2/5 bg-[#0d1117] p-6 md:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#30363d]">
                        <div className="flex flex-col gap-6">
                            <Link to="/collection" className="flex items-center gap-1 text-slate-400 hover:text-primary transition-colors text-sm font-medium">
                                <ArrowLeft className="size-4" />
                                Voltar
                            </Link>

                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="size-8 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                                        <Star className="size-5" />
                                    </div>
                                    <span className="uppercase tracking-wider text-xs font-bold text-primary">Assinatura Pro</span>
                                </div>
                                <h2 className="text-2xl font-bold">VinilBlue Pro</h2>
                                <div className="mt-4 flex items-baseline gap-1">
                                    <span className="text-4xl font-black">R$ 19,90</span>
                                    <span className="text-slate-400 font-medium">/ mês</span>
                                </div>
                            </div>

                            <div className="space-y-3 py-4 border-t border-b border-[#30363d] border-dashed">
                                <div className="flex items-start gap-3">
                                    <Check className="size-5 text-primary mt-0.5" />
                                    <div>
                                        <p className="text-sm font-semibold text-slate-200">Catálogo Ilimitado</p>
                                        <p className="text-xs text-slate-400">Adicione quantos discos quiser à sua coleção.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="size-5 text-primary mt-0.5" />
                                    <div>
                                        <p className="text-sm font-semibold text-slate-200">Valuation em Tempo Real</p>
                                        <p className="text-xs text-slate-400">Saiba quanto vale sua coleção hoje.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 md:mt-0 text-xs text-slate-500 flex gap-2 items-center">
                            <Shield className="size-4" />
                            Garantia de 7 dias ou seu dinheiro de volta.
                        </div>
                    </div>

                    {/* Right Side: Payment Form */}
                    <div className="w-full md:w-3/5 p-6 md:p-8 bg-[#161b22]">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold">Dados de Pagamento</h3>
                            <div className="flex gap-1 opacity-70">
                                <div className="h-6 w-9 bg-slate-700 rounded flex items-center justify-center text-[8px] font-bold text-slate-400">VISA</div>
                                <div className="h-6 w-9 bg-slate-700 rounded flex items-center justify-center text-[8px] font-bold text-slate-400">MC</div>
                            </div>
                        </div>

                        <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
                            {/* Email */}
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Email</label>
                                <Input
                                    type="email"
                                    placeholder="Seu email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    icon={<span className="text-slate-400">@</span>}
                                />
                            </div>

                            {/* Card Info */}
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Informações do Cartão</label>
                                <div className="rounded-lg border border-[#30363d] bg-[#0d1117] overflow-hidden">
                                    <div className="relative border-b border-[#30363d]">
                                        <CreditCard className="absolute left-3 top-3 size-5 text-slate-400" />
                                        <input
                                            className="w-full bg-transparent border-none text-white px-4 py-3 pl-10 text-sm focus:ring-0 placeholder:text-slate-500 outline-none"
                                            placeholder="0000 0000 0000 0000"
                                            type="text"
                                        />
                                    </div>
                                    <div className="flex divide-x divide-[#30363d]">
                                        <div className="relative w-1/2">
                                            <Calendar className="absolute left-3 top-3 size-5 text-slate-400" />
                                            <input
                                                className="w-full bg-transparent border-none text-white px-4 py-3 pl-10 text-sm focus:ring-0 placeholder:text-slate-500 outline-none"
                                                placeholder="MM / AA"
                                                type="text"
                                            />
                                        </div>
                                        <div className="relative w-1/2">
                                            <Lock className="absolute left-3 top-3 size-5 text-slate-400" />
                                            <input
                                                className="w-full bg-transparent border-none text-white px-4 py-3 pl-10 text-sm focus:ring-0 placeholder:text-slate-500 outline-none"
                                                placeholder="CVC"
                                                type="text"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Name on Card */}
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Nome no Cartão</label>
                                <Input
                                    type="text"
                                    placeholder="Como impresso no cartão"
                                    icon={<User className="size-5" />}
                                />
                            </div>

                            {/* Country / ZIP */}
                            <div className="flex gap-4">
                                <div className="space-y-1.5 flex-1">
                                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">País</label>
                                    <div className="relative">
                                        <select className="w-full appearance-none rounded-lg bg-[#0d1117] border border-[#30363d] text-white px-4 py-3 text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none">
                                            <option>Brasil</option>
                                            <option>Portugal</option>
                                            <option>Estados Unidos</option>
                                        </select>
                                        <ChevronDown className="absolute right-3 top-3 size-5 text-slate-400 pointer-events-none" />
                                    </div>
                                </div>
                                <div className="space-y-1.5 w-1/3">
                                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">CEP</label>
                                    <input
                                        className="w-full rounded-lg bg-[#0d1117] border border-[#30363d] text-white px-4 py-3 text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                        placeholder="00000-000"
                                        type="text"
                                    />
                                </div>
                            </div>

                            {/* Submit */}
                            <Button type="submit" size="lg" className="mt-2 gap-2">
                                <Lock className="size-4" />
                                Pagar R$ 19,90
                            </Button>

                            {/* Footer Note */}
                            <div className="text-center mt-2 flex items-center justify-center gap-1.5 text-xs text-slate-500">
                                <Lock className="size-3" />
                                Pagamento processado de forma segura via Stripe
                            </div>
                        </form>
                    </div>

                    {/* Close Button */}
                    <Link to="/collection" className="absolute top-4 right-4 text-slate-400 hover:text-slate-200 transition-colors p-1 rounded-full hover:bg-white/5">
                        <span className="text-2xl">×</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
