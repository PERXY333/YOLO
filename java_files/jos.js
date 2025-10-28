document.addEventListener('DOMContentLoaded', () => {
    // 1. Get the elements
    const logoContainer = document.getElementById('logo-container'); 
    const logo = document.querySelector('.main-logo');
    const titleContainer = document.getElementById('title-container'); 
    const boxCount = 3; 
    
    // CRITICAL FIX: Animation Lock Flag
    let isAnimating = false; 

    // 2. Define the timing sequence
    const ANIMATION_DURATION = 2000; 
    const INTRO_DELAY = 1000; 
    const ITEM_SPAWN_DURATION = 800; // Time for items to move/fade in (from CSS)

    // Function to create and position the menu options (UNMODIFIED)
    function spawnItems() {
        const itemWidth = 150;
        const spacing = 30; // Increased spacing
        const itemStackHeight = 40 + spacing; 
        const stackHeight = boxCount * itemStackHeight - spacing;
        
        const logoHalfScaledWidth = 100; 
        const menuOffset = 15;          
        const distanceToMove = logoHalfScaledWidth + menuOffset + (itemWidth / 2);
        const finalX = -1 * distanceToMove; 

        for (let i = 0; i < boxCount; i++) {
            const box = document.createElement('div');
            box.classList.add('item-box');
            box.textContent = `EXAMPLE OPTIONS # ${i + 1}`;
            
            box.addEventListener('click', () => {
                alert(`Clicked ${box.textContent}!`);
            });

            logoContainer.appendChild(box); 
            const topOffset = (i * itemStackHeight) - (stackHeight / 2);

            setTimeout(() => {
                box.style.transform = `translate(${finalX}px, ${topOffset}px)`; 
                box.classList.add('visible'); 
            }, 10); 
        }
    }

    // Function to remove menu options (UNMODIFIED)
    function resetItems() {
         logoContainer.querySelectorAll('.item-box').forEach(box => {
            box.classList.remove('visible'); 
            box.style.opacity = '0'; 
            
            setTimeout(() => {
                 box.remove();
            }, 50); 
        });
    }

    // Function to handle the staggered fade-in (Intro Animation)
    function startStaggeredFade() {
        logoContainer.classList.add('show');
        logo.classList.add('show');
        
        setTimeout(() => {
            titleContainer.classList.add('show');
            attachClickListener();
        }, INTRO_DELAY);
    }
    
    // Function to handle the main interaction
    function attachClickListener() {
        logo.style.cursor = 'pointer'; 
        
        logo.addEventListener('click', function() {
            // Check the lock flag
            if (isAnimating) {
                return; // Ignore click if animation is running
            }
            
            // Lock the animation
            isAnimating = true; 

            const isActive = logo.classList.contains('active');
            
            if (isActive) {
                // --- RESET STATE ---
                resetItems(); 
                
                logo.classList.remove('active');
                titleContainer.classList.remove('active');
                
                // Unlock the animation after the main logo/title reset time
                setTimeout(() => {
                    isAnimating = false;
                    console.log('Reset complete. Animation unlocked.');
                }, ANIMATION_DURATION); 
                
            } else {
                // --- ACTIVATE STATE ---
                logo.classList.add('active');
                titleContainer.classList.add('active'); 
                
                // Wait for the logo/title animation to complete before spawning items
                setTimeout(() => {
                    spawnItems();
                    
                    // Unlock the animation after the items have fully spawned/faded in
                    setTimeout(() => {
                        isAnimating = false;
                        console.log('Activation complete. Animation unlocked.');
                    }, ITEM_SPAWN_DURATION);

                }, ANIMATION_DURATION); 
            }
        });
    }

    // Start the animation when the DOM is fully loaded
    startStaggeredFade();
});