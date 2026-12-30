const subjects = {
  'web technologies': 'web_design',
  'python basics': 'python_(computer_program_language)',
  'advanced databases': 'databases',
  'mobile development': 'mobile_computing',
  'introduction to java': 'java_(computer_program_language)'
};

function apiError(status, message) {
  return Object.assign(new Error(message), { status });
}

async function getReading(title) {
  const subject = subjects[title.toLowerCase()]
    || title.toLowerCase().replace(/\s+/g, '_');

  try {
    const response = await fetch(
      `https://openlibrary.org/subjects/${encodeURIComponent(subject)}.json?limit=5`,
      { signal: AbortSignal.timeout(5000) }
    );

    if (!response.ok) {
      throw apiError(502, 'External API error');
    }

    const result = await response.json();

    if (!Array.isArray(result.works) || !result.works.length) {
      throw apiError(404, 'No books found');
    }

    return result.works.slice(0, 5).map(book => ({
      title: book.title,
      authors: (book.authors || []).map(a => a.name),
      year: book.first_publish_year ?? null
    }));
  } catch (error) {
    if (error.name === 'TimeoutError' || error.name === 'AbortError') {
      throw apiError(504, 'External API timeout');
    }

    if (error.status) throw error;

    throw apiError(502, 'External API unavailable');
  }
}

module.exports = { getReading };
