document.addEventListener('keydown', function(e) {
    if (
        (e.ctrlKey || e.metaKey) &&
        e.shiftKey &&
        e.keyCode === 74
    ) {
        e.preventDefault();
        console.log("Access to Developer Tools is restricted.");
    }
});