document.addEventListener('DOMContentLoaded', () => {
    // Variable to control how slow the scrolling is. Smaller = Slower.
    const scrollAmount = 80; 

    // Variable to store the current position
    let targetScroll = window.scrollY;
    let scrolling = false;

    // Function to handle the custom animation
    const animateScroll = () => {
        if (!scrolling) return;
        
        // Calculate the difference between current position and target position
        const diff = targetScroll - window.scrollY;
        
        // If the difference is negligible, stop the animation
        if (Math.abs(diff) < 1) {
            window.scrollTo(0, targetScroll);
            scrolling = false;
            return;
        }

        // Move a fraction of the distance towards the target scroll position
        window.scrollTo(0, window.scrollY + diff * 0.1); 

        // Request the next animation frame
        requestAnimationFrame(animateScroll);
    };

    // Intercept the default scroll behavior
    window.addEventListener('wheel', (e) => {
        e.preventDefault(); // Stop the default, fast scroll

        // Determine the direction (normalize the delta value)
        const direction = e.deltaY > 0 ? 1 : -1;
        
        // Update the target scroll position
        targetScroll = Math.max(0, targetScroll + direction * scrollAmount); 

        // Start the animation loop if it's not already running
        if (!scrolling) {
            scrolling = true;
            requestAnimationFrame(animateScroll);
        }
    }, { passive: false }); // Use { passive: false } to allow e.preventDefault()
});