export function CourseDiagram() {
  return <svg className="course-diagram" viewBox="0 0 480 260" fill="none" aria-hidden="true">
    <defs>
      <pattern id="course-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" stroke="#9ebeff" strokeOpacity=".13"/></pattern>
      <radialGradient id="course-grid-glow"><stop stopColor="white"/><stop offset="1" stopColor="white" stopOpacity="0"/></radialGradient>
      <mask id="course-grid-mask"><ellipse cx="242" cy="132" rx="244" ry="161" fill="url(#course-grid-glow)"/></mask>
      <linearGradient id="course-node" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#5790ff"/><stop offset="1" stopColor="#2556db"/></linearGradient>
    </defs>
    <rect width="480" height="260" fill="url(#course-grid)" mask="url(#course-grid-mask)"/>
    <circle cx="243" cy="129" r="96" stroke="#8dbbff" strokeOpacity=".29" strokeDasharray="3 5"/>
    <circle cx="243" cy="129" r="68" stroke="#8dbbff" strokeOpacity=".24"/>
    <path d="M105 66H154L212 129M109 193H156L212 129M275 129L334 66H380M275 129L331 193H383M245 96V45M245 163V219" stroke="#a9cbff" strokeOpacity=".75" strokeWidth="1.3"/>
    <g fill="#9bdcff"><circle cx="154" cy="66" r="3"/><circle cx="156" cy="193" r="3"/><circle cx="334" cy="66" r="3"/><circle cx="331" cy="193" r="3"/><circle cx="245" cy="45" r="3"/><circle cx="245" cy="219" r="3"/></g>
    <path d="M236 219H254M236 45H254" stroke="#9bdcff" strokeOpacity=".55"/>
    <g fill="url(#course-node)" stroke="#9bc7ff" strokeOpacity=".8">
      <rect x="207" y="93" width="74" height="72" rx="16"/><rect x="62" y="44" width="50" height="44" rx="9"/>
      <rect x="68" y="171" width="49" height="44" rx="9"/><rect x="376" y="43" width="51" height="45" rx="9"/>
      <rect x="376" y="171" width="50" height="44" rx="9"/>
    </g>
    <g stroke="#f0f7ff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="234" y="112" width="20" height="12" rx="2"/><rect x="224" y="138" width="13" height="10" rx="1.5"/><rect x="251" y="138" width="13" height="10" rx="1.5"/>
      <path d="M244 124v7m-14 7v-7h28v7"/>
      <rect x="77" y="57" width="20" height="13" rx="2"/><path d="M87 70v5m-5 0h10"/>
      <rect x="81" y="185" width="22" height="15" rx="2"/><path d="m85 189 4 3-4 4m7 0h5"/>
      <rect x="391" y="55" width="20" height="8" rx="2"/><rect x="391" y="67" width="20" height="8" rx="2"/><path d="M395 59h.1m-.1 12h.1"/>
      <path d="M401 181c3 2 7 3 9 3v7c0 5-4 9-9 12-5-3-9-7-9-12v-7c3 0 6-1 9-3Z m-3 12 2 2 5-5"/>
    </g>
    <g stroke="#a2caff" strokeOpacity=".48"><path d="M39 101v9m-4-4h8m404 26v9m-4-4h8M138 135v9m-4-4h8m204 86v9m-4-4h8M350 31v9m-4-4h8"/></g>
  </svg>;
}
