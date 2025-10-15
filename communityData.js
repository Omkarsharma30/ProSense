/**
 * Community Sensitivity Data Handler
 * Manages the collection and storage of user-submitted sensitivity data
 */

class CommunityDataHandler {
    constructor() {
        this.storageKey = 'communityData';
        this.initialized = false;
        this.initializeStorage();
    }

    /**
     * Initialize local storage for community data
     */
    initializeStorage() {
        try {
            const data = localStorage.getItem(this.storageKey);
            if (!data) {
                localStorage.setItem(this.storageKey, JSON.stringify([]));
            }
            this.initialized = true;
        } catch (error) {
            console.error('Failed to initialize storage:', error);
        }
    }

    /**
     * Add new sensitivity data to the community database
     * @param {Object} data - The sensitivity data to add
     * @returns {boolean} - Success status
     */
    addSensitivityData(data) {
        try {
            const existingData = this.getAllData();
            
            // Add metadata
            const enrichedData = {
                ...data,
                id: this.generateId(),
                timestamp: new Date().toISOString(),
                version: '1.0'
            };

            existingData.push(enrichedData);
            localStorage.setItem(this.storageKey, JSON.stringify(existingData));
            
            console.log('Sensitivity data added successfully');
            return true;
        } catch (error) {
            console.error('Failed to add sensitivity data:', error);
            return false;
        }
    }

    /**
     * Get all community data
     * @returns {Array} - Array of all sensitivity data
     */
    getAllData() {
        try {
            const data = localStorage.getItem(this.storageKey);
            return JSON.parse(data) || [];
        } catch (error) {
            console.error('Failed to get data:', error);
            return [];
        }
    }

    /**
     * Get data filtered by criteria
     * @param {Object} filters - Filter criteria
     * @returns {Array} - Filtered data
     */
    getFilteredData(filters) {
        const allData = this.getAllData();
        
        return allData.filter(item => {
            let matches = true;
            
            if (filters.playstyle && item.sensitivityProfile?.playstyle !== filters.playstyle) {
                matches = false;
            }
            
            if (filters.skillLevel && item.sensitivityProfile?.skillLevel !== filters.skillLevel) {
                matches = false;
            }
            
            if (filters.device && item.sensitivityProfile?.device !== filters.device) {
                matches = false;
            }
            
            if (filters.fingers && item.sensitivityProfile?.fingers !== filters.fingers) {
                matches = false;
            }
            
            return matches;
        });
    }

    /**
     * Get average sensitivity values based on filters
     * @param {Object} filters - Filter criteria
     * @returns {Object} - Average sensitivity values
     */
    getAverageSensitivity(filters) {
        const filteredData = this.getFilteredData(filters);
        
        if (filteredData.length === 0) {
            return null;
        }

        const sums = {
            camera: { thirdPerson: 0, fpp: 0 },
            ads: { redDot: 0, x2: 0, x3: 0, x4: 0, x6: 0, x8: 0 },
            gyro: { camera: 0, ads: 0 }
        };

        let gyroCount = 0;

        filteredData.forEach(item => {
            const sens = item.sensitivityValues;
            
            if (sens?.camera) {
                sums.camera.thirdPerson += sens.camera.thirdPerson || 0;
                sums.camera.fpp += sens.camera.fpp || 0;
            }
            
            if (sens?.ads) {
                sums.ads.redDot += sens.ads.redDot || 0;
                sums.ads.x2 += sens.ads.x2 || 0;
                sums.ads.x3 += sens.ads.x3 || 0;
                sums.ads.x4 += sens.ads.x4 || 0;
                sums.ads.x6 += sens.ads.x6 || 0;
                sums.ads.x8 += sens.ads.x8 || 0;
            }
            
            if (sens?.gyro?.camera !== null || sens?.gyro?.ads !== null) {
                sums.gyro.camera += sens.gyro.camera || 0;
                sums.gyro.ads += sens.gyro.ads || 0;
                gyroCount++;
            }
        });

        const count = filteredData.length;

        return {
            camera: {
                thirdPerson: Math.round(sums.camera.thirdPerson / count),
                fpp: Math.round(sums.camera.fpp / count)
            },
            ads: {
                redDot: Math.round(sums.ads.redDot / count),
                x2: Math.round(sums.ads.x2 / count),
                x3: Math.round(sums.ads.x3 / count),
                x4: Math.round(sums.ads.x4 / count),
                x6: Math.round(sums.ads.x6 / count),
                x8: Math.round(sums.ads.x8 / count)
            },
            gyro: gyroCount > 0 ? {
                camera: Math.round(sums.gyro.camera / gyroCount),
                ads: Math.round(sums.gyro.ads / gyroCount)
            } : null,
            sampleSize: count
        };
    }

    /**
     * Get statistics about community data
     * @returns {Object} - Statistics
     */
    getStatistics() {
        const allData = this.getAllData();
        
        const stats = {
            totalEntries: allData.length,
            byPlaystyle: {},
            bySkillLevel: {},
            byDevice: {},
            byFingers: {},
            lastUpdated: allData.length > 0 ? allData[allData.length - 1].timestamp : null
        };

        allData.forEach(item => {
            const profile = item.sensitivityProfile;
            
            if (profile?.playstyle) {
                stats.byPlaystyle[profile.playstyle] = (stats.byPlaystyle[profile.playstyle] || 0) + 1;
            }
            
            if (profile?.skillLevel) {
                stats.bySkillLevel[profile.skillLevel] = (stats.bySkillLevel[profile.skillLevel] || 0) + 1;
            }
            
            if (profile?.device) {
                stats.byDevice[profile.device] = (stats.byDevice[profile.device] || 0) + 1;
            }
            
            if (profile?.fingers) {
                stats.byFingers[profile.fingers] = (stats.byFingers[profile.fingers] || 0) + 1;
            }
        });

        return stats;
    }

    /**
     * Export community data as JSON
     * @returns {string} - JSON string of all data
     */
    exportData() {
        const allData = this.getAllData();
        return JSON.stringify(allData, null, 2);
    }

    /**
     * Export community data as CSV
     * @returns {string} - CSV string of all data
     */
    exportAsCSV() {
        const allData = this.getAllData();
        
        if (allData.length === 0) {
            return '';
        }

        // CSV header
        const headers = [
            'Timestamp', 'Player Name', 'UID', 'Sensitivity Name', 'Playstyle', 'Skill Level', 'Device', 'Fingers',
            // Camera Sensitivity
            'Cam TPP No Scope', 'Cam No Scope ADS', 'Cam Red Dot', 'Cam 2x', 'Cam 3x', 'Cam 4x', 'Cam 6x', 'Cam 8x',
            // ADS Sensitivity
            'ADS TPP No Scope', 'ADS No Scope ADS', 'ADS Red Dot', 'ADS 2x', 'ADS 3x', 'ADS 4x', 'ADS 6x', 'ADS 8x',
            // Gyro Sensitivity
            'Gyro TPP No Scope', 'Gyro No Scope ADS', 'Gyro Red Dot', 'Gyro 2x', 'Gyro 3x', 'Gyro 4x', 'Gyro 6x', 'Gyro 8x',
            // Gyro ADS Sensitivity
            'Gyro ADS TPP', 'Gyro ADS No Scope', 'Gyro ADS Red Dot', 'Gyro ADS 2x', 'Gyro ADS 3x', 'Gyro ADS 4x', 'Gyro ADS 6x', 'Gyro ADS 8x',
            'Notes'
        ];

        const rows = allData.map(item => [
            item.timestamp,
            item.playerInfo?.playerName || '',
            item.playerInfo?.uid || '',
            item.sensitivityProfile?.name || '',
            item.sensitivityProfile?.playstyle || '',
            item.sensitivityProfile?.skillLevel || '',
            item.sensitivityProfile?.device || '',
            item.sensitivityProfile?.fingers || '',
            // Camera
            item.sensitivityValues?.camera?.tppNoScope || '',
            item.sensitivityValues?.camera?.noScopeADS || '',
            item.sensitivityValues?.camera?.redDot || '',
            item.sensitivityValues?.camera?.x2 || '',
            item.sensitivityValues?.camera?.x3 || '',
            item.sensitivityValues?.camera?.x4 || '',
            item.sensitivityValues?.camera?.x6 || '',
            item.sensitivityValues?.camera?.x8 || '',
            // ADS
            item.sensitivityValues?.ads?.tppNoScope || '',
            item.sensitivityValues?.ads?.noScopeADS || '',
            item.sensitivityValues?.ads?.redDot || '',
            item.sensitivityValues?.ads?.x2 || '',
            item.sensitivityValues?.ads?.x3 || '',
            item.sensitivityValues?.ads?.x4 || '',
            item.sensitivityValues?.ads?.x6 || '',
            item.sensitivityValues?.ads?.x8 || '',
            // Gyro
            item.sensitivityValues?.gyro?.tppNoScope || '',
            item.sensitivityValues?.gyro?.noScopeADS || '',
            item.sensitivityValues?.gyro?.redDot || '',
            item.sensitivityValues?.gyro?.x2 || '',
            item.sensitivityValues?.gyro?.x3 || '',
            item.sensitivityValues?.gyro?.x4 || '',
            item.sensitivityValues?.gyro?.x6 || '',
            item.sensitivityValues?.gyro?.x8 || '',
            // Gyro ADS
            item.sensitivityValues?.gyroADS?.tppNoScope || '',
            item.sensitivityValues?.gyroADS?.noScopeADS || '',
            item.sensitivityValues?.gyroADS?.redDot || '',
            item.sensitivityValues?.gyroADS?.x2 || '',
            item.sensitivityValues?.gyroADS?.x3 || '',
            item.sensitivityValues?.gyroADS?.x4 || '',
            item.sensitivityValues?.gyroADS?.x6 || '',
            item.sensitivityValues?.gyroADS?.x8 || '',
            item.notes || ''
        ]);

        const csvContent = [
            headers.join(','),
            ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
        ].join('\n');

        return csvContent;
    }

    /**
     * Clear all community data (use with caution!)
     */
    clearAllData() {
        if (confirm('Are you sure you want to clear all community data? This action cannot be undone.')) {
            localStorage.setItem(this.storageKey, JSON.stringify([]));
            console.log('All community data cleared');
            return true;
        }
        return false;
    }

    /**
     * Generate a unique ID for data entries
     * @returns {string} - Unique ID
     */
    generateId() {
        return `sens_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    /**
     * Validate sensitivity data structure
     * @param {Object} data - Data to validate
     * @returns {Object} - Validation result
     */
    validateData(data) {
        const errors = [];

        // Validate player info
        if (!data.playerInfo?.playerName) {
            errors.push('Player name is required');
        }
        if (!data.playerInfo?.uid) {
            errors.push('UID is required');
        }

        // Validate sensitivity profile
        if (!data.sensitivityProfile?.name) {
            errors.push('Sensitivity name is required');
        }
        if (!data.sensitivityProfile?.playstyle) {
            errors.push('Playstyle is required');
        }
        if (!data.sensitivityProfile?.skillLevel) {
            errors.push('Skill level is required');
        }
        if (!data.sensitivityProfile?.device) {
            errors.push('Device is required');
        }
        if (!data.sensitivityProfile?.fingers) {
            errors.push('Fingers count is required');
        }

        // Validate sensitivity values
        const validateNumber = (value, name, min = 5, max = 500) => {
            if (value === null || value === undefined || value === '') {
                errors.push(`${name} is required`);
            } else if (isNaN(value) || value < min || value > max) {
                errors.push(`${name} must be between ${min} and ${max}`);
            }
        };

        // Camera Sensitivity validation
        validateNumber(data.sensitivityValues?.camera?.tppNoScope, 'Camera TPP No Scope');
        validateNumber(data.sensitivityValues?.camera?.noScopeADS, 'Camera No Scope ADS');
        validateNumber(data.sensitivityValues?.camera?.redDot, 'Camera Red Dot');
        validateNumber(data.sensitivityValues?.camera?.x2, 'Camera 2x');
        validateNumber(data.sensitivityValues?.camera?.x3, 'Camera 3x');
        validateNumber(data.sensitivityValues?.camera?.x4, 'Camera 4x');
        validateNumber(data.sensitivityValues?.camera?.x6, 'Camera 6x');
        validateNumber(data.sensitivityValues?.camera?.x8, 'Camera 8x');

        // ADS Sensitivity validation
        validateNumber(data.sensitivityValues?.ads?.tppNoScope, 'ADS TPP No Scope');
        validateNumber(data.sensitivityValues?.ads?.noScopeADS, 'ADS No Scope ADS');
        validateNumber(data.sensitivityValues?.ads?.redDot, 'ADS Red Dot');
        validateNumber(data.sensitivityValues?.ads?.x2, 'ADS 2x');
        validateNumber(data.sensitivityValues?.ads?.x3, 'ADS 3x');
        validateNumber(data.sensitivityValues?.ads?.x4, 'ADS 4x');
        validateNumber(data.sensitivityValues?.ads?.x6, 'ADS 6x');
        validateNumber(data.sensitivityValues?.ads?.x8, 'ADS 8x');

        return {
            isValid: errors.length === 0,
            errors: errors
        };
    }
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CommunityDataHandler;
}
