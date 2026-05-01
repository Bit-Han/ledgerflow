import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: "default" | "secondary" | "outline" | "ghost" | "destructive";
	size?: "default" | "sm" | "lg" | "icon";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	({ className, variant = "default", size = "default", ...props }, ref) => {
		const variants = {
			default: "bg-blue-800 text-white hover:bg-blue-900",
			secondary: "bg-slate-100 text-slate-900 hover:bg-slate-200",
			outline:
				"border border-slate-300 bg-white hover:bg-slate-50 text-slate-700",
			ghost: "hover:bg-slate-100 text-slate-700",
			destructive: "bg-red-600 text-white hover:bg-red-700",
		};
		const sizes = {
			default: "h-10 px-4 py-2",
			sm: "h-8 px-3 text-sm",
			lg: "h-12 px-6 text-base",
			icon: "h-10 w-10",
		};

		return (
			<button
				ref={ref}
				className={cn(
					"inline-flex items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50",
					variants[variant],
					sizes[size],
					className,
				)}
				{...props}
			/>
		);
	},
);
Button.displayName = "Button";

export { Button };
