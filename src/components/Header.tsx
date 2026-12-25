import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip.tsx";
import { cn } from "@/lib/utils.ts";
import type { ComponentProps } from "react";

export default function Header({
  className,
  ...props
}: ComponentProps<"header">) {
  return (
    <header
      {...props}
      className={cn(
        "font-header mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-3 gap-y-2 px-5 py-3",
        "sm:justify-start",
        className,
      )}
    />
  );
}

export function HeaderTitle({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={cn(
        "flex items-center gap-2 text-lg font-semibold [&>img]:size-6 [&>img]:shrink-0",
        className,
      )}
    />
  );
}

export function HeaderByline({
  children,
  className,
  ...props
}: ComponentProps<"span">) {
  return (
    <span
      {...props}
      className={cn("inline-flex items-center gap-1.5", className)}
    >
      <span className="text-muted-foreground text-xs">by</span>
      {children}
    </span>
  );
}

export function HeaderAuthor({
  className,
  alt,
  href,
  ...props
}: ComponentProps<"img"> & {
  alt: string;
  href?: string;
}) {
  const avatar = (
    <img
      {...props}
      alt={alt}
      className={cn("size-6 rounded-full object-cover", className)}
    />
  );

  return (
    <Tooltip disableHoverablePopup>
      <TooltipTrigger
        render={
          href ? (
            <a href={href}>{avatar}</a>
          ) : (
            <span className="inline-flex">{avatar}</span>
          )
        }
      />
      <TooltipContent>
        <span className="font-name-en">{alt}</span>
      </TooltipContent>
    </Tooltip>
  );
}

export function HeaderContent({ className, ...props }: ComponentProps<"nav">) {
  return (
    <nav
      className={cn(
        "flex basis-full items-center justify-center gap-4",
        "sm:ml-auto sm:basis-auto sm:justify-end",
        className,
      )}
      {...props}
    />
  );
}

export function HeaderLinkList({ className, ...props }: ComponentProps<"ul">) {
  return <ul {...props} className={cn("flex items-center gap-4", className)} />;
}

export function HeaderLink({ className, ...props }: ComponentProps<"a">) {
  return (
    <li>
      <a
        {...props}
        className={cn(
          "text-foreground hover:text-muted-foreground text-sm motion-safe:transition-colors",
          className,
        )}
      />
    </li>
  );
}
