export function renderCards(container, items) {
  container.innerHTML = '';

  if (items.length === 0) {
    container.innerHTML = '<p>Нічого не знайдено за вашим запитом.</p>';
    return;
  }

  const fragment = document.createDocumentFragment();

  for (const item of items) {
    const card = document.createElement('article');
    card.className = 'card';

    const badge = document.createElement('span');
    badge.className = item.featured ? 'card__badge card__badge--featured' : 'card__badge';
    badge.textContent = item.category;

    const title = document.createElement('h2');
    title.className = 'card__title';
    title.textContent = item.title;

    const desc = document.createElement('p');
    desc.className = 'card__desc';
    desc.textContent = item.description;

    card.append(badge, title, desc);
    fragment.append(card);
  }

  container.append(fragment);
}
