import { BLOG_STRING_DATE_REGEX } from "../../constants.js";

/* @param {string} dateStr - a string in the format "MM/DD/YYYY"
 * @returns {Date}
 */
function parsePostDate(dateStr) {
  if (typeof dateStr !== "string" || !BLOG_STRING_DATE_REGEX.test(dateStr)) {
    throw new Error("Date must be in the format of MM/DD/YYYY");
  }
  const [month, day, year] = dateStr.split("/").map(Number);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    throw new Error(`Invalid calendar date: '${dateStr}'`);
  }
  return date;
}

/* @param {string} value
 * @returns {string}
 */
function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/* @param {Array<{title: string, date: string, slug: string}>} manifest
 * @param {number} [limit=3]
 * @returns {Array<{title: string, date: string, slug: string}>}
 */
function getRecentPosts(manifest, limit = 3) {
  if (!Array.isArray(manifest) || typeof limit !== "number" || limit <= 0) {
    return [];
  }

  const validPosts = manifest.filter((item) => {
    if (!item || typeof item.title !== "string" || typeof item.slug !== "string") {
      return false;
    }
    if (!item.title.trim() || !item.slug.trim()) {
      return false;
    }
    try {
      parsePostDate(item.date);
      return true;
    } catch {
      return false;
    }
  });

  return [...validPosts]
    .sort((a, b) => parsePostDate(b.date) - parsePostDate(a.date))
    .slice(0, limit);
}

/* @param {Array<{title: string, date: string, slug: string}>} posts
 * @returns {string}
 */
function renderRecentPosts(posts) {
  if (!Array.isArray(posts) || posts.length === 0) {
    return `<li class="home-recent-empty">No recent posts yet.</li>`;
  }

  return posts
    .map(
      (post) => `<li class="home-recent-item">
  <a href="/blog/${encodeURIComponent(post.slug)}" class="home-recent-link" data-testid="recent-${escapeHtml(post.slug)}">
    <span class="home-recent-title">${escapeHtml(post.title)}</span>
    <span class="home-recent-date">${escapeHtml(post.date)}</span>
  </a>
</li>`
    )
    .join("");
}

export { parsePostDate, escapeHtml, getRecentPosts, renderRecentPosts };
