// resources/js/components/ui/textarea.tsx
import * as React from "react";
import { cn } from "@/lib/utils"; // update path if your utils live elsewhere

export interface TextareaProps
    extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    className?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ className = "", ...props }, ref) => {
        return (
            <textarea
                ref={ref}
                {...props}
                className={cn(
                    "min-h-[96px] w-full rounded-md border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-60",
                    className
                )}
            />
        );
    }
);

Textarea.displayName = "Textarea";

export { Textarea };
