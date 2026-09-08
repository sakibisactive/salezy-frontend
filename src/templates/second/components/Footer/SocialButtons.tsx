import Image from "next/image";
import type { FooterSocialLink } from "@/templates/second/types/footer";

const SOCIAL_ICONS: Record<string, { src: string; alt: string }> = {
  facebook: { src: "/second/icons/footer/facebook.svg", alt: "Facebook" },
  x: { src: "/second/icons/footer/x-twitter.svg", alt: "X (Twitter)" },
  youtube: { src: "/second/icons/footer/youtube.svg", alt: "YouTube" },
  whatsapp: { src: "/second/icons/footer/whatsapp.svg", alt: "WhatsApp" },
};

export default function SocialButtons({ socialLinks }: { socialLinks: FooterSocialLink[] }) {
  return (
    <div className="flex items-center gap-3">
      {socialLinks.map((social) => {
        const icon = SOCIAL_ICONS[social.platform];
        if (!icon) return null;
        return (
          <a
            key={social.platform}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={icon.alt}
            className="flex h-12 w-12 shrink-0 items-center justify-center transition-transform hover:scale-105"
          >
            <Image src={icon.src} alt={icon.alt} width={48} height={48} className="h-full w-full object-contain" />
          </a>
        );
      })}
    </div>
  );
}
