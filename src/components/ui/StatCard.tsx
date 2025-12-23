import { ReactNode } from 'react';
import { Lock } from 'lucide-react';

interface StatCardProps {
    title: string;
    value: string | number;
    subtitle?: string;
    icon?: ReactNode;
    trend?: {
        value: string;
        positive: boolean;
    };
    isLocked?: boolean;
    onUnlock?: () => void;
}

export function StatCard({
    title,
    value,
    subtitle,
    icon,
    trend,
    isLocked,
    onUnlock,
}: StatCardProps) {
    return (
        <div className="bg-surface-dark border border-surface-highlight rounded-xl p-6 relative overflow-hidden group">
            {isLocked && (
                <div className="absolute inset-0 bg-surface-dark/60 backdrop-blur-sm z-10 flex flex-col items-center justify-center text-center p-4">
                    <div className="bg-surface-highlight/80 p-3 rounded-full mb-3 shadow-lg ring-1 ring-white/10">
                        <Lock className="size-5 text-primary" />
                    </div>
                    <h3 className="text-white font-bold text-sm mb-1">Recurso Pro</h3>
                    <p className="text-xs text-slate-400 mb-3">Assine para desbloquear</p>
                    {onUnlock && (
                        <button
                            onClick={onUnlock}
                            className="text-xs font-semibold text-primary hover:text-white transition-colors uppercase tracking-wider"
                        >
                            Ver planos
                        </button>
                    )}
                </div>
            )}

            <div className={isLocked ? 'opacity-20 pointer-events-none filter blur-sm' : ''}>
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
                        <div className="flex items-baseline gap-2 mb-2">
                            <h3 className="text-3xl font-bold text-white tracking-tight">{value}</h3>
                            {trend && (
                                <span className={`text-xs font-medium px-1.5 py-0.5 rounded flex items-center ${trend.positive
                                        ? 'text-emerald-500 bg-emerald-500/10'
                                        : 'text-red-500 bg-red-500/10'
                                    }`}>
                                    {trend.positive ? '↑' : '↓'} {trend.value}
                                </span>
                            )}
                        </div>
                        {subtitle && (
                            <p className="text-xs text-slate-500">{subtitle}</p>
                        )}
                    </div>
                    {icon && (
                        <div className="size-10 rounded-full bg-surface-highlight flex items-center justify-center text-slate-300">
                            {icon}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
