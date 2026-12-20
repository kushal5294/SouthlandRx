interface ButtonProps {
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}

export const Button = ({ onClick, children, className = "" }: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-3 rounded-full outline-none cursor-pointer
                 relative overflow-hidden border border-transparent bg-[#175a81] text-white shadow-[0_8px_20px_rgba(91,72,48,0.12)] ${className}`}
    >
      {children}
    </button>
  );
};
