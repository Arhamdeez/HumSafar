import { useId } from 'react';
import { curvePoint, routePath } from './data';

export function LogoMark({ size = 56 }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="20" fill="#E8578A" />
      <path d="M32 14c-7.5 7.2-13 13.2-13 20.2a13 13 0 0 0 26 0C45 27.2 39.5 21.2 32 14z" fill="#FFF1F5" />
      <circle cx="32" cy="34" r="4.5" fill="#E8578A" />
    </svg>
  );
}

export function Icon({ name, size = 22 }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {iconBody(name)}
    </svg>
  );
}

function iconBody(name) {
  switch (name) {
    case 'back':
      return <path d="M15 6 9 12l6 6" />;
    case 'search':
      return (<><circle cx="11" cy="11" r="6" /><path d="m20 20-3.5-3.5" /></>);
    case 'star':
      return <path d="m12 3.2 2.4 5 5.5.8-4 3.9.9 5.6L12 16.2 7.2 18.5l.9-5.6-4-3.9 5.5-.8L12 3.2z" fill="currentColor" stroke="none" />;
    case 'shield':
      return <path d="M12 3 5 6v6c0 4.2 2.8 7.2 7 9 4.2-1.8 7-4.8 7-9V6l-7-3z" />;
    case 'clock':
      return (<><circle cx="12" cy="12" r="8" /><path d="M12 8v4.5L15 15" /></>);
    case 'car':
      return (<><path d="M4 14h16v3a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H10a2 2 0 0 1-4 0H5a1 1 0 0 1-1-1v-3z" /><path d="M5 14 7 8h10l2 6" /><path d="M7 11h10" /></>);
    case 'phone':
      return <path d="M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm4 15h.01" />;
    case 'chat':
      return <path d="M6 16.5 4 20l4.2-1.4A8 8 0 1 0 6 16.5z" />;
    case 'share':
      return (<><circle cx="6" cy="12" r="2" /><circle cx="17" cy="6.5" r="2" /><circle cx="17" cy="17.5" r="2" /><path d="m8 11 7-3.5M8 13l7 3.5" /></>);
    case 'sos':
      return (<><circle cx="12" cy="12" r="8" /><path d="M12 8v5M12 16.2h.01" /></>);
    case 'home':
      return <path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8.5z" />;
    case 'trips':
      return (<><path d="M8 6h11M8 12h11M8 18h11" /><path d="M4 6h.01M4 12h.01M4 18h.01" /></>);
    case 'wheel':
      return (<><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="2" /><path d="M12 4v6M12 14v6M4 12h6M14 12h6" /></>);
    case 'user':
      return (<><circle cx="12" cy="8" r="3.2" /><path d="M5 19.5c1.4-3 3.8-4.5 7-4.5s5.6 1.5 7 4.5" /></>);
    case 'check':
      return <path d="m5 12 5 5 9-10" />;
    case 'close':
      return <path d="M7 7l10 10M17 7 7 17" />;
    case 'pin':
      return (<><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" /><circle cx="12" cy="10" r="2.1" /></>);
    case 'cash':
      return (<><rect x="3" y="6" width="18" height="12" rx="2" /><circle cx="12" cy="12" r="2.4" /></>);
    case 'card':
      return (<><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10h18" /></>);
    case 'users':
      return (<><circle cx="9" cy="9" r="2.6" /><circle cx="16" cy="10" r="2.1" /><path d="M4.5 18.5c.8-2.4 2.6-3.6 4.6-3.6s3.8 1.2 4.6 3.6M14 15c1.6 0 3 .8 3.8 2.5" /></>);
    default:
      return null;
  }
}

export function IconButton({ name, label, onClick }) {
  return (
    <button type="button" className="icon-btn" aria-label={label} onClick={onClick}>
      <Icon name={name} />
    </button>
  );
}

export function Initials({ name, size = 44 }) {
  const letters = (name || 'H')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
  return (
    <span className="initials" style={{ width: size, height: size, fontSize: size * 0.34 }} aria-hidden="true">
      {letters}
    </span>
  );
}

export function Portrait({ look, size = 72 }) {
  const id = `p${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <span className="avatar" style={{ width: size, height: size }}>
      <svg viewBox="0 0 80 80" width="100%" height="100%" aria-hidden="true">
        <defs>
          <clipPath id={id}>
            <circle cx="40" cy="40" r="40" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${id})`}>
          <rect width="80" height="80" fill={look.bg} />
          {!look.hijab && (
            <>
              <path d="M14 52c-2-22 8-40 26-40s28 16 28 38c2 12-2 26-8 34H22c-6-8-8-22-8-32z" fill={look.hair} />
              {look.bun && <circle cx="57" cy="24" r="9" fill={look.hair} />}
            </>
          )}
          <path d="M8 86c8-22 18-32 32-32s24 10 32 32" fill={look.cloth} />
          <rect x="33" y="58" width="14" height="16" fill={look.skin} />
          {look.hijab && <path d="M6 44c6-26 16-36 34-36s28 12 34 36c-6 8-18 14-34 14S12 52 6 44z" fill={look.cloth} />}
          <ellipse cx="40" cy="46" rx="14.2" ry="15.6" fill={look.skin} />
          <path d="M29 43.6c1.5-1.8 3.5-1.7 4.8.2" stroke="#3D1F3A" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <path d="M46.2 43.6c1.5-1.8 3.5-1.7 4.8.2" stroke="#3D1F3A" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <circle cx="31.8" cy="46.8" r="1.25" fill="#3D1F3A" />
          <circle cx="48.6" cy="46.8" r="1.25" fill="#3D1F3A" />
          <path d="M34 55.6c2.4 2.4 9.4 2.4 12 0" stroke="#C45468" strokeWidth="1.35" fill="none" strokeLinecap="round" />
          <ellipse cx="26.5" cy="52" rx="2.6" ry="1.4" fill="#E8578A" opacity="0.3" />
          <ellipse cx="53.5" cy="52" rx="2.6" ry="1.4" fill="#E8578A" opacity="0.3" />
          {look.hijab && <path d="M22 33.5c5-6 31-6 36 0" stroke="#fff" strokeWidth="2.4" fill="none" opacity="0.55" strokeLinecap="round" />}
        </g>
      </svg>
    </span>
  );
}

export function Plate({ text }) {
  return <span className="plate">{text}</span>;
}

export function Stars({ value, onChange }) {
  return (
    <div className="stars" role="radiogroup" aria-label="Rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={value >= n}
          className={value >= n ? 'star on' : 'star'}
          onClick={() => onChange(n)}
          aria-label={`${n} star${n > 1 ? 's' : ''}`}
        >
          <Icon name="star" size={28} />
        </button>
      ))}
    </div>
  );
}

function markerStyle(point, kind) {
  const below = kind === 'drop';
  let x = '-50%';
  if (point.x > 70) x = '-100%';
  else if (point.x < 30) x = '0%';
  const y = below ? '10px' : 'calc(-100% - 14px)';
  return { left: `${point.x}%`, top: `${point.y}%`, transform: `translate(${x}, ${y})` };
}

export function CityMap({ from, to, status, car, fromLabel = 'You' }) {
  const carPoint = to && car != null ? curvePoint(from, to, car) : null;
  return (
    <div className={to ? 'map-pane has-route' : 'map-pane'}>
      <div className="map-canvas">
        <svg className="map-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
          <rect width="100" height="100" fill="#F6DDE6" />
          <path d="M-4 28 C 18 24, 36 48, 58 42 S 92 58, 106 50" stroke="#CDBBEA" strokeWidth="7" fill="none" strokeLinecap="round" />
          <rect x="8" y="10" width="20" height="14" rx="3" fill="#E4D6F6" />
          <rect x="64" y="12" width="24" height="14" rx="3" fill="#F8D0DE" />
          <rect x="12" y="74" width="24" height="14" rx="3" fill="#E7DCF8" />
          <rect x="68" y="76" width="20" height="12" rx="3" fill="#FFD9CE" />
          <g stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round">
            <path d="M0 24 H100" />
            <path d="M0 42 H100" />
            <path d="M0 60 H100" />
            <path d="M0 78 H100" />
            <path d="M22 0 V100" />
            <path d="M46 0 V100" />
            <path d="M68 0 V100" />
          </g>
          <g className="map-cities" fill="#3D1F3A" opacity="0.38" fontFamily="Poppins, sans-serif" fontSize="3.1" fontWeight="600">
            <text x="58" y="26">Cantt</text>
            <text x="34" y="40">Gulberg</text>
            <text x="72" y="16">Airport</text>
            <text x="8" y="52">Johar</text>
            <text x="68" y="82">DHA</text>
          </g>
          {to && (
            <>
              <path d={routePath(from, to)} stroke="#ffffff" strokeWidth="7" fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              <path className="route" d={routePath(from, to)} stroke="#E8578A" strokeWidth="4" fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </>
          )}
        </svg>
        <span className="pin pin-you" style={{ left: `${from.x}%`, top: `${from.y}%` }} />
        {to && <span className="pin pin-drop" style={{ left: `${to.x}%`, top: `${to.y}%` }} />}
        {carPoint && (
          <span className="car-pin" style={{ left: `${carPoint.x}%`, top: `${carPoint.y}%` }}>
            <Icon name="car" size={16} />
          </span>
        )}
        <span className="marker-label" style={markerStyle(from, 'from')}>{fromLabel}</span>
        {to && <span className="marker-label drop" style={markerStyle(to, 'drop')}>{to.name}</span>}
      </div>
      <div className="map-status">
        <LogoMark size={22} />
        <span>{status}</span>
      </div>
      <div className="map-fade" />
    </div>
  );
}

export function Screen({ eyebrow, title, onBack, children, footer }) {
  return (
    <div className="screen">
      {(title || onBack) && (
        <header className="topbar">
          {onBack ? <IconButton name="back" label="Back" onClick={onBack} /> : <span className="icon-spacer" />}
          <div className="topbar-copy">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            {title && <h1 className="top-title">{title}</h1>}
          </div>
        </header>
      )}
      <div className="screen-body">{children}</div>
      {footer && <div className="cta-bar">{footer}</div>}
    </div>
  );
}
