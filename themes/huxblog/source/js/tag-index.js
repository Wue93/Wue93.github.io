function openLinkedTag() {
    let id;
    try {
        id = decodeURIComponent(window.location.hash.slice(1));
    } catch {
        return;
    }

    if (id === '阅读与书影') id = '阅读与思考';
    if (id === '产品营销' || id === '内容营销') id = '营销实践';
    if (id === '城市与生活') id = '城市与地方';
    const entry = document.getElementById(id);
    if (!entry || !entry.matches('details.tag-index-entry')) return;

    entry.open = true;
    entry.scrollIntoView({ block: 'start' });
}

window.addEventListener('hashchange', openLinkedTag);
document.querySelectorAll('.tag-topic-nav .tags a').forEach(function(link) {
    link.addEventListener('click', function(event) {
        if (!event.defaultPrevented && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey &&
            link.hash === window.location.hash) {
            event.preventDefault();
            openLinkedTag();
        }
    });
});
openLinkedTag();
