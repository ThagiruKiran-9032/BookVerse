// Book Service fetching real books and detailed metadata from Open Library API

const BASE_URL = 'https://openlibrary.org';

// Curated popular books array guaranteed to exist in the library collection
export const POPULAR_CURATED_BOOKS = [
  {
    id: '/works/OL66554W',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    firstPublishYear: '1813',
    coverUrl: 'https://covers.openlibrary.org/b/id/14348537-M.jpg',
    subject: 'fiction',
  },
  {
    id: '/works/OL262420W',
    title: 'The Invisible Man',
    author: 'H. G. Wells',
    firstPublishYear: '1897',
    coverUrl: 'https://covers.openlibrary.org/b/id/8315186-M.jpg',
    subject: 'science',
  },
  {
    id: '/works/OL138052W',
    title: "Alice's Adventures in Wonderland",
    author: 'Lewis Carroll',
    firstPublishYear: '1865',
    coverUrl: 'https://covers.openlibrary.org/b/id/10527843-M.jpg',
    subject: 'fantasy',
  },
  {
    id: '/works/OL32466W',
    title: 'A Christmas Carol',
    author: 'Charles Dickens',
    firstPublishYear: '1843',
    coverUrl: 'https://covers.openlibrary.org/b/id/12875748-M.jpg',
    subject: 'fiction',
  },
];

/**
 * Normalizes title for deduplication (removes punctuation, extra spaces, lowercase)
 */
export function normalizeTitle(title) {
  if (!title) return '';
  return title
    .toLowerCase()
    .replace(/[^\w\s]/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Deduplicate an array of books by normalized title
 */
export function deduplicateBooks(booksArray) {
  const seenTitles = new Map();

  for (const book of booksArray) {
    const key = normalizeTitle(book.title);
    if (!key) continue;

    if (!seenTitles.has(key)) {
      seenTitles.set(key, book);
    } else {
      const existing = seenTitles.get(key);
      if ((!existing.coverUrl && book.coverUrl) || (existing.firstPublishYear === 'N/A' && book.firstPublishYear !== 'N/A')) {
        seenTitles.set(key, book);
      }
    }
  }

  return Array.from(seenTitles.values());
}

/**
 * Fetch books from Open Library API for a given subject
 */
export async function fetchCategoryBooksFromAPI(subject, limit = 20) {
  try {
    const response = await fetch(
      `${BASE_URL}/subjects/${encodeURIComponent(subject.toLowerCase())}.json?limit=${limit}`
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();

    const books = (data.works || []).map((work) => ({
      id: work.key,
      title: work.title,
      author: work.authors && work.authors.length > 0 ? work.authors[0].name : 'Unknown Author',
      firstPublishYear: work.first_publish_year || 'N/A',
      coverUrl: work.cover_id
        ? `https://covers.openlibrary.org/b/id/${work.cover_id}-M.jpg`
        : null,
      subject: subject,
      editionCount: work.edition_count || '1',
    }));

    return deduplicateBooks(books);
  } catch (error) {
    console.error(`Error fetching ${subject} books:`, error);
    return [];
  }
}

/**
 * Fetch books for ALL categories in parallel and return categorized store + combined deduplicated "All Books"
 */
export async function fetchAllLibraryData() {
  const categories = ['fiction', 'fantasy', 'science', 'history', 'romance', 'technology'];

  const results = await Promise.all(
    categories.map(async (cat) => {
      const catBooks = await fetchCategoryBooksFromAPI(cat, 20);
      return { category: cat, books: catBooks };
    })
  );

  const categoryMap = {};
  let allCombined = [];

  results.forEach(({ category, books }) => {
    categoryMap[category] = books;
    allCombined = allCombined.concat(books);
  });

  // Deduplicate all combined category books into "All Books"
  categoryMap['all'] = deduplicateBooks([...POPULAR_CURATED_BOOKS, ...allCombined]);

  return categoryMap;
}

/**
 * Search books by keyword query from Open Library API
 */
export async function searchBooksByQuery(query, limit = 20) {
  try {
    const cleanQuery = query.trim().toLowerCase();
    const response = await fetch(
      `${BASE_URL}/search.json?q=${encodeURIComponent(cleanQuery)}&limit=${limit}`
    );

    if (!response.ok) {
      throw new Error(`Failed to search books: ${response.statusText}`);
    }

    const data = await response.json();

    const rawResults = (data.docs || [])
      .filter((doc) => doc.title)
      .map((doc, idx) => ({
        id: doc.key || `search-book-${idx}`,
        title: doc.title,
        author: doc.author_name ? doc.author_name.join(', ') : 'Unknown Author',
        firstPublishYear: doc.first_publish_year || 'N/A',
        coverUrl: doc.cover_i
          ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
          : null,
        editionCount: doc.edition_count || (doc.edition_key ? doc.edition_key.length : 1),
      }));

    return deduplicateBooks(rawResults);
  } catch (error) {
    console.error('Error searching books:', error);
    throw error;
  }
}

/**
 * Fetch detailed metadata for a single work from Open Library API
 */
export async function fetchBookDetails(workId) {
  if (!workId || !workId.startsWith('/works/')) {
    return null;
  }

  try {
    const response = await fetch(`${BASE_URL}${workId}.json`);

    if (!response.ok) {
      throw new Error(`Failed to fetch work details for ${workId}`);
    }

    const data = await response.json();

    // Parse description (can be string or object with { value })
    let descriptionText = 'No description available for this edition.';
    if (typeof data.description === 'string') {
      descriptionText = data.description;
    } else if (data.description && typeof data.description.value === 'string') {
      descriptionText = data.description.value;
    }

    // Extract subjects
    const subjects = Array.isArray(data.subjects)
      ? data.subjects.slice(0, 6)
      : [];

    // Reading URL & availability check
    const isReadable = true; // Public domain Open Library works are readable online
    const readUrl = `https://openlibrary.org${workId}`;

    return {
      description: descriptionText,
      subjects: subjects,
      firstPublishDate: data.first_publish_date || 'N/A',
      isReadable: isReadable,
      readUrl: readUrl,
      revision: data.revision || 1,
    };
  } catch (error) {
    console.error('Error fetching book details:', error);
    return null;
  }
}
