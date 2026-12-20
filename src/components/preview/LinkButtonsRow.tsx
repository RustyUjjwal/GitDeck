import React from 'react';
import { formatSocialLinks } from '../../config/defaults';
import { getLinkButtonDimensions } from '../../templates/shared/linkButtons';
import { MixtapeConfig } from '../../types/studio';

interface LinkButtonsRowProps {
  config: MixtapeConfig;
  linkButtonUris: Record<string, string>;
  className?: string;
}

export const LinkButtonsRow: React.FC<LinkButtonsRowProps> = ({
  config,
  linkButtonUris,
  className = 'flex flex-wrap items-center justify-center gap-2.5',
}) => {
  const links = formatSocialLinks(config);

  return (
    <div className={className}>
      {links.map((link) => {
        const uri = linkButtonUris[link.filename];
        if (!uri) return null;
        const isMailto = link.href.startsWith('mailto:');
        const { width, height } = getLinkButtonDimensions(config.templateId, link.kind);
        return (
          <a
            key={link.kind}
            href={link.href}
            target={isMailto ? undefined : '_blank'}
            rel={isMailto ? undefined : 'noreferrer'}
            className="inline-block transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:focus-visible:outline-[#f0f0ec] rounded-md"
          >
            <img
              src={uri}
              alt={link.label}
              width={width}
              height={height}
              referrerPolicy="no-referrer"
              className="h-9 w-auto block"
            />
          </a>
        );
      })}
    </div>
  );
};
