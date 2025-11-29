import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'icon';
  active?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  className = '', 
  variant = 'primary', 
  active = false,
  ...props 
}) => {
  const baseStyles = "transition-all duration-200 flex items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-primary/50";
  
  const variants = {
    primary: "bg-primary hover:bg-violet-600 text-white p-4 shadow-lg shadow-violet-900/20",
    secondary: "bg-surface hover:bg-slate-700 text-slate-200 p-2",
    ghost: "bg-transparent hover:bg-white/10 text-slate-300 hover:text-white p-2",
    icon: `p-2 ${active ? 'text-primary' : 'text-slate-400 hover:text-white'} hover:bg-white/5`
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;