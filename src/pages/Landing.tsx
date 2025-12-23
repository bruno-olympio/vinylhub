import { Link } from 'react-router-dom';
import { Disc3, QrCode, TrendingUp, Infinity, Star, Check, ArrowRight } from 'lucide-react';

export function Landing() {
    return (
        <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-dark text-white">
            {/* Header */}
            <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background-dark/80 backdrop-blur-xl">
                <div className="flex h-20 items-center justify-between px-6 lg:px-10 max-w-[1280px] mx-auto w-full">
                    <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary border border-primary/20">
                            <Disc3 className="size-5" />
                        </div>
                        <h2 className="text-xl font-bold tracking-tight">VinilBlue</h2>
                    </div>
                    <nav className="hidden md:flex items-center gap-8">
                        <a className="text-sm font-medium text-slate-400 hover:text-white transition-all" href="#scanner">Scanner Pro</a>
                        <a className="text-sm font-medium text-slate-400 hover:text-white transition-all" href="#value">Valorização</a>
                        <a className="text-sm font-medium text-slate-400 hover:text-white transition-all" href="#unlimited">Ilimitado</a>
                    </nav>
                    <div className="flex items-center gap-6">
                        <Link to="/login" className="hidden sm:flex text-sm font-medium text-slate-300 hover:text-white transition-colors">
                            Entrar
                        </Link>
                        <Link
                            to="/register"
                            className="group flex h-10 items-center justify-center rounded-full bg-white text-slate-900 px-6 text-sm font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
                        >
                            <span className="mr-2">Descobrir o Pro</span>
                            <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative overflow-hidden py-24 lg:py-40">
                <div className="absolute inset-0 z-0 pointer-events-none">
                    <div className="absolute -top-[20%] right-[10%] h-[800px] w-[800px] rounded-full bg-primary/20 blur-[120px]" />
                    <div className="absolute top-[40%] -left-[10%] h-[600px] w-[600px] rounded-full bg-purple-900/20 blur-[100px]" />
                </div>
                <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-10 text-center">
                    <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary mb-8">
                        <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                        Jornada Pro
                    </div>
                    <h1 className="mx-auto max-w-4xl text-5xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl mb-8">
                        Sua coleção é sua biografia.{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
                            Conte-a com maestria.
                        </span>
                    </h1>
                    <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-300 font-light mb-12">
                        A Jornada Pro desbloqueia o potencial máximo do VinilBlue. Ferramentas de elite, dados de mercado precisos e organização ilimitada para quem vive a música em sua forma mais pura e tangível.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <a
                            href="#pricing"
                            className="flex h-14 min-w-[200px] items-center justify-center rounded-full bg-primary px-8 text-base font-bold shadow-xl shadow-primary/25 hover:bg-primary-dark transition-all hover:scale-[1.02]"
                        >
                            Explorar Benefícios
                        </a>
                        <div className="flex items-center gap-2 text-sm text-slate-400 px-4">
                            <Check className="size-5 text-primary" />
                            Satisfação garantida ou reembolso em 7 dias
                        </div>
                    </div>
                </div>
            </section>

            {/* Scanner Section */}
            <section id="scanner" className="py-24 lg:py-32 relative overflow-hidden bg-[#0f1522]">
                <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
                    <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                        <div className="flex-1 space-y-8">
                            <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-blue-500/10 text-blue-500">
                                <QrCode className="size-7" />
                            </div>
                            <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl leading-tight">
                                O ritual da descoberta,<br />
                                <span className="text-primary">simplificado.</span>
                            </h2>
                            <p className="text-lg text-slate-400 leading-relaxed font-light">
                                Adicionar um novo tesouro à estante não deve ser trabalhoso. Com o <strong className="text-white">Scanner Pro</strong>, a câmera do seu dispositivo se torna um portal de dados. Reconhecimento instantâneo de códigos de barras, importação automática de selo, ano e prensagem.
                            </p>
                            <ul className="space-y-4 pt-4">
                                <li className="flex items-start gap-3 text-slate-300">
                                    <Check className="size-5 text-primary mt-1" />
                                    <span>Identificação precisa de edições raras e importadas.</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-300">
                                    <Check className="size-5 text-primary mt-1" />
                                    <span>Preenchimento automático de capa em alta resolução.</span>
                                </li>
                            </ul>
                        </div>
                        <div className="flex-1 w-full max-w-md lg:max-w-xl">
                            <div className="relative bg-surface-dark rounded-[2rem] border border-white/10 shadow-2xl p-8 overflow-hidden">
                                <div className="relative aspect-[3/4] bg-black rounded-xl overflow-hidden flex items-center justify-center">
                                    <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-900" />
                                    <div className="absolute inset-0 border-2 border-white/10 rounded-xl m-4 z-10">
                                        <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-lg" />
                                        <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-lg" />
                                        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-lg" />
                                        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-lg" />
                                    </div>
                                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-surface-dark/90 backdrop-blur-md border border-white/10 px-4 py-3 rounded-lg shadow-xl flex items-center gap-3 z-20">
                                        <Disc3 className="size-10 text-primary" />
                                        <div>
                                            <div className="text-xs text-primary font-bold uppercase tracking-wider">Identificado</div>
                                            <div className="text-sm font-bold text-white">Dark Side of the Moon</div>
                                        </div>
                                        <Check className="size-5 text-green-500 ml-2" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Value Section */}
            <section id="value" className="py-24 lg:py-32 relative overflow-hidden bg-background-dark">
                <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
                    <div className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-24">
                        <div className="flex-1 space-y-8">
                            <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-purple-500/10 text-purple-500">
                                <TrendingUp className="size-7" />
                            </div>
                            <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl leading-tight">
                                Seu legado,<br />
                                <span className="text-purple-500">quantificado.</span>
                            </h2>
                            <p className="text-lg text-slate-400 leading-relaxed font-light">
                                Você conhece o valor sentimental. Nós revelamos o valor de mercado. O VinilBlue Pro monitora o valor da sua coleção em tempo real, cruzando dados globais.
                            </p>
                        </div>
                        <div className="flex-1 w-full max-w-md lg:max-w-xl">
                            <div className="relative bg-surface-dark rounded-[2rem] border border-white/10 shadow-2xl p-8">
                                <div className="flex items-center justify-between mb-8">
                                    <div>
                                        <p className="text-sm text-slate-400">Valor Estimado da Coleção</p>
                                        <h3 className="text-3xl font-bold text-white mt-1">R$ 14.850,00</h3>
                                    </div>
                                    <div className="px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-sm font-medium flex items-center gap-1">
                                        <TrendingUp className="size-4" />
                                        +12.5%
                                    </div>
                                </div>
                                <div className="h-48 flex items-end justify-between gap-2">
                                    {[40, 55, 45, 65, 80, 95].map((height, i) => (
                                        <div
                                            key={i}
                                            className={`w-full rounded-t-sm ${i === 5 ? 'bg-gradient-to-t from-purple-600 to-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.4)]' : 'bg-slate-800 hover:bg-purple-500/50'} transition-colors`}
                                            style={{ height: `${height}%` }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Unlimited Section */}
            <section id="unlimited" className="py-24 lg:py-32 relative overflow-hidden bg-[#0f1522]">
                <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
                    <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                        <div className="flex-1 space-y-8">
                            <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500">
                                <Infinity className="size-7" />
                            </div>
                            <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl leading-tight">
                                Sua discoteca,<br />
                                <span className="text-amber-500">sem fronteiras.</span>
                            </h2>
                            <p className="text-lg text-slate-400 leading-relaxed font-light">
                                Coleções verdadeiras não param de crescer. O VinilBlue Pro elimina todas as barreiras. Catalogação ilimitada, campos personalizados para anotações de audição, estado de conservação (Grading) detalhado e localização na estante.
                            </p>
                        </div>
                        <div className="flex-1 w-full max-w-md lg:max-w-xl">
                            <div className="relative bg-surface-dark rounded-[2rem] border border-white/10 shadow-2xl overflow-hidden h-[400px]">
                                <div className="h-14 border-b border-white/10 bg-slate-900/50 flex items-center px-6 justify-between">
                                    <div className="flex gap-2">
                                        <div className="h-3 w-3 rounded-full bg-red-500/20" />
                                        <div className="h-3 w-3 rounded-full bg-amber-500/20" />
                                        <div className="h-3 w-3 rounded-full bg-green-500/20" />
                                    </div>
                                </div>
                                <div className="p-6 grid grid-cols-3 gap-4 overflow-hidden relative flex-1">
                                    {[...Array(9)].map((_, i) => (
                                        <div key={i} className="aspect-square bg-slate-800 rounded-lg border border-white/5" />
                                    ))}
                                </div>
                                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-amber-500 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg z-20">
                                    1.204 Álbuns Catalogados
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="py-24 relative bg-background-dark border-t border-white/5">
                <div className="mx-auto max-w-[1280px] px-6 lg:px-10 text-center">
                    <h2 className="text-3xl font-bold sm:text-4xl mb-6">Valorize sua paixão.</h2>
                    <p className="text-lg text-slate-400 font-light max-w-2xl mx-auto mb-16">
                        Pelo preço de um cafezinho, você garante a preservação digital do seu acervo mais precioso.
                    </p>
                    <div className="relative mx-auto max-w-4xl bg-surface-dark border border-white/10 rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
                        {/* Free Plan */}
                        <div className="flex-1 p-8 md:p-12 flex flex-col justify-center border-b md:border-b-0 md:border-r border-white/5">
                            <h3 className="text-xl font-bold mb-2">Discovery</h3>
                            <p className="text-slate-500 text-sm mb-6">Para iniciantes</p>
                            <ul className="space-y-3 text-left max-w-xs mx-auto mb-8">
                                <li className="flex items-center gap-2 text-sm text-slate-400">
                                    <Check className="size-4 text-slate-400" />
                                    Até 50 álbuns
                                </li>
                                <li className="flex items-center gap-2 text-sm text-slate-400">
                                    <Check className="size-4 text-slate-400" />
                                    Scanner básico
                                </li>
                            </ul>
                            <Link
                                to="/register"
                                className="w-full py-3 rounded-xl border border-white/10 text-white font-medium text-sm hover:bg-white/5 transition-colors text-center"
                            >
                                Começar Grátis
                            </Link>
                        </div>
                        {/* Pro Plan */}
                        <div className="flex-1 p-8 md:p-12 bg-white/5 relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                                Recomendado
                            </div>
                            <h3 className="text-2xl font-bold mb-2 flex items-center justify-center gap-2">
                                <span className="text-primary">Jornada Pro</span>
                                <Star className="size-5 text-amber-500 fill-amber-500" />
                            </h3>
                            <div className="flex items-baseline justify-center gap-1 mb-6">
                                <span className="text-4xl font-bold">R$ 14,90</span>
                                <span className="text-slate-500 text-sm">/mês</span>
                            </div>
                            <ul className="space-y-3 text-left max-w-xs mx-auto mb-8">
                                <li className="flex items-center gap-2 text-sm text-white font-medium">
                                    <Check className="size-4 text-primary" />
                                    Coleção Ilimitada
                                </li>
                                <li className="flex items-center gap-2 text-sm text-white font-medium">
                                    <Check className="size-4 text-primary" />
                                    Valuation em tempo real
                                </li>
                                <li className="flex items-center gap-2 text-sm text-white font-medium">
                                    <Check className="size-4 text-primary" />
                                    Exportação e Backups
                                </li>
                            </ul>
                            <Link
                                to="/subscribe"
                                className="w-full py-4 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-sm shadow-lg shadow-primary/20 transition-all block text-center"
                            >
                                Assinar Jornada Pro
                            </Link>
                        </div>
                    </div>
                    <p className="mt-6 text-xs text-slate-500">Cancele quando quiser. Pagamento seguro via Stripe.</p>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-black py-16 border-t border-white/5">
                <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-2">
                            <Disc3 className="size-5 text-primary" />
                            <span className="font-bold">VinilBlue</span>
                        </div>
                        <div className="text-xs text-slate-500">
                            © 2024 VinilBlue. Todos os direitos reservados.
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
