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

  const headings = [...body.matchAll(/<h4[^>]*>([\s\S]*?)<\/h4>/gi)]
    .map((match) => stripTags(match[1]))
    .filter(Boolean);

  const images = [...body.matchAll(/<img[^>]*src=["']([^"']+)["'][^>]*>/gi)]
    .map((match) => match[1])
    .filter(Boolean);

  const showcaseItems = [...body.matchAll(/<article[^>]*class=["'][^"']*product-showcase-item[^"']*["'][^>]*>([\s\S]*?)<\/article>/gi)]
    .map((match) => {
      const itemHtml = match[1];
      const image = itemHtml.match(/<img[^>]*src=["']([^"']+)["'][^>]*>/i)?.[1] || "";
      const title = stripTags(itemHtml.match(/<h4[^>]*>([\s\S]*?)<\/h4>/i)?.[1] || "");
      const itemParagraphs = [...itemHtml.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
        .map((paragraphMatch) => stripTags(paragraphMatch[1]))
        .filter(Boolean);
      return {
        image,
        title,
        body: itemParagraphs.join("\n\n"),
        paragraphs: itemParagraphs,
      };
    })
    .filter((item) => item.image || item.title || item.body);

  const text = paragraphs.join("\n\n").trim();

  return {
    html: body.trim(),
    text,
    paragraphs,
    listItems,
    headings,
    images,
    showcaseItems,
  };
}

export function parseStoreDescription(description = "") {
  const emptySection = () => ({
    text: "",
    paragraphs: [],
    listItems: [],
    headings: [],
    images: [],
    showcaseItems: [],
    html: "",
  });

  const sections = {
    about: emptySection(),
    moreAboutStore: emptySection(),
    productDescription: emptySection(),
    currentCouponHighlights: emptySection(),
    couponCodes: emptySection(),
    contact: emptySection(),
    moneySavingTips: emptySection(),
    whyShop: emptySection(),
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

  return sections;
}

export function pairListTips(listItems = []) {
  const tips = [];
  for (let index = 0; index < listItems.length; index += 2) {
    const title = listItems[index];
    const description = listItems[index + 1] || "";
    if (!title) continue;
    tips.push({ title, description });
  }
  return tips;
}
