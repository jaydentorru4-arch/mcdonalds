import React from 'react';
import { IllustrationKind } from '../data/menuData';

interface MenuIllustrationProps {
  kind: IllustrationKind;
  title: string;
}

export const MenuIllustration: React.FC<MenuIllustrationProps> = ({ kind, title }) => {
  const renderArtwork = () => {
    switch (kind) {
      case 'double-beef':
        return (
          <g>
            <ellipse cx="100" cy="126" rx="58" ry="8" fill="#27251F" fillOpacity="0.08" />
            <path d="M52 68C52 46 74 36 100 36C126 36 148 46 148 68H52Z" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
            <circle cx="80" cy="50" r="2" fill="#FFFFFF" />
            <circle cx="100" cy="45" r="2" fill="#FFFFFF" />
            <circle cx="120" cy="52" r="2" fill="#FFFFFF" />
            <rect x="49" y="70" width="102" height="10" rx="5" fill="#27251F" />
            <polygon points="55,80 145,80 138,87 62,87" fill="#FFC72C" />
            <rect x="52" y="88" width="96" height="9" rx="4" fill="#DA291C" opacity="0.9" />
            <rect x="49" y="99" width="102" height="10" rx="5" fill="#27251F" />
            <path d="M52 111H148V118C148 122 144 125 140 125H60C56 125 52 122 52 118V111Z" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
          </g>
        );
      case 'beef-classic':
        return (
          <g>
            <ellipse cx="100" cy="124" rx="54" ry="8" fill="#27251F" fillOpacity="0.08" />
            <path d="M54 74C54 52 74 42 100 42C126 42 146 52 146 74H54Z" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
            <path d="M56 76H144" stroke="#DA291C" strokeWidth="4" strokeLinecap="round" />
            <polygon points="56,80 144,80 134,90 66,90" fill="#FFC72C" stroke="#27251F" strokeWidth="1.5" />
            <rect x="51" y="90" width="98" height="12" rx="6" fill="#27251F" />
            <path d="M54 104H146V112C146 116 142 120 137 120H63C58 120 54 116 54 112V104Z" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
          </g>
        );
      case 'chicken-burger':
        return (
          <g>
            <ellipse cx="100" cy="126" rx="56" ry="8" fill="#27251F" fillOpacity="0.08" />
            <path d="M52 70C52 47 73 38 100 38C127 38 148 47 148 70H52Z" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
            <rect x="55" y="72" width="90" height="7" rx="3.5" fill="#FFFFFF" stroke="#27251F" strokeWidth="1.5" />
            <path d="M47 82C47 78 52 76 58 77L142 77C148 76 153 79 153 84C153 91 146 95 138 95H62C53 95 47 90 47 82Z" fill="#DA291C" stroke="#27251F" strokeWidth="2.5" />
            <path d="M54 98H146V109C146 114 142 118 136 118H64C58 118 54 114 54 109V98Z" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
          </g>
        );
      case 'fish-burger':
      case 'plant-burger':
        return (
          <g>
            <ellipse cx="100" cy="124" rx="54" ry="8" fill="#27251F" fillOpacity="0.08" />
            <path d="M55 72C55 50 75 40 100 40C125 40 145 50 145 72H55Z" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
            <rect x="52" y="75" width="96" height="15" rx="4" fill={kind === 'fish-burger' ? '#FFFFFF' : '#27251F'} stroke="#27251F" strokeWidth="2.5" />
            <polygon points="58,92 142,92 135,100 65,100" fill={kind === 'fish-burger' ? '#FFC72C' : '#DA291C'} />
            <path d="M55 102H145V111C145 115 141 119 136 119H64C59 119 55 115 55 111V102Z" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
          </g>
        );
      case 'wrap':
        return (
          <g>
            <ellipse cx="100" cy="126" rx="52" ry="7" fill="#27251F" fillOpacity="0.08" />
            <path d="M68 40L132 34L126 116C125 120 121 122 117 122H82C78 122 75 119 74 115L68 40Z" fill="#FFFFFF" stroke="#27251F" strokeWidth="2.5" />
            <path d="M71 76H129L126 116C125 120 121 122 117 122H82C78 122 75 119 74 115L71 76Z" fill="#DA291C" stroke="#27251F" strokeWidth="2.5" />
            <circle cx="92" cy="48" r="10" fill="#FFC72C" stroke="#27251F" strokeWidth="2" />
            <circle cx="112" cy="44" r="9" fill="#27251F" />
            <path d="M84 98H116" stroke="#FFC72C" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'nuggets':
      case 'selects':
        return (
          <g>
            <ellipse cx="100" cy="126" rx="58" ry="8" fill="#27251F" fillOpacity="0.08" />
            <path d="M46 68H154L142 118H58L46 68Z" fill="#DA291C" stroke="#27251F" strokeWidth="2.5" />
            <rect x="64" y="46" width="28" height="22" rx="10" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" transform="rotate(-8 78 57)" />
            <rect x="92" y="42" width="30" height="24" rx="10" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" transform="rotate(6 107 54)" />
            <rect x="116" y="50" width="26" height="20" rx="9" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" transform="rotate(14 129 60)" />
            <path d="M85 88C85 82 91 82 95 92C99 82 105 82 105 88" stroke="#FFC72C" strokeWidth="3" strokeLinecap="round" fill="none" />
          </g>
        );
      case 'fries':
        return (
          <g>
            <ellipse cx="100" cy="128" rx="44" ry="7" fill="#27251F" fillOpacity="0.08" />
            <rect x="74" y="34" width="8" height="44" rx="2" fill="#FFC72C" stroke="#27251F" strokeWidth="2" transform="rotate(-6 78 56)" />
            <rect x="86" y="28" width="8" height="48" rx="2" fill="#FFC72C" stroke="#27251F" strokeWidth="2" />
            <rect x="98" y="24" width="8" height="52" rx="2" fill="#FFC72C" stroke="#27251F" strokeWidth="2" />
            <rect x="110" y="30" width="8" height="46" rx="2" fill="#FFC72C" stroke="#27251F" strokeWidth="2" transform="rotate(5 114 53)" />
            <rect x="120" y="38" width="8" height="40" rx="2" fill="#FFC72C" stroke="#27251F" strokeWidth="2" transform="rotate(10 124 58)" />
            <path d="M64 66C76 74 124 74 136 66L128 122H72L64 66Z" fill="#DA291C" stroke="#27251F" strokeWidth="2.5" />
            <path d="M88 102C88 89 93 84 96 93C99 84 104 89 104 102" stroke="#FFC72C" strokeWidth="3" strokeLinecap="round" fill="none" />
          </g>
        );
      case 'dippers':
        return (
          <g>
            <ellipse cx="100" cy="124" rx="54" ry="7" fill="#27251F" fillOpacity="0.08" />
            <rect x="52" y="64" width="52" height="16" rx="8" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" transform="rotate(-10 78 72)" />
            <rect x="56" y="84" width="56" height="16" rx="8" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" transform="rotate(4 84 92)" />
            <rect x="64" y="102" width="54" height="16" rx="8" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
            <path d="M122 86H154L149 116H127L122 86Z" fill="#DA291C" stroke="#27251F" strokeWidth="2.5" />
            <rect x="118" y="80" width="40" height="7" rx="3" fill="#FFFFFF" stroke="#27251F" strokeWidth="2" />
          </g>
        );
      case 'water-bottle':
        return (
          <g>
            <ellipse cx="100" cy="128" rx="34" ry="6" fill="#27251F" fillOpacity="0.08" />
            <rect x="91" y="24" width="18" height="10" rx="2" fill="#27251F" />
            <path d="M88 34H112L122 54V118C122 121 119 124 116 124H84C81 124 78 121 78 118V54L88 34Z" fill="#FFFFFF" stroke="#27251F" strokeWidth="2.5" />
            <rect x="80" y="72" width="40" height="24" fill="#FFC72C" stroke="#27251F" strokeWidth="2" />
            <text x="100" y="88" textAnchor="middle" fill="#27251F" fontSize="9" fontWeight="800" fontFamily="Outfit, sans-serif">
              BUXTON
            </text>
          </g>
        );
      case 'cold-drink':
        return (
          <g>
            <ellipse cx="100" cy="128" rx="38" ry="6" fill="#27251F" fillOpacity="0.08" />
            <path d="M110 26L116 54" stroke="#FFC72C" strokeWidth="4" strokeLinecap="round" />
            <path d="M72 56H128L120 122H80L72 56Z" fill="#DA291C" stroke="#27251F" strokeWidth="2.5" />
            <rect x="68" y="48" width="64" height="9" rx="4" fill="#FFFFFF" stroke="#27251F" strokeWidth="2.5" />
            <circle cx="100" cy="89" r="14" fill="#FFFFFF" />
            <path d="M93 92C93 84 96 81 100 87C104 81 107 84 107 92" stroke="#DA291C" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </g>
        );
      case 'milkshake':
        return (
          <g>
            <ellipse cx="100" cy="128" rx="38" ry="6" fill="#27251F" fillOpacity="0.08" />
            <path d="M106 24L112 46" stroke="#DA291C" strokeWidth="4" strokeLinecap="round" />
            <path d="M74 52C74 38 86 34 100 34C114 34 126 38 126 52H74Z" fill="#FFFFFF" stroke="#27251F" strokeWidth="2.5" />
            <path d="M72 54H128L120 122H80L72 54Z" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
            <rect x="82" y="76" width="36" height="18" rx="3" fill="#FFFFFF" stroke="#27251F" strokeWidth="2" />
          </g>
        );
      case 'mccafe':
        return (
          <g>
            <ellipse cx="100" cy="126" rx="42" ry="6" fill="#27251F" fillOpacity="0.08" />
            <path d="M88 30C88 24 94 24 94 18M104 30C104 24 110 24 110 18" stroke="#27251F" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
            <path d="M68 54H132L123 120H77L68 54Z" fill="#27251F" stroke="#27251F" strokeWidth="2.5" />
            <rect x="64" y="44" width="72" height="11" rx="3" fill="#FFFFFF" stroke="#27251F" strokeWidth="2.5" />
            <rect x="71" y="74" width="58" height="24" fill="#FFC72C" />
            <text x="100" y="90" textAnchor="middle" fill="#27251F" fontSize="10" fontWeight="800" fontFamily="Archivo, sans-serif">
              McCafé
            </text>
          </g>
        );
      case 'mcflurry':
        return (
          <g>
            <ellipse cx="100" cy="128" rx="36" ry="6" fill="#27251F" fillOpacity="0.08" />
            <path d="M112 24L104 60" stroke="#27251F" strokeWidth="4" strokeLinecap="round" />
            <path d="M76 58C76 46 86 34 100 34C114 34 124 46 124 58H76Z" fill="#FFFFFF" stroke="#27251F" strokeWidth="2.5" />
            <circle cx="92" cy="46" r="2.5" fill="#27251F" />
            <circle cx="106" cy="48" r="2.5" fill="#DA291C" />
            <circle cx="99" cy="39" r="2.5" fill="#FFC72C" />
            <path d="M72 58H128L121 122H79L72 58Z" fill="#FFFFFF" stroke="#27251F" strokeWidth="2.5" />
            <path d="M75 78H125L123 102H77L75 78Z" fill="#DA291C" />
          </g>
        );
      case 'dessert-pie':
        return (
          <g>
            <ellipse cx="100" cy="124" rx="50" ry="7" fill="#27251F" fillOpacity="0.08" />
            <rect x="52" y="54" width="96" height="58" rx="10" fill="#DA291C" stroke="#27251F" strokeWidth="2.5" />
            <rect x="64" y="66" width="72" height="34" rx="5" fill="#FFC72C" stroke="#27251F" strokeWidth="2" />
            <line x1="78" y1="76" x2="122" y2="76" stroke="#27251F" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="78" y1="88" x2="122" y2="88" stroke="#27251F" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );
      case 'mcmuffin':
        return (
          <g>
            <ellipse cx="100" cy="124" rx="52" ry="8" fill="#27251F" fillOpacity="0.08" />
            <rect x="54" y="48" width="92" height="20" rx="10" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
            <rect x="56" y="70" width="88" height="12" rx="6" fill="#FFFFFF" stroke="#27251F" strokeWidth="2.5" />
            <rect x="52" y="84" width="96" height="14" rx="7" fill="#27251F" />
            <rect x="54" y="100" width="92" height="18" rx="9" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
          </g>
        );
      case 'hashbrown':
        return (
          <g>
            <ellipse cx="100" cy="124" rx="48" ry="7" fill="#27251F" fillOpacity="0.08" />
            <rect x="56" y="42" width="88" height="72" rx="18" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
            <path d="M60 80H140V104C140 110 135 114 128 114H72C65 114 60 110 60 104V80Z" fill="#FFFFFF" stroke="#27251F" strokeWidth="2.5" />
            <circle cx="84" cy="60" r="2.5" fill="#27251F" opacity="0.35" />
            <circle cx="102" cy="54" r="2.5" fill="#27251F" opacity="0.35" />
            <circle cx="118" cy="64" r="2.5" fill="#27251F" opacity="0.35" />
          </g>
        );
      case 'happy-meal':
        return (
          <g>
            <ellipse cx="100" cy="128" rx="48" ry="6" fill="#27251F" fillOpacity="0.08" />
            <path d="M62 54L100 38L138 54V120H62V54Z" fill="#DA291C" stroke="#27251F" strokeWidth="2.5" />
            <path d="M84 44C84 30 92 24 100 24C108 24 116 30 116 44" stroke="#FFC72C" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <path d="M82 90C88 98 112 98 118 90" stroke="#FFC72C" strokeWidth="4" strokeLinecap="round" fill="none" />
          </g>
        );
      case 'salad-fruit':
      case 'dips':
      default:
        return (
          <g>
            <ellipse cx="100" cy="124" rx="50" ry="7" fill="#27251F" fillOpacity="0.08" />
            <path d="M56 70H144L134 114H66L56 70Z" fill="#FFFFFF" stroke="#27251F" strokeWidth="2.5" />
            <circle cx="84" cy="64" r="14" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
            <circle cx="112" cy="62" r="14" fill="#DA291C" stroke="#27251F" strokeWidth="2.5" />
            <rect x="78" y="86" width="44" height="12" rx="4" fill="#FFC72C" />
          </g>
        );
    }
  };

  return (
    <div
      className="w-full h-full flex items-center justify-center bg-[#F7F6F3] select-none"
      role="img"
      aria-label={title}
    >
      <svg
        viewBox="0 0 200 150"
        className="w-4/5 h-4/5 max-w-[220px] transition-transform duration-300 group-hover:scale-105"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {renderArtwork()}
      </svg>
    </div>
  );
};
