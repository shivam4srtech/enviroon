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
    case "aboutstore":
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

function looksLikeProductTitle(value = "") {
  const text = String(value).trim();
  if (!text || text.length > 180) return false;
  return /sale price|on sale|\/month|\$\s?\d|plan\s*[-–—]|priced at|available for/i.test(text);
}

function inferShowcaseFromParagraphs(paragraphs = []) {
  const items = [];
  let index = 0;

  while (index < paragraphs.length) {
    const current = paragraphs[index];

    if (looksLikeProductTitle(current)) {
      let cursor = index + 1;
      while (cursor < paragraphs.length && paragraphs[cursor] === current) cursor += 1;

      const bodyParts = [];
      while (cursor < paragraphs.length && !looksLikeProductTitle(paragraphs[cursor])) {
        bodyParts.push(paragraphs[cursor]);
        cursor += 1;
      }

      items.push({
        image: "",
        title: current,
        body: bodyParts.join("\n\n"),
        paragraphs: bodyParts,
      });
      index = cursor;
      continue;
    }

    items.push({
      image: "",
      title: "",
      body: current,
      paragraphs: [current],
    });
    index += 1;
  }

  return items.filter((item) => item.title || item.body);
}

function parseSectionBody(body = "", sectionKey = "") {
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

  let showcaseItems = [...body.matchAll(/<article[^>]*class=["'][^"']*product-showcase-item[^"']*["'][^>]*>([\s\S]*?)<\/article>/gi)]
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

  if (!showcaseItems.length && headings.length) {
    showcaseItems = headings.map((title, index) => ({
      image: images[index] || "",
      title,
      body: paragraphs[index] || "",
      paragraphs: paragraphs[index] ? [paragraphs[index]] : [],
    }));
  }

  if (!showcaseItems.length && sectionKey === "productDescription" && paragraphs.length) {
    showcaseItems = inferShowcaseFromParagraphs(paragraphs);
  }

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
      sections[key] = parseSectionBody(body, key);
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

export function resolveMoneySavingTips(section = {}) {
  if (section.listItems?.length) return pairListTips(section.listItems);
  if (section.paragraphs?.length) return pairListTips(section.paragraphs);
  return [];
}
