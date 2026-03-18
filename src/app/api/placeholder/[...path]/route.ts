import { NextRequest, NextResponse } from "next/server";

const genreColors: Record<string, [string, string]> = {
  romance: ["#e11d48", "#fb7185"],
  thriller: ["#7c3aed", "#a78bfa"],
  comedy: ["#f59e0b", "#fcd34d"],
  drama: ["#2563eb", "#60a5fa"],
  default: ["#4b5563", "#9ca3af"],
};

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const fullPath = path.join("/");

  let genre = "default";
  const title = decodeURIComponent(
    fullPath.replace(/\.(jpg|png|svg)$/, "").replace(/-/g, " ")
  );

  for (const g of Object.keys(genreColors)) {
    if (fullPath.toLowerCase().includes(g)) {
      genre = g;
      break;
    }
  }

  if (fullPath.includes("last-letter") || fullPath.includes("dil-ki") || fullPath.includes("tangled")) {
    genre = "romance";
  } else if (fullPath.includes("midnight") || fullPath.includes("silent") || fullPath.includes("code-red")) {
    genre = "thriller";
  } else if (fullPath.includes("campus") || fullPath.includes("shaadi")) {
    genre = "comedy";
  } else if (fullPath.includes("broken") || fullPath.includes("ghar")) {
    genre = "drama";
  }

  const [color1, color2] = genreColors[genre] || genreColors.default;
  const width = fullPath.includes("banner") ? 800 : 400;
  const height = fullPath.includes("banner") ? 450 : 600;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:${color1};stop-opacity:1" />
        <stop offset="100%" style="stop-color:${color2};stop-opacity:0.6" />
      </linearGradient>
      <linearGradient id="overlay" x1="0%" y1="100%" x2="0%" y2="0%">
        <stop offset="0%" style="stop-color:#000;stop-opacity:0.7" />
        <stop offset="100%" style="stop-color:#000;stop-opacity:0" />
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#bg)" />
    <rect width="100%" height="100%" fill="url(#overlay)" />
    <circle cx="${width * 0.3}" cy="${height * 0.35}" r="${Math.min(width, height) * 0.15}" fill="${color2}" opacity="0.2" />
    <circle cx="${width * 0.7}" cy="${height * 0.25}" r="${Math.min(width, height) * 0.1}" fill="${color1}" opacity="0.15" />
    <text x="50%" y="45%" dominant-baseline="middle" text-anchor="middle" 
      font-family="system-ui, sans-serif" font-size="${Math.min(width, height) * 0.12}" fill="white" opacity="0.3">🎬</text>
  </svg>`;

  return new NextResponse(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
