const META_TITLE_MAX = 60;
const META_DESCRIPTION_MAX = 160;

function trim(value) {
  return String(value ?? "").trim();
}

export function trimToCharLimitByRemovingWords(value, maxLength) {
  let result = trim(value);

  while (result.length > maxLength) {
    const trimmed = result.trim().replace(/\s+\S+$/, "");
    if (!trimmed || trimmed === result) {
      return result.slice(0, maxLength);
    }
    result = trimmed;
  }

  return result;
}

export function buildStoreMetaTitle(storeName, year = new Date().getFullYear()) {
  const title = `${trim(storeName)} Coupon Codes ${year} | Verified Deals & Offers`;
  return trimToCharLimitByRemovingWords(title, META_TITLE_MAX);
}

export function buildStoreMetaDescription({ storeName, productPhrase = "", servicePhrase = "" } = {}) {
  const name = trim(storeName);
  const product = trim(productPhrase);
  const service = trim(servicePhrase);

  let description;
  if (product) {
    description = `Save on ${product} with 10+ verified ${name} coupon codes, discount codes & free shipping deals`;
  } else if (service) {
    description = `Save on ${service} with 10+ verified ${name} coupon codes, discount codes & offers.`;
  } else {
    description = `Save on your order with 10+ verified ${name} coupon codes, discount codes & free shipping deals`;
  }

  return trimToCharLimitByRemovingWords(description, META_DESCRIPTION_MAX);
}

export { META_TITLE_MAX, META_DESCRIPTION_MAX };
