import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Disc3, Mail, Lock, Eye, EyeOff } from 'lucide-react';

export function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signIn, signInWithGoogle } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const { error } = await signIn(email, password);

        if (error) {
            setError('Email ou senha inválidos');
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
        <div className="flex min-h-screen w-full bg-background-dark">
            {/* Left Section: Visual */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900">
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-background-dark/90 via-background-dark/40 to-transparent" />
                <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAOWTlqrl2cuB2DjY1vc8CSJTceK1cbmw12kAKmyIhK0cvD3EDXo1upWh8vh3SU9WQRMuqxiiqfz9b_0Zpr2jQWxS7M6KKoxx56nsg0LogjEOkfxQ_ya8boKc5BS7zLLpKKJciQmMiDuEcXrYSMHDZnS74cTb3evm3pVEv02Nm3QAESb5hV7qjlxcJh3dLLGqUVzRW2uhK38jhoBP28r3DtAaMLotbnCF1ZgGs4Z45ZvLlh0dupZmvbQiWoj-2knIheApNf7fHEGU"
                    alt="Vinyl record"
                    className="absolute inset-0 w-full h-full object-cover opacity-80"
                />
                <div className="relative z-20 flex flex-col justify-end p-16 w-full">
                    <blockquote className="space-y-4">
                        <p className="text-2xl font-bold leading-relaxed text-white">
                            "A música é a linguagem universal da humanidade. Organize, explore e redescubra sua coleção com o VinilBlue."
                        </p>
                        <footer className="text-sm text-slate-400 font-medium">
                            — A Equipe VinilBlue
                        </footer>
                    </blockquote>
                </div>
            </div>

            {/* Right Section: Form */}
            <div className="flex w-full lg:w-1/2 flex-col justify-center items-center px-6 py-12 lg:px-20 relative">
                {/* Mobile Logo */}
                <div className="lg:hidden absolute top-6 left-6 flex items-center gap-2">
                    <Disc3 className="size-7 text-primary" />
                    <span className="text-xl font-bold">VinilBlue</span>
                </div>

                <div className="w-full max-w-[400px] flex flex-col gap-6">
                    {/* Desktop Logo */}
                    <div className="hidden lg:flex items-center gap-2 mb-4">
                        <Disc3 className="size-6 text-primary" />
                        <h2 className="text-lg font-bold">VinilBlue</h2>
                    </div>

                    <div className="flex flex-col gap-2">
                        <h1 className="text-3xl lg:text-4xl font-black leading-tight tracking-tight text-white">
                            Bem-vindo de volta
                        </h1>
                        <p className="text-slate-400 text-base">
                            Entre para gerenciar sua coleção de vinil.
                        </p>
                    </div>

                    {error && (
                        <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">
                        <Input
                            label="E-mail"
                            type="email"
                            placeholder="seu@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            icon={<Mail className="size-5" />}
                            required
                        />

                        <div className="flex flex-col gap-2">
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-medium text-slate-300">Senha</label>
                                <Link to="/recovery" className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
                                    Esqueceu a senha?
                                </Link>
                            </div>
                            <Input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="••••••••"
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

                        <Button type="submit" size="lg" className="mt-4" disabled={loading}>
                            {loading ? 'Entrando...' : 'Entrar'}
                        </Button>

                        {/* Divider */}
                        <div className="relative py-4">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-surface-highlight" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-background-dark px-2 text-slate-400">
                                    Ou continue com
                                </span>
                            </div>
                        </div>

                        {/* Social Buttons */}
                        <div className="grid grid-cols-2 gap-3">
                            <Button type="button" variant="secondary" onClick={handleGoogleSignIn}>
                                <svg className="size-5 mr-2" viewBox="0 0 24 24">
                                    <path fill="#4285F4" d="M23.766 12.2764C23.766 11.4607 23.6999 10.6406 23.5588 9.83807H12.24V14.4591H18.7217C18.4528 15.9494 17.5885 17.2678 16.323 18.1056V21.1039H20.19C22.4608 19.0139 23.766 15.9274 23.766 12.2764Z" />
                                    <path fill="#34A853" d="M12.2401 24.0008C15.4766 24.0008 18.2059 22.9382 20.1945 21.1039L16.3275 18.1055C15.2517 18.8375 13.8627 19.252 12.2445 19.252C9.11388 19.252 6.45946 17.1399 5.50705 14.3003H1.5166V17.3912C3.55371 21.4434 7.7029 24.0008 12.2401 24.0008Z" />
                                    <path fill="#FBBC05" d="M5.50253 14.3003C5.00236 12.8199 5.00236 11.1799 5.50253 9.69951V6.60861H1.51649C-0.18551 10.0056 -0.18551 13.9945 1.51649 17.3915L5.50253 14.3003Z" />
                                    <path fill="#EA4335" d="M12.2401 4.74966C13.9509 4.7232 15.6044 5.36697 16.8434 6.54867L20.2695 3.12262C18.1001 1.0855 15.2208 -0.034466 12.2401 0.000808666C7.7029 0.000808666 3.55371 2.55822 1.5166 6.60861L5.50264 9.69951C6.45064 6.86148 9.10947 4.74966 12.2401 4.74966Z" />
                                </svg>
                                Google
                            </Button>
                            <Button type="button" variant="secondary">
                                <svg className="size-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                                </svg>
                                Apple
                            </Button>
                        </div>
                    </form>

                    <p className="text-center text-sm text-slate-400">
                        Não tem uma conta?{' '}
                        <Link to="/register" className="font-semibold text-primary hover:text-blue-400 transition-all">
                            Cadastre-se grátis
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
