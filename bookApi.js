const BASE_URL = "https://openlibrary.org";

// Search API: returns at most 12 books, matching the assignment requirement.
export async function searchBooks(query = "harry potter", signal) {
  const params = new URLSearchParams({
    q: query,
    limit: "12",
    fields: "key,title,author_name,cover_i,first_publish_year,edition_count,subject"
  });
  const response = await fetch(`${BASE_URL}/search.json?${params.toString()}`, { signal });
  if (!response.ok) throw new Error("Books could not be loaded. Please try again.");
  const data = await response.json();
  return Array.isArray(data.docs) ? data.docs : [];
}

export function getCover(book, size = "M") {
  return book?.cover_i ? `https://covers.openlibrary.org/b/id/${book.cover_i}-${size}.jpg` : "";
}

async function fetchJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) return null;
  return response.json();
}

export async function getBookDetails(workKey, signal) {
  const cleanKey = decodeURIComponent(workKey).replace(/^\/+/, "");
  const key = cleanKey.startsWith("works/") ? `/${cleanKey}` : `/works/${cleanKey}`;
  const work = await fetchJson(`${BASE_URL}${key}.json`, signal);
  if (!work) throw new Error("Book details could not be found.");

  const editions = await fetchJson(`${BASE_URL}${key}/editions.json?limit=10`, signal);
  const editionList = editions?.entries || [];
  // Prefer an edition with publisher/date/cover data, rather than an empty first edition.
  const edition = editionList.find((item) => item.publishers?.length || item.publish_date || item.covers?.length) || editionList[0] || {};

  const authorKeys = (work.authors || []).map((item) => item.author?.key).filter(Boolean);
  const authorNames = await Promise.all(authorKeys.slice(0, 5).map(async (authorKey) => {
    const author = await fetchJson(`${BASE_URL}${authorKey}.json`, signal);
    return author?.name || "";
  }));

  const description = typeof work.description === "string"
    ? work.description
    : work.description?.value || "No description is available for this book.";

  return {
    key,
    title: work.title || edition.title || "Untitled",
    authors: authorNames.filter(Boolean),
    publishers: edition.publishers || [],
    publishDate: edition.publish_date || "Not available",
    description,
    subjects: work.subjects || [],
    coverId: edition.covers?.find((id) => id > 0) || null,
    editionCount: editionList.length
  };
}