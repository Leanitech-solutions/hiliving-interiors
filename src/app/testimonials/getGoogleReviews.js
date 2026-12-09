import fs from "node:fs";
import path from "node:path";

const INITIAL_OVERRIDES = {
  "i-bhuvi": "B",
  "chilka-vishal": "V",
};

function slugifyName(name) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getInitial(id, name) {
  if (INITIAL_OVERRIDES[id]) return INITIAL_OVERRIDES[id];
  return (name.trim()[0] || "?").toUpperCase();
}

function cleanBlockquote(lines) {
  const unquoted = lines.map((line) => line.replace(/^>\s?/, "").replace(/\s+$/, ""));
  let raw = unquoted.join("\n").trim();
  if (raw.startsWith('"') && raw.endsWith('"') && raw.length >= 2) {
    raw = raw.slice(1, -1).trim();
  }
  return raw;
}

export function getGoogleReviews() {
  const filePath = path.join(process.cwd(), "google_reviews.md");
  const content = fs.readFileSync(filePath, "utf8").replace(/\r\n/g, "\n");

  const sectionRegex = /^##\s+\d+\.\s+Review by\s+(.+)$/gm;
  const matches = [...content.matchAll(sectionRegex)];

  return matches.map((match, index) => {
    const startIdx = match.index + match[0].length;
    const endIdx =
      index + 1 < matches.length ? matches[index + 1].index : content.length;
    const block = content.slice(startIdx, endIdx);

    const headingName = match[1].trim();
    const id = slugifyName(headingName);

    const ratingMatch = block.match(/-\s*\*\*Rating:\*\*\s*([^\n]+)/);
    const starsCount = ratingMatch
      ? (ratingMatch[1].match(/★/g) || []).length
      : 0;
    const rating = starsCount || 5;

    const dateMatch = block.match(/-\s*\*\*Date:\*\*\s*([^\n]+)/);
    const date = dateMatch ? dateMatch[1].trim().replace(/^~\s*/, "") : "";

    const linkMatch = block.match(
      /-\s*\*\*Source Link:\*\*\s*\[[^\]]*\]\(([^)]+)\)/
    );
    const link = linkMatch ? linkMatch[1].trim() : "";

    const reviewTextHeader = block.match(/###\s+Review Text\s*\n([\s\S]*)/);
    let text = "";
    if (reviewTextHeader) {
      const afterHeader = reviewTextHeader[1];
      const stopMatch = afterHeader.match(/\n(?:###\s+Owner Response|---)/);
      const reviewSection = stopMatch
        ? afterHeader.slice(0, stopMatch.index)
        : afterHeader;
      const quoteLines = reviewSection
        .split("\n")
        .filter((line) => line.trimStart().startsWith(">"));
      text = cleanBlockquote(quoteLines);
    }

    return {
      id,
      name: headingName,
      date,
      rating,
      text,
      link,
      initials: getInitial(id, headingName),
    };
  });
}
