import { cn } from "@/lib/utils.ts";
import type { LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";

export default function Contact({
  label,
  icon: Icon,
  className,
  ...props
}: Omit<ComponentProps<"a">, "children"> & {
  href: string;
  label: string;
  icon: LucideIcon;
}) {
  return (
    <a
      {...props}
      className={cn(
        "group relative grid size-11 place-items-center",
        "transition-colors duration-150 ease-out hover:duration-100",
        "any-contact-hovered:delay-0 delay-120",
        "any-contact-hovered:not-[&:hover]:text-muted-foreground",
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-6" />
      <span
        className={cn(
          "pointer-events-none absolute top-full",
          "font-name-en text-muted-foreground text-xs whitespace-nowrap",
          "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
          "motion-safe:transition-opacity",
        )}
      >
        {label}
      </span>
    </a>
  );
}
