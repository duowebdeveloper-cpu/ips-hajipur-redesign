import { type ButtonHTMLAttributes, type ReactNode, useState } from 'react';

type Ripple = { id: number; x: number; y: number; size: number };

type RippleButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: 'navy' | 'gold' | 'outline';
};

const variants: Record<string, string> = {
  navy: 'btn-navy',
  gold: 'btn-gold',
  outline: 'btn-outline',
};

/* Button with a subtle material-style ripple on click. */
export default function RippleButton({ children, variant = 'navy', className = '', onClick, ...rest }: RippleButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple: Ripple = {
      id: Date.now(),
      x: e.clientX - rect.left - size / 2,
      y: e.clientY - rect.top - size / 2,
      size,
    };
    setRipples((r) => [...r, ripple]);
    setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== ripple.id)), 600);
    onClick?.(e);
  };

  return (
    <button onClick={handleClick} className={`${variants[variant]} ${className}`} {...rest}>
      {ripples.map((r) => (
        <span key={r.id} className="ripple-span" style={{ left: r.x, top: r.y, width: r.size, height: r.size }} />
      ))}
      {children}
    </button>
  );
}
