const fallbackItems = [
  {
    id: 1,
    title: 'Webpack 5',
    category: 'tools',
    description: 'Збирач модулів із підтримкою loaders, plugins та splitChunks.',
    featured: true,
  },
  {
    id: 2,
    title: 'MiniCssExtractPlugin',
    category: 'tools',
    description: 'Винесення скомпільованих стилів в окремий CSS-файл із contenthash.',
    featured: true,
  },
  {
    id: 3,
    title: 'Sass (SCSS)',
    category: 'frontend',
    description: 'Препроцесор CSS зі змінними, домішками, функціями та @use.',
    featured: false,
  },
  {
    id: 4,
    title: 'ES Modules',
    category: 'frontend',
    description: 'Стандартизований формат модулів JavaScript (import / export).',
    featured: false,
  },
  {
    id: 5,
    title: 'REST API Proxy',
    category: 'backend',
    description: 'Перенаправлення запитів /api через devServer для уникнення CORS.',
    featured: false,
  },
  {
    id: 6,
    title: 'ESLint 10 + Prettier',
    category: 'tools',
    description: 'Статичний аналіз коду та автоматичне єдине форматування.',
    featured: true,
  },
];

export async function fetchItems(apiUrl) {
  try {
    const response = await fetch(`${apiUrl}/items`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.json();
  } catch {
    return fallbackItems;
  }
}
