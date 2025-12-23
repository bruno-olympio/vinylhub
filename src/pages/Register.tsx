import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Disc3, Mail, Lock, Eye, EyeOff, User } from 'lucide-react';

export function Register() {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signUp, signInWithGoogle } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (password.length < 8) {
            setError('A senha deve ter pelo menos 8 caracteres');
            return;
        }

        setLoading(true);
        const { error } = await signUp(email, password, fullName);

        if (error) {
            setError(error.message || 'Erro ao criar conta');
            setLoading(false);
        } else {
            navigate('/collection');
        }
    };

    const handleGoogleSignIn = async () => {
        const { error } = await signInWithGoogle();
        if (error) {
            setError('Erro ao fazer login com Google');
        }
    };

    return (
        <div className="relative flex min-h-screen w-full flex-row bg-background-dark">
            {/* Left Side: Visual */}
            <div
                className="hidden lg:flex w-1/2 relative flex-col justify-between bg-cover bg-center overflow-hidden"
                style={{
                    backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAIXZzsm3iwwjn_Pn52PAAlbCWh7dsBgNziHm-MpuZtfJFPC1MinAG4hprdtO6lYzu_u8mINrKoyKeSnM3sdZEHWMDITRLM0WeozrQI72KH4Y8nQYWke-paktfiaVygH15n68itFnbRnOKIF5TmJbpnnQr8iF_8BZUR5vroPBgNbgyPv6CxX4DsajngZ724LgUgMOQTaJ0TAcQ1Kfm6K7RAw5Ia1x4PsJS1EZYzKLu1lMQYcajBM8iMjO0vfy65TSy3XeADTm4pvzE")`
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/80 to-transparent opacity-90" />
                <div className="relative z-10 p-12 h-full flex flex-col justify-between">
                    <div className="flex items-center gap-3">
                        <div className="size-10 flex items-center justify-center rounded-full bg-primary/20 text-primary backdrop-blur-md border border-primary/30">
                            <Disc3 className="size-6" />
                        </div>
                        <h2 className="text-white text-2xl font-bold tracking-tight">VinilBlue</h2>
                    </div>
                    <div className="max-w-lg">
                        <h1 className="text-4xl font-black leading-tight tracking-tight text-white mb-6">
                            A trilha sonora da sua vida, organizada.
                        </h1>
                        <p className="text-lg text-slate-300 font-medium leading-relaxed">
                            Junte-se a milhares de colecionadores. Catalogar, descobrir e compartilhar sua paixão por vinil nunca foi tão fácil.
                        </p>
                        <div className="mt-10 flex gap-4">
                            <div className="flex -space-x-4">
                                {[1, 2, 3].map((i) => (
                                    <div
                                        key={i}
                                        className="w-10 h-10 rounded-full border-2 border-background-dark bg-slate-700"
                                    />
                                ))}
                            </div>
                            <div className="flex flex-col justify-center">
                                <span className="text-sm font-bold text-white">+2.000 colecionadores</span>
                                <span className="text-xs text-slate-400">Entraram este mês</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side: Form */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 lg:p-24 overflow-y-auto relative">
                {/* Mobile Logo */}
                <div className="lg:hidden absolute top-6 left-6 flex items-center gap-2">
                    <Disc3 className="size-7 text-primary" />
                    <h2 className="text-lg font-bold">VinilBlue</h2>
                </div>

                <div className="w-full max-w-md flex flex-col gap-8">
                    <div className="flex flex-col gap-2 mt-10 lg:mt-0">
                        <h2 className="text-[32px] font-bold leading-tight tracking-tight text-white">Criar Conta</h2>
                        <p className="text-slate-400 text-base">Preencha seus dados abaixo para começar sua coleção.</p>
                    </div>

                    {error && (
                        <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        <Input
                            label="Nome Completo"
                            type="text"
                            placeholder="Seu nome"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            icon={<User className="size-5" />}
                            required
                        />

                        <Input
                            label="E-mail"
                            type="email"
                            placeholder="exemplo@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            icon={<Mail className="size-5" />}
                            required
                        />

                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-white">Senha</label>
                            <Input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Min. 8 caracteres"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                icon={<Lock className="size-5" />}
                                rightElement={
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="text-slate-400 hover:text-white transition-colors"
                                    >
                                        {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                                    </button>
                                }
                                required
                            />
                        </div>

                        <Button type="submit" size="lg" className="mt-2" disabled={loading}>
                            {loading ? 'Criando...' : 'Criar Conta Grátis'}
                        </Button>
                    </form>

                    {/* Divider */}
                    <div className="relative flex py-2 items-center">
                        <div className="flex-grow border-t border-surface-highlight" />
                        <span className="flex-shrink-0 mx-4 text-slate-400 text-sm">Ou continue com</span>
                        <div className="flex-grow border-t border-surface-highlight" />
                    </div>

                    {/* Social Login */}
                    <div className="grid grid-cols-2 gap-3">
                        <Button variant="secondary" size="lg" onClick={handleGoogleSignIn} className="gap-2">
                            <svg className="size-5" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M23.766 12.2764C23.766 11.4607 23.6999 10.6406 23.5588 9.83807H12.24V14.4591H18.7217C18.4528 15.9494 17.5885 17.2678 16.323 18.1056V21.1039H20.19C22.4608 19.0139 23.766 15.9274 23.766 12.2764Z" />
                                <path fill="#34A853" d="M12.2401 24.0008C15.4766 24.0008 18.2059 22.9382 20.1945 21.1039L16.3275 18.1055C15.2517 18.8375 13.8627 19.252 12.2445 19.252C9.11388 19.252 6.45946 17.1399 5.50705 14.3003H1.5166V17.3912C3.55371 21.4434 7.7029 24.0008 12.2401 24.0008Z" />
                                <path fill="#FBBC05" d="M5.50253 14.3003C5.00236 12.8199 5.00236 11.1799 5.50253 9.69951V6.60861H1.51649C-0.18551 10.0056 -0.18551 13.9945 1.51649 17.3915L5.50253 14.3003Z" />
                                <path fill="#EA4335" d="M12.2401 4.74966C13.9509 4.7232 15.6044 5.36697 16.8434 6.54867L20.2695 3.12262C18.1001 1.0855 15.2208 -0.034466 12.2401 0.000808666C7.7029 0.000808666 3.55371 2.55822 1.5166 6.60861L5.50264 9.69951C6.45064 6.86148 9.10947 4.74966 12.2401 4.74966Z" />
                            </svg>
                            Google
                        </Button>
                        <Button variant="secondary" size="lg" className="gap-2">
                            <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                            </svg>
                            Apple
                        </Button>
                    </div>

                    {/* Login Link */}
                    <div className="flex justify-center gap-1 text-sm">
                        <span className="text-slate-400">Já tem uma conta?</span>
                        <Link to="/login" className="font-bold text-primary hover:text-blue-400 transition-colors">
                            Fazer Login
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
