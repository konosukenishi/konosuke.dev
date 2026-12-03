import { createLucideIcon, type LucideIcon } from "lucide-react";

function createBrandIcon({
  name,
  href,
}: {
  name: string;
  href: string;
}): LucideIcon {
  return createLucideIcon(name, [
    [
      "image",
      {
        href,
        width: "24",
        height: "24",
        key: "image",
      },
    ],
  ]);
}

/**
 * The GitHub logo is a trademark of GitHub, Inc.
 *
 * @see https://brand.github.com/foundations/logo
 */
const GitHub = createBrandIcon({
  name: "GitHub",
  href: "/brands/github.svg",
});

/**
 * The Instagram logo is a trademark of Meta Platforms, Inc. or its affiliates.
 *
 * @see https://www.meta.com/brand/resources/instagram/instagram-brand/
 */
const Instagram = createBrandIcon({
  name: "Instagram",
  href: "/brands/instagram.svg",
});

/**
 * The LinkedIn logo is a trademark of LinkedIn Corporation and its affiliates.
 *
 * @see https://brand.linkedin.com/in-logo
 */
const LinkedIn = createBrandIcon({
  name: "LinkedIn",
  href: "/brands/linkedin.png",
});

/**
 * The Twitter logo is a trademark of X Corp. or its affiliates.
 *
 * @see https://about.x.com/static/brand-toolkit-twitter.html
 */
const Twitter = createBrandIcon({
  name: "Twitter",
  href: "/brands/twitter.svg",
});

export {
  GitHub,
  GitHub as GitHubIcon,
  Instagram,
  Instagram as InstagramIcon,
  LinkedIn,
  LinkedIn as LinkedInIcon,
  Twitter,
  Twitter as TwitterIcon,
};
