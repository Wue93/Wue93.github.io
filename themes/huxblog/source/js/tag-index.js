function openLinkedTag() {
    let id;
    try {
        id = decodeURIComponent(window.location.hash.slice(1));
    } catch {
        return;
    }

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
