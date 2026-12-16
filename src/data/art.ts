export type SvgFile = {
  filename: string;
  label: string;
  svg: string;
};

const INK = "#161513";

function page(body: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1056" width="800" height="1056">
  <rect width="800" height="1056" fill="#ffffff"/>
  <g fill="none" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
    <rect x="40" y="40" width="720" height="976" rx="8"/>
    ${body}
  </g>
</svg>`;
}

function star(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.42;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(" ")}"/>`;
}

function house(): string {
  const rays: string[] = [];
  for (let i = 0; i < 12; i++) {
    const a = (Math.PI * 2 * i) / 12;
    const x1 = 180 + Math.cos(a) * 54;
    const y1 = 210 + Math.sin(a) * 54;
    const x2 = 180 + Math.cos(a) * 88;
    const y2 = 210 + Math.sin(a) * 88;
    rays.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`);
  }
  return page(`
    <circle cx="180" cy="210" r="46"/>
    ${rays.join("\n")}
    <ellipse cx="430" cy="190" rx="54" ry="28"/>
    <ellipse cx="480" cy="190" rx="40" ry="24"/>
    <ellipse cx="390" cy="196" rx="36" ry="20"/>
    <rect x="250" y="520" width="300" height="240"/>
    <polygon points="230,520 400,360 570,520"/>
    <rect x="365" y="620" width="70" height="140"/>
    <circle cx="420" cy="690" r="5"/>
    <rect x="290" y="580" width="70" height="70"/>
    <line x1="325" y1="580" x2="325" y2="650"/>
    <line x1="290" y1="615" x2="360" y2="615"/>
    <rect x="450" y="580" width="70" height="70"/>
    <line x1="485" y1="580" x2="485" y2="650"/>
    <line x1="450" y1="615" x2="520" y2="615"/>
    <rect x="610" y="560" width="28" height="200"/>
    <circle cx="624" cy="500" r="70"/>
    <circle cx="624" cy="500" r="40"/>
    <line x1="120" y1="760" x2="680" y2="760"/>
    <path d="M120 760 Q200 820 280 760"/>
    <path d="M280 760 Q360 830 440 760"/>
    <path d="M440 760 Q520 820 600 760"/>
    <path d="M600 760 Q660 810 700 760"/>
  `);
}

function rocket(): string {
  const stars = [
    star(140, 180, 18),
    star(250, 140, 12),
    star(620, 200, 16),
    star(680, 320, 10),
    star(160, 360, 11),
    star(640, 140, 14),
  ].join("\n");
  return page(`
    ${stars}
    <circle cx="150" cy="760" r="70"/>
    <circle cx="190" cy="740" r="18"/>
    <circle cx="120" cy="790" r="12"/>
    <polygon points="400,250 330,430 470,430"/>
    <rect x="330" y="420" width="140" height="250" rx="70"/>
    <circle cx="400" cy="500" r="32"/>
    <circle cx="400" cy="500" r="14"/>
    <polygon points="330,580 270,700 340,650"/>
    <polygon points="470,580 530,700 460,650"/>
    <path d="M360 670 Q400 760 440 670"/>
    <path d="M375 680 Q400 730 425 680"/>
  `);
}

function fish(): string {
  return page(`
    <ellipse cx="370" cy="500" rx="200" ry="110"/>
    <polygon points="560,500 690,400 650,500 690,600"/>
    <line x1="560" y1="500" x2="650" y2="500"/>
    <circle cx="250" cy="470" r="16"/>
    <path d="M230 560 Q370 640 520 555"/>
    <path d="M250 430 Q370 390 500 440"/>
    <path d="M300 470 Q370 450 450 478"/>
    <circle cx="160" cy="360" r="16"/>
    <circle cx="130" cy="320" r="11"/>
    <circle cx="190" cy="300" r="8"/>
    <circle cx="210" cy="350" r="6"/>
    <path d="M300 430 Q340 300 400 250"/>
    <path d="M400 250 Q430 340 470 430"/>
    <path d="M120 820 Q250 780 400 820 Q550 860 680 810"/>
    <path d="M120 870 Q280 840 460 880 Q600 910 700 860"/>
  `);
}

function butterfly(): string {
  return page(`
    <ellipse cx="400" cy="470" rx="16" ry="150"/>
    <line x1="400" y1="340" x2="330" y2="250"/>
    <line x1="400" y1="340" x2="470" y2="250"/>
    <circle cx="330" cy="250" r="8"/>
    <circle cx="470" cy="250" r="8"/>
    <ellipse cx="270" cy="420" rx="120" ry="90"/>
    <ellipse cx="530" cy="420" rx="120" ry="90"/>
    <ellipse cx="290" cy="590" rx="95" ry="80"/>
    <ellipse cx="510" cy="590" rx="95" ry="80"/>
    <circle cx="250" cy="400" r="28"/>
    <circle cx="550" cy="400" r="28"/>
    <circle cx="270" cy="580" r="22"/>
    <circle cx="530" cy="580" r="22"/>
    <circle cx="210" cy="450" r="12"/>
    <circle cx="590" cy="450" r="12"/>
    <path d="M180 700 Q400 640 620 700"/>
    <path d="M200 760 Q400 820 600 760"/>
    ${star(150, 180, 14)}
    ${star(650, 200, 12)}
    ${star(400, 160, 16)}
  `);
}

function mandala(): string {
  const bits: string[] = [];
  const cx = 400;
  const cy = 530;
  for (let ring = 1; ring <= 6; ring++) {
    const radius = 34 + ring * 48;
    bits.push(`<circle cx="${cx}" cy="${cy}" r="${radius}"/>`);
    const count = 8 + ring * 2;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + ring * 0.15;
      const x = cx + Math.cos(a) * radius;
      const y = cy + Math.sin(a) * radius;
      const r = 8 + ring * 2;
      bits.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`);
    }
  }
  bits.push(`<circle cx="${cx}" cy="${cy}" r="26"/>`);
  bits.push(`<circle cx="${cx}" cy="${cy}" r="10"/>`);
  return page(bits.join("\n"));
}

function quilt(): string {
  const bits: string[] = [];
  const size = 92;
  for (let y = 150; y < 900; y += size) {
    for (let x = 90; x < 700; x += size) {
      const mx = x + size / 2;
      const my = y + size / 2;
      bits.push(
        `<polygon points="${mx},${y + 8} ${x + size - 8},${my} ${mx},${y + size - 8} ${x + 8},${my}"/>`,
      );
      bits.push(`<circle cx="${mx}" cy="${my}" r="12"/>`);
    }
  }
  return page(bits.join("\n"));
}

export function coloringPages(): SvgFile[] {
  return [
    { filename: "coloring-01-house.svg", label: "House and sun", svg: house() },
    { filename: "coloring-02-rocket.svg", label: "Rocket", svg: rocket() },
    { filename: "coloring-03-fish.svg", label: "Fish", svg: fish() },
    { filename: "coloring-04-butterfly.svg", label: "Butterfly", svg: butterfly() },
    { filename: "coloring-05-mandala.svg", label: "Mandala", svg: mandala() },
    { filename: "coloring-06-quilt.svg", label: "Quilt", svg: quilt() },
  ];
}

function xml(value: string): string {
  return value
    .replaceAll("&", "&" + "amp;")
    .replaceAll("<", "&" + "lt;")
    .replaceAll(">", "&" + "gt;")
    .replaceAll('"', "&" + "quot;");
}

function wrapLines(value: string, max: number): string[] {
  const words = value.split(" ").filter(Boolean);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (current && next.length > max) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 3);
}

function textBlock(lines: string[], x: number, y: number, size: number, fill: string, font: string): string {
  return lines
    .map((line, index) => {
      const dy = y + index * Math.round(size * 1.15);
      return `<text x="${x}" y="${dy}" fill="${fill}" font-family="${font}" font-size="${size}">${line}</text>`;
    })
    .join("\n");
}

export function adFiles(input: {
  kicker: string;
  line: string;
  sub: string;
  cta: string;
  points: [string, string, string];
}): SvgFile[] {
  const kick = xml(input.kicker.toUpperCase());
  const headline = wrapLines(input.line, 16).map((line) => xml(line));
  const narrow = wrapLines(input.line, 12).map((line) => xml(line));
  const sub = xml(input.sub);
  const cta = xml(input.cta);
  const points = input.points.map((point) => xml(point));
  const serif = "Georgia, serif";
  const sans = "Outfit, Arial, sans-serif";

  const poster = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080" width="1080" height="1080">
  <rect width="1080" height="1080" fill="#f4efe6"/>
  <rect x="48" y="48" width="984" height="984" fill="none" stroke="#1c1915" stroke-width="6"/>
  <text x="96" y="170" fill="#145c38" font-family="${sans}" font-size="26" font-weight="700" letter-spacing="4">${kick}</text>
  ${textBlock(headline, 96, 300, 64, "#1c1915", serif)}
  <text x="96" y="620" fill="#6e665c" font-family="${sans}" font-size="30">${sub}</text>
  <rect x="48" y="880" width="984" height="152" fill="#145c38"/>
  <text x="96" y="972" fill="#f4efe6" font-family="${sans}" font-size="36" font-weight="700">${cta}</text>
</svg>`;

  const split = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080" width="1080" height="1080">
  <rect width="1080" height="1080" fill="#fbf8f2"/>
  <rect width="480" height="1080" fill="#1c1915"/>
  <text x="40" y="160" fill="#f4efe6" font-family="${sans}" font-size="22" font-weight="700" letter-spacing="3">${kick}</text>
  ${textBlock(narrow, 40, 280, 42, "#f4efe6", serif)}
  <text x="530" y="180" fill="#145c38" font-family="${sans}" font-size="22" font-weight="700" letter-spacing="3">INSIDE</text>
  <text x="530" y="300" fill="#1c1915" font-family="${sans}" font-size="32" font-weight="600">01</text>
  <text x="600" y="300" fill="#1c1915" font-family="${sans}" font-size="32">${points[0]}</text>
  <text x="530" y="400" fill="#1c1915" font-family="${sans}" font-size="32" font-weight="600">02</text>
  <text x="600" y="400" fill="#1c1915" font-family="${sans}" font-size="32">${points[1]}</text>
  <text x="530" y="500" fill="#1c1915" font-family="${sans}" font-size="32" font-weight="600">03</text>
  <text x="600" y="500" fill="#1c1915" font-family="${sans}" font-size="32">${points[2]}</text>
  <rect x="530" y="900" width="490" height="88" fill="#145c38"/>
  <text x="558" y="956" fill="#f4efe6" font-family="${sans}" font-size="30" font-weight="700">${cta}</text>
</svg>`;

  const number = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080" width="1080" height="1080">
  <rect width="1080" height="1080" fill="#f4efe6"/>
  <text x="760" y="980" fill="#e7dccb" font-family="${serif}" font-size="280">3</text>
  <text x="80" y="150" fill="#145c38" font-family="${sans}" font-size="24" font-weight="700" letter-spacing="3">${kick}</text>
  ${textBlock(headline, 80, 280, 60, "#1c1915", serif)}
  <text x="80" y="620" fill="#1c1915" font-family="${sans}" font-size="32">1  ${points[0]}</text>
  <text x="80" y="690" fill="#1c1915" font-family="${sans}" font-size="32">2  ${points[1]}</text>
  <text x="80" y="760" fill="#1c1915" font-family="${sans}" font-size="32">3  ${points[2]}</text>
  <text x="80" y="900" fill="#145c38" font-family="${sans}" font-size="32" font-weight="700">${cta}</text>
</svg>`;

  const quote = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080" width="1080" height="1080">
  <rect width="1080" height="1080" fill="#fbf8f2"/>
  <rect x="64" y="64" width="952" height="952" fill="none" stroke="#1c1915" stroke-width="6"/>
  <text x="110" y="190" fill="#8d332c" font-family="${sans}" font-size="22" font-weight="700" letter-spacing="3">THE OBJECTION</text>
  <text x="110" y="290" fill="#1c1915" font-family="${serif}" font-size="44" font-style="italic">${xml("“")}${sub}${xml("”")}</text>
  <text x="110" y="430" fill="#145c38" font-family="${sans}" font-size="22" font-weight="700" letter-spacing="3">THE ANSWER</text>
  ${textBlock(headline, 110, 540, 54, "#1c1915", serif)}
  <text x="110" y="860" fill="#145c38" font-family="${sans}" font-size="32" font-weight="700">${cta}</text>
</svg>`;

  return [
    { filename: "ad-01-poster.svg", label: "Poster", svg: poster },
    { filename: "ad-02-split.svg", label: "Split list", svg: split },
    { filename: "ad-03-number.svg", label: "Big number", svg: number },
    { filename: "ad-04-objection.svg", label: "Objection", svg: quote },
  ];
}
