import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
    extends React.InputHTMLAttributes<HTMLInputElement> {
    className?: string;
    variant?: "default" | "filled" | "outlined" | "floating" | "glassmorphism";
    size?: "sm" | "md" | "lg";
    icon?: React.ReactNode;
    iconPosition?: "left" | "right";
    error?: boolean;
    success?: boolean;
    label?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({
         className = "",
         variant = "default",
         size = "md",
         icon,
         iconPosition = "left",
         error = false,
         success = false,
         label,
         ...props
     }, ref) => {
        const [isFocused, setIsFocused] = React.useState(false);
        const [hasValue, setHasValue] = React.useState(false);

        const handleFocus = () => setIsFocused(true);
        const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
            setIsFocused(false);
            setHasValue(e.target.value !== "");
            props.onBlur?.(e);
        };

        const baseStyles = "w-full transition-all duration-300 ease-in-out focus:outline-none";

        const sizeStyles = {
            sm: "h-8 px-3 text-xs",
            md: "h-10 px-4 text-sm",
            lg: "h-12 px-5 text-base"
        };

        const variantStyles = {
            default: cn(
                "rounded-lg border-2 bg-white",
                "border-slate-200 hover:border-slate-300",
                "focus:border-blue-500 focus:shadow-lg focus:shadow-blue-500/20",
                "placeholder:text-slate-400",
                error && "border-red-400 focus:border-red-500 focus:shadow-red-500/20",
                success && "border-green-400 focus:border-green-500 focus:shadow-green-500/20",
                "disabled:bg-slate-50 disabled:border-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
            ),
            filled: cn(
                "rounded-lg border-0 bg-slate-100",
                "hover:bg-slate-150 focus:bg-white focus:shadow-lg focus:shadow-slate-500/10",
                "placeholder:text-slate-500",
                error && "bg-red-50 focus:bg-red-50/50 focus:shadow-red-500/20",
                success && "bg-green-50 focus:bg-green-50/50 focus:shadow-green-500/20",
                "disabled:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
            ),
            outlined: cn(
                "rounded-xl border-2 bg-transparent backdrop-blur-sm",
                "border-slate-300 hover:border-slate-400",
                "focus:border-blue-500 focus:shadow-xl focus:shadow-blue-500/25 focus:scale-[1.02]",
                "placeholder:text-slate-400",
                error && "border-red-400 focus:border-red-500 focus:shadow-red-500/25",
                success && "border-green-400 focus:border-green-500 focus:shadow-green-500/25",
                "disabled:border-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
            ),
            floating: cn(
                "rounded-lg border-2 bg-white pt-6",
                "border-slate-200 hover:border-slate-300",
                "focus:border-blue-500 focus:shadow-lg focus:shadow-blue-500/20",
                error && "border-red-400 focus:border-red-500 focus:shadow-red-500/20",
                success && "border-green-400 focus:border-green-500 focus:shadow-green-500/20",
                "disabled:bg-slate-50 disabled:border-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
            ),
            glassmorphism: cn(
                "rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md",
                "hover:bg-white/15 hover:border-white/30",
                "focus:bg-white/20 focus:border-white/40 focus:shadow-2xl focus:shadow-blue-500/20",
                "placeholder:text-white/60 text-white",
                error && "border-red-400/40 focus:border-red-400/60 focus:shadow-red-500/20",
                success && "border-green-400/40 focus:border-green-400/60 focus:shadow-green-500/20",
                "disabled:bg-white/5 disabled:border-white/10 disabled:cursor-not-allowed disabled:opacity-60"
            )
        };

        const iconStyles = cn(
            "absolute top-1/2 transform -translate-y-1/2 text-slate-400 transition-colors duration-200",
            size === "sm" && "w-4 h-4",
            size === "md" && "w-5 h-5",
            size === "lg" && "w-6 h-6",
            iconPosition === "left" ? "left-3" : "right-3",
            isFocused && "text-blue-500",
            error && "text-red-500",
            success && "text-green-500"
        );

        const inputWithIcon = cn(
            icon && iconPosition === "left" && "pl-10",
            icon && iconPosition === "right" && "pr-10"
        );

        if (variant === "floating" && label) {
            return (
                <div className="relative">
                    <input
                        ref={ref}
                        {...props}
                        className={cn(
                            baseStyles,
                            sizeStyles[size],
                            variantStyles[variant],
                            inputWithIcon,
                            "placeholder:opacity-0 focus:placeholder:opacity-100",
                            className
                        )}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                        placeholder={props.placeholder}
                    />
                    <label
                        className={cn(
                            "absolute left-4 transition-all duration-200 pointer-events-none",
                            "text-slate-500 origin-left",
                            isFocused || hasValue
                                ? "top-2 text-xs scale-90 text-blue-600"
                                : "top-1/2 text-sm -translate-y-1/2",
                            error && (isFocused || hasValue) && "text-red-500",
                            success && (isFocused || hasValue) && "text-green-500"
                        )}
                    >
                        {label}
                    </label>
                    {icon && (
                        <div className={iconStyles}>
                            {icon}
                        </div>
                    )}
                </div>
            );
        }

        return (
            <div className="relative">
                <input
                    ref={ref}
                    {...props}
                    className={cn(
                        baseStyles,
                        sizeStyles[size],
                        variantStyles[variant],
                        inputWithIcon,
                        className
                    )}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                />
                {icon && (
                    <div className={iconStyles}>
                        {icon}
                    </div>
                )}
            </div>
        );
    }
);

Input.displayName = "Input";

export { Input };
