document.querySelectorAll('.year-reading').forEach(function(section) {
    const controls = section.querySelector('.year-reading-controls');
    if (!controls) return;

    const track = section.querySelector('.year-reading-track');
    const count = controls.querySelector('.year-reading-count');
    const total = track.children.length;
    const activeIndex = function() {
        return Math.max(0, Math.min(total - 1, Math.round(track.scrollLeft / track.clientWidth)));
    };

    track.addEventListener('scroll', function() {
        const label = (activeIndex() + 1) + ' / ' + total;
        if (count.textContent !== label) count.textContent = label;
    }, { passive: true });

    controls.querySelectorAll('button').forEach(function(button) {
        button.addEventListener('click', function() {
            const index = (activeIndex() + Number(button.dataset.readingStep) + total) % total;
            track.scrollLeft = index * track.clientWidth;
        });
    });
    controls.hidden = false;
});
