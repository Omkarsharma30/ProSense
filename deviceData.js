// Device database for cascading selection
const deviceData = {
    phone: {
        'Xiaomi / Redmi / Poco': {
            'Redmi Note 13 Pro': 'phone-budget',
            'Redmi Note 12 Pro': 'phone-budget',
            'Redmi Note 11 Pro': 'phone-budget',
            'Poco X6 Pro': 'phone-budget',
            'Poco X5 Pro': 'phone-budget',
            'Poco F6': 'phone',
            'Poco F5': 'phone',
            'Poco F6 Pro': 'phone-gaming',
            'Xiaomi 14': 'phone-flagship',
            'Xiaomi 14 Pro': 'phone-flagship',
            'Xiaomi 13 Pro': 'phone-flagship'
        },
        'Realme': {
            'Realme Narzo 70': 'phone-budget',
            'Realme Narzo 60': 'phone-budget',
            'Realme 11 Pro': 'phone-budget',
            'Realme GT 6': 'phone',
            'Realme GT 5': 'phone',
            'Realme 12 Pro+': 'phone'
        },
        'Samsung': {
            'Galaxy M35': 'phone-budget',
            'Galaxy M34': 'phone-budget',
            'Galaxy A34': 'phone-budget',
            'Galaxy A54': 'phone',
            'Galaxy S23 FE': 'phone',
            'Galaxy S24': 'phone-flagship',
            'Galaxy S24+': 'phone-flagship',
            'Galaxy S24 Ultra': 'phone-flagship',
            'Galaxy S23 Ultra': 'phone-flagship'
        },
        'OnePlus': {
            'OnePlus Nord CE 3': 'phone-budget',
            'OnePlus Nord CE 4': 'phone-budget',
            'OnePlus Nord 4': 'phone',
            'OnePlus 11R': 'phone',
            'OnePlus 12R': 'phone',
            'OnePlus 11': 'phone-flagship',
            'OnePlus 12': 'phone-flagship',
            'OnePlus 12 (Gaming)': 'phone-gaming'
        },
        'iQOO': {
            'iQOO Z9': 'phone-budget',
            'iQOO Z7 Pro': 'phone-budget',
            'iQOO Neo 9 Pro': 'phone',
            'iQOO Neo 7 Pro': 'phone',
            'iQOO 11': 'phone-flagship',
            'iQOO 12': 'phone-flagship',
            'iQOO 12 (Gaming)': 'phone-gaming'
        },
        'Vivo': {
            'Vivo T3': 'phone-budget',
            'Vivo T2 Pro': 'phone-budget',
            'Vivo V30 Pro': 'phone',
            'Vivo V29 Pro': 'phone',
            'Vivo X100 Pro': 'phone-flagship',
            'Vivo X90 Pro': 'phone-flagship'
        },
        'Motorola': {
            'Edge 40 Neo': 'phone-budget',
            'Edge 40': 'phone-budget',
            'Edge 50 Pro': 'phone',
            'Edge 50 Fusion': 'phone'
        },
        'Nothing': {
            'Nothing Phone (2a)': 'phone',
            'Nothing Phone (2)': 'phone',
            'Nothing Phone (1)': 'phone'
        },
        'Google Pixel': {
            'Pixel 8a': 'phone',
            'Pixel 7a': 'phone',
            'Pixel 9 Pro': 'phone-flagship',
            'Pixel 8 Pro': 'phone-flagship',
            'Pixel 8': 'phone-flagship'
        },
        'Apple iPhone': {
            'iPhone 15': 'phone-flagship',
            'iPhone 15 Plus': 'phone-flagship',
            'iPhone 15 Pro': 'phone-flagship',
            'iPhone 15 Pro Max': 'phone-flagship',
            'iPhone 14 Pro': 'phone-flagship',
            'iPhone 14': 'phone-flagship',
            'iPhone 13': 'phone-flagship'
        },
        'Gaming Phones': {
            'ASUS ROG Phone 8': 'phone-gaming',
            'ASUS ROG Phone 7': 'phone-gaming',
            'Red Magic 9 Pro': 'phone-gaming',
            'Red Magic 8 Pro': 'phone-gaming',
            'Black Shark 5 Pro': 'phone-gaming'
        },
        'Other Device': {
            '❓ Generic Phone': 'phone-other'
        }
    },
    tablet: {
        'Samsung': {
            'Galaxy Tab S9': 'tablet',
            'Galaxy Tab S9+': 'tablet',
            'Galaxy Tab S9 FE': 'tablet',
            'Galaxy Tab S8': 'tablet',
            'Galaxy Tab A9': 'tablet'
        },
        'Xiaomi': {
            'Xiaomi Pad 6': 'tablet',
            'Xiaomi Pad 6 Pro': 'tablet',
            'Xiaomi Pad 5': 'tablet'
        },
        'OnePlus': {
            'OnePlus Pad 2': 'tablet',
            'OnePlus Pad': 'tablet'
        },
        'Other Android': {
            'Realme Pad 2': 'tablet',
            'Realme Pad X': 'tablet',
            'Lenovo Tab P12': 'tablet',
            'Lenovo Tab P11': 'tablet',
            'Oppo Pad Air': 'tablet',
            'Honor Pad 9': 'tablet'
        },
        'Apple iPad': {
            'iPad (10th Gen)': 'tablet-ipad',
            'iPad (9th Gen)': 'tablet-ipad',
            'iPad Air (M2)': 'tablet-ipad',
            'iPad Air (M1)': 'tablet-ipad',
            'iPad Pro 11" (M4)': 'tablet-ipad',
            'iPad Pro 12.9" (M2)': 'tablet-ipad',
            'iPad Mini (6th Gen)': 'tablet-ipad'
        },
        'Other Device': {
            '❓ Generic Tablet': 'tablet-other'
        }
    }
};

// Device recommendations based on specifications
const deviceRecommendations = {
    // Budget phones - similar specs to popular budget models
    'phone-budget-recommendations': [
        'Redmi Note 13 Pro',
        'Realme Narzo 70',
        'Samsung Galaxy M34',
        'Poco X6 Pro'
    ],
    // Mid-range phones
    'phone-recommendations': [
        'Nothing Phone (2)',
        'OnePlus 11R',
        'iQOO Neo 9 Pro',
        'Realme GT 6'
    ],
    // Flagship phones
    'phone-flagship-recommendations': [
        'Samsung Galaxy S24',
        'OnePlus 12',
        'Google Pixel 9 Pro',
        'iPhone 15 Pro'
    ],
    // Gaming phones
    'phone-gaming-recommendations': [
        'ASUS ROG Phone 8',
        'Red Magic 9 Pro',
        'iQOO 12 (Gaming)'
    ],
    // Tablets
    'tablet-recommendations': [
        'Samsung Galaxy Tab S9',
        'OnePlus Pad 2',
        'Xiaomi Pad 6'
    ],
    'tablet-ipad-recommendations': [
        'iPad Air (M2)',
        'iPad Pro 11" (M4)'
    ]
};

// Initialize device selection cascading
document.addEventListener('DOMContentLoaded', () => {
    const deviceTypeSelect = document.getElementById('deviceType');
    const brandSelect = document.getElementById('brand');
    const modelSelect = document.getElementById('device');
    const brandGroup = document.getElementById('brandGroup');
    const modelGroup = document.getElementById('modelGroup');

    // When device type changes (Phone/Tablet)
    deviceTypeSelect.addEventListener('change', () => {
        const deviceType = deviceTypeSelect.value;
        
        // Reset and hide subsequent selects
        brandSelect.innerHTML = '<option value="">-- Select Brand --</option>';
        modelSelect.innerHTML = '<option value="">-- Select Model --</option>';
        modelGroup.style.display = 'none';
        
        if (deviceType) {
            // Show helpful message
            const deviceTypeName = deviceType === 'phone' ? 'Phone' : 'Tablet';
            
            // Populate brands
            const brands = Object.keys(deviceData[deviceType]);
            brands.forEach(brand => {
                const option = document.createElement('option');
                option.value = brand;
                option.textContent = brand;
                brandSelect.appendChild(option);
            });
            brandGroup.style.display = 'block';
            
            // Add a friendly note at the top
            const noteOption = document.createElement('option');
            noteOption.value = '';
            noteOption.textContent = `-- Select Your ${deviceTypeName} Brand --`;
            noteOption.disabled = true;
            noteOption.selected = true;
            brandSelect.insertBefore(noteOption, brandSelect.firstChild);
        } else {
            brandGroup.style.display = 'none';
        }
    });

    // When brand changes
    brandSelect.addEventListener('change', () => {
        const deviceType = deviceTypeSelect.value;
        const brand = brandSelect.value;
        
        // Reset model select
        modelSelect.innerHTML = '<option value="">-- Select Model --</option>';
        
        if (brand && deviceType) {
            // Populate models
            const models = deviceData[deviceType][brand];
            Object.keys(models).forEach(model => {
                const option = document.createElement('option');
                option.value = models[model];
                option.textContent = model;
                option.dataset.fullName = model; // Store full model name
                modelSelect.appendChild(option);
            });
            
            // Add "Device Not Listed?" option at the end for all brands
            const divider = document.createElement('option');
            divider.disabled = true;
            divider.textContent = '─────────────────────';
            modelSelect.appendChild(divider);
            
            const notListedOption = document.createElement('option');
            notListedOption.value = deviceType === 'phone' ? 'phone-recommendation' : 'tablet-recommendation';
            notListedOption.textContent = '🔍 My Device Not Listed? (Get Recommendation)';
            notListedOption.dataset.fullName = 'Device Recommendation';
            modelSelect.appendChild(notListedOption);
            
            modelGroup.style.display = 'block';
            
            // Add a friendly note at the top
            const noteOption = document.createElement('option');
            noteOption.value = '';
            noteOption.textContent = `-- Select Your ${brand} Model --`;
            noteOption.disabled = true;
            noteOption.selected = true;
            modelSelect.insertBefore(noteOption, modelSelect.firstChild);
        } else {
            modelGroup.style.display = 'none';
        }
    });

    // Handle device recommendation selection
    modelSelect.addEventListener('change', () => {
        const selectedValue = modelSelect.value;
        
        if (selectedValue === 'phone-recommendation' || selectedValue === 'tablet-recommendation') {
            showRecommendationModal(selectedValue);
        }
    });
});

// Show device recommendation modal
function showRecommendationModal(recommendationType) {
    const isPhone = recommendationType === 'phone-recommendation';
    const deviceType = isPhone ? 'Phone' : 'Tablet';
    
    // Create modal overlay
    const overlay = document.createElement('div');
    overlay.className = 'recommendation-modal-overlay';
    overlay.innerHTML = `
        <div class="recommendation-modal glass-card">
            <h3 class="modal-title">
                <span class="icon">🔍</span>
                Device Not Listed? We Can Help!
            </h3>
            
            <p class="modal-description">
                Don't worry! If your ${deviceType.toLowerCase()} model isn't in our list, we'll recommend a similar device based on your ${deviceType.toLowerCase()}'s specifications.
            </p>
            
            <div class="recommendation-options">
                <h4>📱 Choose based on your ${deviceType} category:</h4>
                
                ${isPhone ? `
                    <button class="recommendation-btn" data-category="phone-budget">
                        <span class="rec-icon">💰</span>
                        <div class="rec-content">
                            <strong>Budget ${deviceType}</strong>
                            <small>₹10K - ₹20K | 60Hz-90Hz | Mid-range processor</small>
                        </div>
                    </button>
                    
                    <button class="recommendation-btn" data-category="phone">
                        <span class="rec-icon">📱</span>
                        <div class="rec-content">
                            <strong>Mid-Range ${deviceType}</strong>
                            <small>₹20K - ₹40K | 90Hz-120Hz | Good processor</small>
                        </div>
                    </button>
                    
                    <button class="recommendation-btn" data-category="phone-flagship">
                        <span class="rec-icon">🔥</span>
                        <div class="rec-content">
                            <strong>Flagship ${deviceType}</strong>
                            <small>₹40K+ | 120Hz+ | Top processor (SD 8 Gen/A16+)</small>
                        </div>
                    </button>
                    
                    <button class="recommendation-btn" data-category="phone-gaming">
                        <span class="rec-icon">🎮</span>
                        <div class="rec-content">
                            <strong>Gaming ${deviceType}</strong>
                            <small>144Hz+ | Gaming processor | Trigger buttons</small>
                        </div>
                    </button>
                ` : `
                    <button class="recommendation-btn" data-category="tablet">
                        <span class="rec-icon">📲</span>
                        <div class="rec-content">
                            <strong>Android Tablet</strong>
                            <small>10"-11" screen | Android OS</small>
                        </div>
                    </button>
                    
                    <button class="recommendation-btn" data-category="tablet-ipad">
                        <span class="rec-icon">🍎</span>
                        <div class="rec-content">
                            <strong>iPad</strong>
                            <small>Apple iPad | iOS/iPadOS</small>
                        </div>
                    </button>
                `}
                
                <button class="recommendation-btn rec-btn-other" data-category="${isPhone ? 'phone-other' : 'tablet-other'}">
                    <span class="rec-icon">❓</span>
                    <div class="rec-content">
                        <strong>Not Sure / Generic</strong>
                        <small>Use default settings</small>
                    </div>
                </button>
            </div>
            
            <div class="modal-actions">
                <button class="btn-cancel" onclick="closeRecommendationModal()">
                    <span>❌</span> Cancel
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(overlay);
    
    // Add event listeners to recommendation buttons
    const recButtons = overlay.querySelectorAll('.recommendation-btn');
    recButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            applyRecommendation(category, isPhone);
            closeRecommendationModal();
        });
    });
    
    // Close on overlay click
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeRecommendationModal();
        }
    });
}

// Close recommendation modal
function closeRecommendationModal() {
    const modal = document.querySelector('.recommendation-modal-overlay');
    if (modal) {
        modal.remove();
    }
    
    // Reset device select
    const modelSelect = document.getElementById('device');
    modelSelect.value = '';
}

// Apply recommendation
function applyRecommendation(category, isPhone) {
    const modelSelect = document.getElementById('device');
    const recommendationKey = category + '-recommendations';
    
    // Set the device value to the category type
    modelSelect.value = category;
    
    // Get recommended devices
    const recommendations = deviceRecommendations[recommendationKey] || [];
    const recommendedDevice = recommendations[0] || (isPhone ? 'Generic Phone' : 'Generic Tablet');
    
    // Create a custom option with recommendation info
    const existingOption = Array.from(modelSelect.options).find(opt => opt.value === category);
    if (existingOption) {
        existingOption.dataset.fullName = `${recommendedDevice} (Recommended Similar)`;
    } else {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = `${recommendedDevice} (Similar)`;
        option.dataset.fullName = `${recommendedDevice} (Recommended Similar)`;
        option.selected = true;
        modelSelect.appendChild(option);
    }
    
    // Show success message
    const calculator = window.sensitivityCalculator;
    if (calculator) {
        calculator.showToast(`✅ Using settings similar to ${recommendedDevice}`, '🎯');
    }
}

// Make close function globally accessible
window.closeRecommendationModal = closeRecommendationModal;
