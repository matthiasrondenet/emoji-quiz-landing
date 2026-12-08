import React from 'react';
import { DOWNLOAD_URL } from '../constants.ts';
import { common } from '../copy/common.ts';
import { useI18n } from '../i18n.tsx';

export const PlayButton: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { lang } = useI18n();
  const c = common[lang];
  return compact ? (
    <a className="btn btn-coral head-cta" href={DOWNLOAD_URL}>
      {c.getApp}
    </a>
  ) : (
    <a className="btn btn-ink play-btn" href={DOWNLOAD_URL}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M11 3h2v9.2l3.3-3.3 1.4 1.4L12 16l-5.7-5.7 1.4-1.4 3.3 3.3V3zM4 15h2v4h12v-4h2v6H4v-6z"
          fill="currentColor"
        />
      </svg>
      <span>
        <small>{c.getItOn}</small>
        <b>{c.apkLabel}</b>
      </span>
    </a>
  );
};
