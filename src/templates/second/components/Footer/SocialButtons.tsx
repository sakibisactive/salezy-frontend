import Image from "next/image";
import type { FooterSocialLink } from "@/templates/second/types/footer";
import SocialIcon from "@/templates/second/components/ui/SocialIcon";

/**
 * Footer social links.
 *
 * Uses the designed SVG asset when one exists for the platform, and falls back
 * to the shared glyph registry otherwise — so a platform added in the backend
 * renders immediately instead of disappearing.
 */
const BRANDED_ASSETS: Record<string, string> = {
  facebook: "/second/icons/footer/facebook.svg",
  x: "/second/icons/footer/x-twitter.svg",
  youtube: "/second/icons/footer/youtube.svg",
  whatsapp: "/second/icons/footer/whatsapp.svg",
};

interface SocialButtonsProps {
  socialLinks: FooterSocialLink[];
  className?: string;
}

export default function SocialButtons({ socialLinks, className = "" }: SocialButtonsProps) {
  if (!socialLinks.length) return null;

  return (
    <div className={`flex items-center gap-3 ${className}`.trim()}>
      {socialLinks.map((social) => {
        const asset = BRANDED_ASSETS[social.platform];
        const label = social.platform.charAt(0).toUpperCase() + social.platform.slice(1);

        return (
          <a
            key={social.platform}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="flex h-12 w-12 shrink-0 items-center justify-center text-white/80 transition-transform hover:scale-105 hover:text-white"
          >
            {asset ? (
              <Image
                src={asset}
                alt={label}
                width={48}
                height={48}
                className="h-full w-full object-contain"
              />
            ) : (
              <SocialIcon platform={social.platform} className="h-6 w-6" />
            )}
          </a>
        );
      })}
    </div>
  );
}
