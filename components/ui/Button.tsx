import React from "react";
import { ImSpinner8 } from "react-icons/im";

//usage
 {/* Variants 
      <Button variant="primary">Buy Ticket</Button>
      <Button variant="secondary">View Events</Button>
      <Button variant="outline">Learn More</Button>
      <Button variant="danger">Cancel Order</Button>
*/}
      {/* Icons 
      <Button variant="primary" iconLeft={<MdConfirmationNumber />}>
        Get Tickets
      </Button>
      <Button variant="primary" iconRight={<MdArrowForward />}>
        Continue
      </Button>
*/}
      {/* States 
      <Button variant="primary" loading>Processing...</Button>
      <Button variant="primary" disabled>Unavailable</Button>
        */}
      {/* Sizes 
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
*/}
      {/* Full width — wrap in a div so it doesn't stretch the flex row 
      <div className="w-full">
        <Button variant="primary" fullWidth>Checkout</Button>
      </div>
*/}





type ButtonVariant = "primary" | "secondary" | "outline" | "danger";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean; 
  fullWidth?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  children: React.ReactNode;

}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#008080] text-white border border-[#008080] hover:bg-[#006666] hover:border-[#006666] active:bg-[#005555] focus-visible:ring-[#008080]",
  secondary:
    "bg-[#36454F] text-white border border-[#36454F] hover:bg-[#2a363f] hover:border-[#2a363f] active:bg-[#1f282f] focus-visible:ring-[#36454F]",
  outline:
    "bg-transparent text-[#008080] border border-[#008080] hover:bg-[#008080]/10 active:bg-[#008080]/20 focus-visible:ring-[#008080]",
  danger:
    "bg-red-600 text-white border border-red-600 hover:bg-red-700 hover:border-red-700 active:bg-red-800 focus-visible:ring-red-500",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs gap-1.5 rounded-md",
  md: "h-10 px-4 text-sm gap-2 rounded-lg",
  lg: "h-12 px-6 text-base gap-2.5 rounded-xl",
};

const iconSizeStyles: Record<ButtonSize, string> = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
};

const spinnerSizeStyles: Record<ButtonSize, string> = {
  sm: "w-3 h-3",
  md: "w-4 h-4",
  lg: "w-5 h-5",
};

const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  iconLeft,
  iconRight,
  children,
  disabled,
  className = "",
  ...props
}) => {
  const isDisabled = disabled || loading;


  return (
    <button
      disabled={isDisabled}
      className={[
        // Base styles
        "relative inline-flex items-center justify-center font-medium tracking-wide",
        "transition-all duration-200 ease-in-out",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        "select-none cursor-pointer",
        // Variant
        variantStyles[variant],
        // Size
        sizeStyles[size],
        // Full width
        fullWidth ? "w-full" : "w-auto",
        // Loading (keeps variant color, just shows spinner)
        loading ? "opacity-70 cursor-not-allowed pointer-events-none" : "",
        // Disabled (washed-out gray, no variant color)
        disabled && !loading
          ? "bg-gray-100! text-gray-400! border-gray-200! cursor-not-allowed pointer-events-none"
          : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {/* Loading spinner */}
      {loading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <ImSpinner8
            className={`animate-spin ${spinnerSizeStyles[size]}`}
          />
        </span>
      )}

      {/* Content — invisible when loading so the button keeps its size */}
      <span
        className={`inline-flex items-center gap-inherit ${loading ? "invisible" : ""}`}
        style={{ gap: "inherit" }}
      >
        {iconLeft && (
          <span className={`shrink-0 ${iconSizeStyles[size]}`}>
            {iconLeft}
          </span>
        )}
        {children}
        {iconRight && (
          <span className={`shrink-0 ${iconSizeStyles[size]}`}>
            {iconRight}
          </span>
        )}
      </span>
    </button>
  );
};

export default Button;