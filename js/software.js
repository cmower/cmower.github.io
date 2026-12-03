const repositoriesByOwner = new Map();
for (const row of document.querySelectorAll(".projects > [data-repository]")) {
  const repository = row.dataset.repository.toLowerCase();
  const [owner] = repository.split("/");
  if (!repositoriesByOwner.has(owner)) repositoriesByOwner.set(owner, new Map());
  const repositories = repositoriesByOwner.get(owner);
  if (!repositories.has(repository)) repositories.set(repository, []);
  repositories.get(repository).push(row);
}

function sortProjects(list) {
  const projects = Array.from(list.children, row => ({
    row,
    archived: Boolean(row.querySelector(".repo-archived:not([hidden])")),
    stars: Number(row.dataset.stars),
    name: row.querySelector("h3").textContent.toLowerCase(),
  }));
  projects.sort((a, b) => {
    if (a.archived !== b.archived) return a.archived ? 1 : -1;
    if (a.stars !== b.stars) return b.stars - a.stars;
    if (a.name === b.name) return 0;
    return a.name < b.name ? -1 : 1;
  });
  projects.forEach(({ row }, index) => {
    const current = list.children[index];
    if (current !== row) list.insertBefore(row, current);
  });
}

async function refreshRepositories(owner, pending) {
  const singleRepository = pending.size === 1 ? pending.keys().next().value : null;
  for (let page = 1; pending.size; page++) {
    const url = singleRepository
      ? `https://api.github.com/repos/${singleRepository}`
      : `https://api.github.com/users/${owner}/repos?per_page=100&page=${page}`;
    const response = await fetch(url);
    if (!response.ok) return;
    const data = await response.json();
    const repositories = singleRepository ? [data] : data;
    const lists = new Set();
    for (const repo of repositories) {
      const name = singleRepository || repo.full_name.toLowerCase();
      const rows = pending.get(name);
      if (!rows) continue;

      const count = repo.stargazers_count;
      for (const row of rows) {
        row.dataset.stars = count;
        const stars = row.querySelector(".repo-stars");
        stars.querySelector(".repo-star-count").textContent = count.toLocaleString("en-US");
        stars.hidden = false;
        const forks = row.querySelector(".repo-forks");
        forks.querySelector(".repo-fork-count").textContent = repo.forks_count;
        forks.hidden = false;
        row.querySelector(".repo-archived").hidden = !repo.archived;
        lists.add(row.parentElement);
      }
      pending.delete(name);
    }
    lists.forEach(sortProjects);
    if (repositories.length < 100) return;
  }
}

for (const [owner, pending] of repositoriesByOwner) {
  refreshRepositories(owner, pending).catch(() => {
    // The page already includes the saved GitHub counts and archive labels.
  });
}
