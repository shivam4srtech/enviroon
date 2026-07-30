function decodeHtmlEntities(value = "") {
  return value
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&#39;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&rsquo;/gi, "’")
    .replace(/&lsquo;/gi, "‘")
    .replace(/&rdquo;/gi, '"')
    .replace(/&ldquo;/gi, '"');
}

function stripTags(value = "") {
  return decodeHtmlEntities(
    value
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  );
}

function normalizeHeading(value = "") {
  const label = stripTags(value).trim().toLowerCase();
  const normalized = label.replace(/[^a-z0-9]+/g, "");

  switch (normalized) {
    case "about":
      return "about";
    case "moreaboutstore":
      return "moreAboutStore";
    case "productdescription":
      return "productDescription";
    case "currentcouponhighlights":
      return "currentCouponHighlights";
    case "couponcodes":
      return "couponCodes";
    case "contact":
      return "contact";
    case "moneysavingtips":
      return "moneySavingTips";
    case "whyshopthroughenviroon":
      return "whyShop";
    default:
      return normalized;
  }
}

function parseSectionBody(body = "") {
  const paragraphs = [...body.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((match) => stripTags(match[1]))
    .filter(Boolean);

  const listItems = [...body.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)]
    .map((match) => stripTags(match[1]))
    .filter(Boolean);

  const text = paragraphs.join("\n\n").trim();

  return {
    html: body,
    text,
    paragraphs,
    listItems,
  };
}

export function parseStoreDescription(description = "") {
  const sections = {
    about: { text: "", paragraphs: [], listItems: [] },
    moreAboutStore: { text: "", paragraphs: [], listItems: [] },
    productDescription: { text: "", paragraphs: [], listItems: [] },
    currentCouponHighlights: { text: "", paragraphs: [], listItems: [] },
    couponCodes: { text: "", paragraphs: [], listItems: [] },
    contact: { text: "", paragraphs: [], listItems: [] },
    moneySavingTips: { text: "", paragraphs: [], listItems: [] },
    whyShop: { text: "", paragraphs: [], listItems: [] },
  };

  if (!description) return sections;

  const normalized = String(description).replace(/\r/g, "");
  const matches = [...normalized.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>([\s\S]*?)(?=<h3[^>]*>|$)/gi)];

  matches.forEach(([, heading, body]) => {
    const key = normalizeHeading(heading);
    if (sections[key]) {
      sections[key] = parseSectionBody(body);
    }
  });

  if (!sections.about?.text && !sections.about?.paragraphs?.length) {
    const fallbackParagraphs = [...normalized.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
      .map((match) => stripTags(match[1]))
      .filter(Boolean);
    sections.about = {
      ...sections.about,
      text: fallbackParagraphs[0] || "",
      paragraphs: fallbackParagraphs,
    };
  }

  return sections;
}
