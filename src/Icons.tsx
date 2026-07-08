import React from 'react'

type Shape = [string, Record<string, unknown>]

const SHAPES: Record<string, Shape[]> = {
  globe: [['circle',{cx:12,cy:12,r:9}],['path',{d:'M3 12h18'}],['path',{d:'M12 3c2.6 2.7 2.6 15.3 0 18M12 3c-2.6 2.7-2.6 15.3 0 18'}]],
  chat: [['path',{d:'M20 4H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h3v3l4-3h9a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1z'}]],
  calendar: [['rect',{x:3,y:4.5,width:18,height:16,rx:2}],['path',{d:'M3 9.5h18'}],['path',{d:'M8 2.5v4M16 2.5v4'}]],
  yen: [['rect',{x:2.5,y:6,width:19,height:12,rx:2}],['circle',{cx:12,cy:12,r:2.4}],['path',{d:'M6 9.5v5M18 9.5v5'}]],
  help: [['circle',{cx:12,cy:12,r:9}],['path',{d:'M9.6 9.2a2.5 2.5 0 1 1 3.6 2.3c-.9.5-1.2 1-1.2 1.9'}],['path',{d:'M12 16.6h.01'}]],
  layers: [['path',{d:'M12 3l9 5-9 5-9-5 9-5z'}],['path',{d:'M3 13l9 5 9-5'}]],
  server: [['rect',{x:3,y:4,width:18,height:7,rx:1.6}],['rect',{x:3,y:13,width:18,height:7,rx:1.6}],['path',{d:'M6.5 7.5h.01M6.5 16.5h.01'}]],
  megaphone: [['path',{d:'M4 9.5v5h3l5 4V5.5L7 9.5H4z'}],['path',{d:'M16 9.5a4 4 0 0 1 0 5'}],['path',{d:'M18.5 7a8 8 0 0 1 0 10'}]],
  mobile: [['rect',{x:6,y:2.5,width:12,height:19,rx:2.5}],['path',{d:'M10.5 18.2h3'}]],
  store: [['path',{d:'M3 11l9-7 9 7'}],['path',{d:'M5 10v10h14V10'}],['path',{d:'M10 20v-6h4v6'}]],
  card: [['rect',{x:2.5,y:5,width:19,height:14,rx:2}],['path',{d:'M2.5 10h19'}],['path',{d:'M6 15h4'}]],
  star: [['path',{d:'M12 3.2l2.7 5.5 6 .9-4.35 4.2 1.03 6L12 17l-5.38 2.8 1.03-6L3.3 9.6l6-.9z'}]],
  repeat: [['path',{d:'M4 9a8 8 0 0 1 13-3.2L20 8.5'}],['path',{d:'M20 4v4.5h-4.5'}],['path',{d:'M20 15a8 8 0 0 1-13 3.2L4 15.5'}],['path',{d:'M4 20v-4.5h4.5'}]],
  target: [['circle',{cx:12,cy:12,r:9}],['circle',{cx:12,cy:12,r:5}],['circle',{cx:12,cy:12,r:1.3}]],
  shield: [['path',{d:'M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z'}],['path',{d:'M9 12l2 2 4-4.5'}]],
  window: [['rect',{x:3,y:5,width:18,height:14,rx:2}],['path',{d:'M3 9h18'}],['path',{d:'M6.5 7h.01M9 7h.01'}]],
  wallet: [['rect',{x:2.5,y:6,width:19,height:12,rx:2}],['path',{d:'M16 12h2'}],['path',{d:'M2.5 10h13'}]],
  hand: [['path',{d:'M8 11V5.5a1.5 1.5 0 0 1 3 0V11'}],['path',{d:'M11 11V4.5a1.5 1.5 0 0 1 3 0V11'}],['path',{d:'M14 11V6a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6H9.5a4 4 0 0 1-3-1.4L3.4 15A1.6 1.6 0 0 1 6 13l2 2'}]],
  clock: [['circle',{cx:12,cy:12,r:9}],['path',{d:'M12 7v5l3.5 2'}]],
  spark: [['path',{d:'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18'}]],
}

export function Icon({ name, color = '#2E7D5B', size = 22 }: { name: string; color?: string; size?: number }) {
  const shapes = SHAPES[name] || []
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      {shapes.map(([tag, attrs], i) =>
        React.createElement(tag, { key: i, ...attrs })
      )}
    </svg>
  )
}
