// ── STATE ──────────────────────────────────────────────────────────
const state = {
  query: '',
  maxNum: 10,
  loading: false,
  error: null,
  results: null,
};

// ── DOM REFERENCES ────────────────────────────────────────────────
const $form          = document.getElementById('search-form');
const $input         = document.getElementById('search-input');
const $btn           = document.getElementById('search-btn');
const $btnLabel      = document.getElementById('btn-label');
const $btnIcon       = document.getElementById('btn-icon');
const $btnSpinner    = document.getElementById('btn-spinner');
const $slider        = document.getElementById('max-results-slider');
const $sliderValue   = document.getElementById('slider-value-display');
const $errorBanner   = document.getElementById('error-banner');
const $errorTitle    = document.getElementById('error-title');
const $errorMessage  = document.getElementById('error-message');
const $errorCloseBtn = document.getElementById('error-close-btn');
const $resultsSection = document.getElementById('results-section');
const $resultsGrid   = document.getElementById('results-grid');
const $resultsTitle  = document.getElementById('results-title');
const $resultsCount  = document.getElementById('results-count');
const $loadingSection = document.getElementById('loading-section');
const $skeletonGrid  = document.getElementById('skeleton-grid');
const $emptyState    = document.getElementById('empty-state');

// ── HELPERS ───────────────────────────────────────────────────────
function formatStars(count) {
  if (count >= 1000) {
    return (count / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
  }
  return count.toString();
}

function getInitials(name) {
  const parts = name.split('/');
  return parts[0] ? parts[0][0].toUpperCase() : '?';
}

function getLanguageColor(lang) {
  const colors = {
    'JavaScript':       '#F7DF1E',
    'TypeScript':       '#3178C6',
    'Python':           '#3572A5',
    'Java':             '#B07219',
    'Go':               '#00ADD8',
    'Rust':             '#DEA584',
    'C++':              '#F34B7D',
    'C':                '#555555',
    'C#':               '#178600',
    'Ruby':             '#701516',
    'PHP':              '#4F5D95',
    'Swift':            '#F05138',
    'Kotlin':           '#A97BFF',
    'Dart':             '#00B4AB',
    'Shell':            '#89E051',
    'HTML':             '#E34C26',
    'CSS':              '#563D7C',
    'Jupyter Notebook': '#DA5B0B',
    'R':                '#198CE7',
    'Scala':            '#C22D40',
    'Lua':              '#000080',
    'Vue':              '#41B883',
    'Svelte':           '#FF3E00',
  };
  return colors[lang] || '#8B5CF6';
}

function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(text));
  return div.innerHTML;
}

// ── RENDER FUNCTIONS ──────────────────────────────────────────────
function setLoading(isLoading) {
  state.loading = isLoading;
  $btn.disabled = isLoading;
  $input.disabled = isLoading;
  $slider.disabled = isLoading;

  if (isLoading) {
    $btnLabel.textContent = 'Searching';
    $btnIcon.style.display = 'none';
    $btnSpinner.style.display = 'inline-block';
  } else {
    $btnLabel.textContent = 'Search';
    $btnIcon.style.display = 'inline-flex';
    $btnSpinner.style.display = 'none';
  }
}

function showError(title, message) {
  state.error = { title, message };
  $errorTitle.textContent = title;
  $errorMessage.textContent = message;
  $errorBanner.style.display = 'flex';
  $errorBanner.style.animation = 'none';
  // Force reflow for animation restart
  void $errorBanner.offsetHeight;
  $errorBanner.style.animation = 'slideDown 0.3s ease-out';
}

function hideError() {
  state.error = null;
  $errorBanner.style.display = 'none';
}

function showLoadingSkeleton() {
  $emptyState.style.display = 'none';
  $resultsSection.style.display = 'none';
  $loadingSection.style.display = 'block';

  // Generate skeleton cards matching maxNum (capped at 6 for aesthetics)
  const count = Math.min(state.maxNum, 6);
  let html = '';
  for (let i = 0; i < count; i++) {
    html += `
      <div class="skeleton-card" style="animation-delay: ${i * 0.08}s;">
        <div class="skeleton-bar skeleton-title"></div>
        <div class="skeleton-bar skeleton-text"></div>
        <div class="skeleton-bar skeleton-text-short"></div>
        <div class="skeleton-tags">
          <div class="skeleton-bar skeleton-tag"></div>
          <div class="skeleton-bar skeleton-tag"></div>
          <div class="skeleton-bar skeleton-tag"></div>
        </div>
        <div class="skeleton-bar skeleton-footer"></div>
      </div>
    `;
  }
  $skeletonGrid.innerHTML = html;
}

function renderResults(data) {
  $loadingSection.style.display = 'none';
  $emptyState.style.display = 'none';

  const repos = data.repositories || [];

  if (repos.length === 0) {
    $emptyState.querySelector('h3').textContent = 'No repositories found';
    $emptyState.querySelector('p').textContent =
      `We couldn't find any verified open-source repositories matching "${state.query}". Try a different search term.`;
    $emptyState.style.display = 'block';
    $resultsSection.style.display = 'none';
    return;
  }

  $resultsTitle.textContent = `Results for "${data.search_query || state.query}"`;
  $resultsCount.textContent = data.results_returned || repos.length;

  let cardsHTML = '';
  repos.forEach((repo) => {
    const owner = repo.full_name.split('/')[0] || '';
    const langColor = getLanguageColor(repo.language);

    const topicsHTML = (repo.topics || [])
      .map((t) => `<span class="topic-tag">${escapeHtml(t)}</span>`)
      .join('');

    cardsHTML += `
      <article class="repo-card">
        <div class="card-top">
          <div class="card-avatar" style="background: linear-gradient(135deg, ${langColor}88, ${langColor});">
            ${getInitials(repo.full_name)}
          </div>
          <div class="card-title-group">
            <div class="card-fullname" title="${escapeHtml(repo.full_name)}">${escapeHtml(repo.full_name)}</div>
            <div class="card-owner">${escapeHtml(owner)}</div>
          </div>
        </div>
        <p class="card-description">${escapeHtml(repo.description || 'No description available.')}</p>
        <div class="card-stats">
          <span class="stat stat-stars">
            <i data-lucide="star"></i>
            ${formatStars(repo.stars)}
          </span>
          ${repo.language ? `
            <span class="stat">
              <span class="lang-tag" style="background: ${langColor}12; color: ${langColor}; border-color: ${langColor}22;">
                <span class="lang-dot" style="background: ${langColor};"></span>
                ${escapeHtml(repo.language)}
              </span>
            </span>
          ` : ''}
          ${repo.license ? `
            <span class="stat stat-license">
              <i data-lucide="shield-check"></i>
              ${escapeHtml(repo.license)}
            </span>
          ` : ''}
        </div>
        ${topicsHTML ? `<div class="card-topics">${topicsHTML}</div>` : ''}
        <div class="card-footer">
          <a href="${escapeHtml(repo.url)}" target="_blank" rel="noopener noreferrer" class="view-repo-btn">
            View Repo
            <i data-lucide="external-link"></i>
          </a>
        </div>
      </article>
    `;
  });

  $resultsGrid.innerHTML = cardsHTML;
  $resultsSection.style.display = 'block';

  // Re-initialize Lucide icons for dynamically inserted elements
  if (window.lucide) {
    lucide.createIcons();
  }
}

// ── API CALL ──────────────────────────────────────────────────────
async function performSearch(query, maxNum) {
  hideError();
  setLoading(true);
  showLoadingSkeleton();

  try {
    const response = await fetch('http://127.0.0.1:5000/github_search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        search_query: query,
        max_num: maxNum,
      }),
    });

    const rawData = await response.json();

    // The backend returns a JSON *string* from json.dumps(), so we may need to parse again
    let data;
    if (typeof rawData === 'string') {
      try {
        data = JSON.parse(rawData);
      } catch {
        data = rawData;
      }
    } else {
      data = rawData;
    }

    if (!response.ok) {
      const errorMsg = data.error || data.message || 'An unexpected error occurred.';
      const statusLabel =
        response.status >= 500
          ? 'Server Error'
          : response.status === 400
          ? 'Bad Request'
          : `Error ${response.status}`;
      showError(statusLabel, errorMsg);
      $loadingSection.style.display = 'none';
      $emptyState.querySelector('h3').textContent = 'Search failed';
      $emptyState.querySelector('p').textContent = 'Please check your query and try again.';
      $emptyState.style.display = 'block';
      return;
    }

    // Check if response itself indicates an error (from github_tool.py)
    if (data.status === 'error') {
      showError('API Error', data.message || 'An unexpected error occurred.');
      $loadingSection.style.display = 'none';
      $emptyState.querySelector('h3').textContent = 'Search failed';
      $emptyState.querySelector('p').textContent = data.message || 'Please try again.';
      $emptyState.style.display = 'block';
      return;
    }

    state.results = data;
    renderResults(data);
  } catch (err) {
    console.error('Fetch error:', err);
    showError(
      'Connection Error',
      'Could not reach the server. Make sure the Flask backend is running at http://127.0.0.1:5000'
    );
    $loadingSection.style.display = 'none';
    $emptyState.querySelector('h3').textContent = 'Connection failed';
    $emptyState.querySelector('p').textContent = 'Ensure the backend server is running and try again.';
    $emptyState.style.display = 'block';
  } finally {
    setLoading(false);
  }
}

// ── EVENT LISTENERS ───────────────────────────────────────────────

// Slider
$slider.addEventListener('input', (e) => {
  const val = parseInt(e.target.value, 10);
  state.maxNum = val;
  $sliderValue.textContent = val;
});

// Form submit
$form.addEventListener('submit', (e) => {
  e.preventDefault();
  const query = $input.value.trim();
  if (!query) return;
  state.query = query;
  performSearch(query, state.maxNum);
});

// Error close
$errorCloseBtn.addEventListener('click', hideError);

// Keyboard shortcut: Ctrl+K or Cmd+K to focus search
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    $input.focus();
    $input.select();
  }
});

// ── INIT ──────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    lucide.createIcons();
  }
});
