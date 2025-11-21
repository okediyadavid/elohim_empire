import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading, 
  className = '', 
  disabled,
  ...props 
}) => {
  const baseStyles = "px-6 py-3 rounded-none font-bold tracking-wider transition-all duration-300 flex items-center justify-center gap-2 uppercase text-sm disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-gold-500 text-black hover:bg-gold-400 shadow-[0_0_15px_rgba(234,179,8,0.3)]",
    secondary: "bg-dark-800 text-white hover:bg-dark-700 border border-dark-700",
    outline: "bg-transparent border-2 border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-black",
    danger: "bg-red-900/80 text-red-100 hover:bg-red-800 border border-red-800",
    ghost: "bg-transparent text-zinc-400 hover:text-white hover:bg-zinc-800",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : children}
    </button>
  );
};