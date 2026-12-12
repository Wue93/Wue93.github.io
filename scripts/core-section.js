const sections = ['home', 'tags', 'books', 'projects', 'archive', 'about'];

hexo.extend.helper.register('core_section', function (pagePath) {
  const slug = (pagePath || '').replace(/(?:^|\/)index\.html$/, '').replace(/\/$/, '') || 'home';
  return sections.includes(slug) ? slug : null;
});

hexo.extend.helper.register('post_tag_link', function (tag) {
  return this.url_for(tag.name === '播客' ? 'projects/#projects-podcast-title' : 'tags/#' + tag.name);
});
