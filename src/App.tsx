import Avatar from "@/components/Avatar.tsx";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  TwitterIcon,
} from "@/components/ui/brand-icons.tsx";
import { ExternalLinkIcon, type LucideIcon, MailIcon } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip.tsx";

const contacts = [
  {
    label: "LinkedIn",
    color: "#a6a0e8",
    href: "https://www.linkedin.com/in/konosukenishi",
    icon: LinkedInIcon,
  },
  {
    label: "GitHub",
    color: "#72ad83",
    href: "https://github.com/konosukenishi",
    icon: GitHubIcon,
  },
  {
    label: "X (formerly Twitter)",
    color: "#63b5d5",
    href: "https://x.com/konosukenishi",
    icon: TwitterIcon,
  },
  {
    label: "Instagram",
    color: "#cd7b9f",
    href: "https://www.instagram.com/konosukenishi",
    icon: InstagramIcon,
  },
  {
    label: "Email",
    href: "mailto:me@konosuke.dev",
    icon: MailIcon,
  },
] satisfies {
  label: string;
  color?: `#${string}`;
  href: string;
  icon: LucideIcon;
}[];

export default function App() {
  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <div className="flex w-full max-w-lg flex-col items-center gap-6">
        <Avatar src="/avatar.png" />

        <h1 className="flex flex-col items-center gap-2 text-center">
          <span className="text-2xl">西 晃ノ輔</span>
          <span
            lang="en"
            className="text-muted-foreground font-baloo text-sm font-normal"
          >
            Konosuke Nishi
          </span>
        </h1>

        <nav>
          <TooltipProvider>
            <ul className="flex flex-wrap justify-center gap-2">
              {contacts.map(({ label, color, href, icon: Icon }, index) => (
                <li
                  key={href}
                  className="motion-safe:animate-contact-enter"
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <Button
                          variant="ghost"
                          size="icon"
                          nativeButton={false}
                          render={
                            <a
                              href={href}
                              target={
                                href.startsWith("mailto:")
                                  ? undefined
                                  : "_blank"
                              }
                              rel="noopener noreferrer"
                            />
                          }
                          aria-label={label}
                          className="group/contact relative size-11 rounded-full motion-reduce:transition-none"
                        />
                      }
                    >
                      <Icon
                        aria-hidden="true"
                        className="size-6 transition-opacity duration-200 group-hover/contact:opacity-0 group-focus-visible/contact:opacity-0 motion-reduce:transition-none"
                      />
                      <ExternalLinkIcon
                        aria-hidden="true"
                        className="absolute size-4 opacity-0 transition-opacity duration-200 group-hover/contact:opacity-100 motion-reduce:transition-none"
                        style={{
                          color: color ?? "var(--muted-foreground)",
                        }}
                      />
                    </TooltipTrigger>

                    <TooltipContent>{label}</TooltipContent>
                  </Tooltip>
                </li>
              ))}
            </ul>
          </TooltipProvider>
        </nav>
      </div>
    </main>
  );
}
