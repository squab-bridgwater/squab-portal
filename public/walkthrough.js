// This deferred script runs after the portal launcher, using its card and filter logic.
(() => {
  const walkthrough = {
    name: 'Squab 3D Walkthroughs',
    description: 'All branches · Take a virtual tour or find a unit.',
    url: 'https://squab-3d-walkthrough.squab-storag-8905.chatgpt.site/?branch=all',
    status: 'Live',
    icon: 'walkthrough'
  };
  if (apps.some(app => app.url === walkthrough.url)) return;

  icons.walkthrough = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 9 5v10l-9 5-9-5V7l9-5Z"/><path d="m3 7 9 5 9-5M12 12v10M6 18.6v-6l3 1.7v6"/></svg>';
  apps.push(walkthrough);
  counts.all = apps.length;
  counts.live = apps.filter(app => app.status === 'Live').length;
  document.getElementById('allCount').textContent = counts.all;
  document.getElementById('liveCount').textContent = counts.live;
  renderApps();
})();
