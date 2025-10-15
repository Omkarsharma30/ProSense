
// Subscribe Popup Functionality
document.addEventListener('DOMContentLoaded', () => {
    const popup = document.getElementById('subscribePopup');
    const closeBtn = document.getElementById('closePopup');
    const subscribeBtn = document.getElementById('subscribeBtn');
    
    // Check if user has already interacted with the popup and if 1 hour has passed
    const popupData = localStorage.getItem('popupInteracted');
    const popupTimestamp = localStorage.getItem('popupTimestamp');
    const currentTime = new Date().getTime();
    const oneHour = 60 * 60 * 1000; // 1 hour in milliseconds
    
    // Clear data if more than 1 hour has passed
    if (popupTimestamp && (currentTime - popupTimestamp > oneHour)) {
        localStorage.removeItem('popupInteracted');
        localStorage.removeItem('popupTimestamp');
    }
    
    const hasInteracted = localStorage.getItem('popupInteracted');
    
    if (!hasInteracted) {
        // Show popup and prevent page scroll
        popup.classList.remove('hidden');
        document.body.classList.add('popup-active');
        
        // Close button is hidden by default (display: none in CSS)
        // User must click subscribe button to proceed
        
        // Handle subscribe button click
        subscribeBtn.addEventListener('click', () => {
            // Mark as interacted with timestamp
            localStorage.setItem('popupInteracted', 'true');
            localStorage.setItem('popupTimestamp', currentTime.toString());
            
            // Show thank you message
            showThankYouMessage();
            
            // Hide popup after a delay (10 seconds)
            setTimeout(() => {
                popup.classList.add('hidden');
                document.body.classList.remove('popup-active');
            }, 10000);
        });
    } else {
        // User has already interacted, hide popup
        popup.classList.add('hidden');
    }
    
    // Optional: Allow close button after some time (30 seconds)
    // Uncomment if you want to enable this feature
    /*
    setTimeout(() => {
        closeBtn.style.display = 'flex';
        closeBtn.addEventListener('click', () => {
            localStorage.setItem('popupInteracted', 'true');
            localStorage.setItem('popupTimestamp', currentTime.toString());
            popup.classList.add('hidden');
            document.body.classList.remove('popup-active');
        });
    }, 30000); // 30 seconds
    */
});

function showThankYouMessage() {
    const popup = document.getElementById('subscribePopup');
    const popupContent = popup.querySelector('.popup-content');
    
    // Store original content
    const originalHTML = popupContent.innerHTML;
    
    // Show thank you message
    popupContent.innerHTML = `
        <div class="popup-icon" style="animation: iconPulse 1s ease-in-out 2;">
            <i class="fas fa-heart" style="color: #ff0066;"></i>
        </div>
        <h2 style="color: var(--primary-color); margin-bottom: 15px;">Thank You for Your Support! 💚</h2>
        <p style="color: var(--text-secondary); margin-bottom: 20px;">
            Your interest means a lot! I'm currently working on creating awesome gaming content and tools.
        </p>
        <p style="color: var(--warning-color); font-weight: 600; font-size: 18px; margin-bottom: 20px;">
            <i class="fab fa-youtube"></i> YouTube Channel Coming Soon!
        </p>
        <p style="color: var(--text-secondary); font-size: 14px;">
            Stay tuned for sensitivity guides, gaming tips, and exclusive tools for Scarfall 2.0 players!
        </p>
        <div style="margin-top: 25px; padding: 15px; background: rgba(0, 255, 136, 0.1); border-radius: 10px; border: 1px solid var(--primary-color);">
            <p style="color: var(--primary-color); font-weight: 600; margin: 0;">
                <i class="fas fa-gamepad"></i> Enjoy using ProSense!
            </p>
        </div>
    `;
    
    // Add a subtle success animation
    popupContent.style.animation = 'popupSlideIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
}
