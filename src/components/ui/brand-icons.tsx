import {
  createLucideIcon,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";
import { forwardRef, useId } from "react";

function createBrandIcon({
  name,
  href,
}: {
  name: string;
  href: string;
}): LucideIcon {
  const Icon = createLucideIcon({ name, node: [] });

  const BrandIcon = forwardRef<SVGSVGElement, LucideProps>((props, ref) => {
    const maskId = useId();

    return (
      <Icon {...props} ref={ref}>
        <defs>
          <mask id={maskId} style={{ maskType: "alpha" }}>
            <image href={href} width="24" height="24" />
          </mask>
        </defs>
        <rect
          width="24"
          height="24"
          fill="currentColor"
          stroke="none"
          mask={`url(#${maskId})`}
        />
        {props.children}
      </Icon>
    );
  });

  BrandIcon.displayName = name;

  return BrandIcon;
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
  LinkedIn,
  LinkedIn as LinkedInIcon,
  Twitter,
  Twitter as TwitterIcon,
};
