import React, { useEffect, useRef, useState } from 'react';
import { screens } from '../copy/screens.ts';
import { useI18n } from '../i18n.tsx';
import { localizedShot, type ShotName } from '../shots.ts';

// The app's screens, drawn in HTML/CSS at the phone's native 340x720 and scaled to fit the frame.
// This keeps them sharp at any size and lets every label follow the site language.
const WIDTH = 340;

const FLAMES = ['ffxffff', 'fffxfff', 'fffffff', 'ffffsee'];

type Copy = (typeof screens)['en'];

const StatusBar: React.FC = () => (
  <div className="ap-sb" aria-hidden="true">
    <span>9:30</span>
    <i className="cam" />
    <svg viewBox="0 0 44 14" width="44" height="14" fill="currentColor">
      <path d="M7 13.5 0.4 5.6a9.6 9.6 0 0 1 13.2 0z" />
      <path d="M30 13.5V1L17.5 13.5z" />
      <rect x="34" y="2" width="8" height="11.5" rx="1.6" />
      <rect x="36.2" y="0" width="3.6" height="2.4" rx="0.8" />
    </svg>
  </div>
);

const TAB_ICONS = ['🏠', '🎬', '🏆', '👤'];

const Tabs: React.FC<{ labels: Copy['tabs']; active: number }> = ({ labels, active }) => (
  <>
    <div className="ap-tabs" aria-hidden="true">
      {labels.map((label, i) => (
        <div key={TAB_ICONS[i]} className={i === active ? 'on' : undefined}>
          <i>{TAB_ICONS[i]}</i>
          {label}
        </div>
      ))}
    </div>
    <i className="ap-home-bar" />
  </>
);

const Home: React.FC<{ c: Copy }> = ({ c }) => {
  const t = c.home;
  const cats = [
    { e: '🎬', done: 52, total: 145 },
    { e: '📺', done: 54, total: 178 },
    { e: '🎵', done: 46, total: 178 },
    { e: '📚', done: 40, total: 155 },
  ];
  return (
    <>
      <StatusBar />
      <div className="ap-pad">
        <div className="ap-home-head">
          <div className="ap-avatar">A</div>
          <div className="ap-hello">
            <small>{t.greeting}</small>
            <b>{t.name}</b>
          </div>
          <span className="ap-pill">🔥 26</span>
          <span className="ap-pill acc">⚡ 2,480 XP</span>
        </div>
        <div className="ap-card ap-level">
          <div>
            <b>{t.level}</b>
            <span>480 / 1000 XP</span>
          </div>
          <div className="ap-bar">
            <i style={{ width: '48%' }} />
          </div>
        </div>
        <div className="ap-daily">
          <div className="top">
            <small>{t.challenge}</small>
            <em>⏱ 04:12:08</em>
          </div>
          <div className="emo">🧙‍♂️💍🌋</div>
          <p>{t.challengeText}</p>
          <div className="go">{t.play}</div>
        </div>
        <div className="ap-sec">
          <b>{t.pick}</b>
          <span>{t.seeAll}</span>
        </div>
        <div className="ap-cats">
          {cats.map((cat, i) => (
            <div key={cat.e} className="ap-card">
              <i>{cat.e}</i>
              <b>{t.categories[i]}</b>
              <span>{t.solved(cat.done, cat.total)}</span>
              <div className="ap-bar sm">
                <i style={{ width: `${(cat.done / cat.total) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <Tabs labels={c.tabs} active={0} />
    </>
  );
};

const Puzzle: React.FC<{ c: Copy; dark: boolean }> = ({ c, dark }) => {
  const t = c.puzzle;
  const keys = dark ? t.keysDark : t.keys;
  const slots = t.missing.length;
  return (
    <>
      <StatusBar />
      <div className="ap-pad">
        <div className="ap-puz-top">
          <span className="back">←</span>
          <span className="ap-pill">❤️ ×3</span>
          <span className="ap-pill">💡 ×2</span>
          <span className="ap-pill">⏱ 00:42</span>
        </div>
        <div className="ap-bar thin">
          <i style={{ width: '40%' }} />
        </div>
        <div className="ap-chips">
          <span className="mint">{t.category}</span>
          <span>{t.level}</span>
          <span>{t.difficulty}</span>
        </div>
        <div className="ap-clue">
          <small>{t.guess}</small>
          <div className="emo">🦁👑</div>
          <span>{t.lengths}</span>
        </div>
        <div className="ap-tiles">
          {t.solvedWords.map((word) => (
            <span key={word} className="word">
              {word.split('').map((ch, i) => (
                <b key={`${word}${i}`} className="on">
                  {ch}
                </b>
              ))}
            </span>
          ))}
          <span className="word">
            {Array.from({ length: slots }, (_, i) => (
              <b key={i} />
            ))}
          </span>
        </div>
        <div className="ap-keys">
          {keys.map((key, i) => (
            <b key={i}>{key}</b>
          ))}
        </div>
        <div className="ap-actions">
          <span>💡 {t.hint}</span>
          <span>↷ {t.skip}</span>
          <span className="go">{t.submit}</span>
        </div>
      </div>
      <i className="ap-home-bar" />
    </>
  );
};

const Browse: React.FC<{ c: Copy }> = ({ c }) => {
  const t = c.browse;
  const cats = [
    { e: '🎬', pct: 36, done: 52, total: 145, color: 'var(--a-acc)' },
    { e: '📺', pct: 30, done: 54, total: 178, color: 'var(--a-mint)' },
    { e: '🎵', pct: 26, done: 46, total: 178, color: 'var(--a-sun)' },
    { e: '📚', pct: 26, done: 40, total: 155, color: 'var(--a-lilac)' },
  ];
  return (
    <>
      <StatusBar />
      <div className="ap-pad">
        <div className="ap-eyebrow">{t.eyebrow}</div>
        <div className="ap-title">{t.title}</div>
        <div className="ap-sub">{t.subtitle}</div>
        <div className="ap-search">🔎 {t.search}</div>
        {cats.map((cat, i) => (
          <div key={cat.e} className="ap-card ap-browse" style={{ '--tint': cat.color } as React.CSSProperties}>
            <div className="head">
              <i>{cat.e}</i>
              <div>
                <b>{t.categories[i]}</b>
                <span>{t.solved(cat.done, cat.total)}</span>
              </div>
              <em>{cat.pct}%</em>
            </div>
            <div className="ap-bar sm">
              <i style={{ width: `${cat.pct}%` }} />
            </div>
            <div className="tags">
              {t.tags[i].map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <Tabs labels={c.tabs} active={1} />
    </>
  );
};

const Profile: React.FC<{ c: Copy }> = ({ c }) => {
  const t = c.profile;
  const values = ['12,430', t.streakValue, '183', '#4'];
  return (
    <>
      <StatusBar />
      <div className="ap-pad">
        <div className="ap-hero">
          <div className="who">
            <div className="ap-avatar big">A</div>
            <div>
              <b>{t.name}</b>
              <span>{t.level}</span>
            </div>
            <i>⚙️</i>
          </div>
          <div className="stats">
            {t.stats.map((label, i) => (
              <div key={label}>
                <small>{label}</small>
                <b>{values[i]}</b>
              </div>
            ))}
          </div>
        </div>
        <div className="ap-card ap-level">
          <div>
            <b>{t.next}</b>
            <span>{t.toGo}</span>
          </div>
          <div className="ap-bar">
            <i style={{ width: '48%' }} />
          </div>
        </div>
        <div className="ap-sec">
          <b>{t.badges}</b>
          <span className="caps">{t.earned}</span>
        </div>
        <div className="ap-badges">
          {t.badgeList.map((badge, i) => (
            <div key={badge.name} className={i < 4 ? 'ap-card on' : 'ap-card'}>
              <i>{badge.emoji}</i>
              <b>{badge.name}</b>
              <span>{badge.text}</span>
            </div>
          ))}
        </div>
        <div className="ap-sec">
          <b>{t.statsTitle}</b>
        </div>
        <div className="ap-card ap-rows">
          <div>
            <span>🔥 {t.bestStreak}</span>
            <b>{t.bestStreakValue}</b>
          </div>
          <div>
            <span>💎 {t.hintFree}</span>
            <b>47</b>
          </div>
        </div>
      </div>
      <Tabs labels={c.tabs} active={3} />
    </>
  );
};

const Result: React.FC<{ c: Copy }> = ({ c }) => {
  const t = c.result;
  const stats = [
    { e: '⚡', v: '+150' },
    { e: '🎯', v: '+50' },
    { e: '🔥', v: t.streakValue },
  ];
  return (
    <>
      <StatusBar />
      <div className="ap-pad">
        <div className="ap-kicker">{t.kicker}</div>
        <div className="ap-big">{t.title}</div>
        <div className="ap-sub center">{t.meta}</div>
        <div className="ap-win">
          <div className="emo">🦁 👑</div>
          <b>{t.solvedIn}</b>
        </div>
        <div className="ap-trio">
          {stats.map((s, i) => (
            <div key={s.e} className="ap-card">
              <i>{s.e}</i>
              <b>{s.v}</b>
              <span>{t.stats[i]}</span>
            </div>
          ))}
        </div>
        <div className="ap-card ap-unlock">
          <i>💎</i>
          <div>
            <small>{t.badgeKicker}</small>
            <b>{t.badge}</b>
            <span>{t.badgeText}</span>
          </div>
        </div>
        <div className="ap-cta">{t.next}</div>
        <div className="ap-cta ghost">{t.share}</div>
      </div>
      <i className="ap-home-bar" />
    </>
  );
};

const Streak: React.FC<{ c: Copy }> = ({ c }) => {
  const t = c.streak;
  return (
    <>
      <StatusBar />
      <div className="ap-pad">
        <div className="ap-flame">🔥</div>
        <div className="ap-count">26</div>
        <div className="ap-eyebrow center">{t.label}</div>
        <div className="ap-card ap-cal">
          <div className="head">
            <b>{t.month}</b>
            <span>‹ ›</span>
          </div>
          <div className="days">
            {t.weekdays.map((d, i) => (
              <small key={`${d}${i}`}>{d}</small>
            ))}
            {FLAMES.flatMap((row, r) =>
              row.split('').map((kind, i) => (
                <i key={`${r}${i}`} className={kind}>
                  {kind === 'f' ? '🔥' : kind === 'x' ? '•' : kind === 's' ? '★' : ''}
                </i>
              ))
            )}
          </div>
        </div>
        <div className="ap-sec">
          <b>{t.rewards}</b>
        </div>
        <div className="ap-card ap-rewards">
          {t.reward.map((r) => (
            <div key={r.n}>
              <i>{r.n}</i>
              <div>
                <b>{r.title}</b>
                <span>{r.day}</span>
              </div>
              <em>{r.icon}</em>
              {r.n < 30 && <u>✓</u>}
            </div>
          ))}
        </div>
      </div>
      <Tabs labels={c.tabs} active={0} />
    </>
  );
};

const PODIUM = [
  { place: 2, name: 'Kenji', xp: '23,110', letter: 'K', color: 'var(--a-lilac)' },
  { place: 1, name: 'Maya', xp: '24,820', letter: 'M', color: 'var(--a-acc)' },
  { place: 3, name: 'Priya', xp: '21,540', letter: 'P', color: 'var(--a-mint)' },
];

const ROWS = [
  { rank: 4, name: '', xp: '20,180', letter: 'Y', me: true },
  { rank: 5, name: 'Lars', xp: '19,900', letter: 'L', me: false },
  { rank: 6, name: 'Amara', xp: '18,240', letter: 'A', me: false },
  { rank: 7, name: 'Diego', xp: '17,600', letter: 'D', me: false },
];

const Ranks: React.FC<{ c: Copy }> = ({ c }) => {
  const t = c.ranks;
  return (
    <>
      <StatusBar />
      <div className="ap-pad">
        <div className="ap-eyebrow">{t.eyebrow}</div>
        <div className="ap-title">{t.title}</div>
        <div className="ap-seg">
          {t.tabs.map((label, i) => (
            <span key={label} className={i === 0 ? 'on' : undefined}>
              {label}
            </span>
          ))}
        </div>
        <div className="ap-podium">
          {PODIUM.map((p) => (
            <div key={p.place} className={`p${p.place}`}>
              <i style={{ background: p.color }}>{p.letter}</i>
              <b>{p.name}</b>
              <small>{p.xp} XP</small>
              <div className="bar" style={{ background: p.color }}>
                {p.place}
              </div>
            </div>
          ))}
        </div>
        <div className="ap-card ap-list">
          {ROWS.map((row) => (
            <div key={row.rank} className={row.me ? 'me' : undefined}>
              <span className="n">{row.rank}</span>
              <i>{row.letter}</i>
              <b>{row.me ? t.you : row.name}</b>
              {row.me && <em>{t.you}</em>}
              <span className="xp">{row.xp}</span>
            </div>
          ))}
        </div>
      </div>
      <Tabs labels={c.tabs} active={2} />
    </>
  );
};

interface AppScreenProps {
  name: ShotName;
  alt: string;
}

export const AppScreen: React.FC<AppScreenProps> = ({ name, alt }) => {
  const { lang } = useI18n();
  const c = screens[lang];
  const ref = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<{ scale: number; height: number } | null>(null);
  const real = localizedShot(name, lang);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // The first observation fires right after mount, before the screen is shown.
    const observer = new ResizeObserver(() => {
      const scale = el.clientWidth / WIDTH;
      setFit({ scale, height: el.clientHeight / scale });
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, [real]);

  // A real screenshot dropped in src/screenshots/<lang>/ takes over from the drawn screen.
  if (real) return <img className="app-shot" src={real} alt={alt} width={340} height={720} />;

  const dark = name === 'puzzle-dark';
  return (
    <div ref={ref} className="app-fit" role="img" aria-label={alt}>
      <div
        className={dark ? 'app dark' : 'app'}
        style={{
          width: WIDTH,
          height: fit?.height ?? 720,
          transform: `scale(${fit?.scale ?? 1})`,
          visibility: fit ? 'visible' : 'hidden',
        }}
      >
        {name === 'home' && <Home c={c} />}
        {(name === 'puzzle' || name === 'puzzle-dark') && <Puzzle c={c} dark={dark} />}
        {name === 'categories' && <Browse c={c} />}
        {name === 'profile' && <Profile c={c} />}
        {name === 'result' && <Result c={c} />}
        {name === 'streak' && <Streak c={c} />}
        {name === 'leaderboard' && <Ranks c={c} />}
      </div>
    </div>
  );
};
