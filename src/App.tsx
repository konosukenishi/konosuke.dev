import Avatar from "@/components/Avatar.tsx";
import Contact from "@/components/Contact.tsx";
import {
  GitHubIcon,
  LinkedInIcon,
  TwitterIcon,
} from "@/components/ui/brand-icons.tsx";
import { MailIcon } from "lucide-react";
import type { ComponentProps } from "react";

const contacts = [
  {
    label: "LinkedIn",
    icon: LinkedInIcon,
    href: "https://www.linkedin.com/in/konosukenishi",
    target: "_blank",
    rel: "noopener noreferrer",
    className: "hover:text-[#0A66C2]",
  },
  {
    label: "GitHub",
    icon: GitHubIcon,
    href: "https://github.com/konosukenishi",
    target: "_blank",
    rel: "noopener noreferrer",
  },
  {
    label: "X (formerly Twitter)",
    icon: TwitterIcon,
    href: "https://x.com/konosukenishi",
    target: "_blank",
    rel: "noopener noreferrer",
    className: "hover:text-[#1DA1F2]",
  },
  {
    label: "Email",
    icon: MailIcon,
    href: "mailto:me@konosuke.dev",
  },
] satisfies ComponentProps<typeof Contact>[];

export default function App() {
  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <div className="flex w-full max-w-md flex-col items-center gap-4">
        <Avatar src="/avatar.png" />

        <h1 className="flex flex-col items-center gap-1 text-center">
          <span className="relative block text-2xl">
            <span
              lang="en"
              aria-hidden="true"
              className="font-greeting motion-safe:animate-name-greeting-exit absolute inset-0 flex items-center justify-center motion-reduce:hidden"
            >
              <span className="motion-safe:animate-name-greeting-bounce inline-block">
                Hi
              </span>
            </span>
            <span
              lang="ja"
              className="motion-safe:animate-name-enter font-name-ja block"
            >
              西 晃ノ輔
            </span>
          </span>
          <span
            lang="en"
            className="text-muted-foreground font-name-en text-sm font-normal"
          >
            Konosuke Nishi
          </span>
        </h1>

        <nav aria-label="Contact">
          <ul className="contacts dark:text-foreground flex gap-1 text-black">
            {contacts.map((contact, index) => (
              <li
                key={contact.href}
                className="motion-safe:animate-contact-enter"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <Contact {...contact} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
