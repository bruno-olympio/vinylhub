import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Disc3, Mail, KeyRound, CheckCircle } from 'lucide-react';

export function Recovery() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const { resetPassword } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const { error } = await resetPassword(email);

        if (error) {
            setError('Erro ao enviar email de recuperação');
            setLoading(false);
        } else {
            setSuccess(true);
            setLoading(false);
        }
    };

    return (
        <div className="bg-background-dark text-white min-h-screen flex flex-col relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-primary/10 blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-[80px]" />
            </div>

            {/* Header */}
            <header className="relative z-10 flex items-center justify-between border-b border-surface-highlight px-6 py-3 lg:px-10 bg-background-dark/80 backdrop-blur-md">
                <Link to="/" className="flex items-center gap-4 hover:opacity-80 transition-opacity">
                    <Disc3 className="size-8 text-primary" />
                    <h2 className="text-lg font-bold tracking-tight">VinilBlue</h2>
                </Link>
                <div className="flex gap-3">
                    <Link to="/login">
                        <Button variant="outline" size="sm">Entrar</Button>
                    </Link>
                    <Link to="/register" className="hidden sm:block">
                        <Button size="sm">Criar conta</Button>
                    </Link>
                </div>
            </header>

            {/* Main Content */}
            <main className="relative z-10 flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
                <div className="w-full max-w-[480px] flex flex-col bg-surface-dark rounded-xl border border-surface-highlight shadow-xl overflow-hidden">
                    {/* Header Section */}
                    <div className="p-8 pb-4">
                        <div className="flex flex-col gap-2 text-center items-center">
                            <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary">
                                <KeyRound className="size-6" />
                            </div>
                            <h1 className="tracking-tight text-2xl font-bold leading-tight">
                                Recuperar Senha
                            </h1>
                            <p className="text-text-secondary text-base leading-relaxed max-w-[360px]">
                                Informe o e-mail associado à sua conta e enviaremos um link para você redefinir sua senha.
                            </p>
                        </div>
                    </div>

                    {/* Form Section */}
                    {success ? (
                        <div className="px-8 py-8 text-center">
                            <div className="size-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                                <CheckCircle className="size-8 text-green-500" />
                            </div>
                            <h2 className="text-xl font-bold mb-2">Email Enviado!</h2>
                            <p className="text-text-secondary text-sm mb-6">
                                Verifique sua caixa de entrada e siga as instruções para redefinir sua senha.
                            </p>
                            <Link to="/login">
                                <Button variant="secondary" className="w-full">Voltar para Login</Button>
                            </Link>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="flex flex-col px-8 py-4 gap-5">
                            {error && (
                                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                                    {error}
                                </div>
                            )}

                            <Input
                                label="E-mail"
                                type="email"
                                placeholder="exemplo@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                icon={<Mail className="size-5" />}
                                required
                            />

                            <Button type="submit" size="lg" disabled={loading}>
                                {loading ? 'Enviando...' : 'Enviar Link de Recuperação'}
                            </Button>
                        </form>
                    )}

                    {/* Footer */}
                    <div className="px-8 pb-8 pt-2">
                        <div className="w-full h-px bg-surface-highlight mb-6" />
                        <p className="text-text-secondary text-sm text-center">
                            Lembrou a senha?{' '}
                            <Link to="/login" className="text-primary hover:text-primary/80 font-medium transition-colors">
                                Entrar
                            </Link>
                        </p>
                        <p className="text-slate-600 text-xs text-center mt-4">
                            Precisa de ajuda?{' '}
                            <a href="#" className="hover:text-slate-500 underline">Fale com o suporte</a>
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}
