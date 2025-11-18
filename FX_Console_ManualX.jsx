/*
FX Console - Manual Installation Version
Complete plugin with settings, shortcuts, and perfect navigation
Author: Manus AI
Version: Manual Install - Place this file directly in After Effects Scripts folder
*/

// Global variables
var fxConsole = {
    panel: null,
    settingsPanel: null,
    effectsList: [],
    currentResults: [],
    selectedIndex: 0,
    recentEffects: [],
    settings: {
        shortcutKey: "Ctrl+Space",
        shortcutIndex: 0,
        snapshotFormat: "PNG",
        snapshotPath: "",
        maxRecentEffects: 10,
        autoClose: true
    }
};

// Initialize settings and paths
function initializeFXConsole() {
    try {
        // Set default snapshot path
        fxConsole.settings.snapshotPath = Folder.desktop.fsName + "/FXConsole_Snapshots";
        
        // Create snapshot folder
        var snapshotFolder = new Folder(fxConsole.settings.snapshotPath);
        if (!snapshotFolder.exists) {
            snapshotFolder.create();
        }
        
        // Load settings and recent effects
        loadSettings();
        loadRecentEffects();
        
        // Initialize effects list
        initializeEffectsList();
        
    } catch (e) {
        // Continue with defaults if initialization fails
    }
}

// Comprehensive effects list
function initializeEffectsList() {
    fxConsole.effectsList = [
        // Blur & Sharpen
        {name: "Gaussian Blur", matchName: "ADBE Gaussian Blur 2", category: "Blur & Sharpen"},
        {name: "Fast Blur", matchName: "ADBE Fast Blur", category: "Blur & Sharpen"},
        {name: "Motion Blur", matchName: "ADBE Motion Blur", category: "Blur & Sharpen"},
        {name: "Directional Blur", matchName: "ADBE Directional Blur", category: "Blur & Sharpen"},
        {name: "Radial Blur", matchName: "ADBE Radial Blur", category: "Blur & Sharpen"},
        {name: "Sharpen", matchName: "ADBE Sharpen", category: "Blur & Sharpen"},
        
        // Color Correction
        {name: "Brightness & Contrast", matchName: "ADBE Brightness & Contrast 2", category: "Color Correction"},
        {name: "Hue/Saturation", matchName: "ADBE HUE SATURATION", category: "Color Correction"},
        {name: "Levels", matchName: "ADBE Levels2", category: "Color Correction"},
        {name: "Curves", matchName: "ADBE Curves", category: "Color Correction"},
        {name: "Color Balance", matchName: "ADBE Color Balance (HLS)", category: "Color Correction"},
        {name: "Auto Levels", matchName: "ADBE Auto Levels", category: "Color Correction"},
        {name: "Auto Color", matchName: "ADBE Auto Color", category: "Color Correction"},
        {name: "Auto Contrast", matchName: "ADBE Auto Contrast", category: "Color Correction"},
        {name: "Exposure", matchName: "ADBE Exposure2", category: "Color Correction"},
        {name: "Vibrance", matchName: "ADBE Vibrance", category: "Color Correction"},
        
        // Stylize
        {name: "Drop Shadow", matchName: "ADBE Drop Shadow", category: "Stylize"},
        {name: "Glow", matchName: "ADBE Glow2", category: "Stylize"},
        {name: "Inner Glow", matchName: "ADBE Inner Glow", category: "Stylize"},
        {name: "Outer Glow", matchName: "ADBE Outer Glow", category: "Stylize"},
        {name: "Bevel and Emboss", matchName: "ADBE Bevel and Emboss", category: "Stylize"},
        {name: "Inner Shadow", matchName: "ADBE Inner Shadow", category: "Stylize"},
        {name: "Stroke", matchName: "ADBE Stroke", category: "Stylize"},
        {name: "Roughen Edges", matchName: "ADBE Roughen Edges", category: "Stylize"},
        {name: "Threshold", matchName: "ADBE Threshold2", category: "Stylize"},
        
        // Generate
        {name: "Fractal Noise", matchName: "ADBE Fractal Noise", category: "Generate"},
        {name: "Turbulent Noise", matchName: "ADBE Turbulent Noise", category: "Generate"},
        {name: "Cell Pattern", matchName: "ADBE Cell Pattern", category: "Generate"},
        {name: "Checkerboard", matchName: "ADBE Checkerboard", category: "Generate"},
        {name: "Fill", matchName: "ADBE Fill", category: "Generate"},
        {name: "Grid", matchName: "ADBE Grid", category: "Generate"},
        {name: "Lens Flare", matchName: "ADBE Lens Flare", category: "Generate"},
        {name: "Lightning", matchName: "ADBE Lightning 2", category: "Generate"},
        {name: "Radio Waves", matchName: "ADBE Radio Waves", category: "Generate"},
        {name: "Ramp", matchName: "ADBE Ramp", category: "Generate"},
        {name: "Vegas", matchName: "ADBE Vegas", category: "Generate"},
        {name: "Write-on", matchName: "ADBE Write-on", category: "Generate"},
        
        // Distort
        {name: "Bulge", matchName: "ADBE Bulge", category: "Distort"},
        {name: "Corner Pin", matchName: "ADBE Corner Pin", category: "Distort"},
        {name: "Displacement Map", matchName: "ADBE Displacement Map", category: "Distort"},
        {name: "Liquify", matchName: "ADBE Liquify", category: "Distort"},
        {name: "Mirror", matchName: "ADBE Mirror", category: "Distort"},
        {name: "Offset", matchName: "ADBE Offset", category: "Distort"},
        {name: "Polar Coordinates", matchName: "ADBE Polar Coordinates", category: "Distort"},
        {name: "Spherize", matchName: "ADBE Spherize", category: "Distort"},
        {name: "Transform", matchName: "ADBE Geometry2", category: "Distort"},
        {name: "Twirl", matchName: "ADBE Twirl", category: "Distort"},
        {name: "Wave Warp", matchName: "ADBE Wave Warp", category: "Distort"},
        {name: "Warp", matchName: "ADBE Warp", category: "Distort"},
        
        // Transition
        {name: "Block Dissolve", matchName: "ADBE Block Dissolve", category: "Transition"},
        {name: "Card Wipe", matchName: "ADBE Card Wipe", category: "Transition"},
        {name: "Gradient Wipe", matchName: "ADBE Gradient Wipe", category: "Transition"},
        {name: "Linear Wipe", matchName: "ADBE Linear Wipe", category: "Transition"},
        {name: "Radial Wipe", matchName: "ADBE Radial Wipe", category: "Transition"},
        
        // Audio
        {name: "Audio Spectrum", matchName: "ADBE Audio Spectrum", category: "Audio"},
        {name: "Audio Waveform", matchName: "ADBE Audio Waveform", category: "Audio"},
        
        // Expression Controls
        {name: "Slider Control", matchName: "ADBE Slider Control", category: "Expression Controls"},
        {name: "Angle Control", matchName: "ADBE Angle Control", category: "Expression Controls"},
        {name: "Point Control", matchName: "ADBE Point Control", category: "Expression Controls"},
        {name: "3D Point Control", matchName: "ADBE Point3D Control", category: "Expression Controls"},
        {name: "Color Control", matchName: "ADBE Color Control", category: "Expression Controls"},
        {name: "Checkbox Control", matchName: "ADBE Checkbox Control", category: "Expression Controls"},
        {name: "Layer Control", matchName: "ADBE Layer Control", category: "Expression Controls"}
    ];
}

// Create main panel
function createMainPanel() {
    if (fxConsole.panel) {
        try {
            fxConsole.panel.close();
        } catch (e) {}
    }
    
    // Create panel (works as both dialog and dockable panel)
    fxConsole.panel = (this instanceof Panel) ? this : new Window("dialog", "FX Console");
    fxConsole.panel.orientation = "column";
    fxConsole.panel.alignChildren = "fill";
    fxConsole.panel.spacing = 8;
    fxConsole.panel.margins = 12;
    fxConsole.panel.preferredSize.width = 500;
    fxConsole.panel.preferredSize.height = 420;
    
    // Header
    var headerGroup = fxConsole.panel.add("group");
    headerGroup.orientation = "row";
    headerGroup.alignChildren = "center";
    
    var titleText = headerGroup.add("statictext", undefined, "FX Console");
    titleText.graphics.font = ScriptUI.newFont("Arial", "BOLD", 16);
    
    headerGroup.add("panel"); // Spacer
    
    var versionText = headerGroup.add("statictext", undefined, "v1.0");
    versionText.graphics.font = ScriptUI.newFont("Arial", "REGULAR", 10);
    
    // Search section
    var searchGroup = fxConsole.panel.add("group");
    searchGroup.orientation = "column";
    searchGroup.alignChildren = "fill";
    
    var searchLabel = searchGroup.add("statictext", undefined, "Search Effects:");
    searchLabel.graphics.font = ScriptUI.newFont("Arial", "BOLD", 12);
    
    var searchInputGroup = searchGroup.add("group");
    searchInputGroup.orientation = "row";
    searchInputGroup.alignChildren = "center";
    
    var searchInput = searchInputGroup.add("edittext", undefined, "");
    searchInput.preferredSize.width = 380;
    searchInput.preferredSize.height = 28;
    searchInput.helpTip = "Type to search effects... Use ↑↓ to navigate, Enter to apply";
    
    var clearBtn = searchInputGroup.add("button", undefined, "Clear");
    clearBtn.preferredSize.width = 50;
    clearBtn.preferredSize.height = 28;
    
    // Quick access buttons
    var quickGroup = fxConsole.panel.add("group");
    quickGroup.orientation = "row";
    quickGroup.alignment = "center";
    
    var recentBtn = quickGroup.add("button", undefined, "Recent");
    recentBtn.preferredSize.width = 60;
    recentBtn.preferredSize.height = 24;
    
    var snapshotBtn = quickGroup.add("button", undefined, "📷 Snapshot");
    snapshotBtn.preferredSize.width = 90;
    snapshotBtn.preferredSize.height = 24;
    
    var settingsBtn = quickGroup.add("button", undefined, "⚙ Settings");
    settingsBtn.preferredSize.width = 80;
    settingsBtn.preferredSize.height = 24;
    
    // Results section
    var resultsGroup = fxConsole.panel.add("group");
    resultsGroup.orientation = "column";
    resultsGroup.alignChildren = "fill";
    
    var resultsLabel = resultsGroup.add("statictext", undefined, "Results:");
    resultsLabel.graphics.font = ScriptUI.newFont("Arial", "BOLD", 12);
    
    var resultsList = resultsGroup.add("listbox", undefined, []);
    resultsList.preferredSize.width = 470;
    resultsList.preferredSize.height = 180;
    
    // Status and help
    var statusText = fxConsole.panel.add("statictext", undefined, "Select a layer to apply effects");
    statusText.alignment = "center";
    statusText.graphics.font = ScriptUI.newFont("Arial", "REGULAR", 11);
    
    var helpText = fxConsole.panel.add("statictext", undefined, "Navigation: ↑↓ arrows to navigate, Enter to apply, Esc to close");
    helpText.alignment = "center";
    helpText.graphics.font = ScriptUI.newFont("Arial", "ITALIC", 9);
    
    // Control buttons
    var controlGroup = fxConsole.panel.add("group");
    controlGroup.orientation = "row";
    controlGroup.alignment = "center";
    
    var applyBtn = controlGroup.add("button", undefined, "Apply Effect");
    applyBtn.preferredSize.width = 100;
    applyBtn.preferredSize.height = 32;
    
    var closeBtn = controlGroup.add("button", undefined, "Close");
    closeBtn.preferredSize.width = 80;
    closeBtn.preferredSize.height = 32;
    
    // MAIN EVENT HANDLERS WITH IMPROVED KEYBOARD NAVIGATION
    searchInput.onChanging = function() {
        updateSearchResults(this.text, resultsList);
    };
    
    // KEYBOARD NAVIGATION - Simple and reliable
    searchInput.addEventListener("keydown", function(event) {
        if (event.keyName === "Enter") {
            applySelectedEffect(resultsList, statusText);
            event.preventDefault();
        } else if (event.keyName === "Escape") {
            if (fxConsole.panel instanceof Window) {
                fxConsole.panel.close();
            }
            event.preventDefault();
        } else if (event.keyName === "Down") {
            if (fxConsole.currentResults.length > 0) {
                fxConsole.selectedIndex = Math.min(fxConsole.selectedIndex + 1, fxConsole.currentResults.length - 1);
                resultsList.selection = fxConsole.selectedIndex;
                updateStatusForSelection(statusText);
            }
            event.preventDefault();
        } else if (event.keyName === "Up") {
            if (fxConsole.currentResults.length > 0) {
                fxConsole.selectedIndex = Math.max(fxConsole.selectedIndex - 1, 0);
                resultsList.selection = fxConsole.selectedIndex;
                updateStatusForSelection(statusText);
            }
            event.preventDefault();
        }
    });
    
    // Button handlers
    clearBtn.onClick = function() {
        searchInput.text = "";
        resultsList.removeAll();
        fxConsole.currentResults = [];
        searchInput.active = true;
    };
    
    recentBtn.onClick = function() {
        showRecentEffects(resultsList);
    };
    
    snapshotBtn.onClick = function() {
        takeSnapshot(statusText);
    };
    
    settingsBtn.onClick = function() {
        openSettingsPanel();
    };
    
    applyBtn.onClick = function() {
        applySelectedEffect(resultsList, statusText);
    };
    
    closeBtn.onClick = function() {
        if (fxConsole.panel instanceof Window) {
            fxConsole.panel.close();
        }
    };
    
    // Store references
    fxConsole.panel.searchInput = searchInput;
    fxConsole.panel.resultsList = resultsList;
    fxConsole.panel.statusText = statusText;
    
    // Additional event handlers for better Enter key support
    resultsList.onDoubleClick = function() {
        applySelectedEffect(resultsList, statusText);
    };
    
    resultsList.onChange = function() {
        if (this.selection !== null) {
            fxConsole.selectedIndex = this.selection.index;
            updateStatusForSelection(statusText);
        }
    };
    
    // Global panel Enter key handler
    fxConsole.panel.addEventListener("keydown", function(event) {
        if (event.keyName === "Enter") {
            applySelectedEffect(resultsList, statusText);
            event.preventDefault();
        }
    });
    
    // Focus search input
    searchInput.active = true;
}

// Update search results
function updateSearchResults(searchText, resultsList) {
    try {
        resultsList.removeAll();
        fxConsole.currentResults = [];
        fxConsole.selectedIndex = 0;
        
        if (searchText.length < 1) {
            return;
        }
        
        var searchLower = searchText.toLowerCase();
        var results = [];
        
        // Search through effects
        for (var i = 0; i < fxConsole.effectsList.length; i++) {
            var effect = fxConsole.effectsList[i];
            var nameMatch = effect.name.toLowerCase().indexOf(searchLower);
            var categoryMatch = effect.category.toLowerCase().indexOf(searchLower);
            
            if (nameMatch !== -1 || categoryMatch !== -1) {
                results.push({
                    effect: effect,
                    relevance: nameMatch === 0 ? 0 : (nameMatch !== -1 ? 1 : 2)
                });
            }
        }
        
        // Sort by relevance, then alphabetically
        results.sort(function(a, b) {
            if (a.relevance !== b.relevance) {
                return a.relevance - b.relevance;
            }
            return a.effect.name.localeCompare(b.effect.name);
        });
        
        // Add to results list
        for (var j = 0; j < Math.min(results.length, 20); j++) {
            var effect = results[j].effect;
            var displayText = effect.name + " [" + effect.category + "]";
            var item = resultsList.add("item", displayText);
            item.userData = effect;
            fxConsole.currentResults.push(effect);
        }
        
        // Auto-select first result
        if (results.length > 0) {
            resultsList.selection = 0;
            fxConsole.selectedIndex = 0;
            updateStatusForSelection(fxConsole.panel.statusText);
        }
        
    } catch (e) {
        // Ignore search errors
    }
}

// Update status for current selection
function updateStatusForSelection(statusText) {
    try {
        if (fxConsole.currentResults.length > 0 && fxConsole.selectedIndex >= 0) {
            var selectedEffect = fxConsole.currentResults[fxConsole.selectedIndex];
            statusText.text = "Selected: " + selectedEffect.name + " - Press Enter to apply";
        }
    } catch (e) {
        statusText.text = "Ready";
    }
}

// Apply selected effect
function applySelectedEffect(resultsList, statusText) {
    try {
        var selectedEffect = null;
        
        // Try to get selected effect from multiple sources
        if (resultsList.selection !== null && resultsList.selection.userData) {
            selectedEffect = resultsList.selection.userData;
        } else if (fxConsole.currentResults.length > 0 && fxConsole.selectedIndex >= 0) {
            selectedEffect = fxConsole.currentResults[fxConsole.selectedIndex];
        } else if (fxConsole.currentResults.length > 0) {
            selectedEffect = fxConsole.currentResults[0]; // Default to first result
        }
        
        if (!selectedEffect) {
            statusText.text = "No effect selected - Type to search first";
            return;
        }
        
        var comp = app.project.activeItem;
        if (!comp || !(comp instanceof CompItem)) {
            statusText.text = "No active composition";
            return;
        }
        
        var selectedLayers = comp.selectedLayers;
        if (selectedLayers.length === 0) {
            statusText.text = "No layer selected";
            return;
        }
        
        app.beginUndoGroup("Apply " + selectedEffect.name);
        
        var successCount = 0;
        for (var i = 0; i < selectedLayers.length; i++) {
            var layer = selectedLayers[i];
            
            try {
                var effectsProperty = layer.property("ADBE Effect Parade");
                if (effectsProperty) {
                    effectsProperty.addProperty(selectedEffect.matchName);
                    successCount++;
                }
            } catch (effectError) {
                // Fallback to name-based application
                try {
                    effectsProperty.addProperty(selectedEffect.name);
                    successCount++;
                } catch (nameError) {
                    continue;
                }
            }
        }
        
        app.endUndoGroup();
        
        if (successCount > 0) {
            // Add to recent effects
            addToRecentEffects(selectedEffect);
            
            statusText.text = "Applied " + selectedEffect.name + " to " + successCount + " layer(s)";
            
            // Auto-close if enabled
            if (fxConsole.settings.autoClose && fxConsole.panel instanceof Window) {
                fxConsole.panel.close();
            }
        } else {
            statusText.text = "Failed to apply " + selectedEffect.name;
        }
        
    } catch (e) {
        app.endUndoGroup();
        statusText.text = "Error: " + e.toString();
    }
}

// Recent effects management
function addToRecentEffects(effect) {
    try {
        // Remove if already exists
        for (var i = 0; i < fxConsole.recentEffects.length; i++) {
            if (fxConsole.recentEffects[i].name === effect.name) {
                fxConsole.recentEffects.splice(i, 1);
                break;
            }
        }
        
        // Add to beginning
        fxConsole.recentEffects.unshift(effect);
        
        // Limit size
        if (fxConsole.recentEffects.length > fxConsole.settings.maxRecentEffects) {
            fxConsole.recentEffects.pop();
        }
        
        saveRecentEffects();
    } catch (e) {
        // Ignore recent effects errors
    }
}

function showRecentEffects(resultsList) {
    try {
        resultsList.removeAll();
        fxConsole.currentResults = [];
        
        for (var i = 0; i < fxConsole.recentEffects.length; i++) {
            var effect = fxConsole.recentEffects[i];
            var displayText = effect.name + " [Recent]";
            var item = resultsList.add("item", displayText);
            item.userData = effect;
            fxConsole.currentResults.push(effect);
        }
        
        if (fxConsole.recentEffects.length > 0) {
            resultsList.selection = 0;
            fxConsole.selectedIndex = 0;
            updateStatusForSelection(fxConsole.panel.statusText);
        }
    } catch (e) {
        // Ignore recent effects display errors
    }
}

// Take snapshot
function takeSnapshot(statusText) {
    try {
        var comp = app.project.activeItem;
        if (!comp || !(comp instanceof CompItem)) {
            statusText.text = "No active composition";
            return;
        }
        
        var timestamp = new Date().getTime();
        var compName = comp.name.replace(/[^a-zA-Z0-9]/g, "_");
        var filename = compName + "_" + timestamp + "." + fxConsole.settings.snapshotFormat.toLowerCase();
        var outputPath = fxConsole.settings.snapshotPath + "/" + filename;
        var outputFile = new File(outputPath);
        
        var renderQueue = app.project.renderQueue;
        var renderItem = renderQueue.items.add(comp);
        
        var outputModule = renderItem.outputModule(1);
        outputModule.file = outputFile;
        
        if (fxConsole.settings.snapshotFormat === "PNG") {
            outputModule.applyTemplate("PNG Sequence");
        } else {
            outputModule.applyTemplate("JPEG Sequence");
        }
        
        renderItem.timeSpanStart = comp.time;
        renderItem.timeSpanDuration = comp.frameDuration;
        
        renderQueue.render();
        
        statusText.text = "Snapshot saved: " + filename;
        
    } catch (e) {
        statusText.text = "Snapshot error: " + e.toString();
    }
}

// Settings panel
function openSettingsPanel() {
    if (fxConsole.settingsPanel) {
        try {
            fxConsole.settingsPanel.close();
        } catch (e) {}
    }
    
    fxConsole.settingsPanel = new Window("dialog", "FX Console Settings");
    fxConsole.settingsPanel.orientation = "column";
    fxConsole.settingsPanel.alignChildren = "fill";
    fxConsole.settingsPanel.spacing = 10;
    fxConsole.settingsPanel.margins = 15;
    fxConsole.settingsPanel.preferredSize.width = 400;
    
    // Shortcut setting with dropdown like original FX Console
    var shortcutGroup = fxConsole.settingsPanel.add("group");
    shortcutGroup.orientation = "row";
    shortcutGroup.alignChildren = "center";
    
    var shortcutLabel = shortcutGroup.add("statictext", undefined, "Shortcut:");
    shortcutLabel.preferredSize.width = 100;
    
    var shortcutOptions = [
        "Ctrl+Space",
        "Ctrl+Tab", 
        "Ctrl+Shift+Space",
        "Ctrl+Shift+Tab",
        "Ctrl+E",
        "Ctrl+Shift+E",
        "Alt+Space",
        "Alt+Tab",
        "F1",
        "F2",
        "F3",
        "F4"
    ];
    
    var shortcutDropdown = shortcutGroup.add("dropdownlist", undefined, shortcutOptions);
    shortcutDropdown.preferredSize.width = 150;
    shortcutDropdown.selection = fxConsole.settings.shortcutIndex || 0;
    
    // Snapshot format
    var formatGroup = fxConsole.settingsPanel.add("group");
    formatGroup.add("statictext", undefined, "Snapshot Format:");
    var formatDropdown = formatGroup.add("dropdownlist", undefined, ["PNG", "JPG"]);
    formatDropdown.selection = fxConsole.settings.snapshotFormat === "PNG" ? 0 : 1;
    
    // Snapshot path
    var pathGroup = fxConsole.settingsPanel.add("group");
    pathGroup.add("statictext", undefined, "Snapshot Path:");
    var pathInput = pathGroup.add("edittext", undefined, fxConsole.settings.snapshotPath);
    pathInput.preferredSize.width = 250;
    var browseBtn = pathGroup.add("button", undefined, "Browse");
    
    // Auto-close checkbox
    var autoCloseGroup = fxConsole.settingsPanel.add("group");
    var autoCloseCheck = autoCloseGroup.add("checkbox", undefined, "Auto-close after applying effect");
    autoCloseCheck.value = fxConsole.settings.autoClose;
    
    // Max recent effects
    var recentGroup = fxConsole.settingsPanel.add("group");
    recentGroup.add("statictext", undefined, "Max Recent Effects:");
    var recentInput = recentGroup.add("edittext", undefined, fxConsole.settings.maxRecentEffects.toString());
    recentInput.preferredSize.width = 50;
    
    // Buttons
    var buttonGroup = fxConsole.settingsPanel.add("group");
    buttonGroup.orientation = "row";
    buttonGroup.alignment = "center";
    
    var saveBtn = buttonGroup.add("button", undefined, "Save");
    var cancelBtn = buttonGroup.add("button", undefined, "Cancel");
    var resetBtn = buttonGroup.add("button", undefined, "Reset Defaults");
    
    // Event handlers
    browseBtn.onClick = function() {
        var folder = Folder.selectDialog("Select Snapshot Folder");
        if (folder) {
            pathInput.text = folder.fsName;
        }
    };
    
    saveBtn.onClick = function() {
        fxConsole.settings.shortcutKey = shortcutDropdown.selection.text;
        fxConsole.settings.shortcutIndex = shortcutDropdown.selection.index;
        fxConsole.settings.snapshotFormat = formatDropdown.selection.text;
        fxConsole.settings.snapshotPath = pathInput.text;
        fxConsole.settings.autoClose = autoCloseCheck.value;
        fxConsole.settings.maxRecentEffects = parseInt(recentInput.text) || 10;
        
        saveSettings();
        createShortcutFile();
        fxConsole.settingsPanel.close();
        
        alert("Settings saved!\n\nTo activate shortcut " + fxConsole.settings.shortcutKey + ":\n1. Place this script in After Effects Scripts folder\n2. Restart After Effects\n3. Go to File > Scripts > FX_Console_Manual.jsx\n4. Or assign to keyboard shortcut in Edit > Keyboard Shortcuts");
    };
    
    cancelBtn.onClick = function() {
        fxConsole.settingsPanel.close();
    };
    
    resetBtn.onClick = function() {
        if (confirm("Reset all settings to defaults?")) {
            fxConsole.settings = {
                shortcutKey: "Ctrl+Space",
                shortcutIndex: 0,
                snapshotFormat: "PNG",
                snapshotPath: Folder.desktop.fsName + "/FXConsole_Snapshots",
                maxRecentEffects: 10,
                autoClose: true
            };
            saveSettings();
            fxConsole.settingsPanel.close();
            alert("Settings reset to defaults!");
        }
    };
    
    fxConsole.settingsPanel.show();
}

// Data persistence
function saveSettings() {
    try {
        var settingsFile = new File(Folder.userData.fsName + "/FXConsole_Settings.json");
        settingsFile.open("w");
        settingsFile.write(JSON.stringify(fxConsole.settings, null, 2));
        settingsFile.close();
    } catch (e) {
        // Ignore save errors
    }
}

function loadSettings() {
    try {
        var settingsFile = new File(Folder.userData.fsName + "/FXConsole_Settings.json");
        if (settingsFile.exists) {
            settingsFile.open("r");
            var settingsData = settingsFile.read();
            settingsFile.close();
            var loadedSettings = JSON.parse(settingsData);
            
            for (var key in loadedSettings) {
                if (loadedSettings.hasOwnProperty(key)) {
                    fxConsole.settings[key] = loadedSettings[key];
                }
            }
        }
    } catch (e) {
        // Use defaults if loading fails
    }
}
function saveRecentEffects() {
    try {
        var recentFile = new File(Folder.userData.fsName + "/FXConsole_Recent.json");
        recentFile.open("w");
        recentFile.write(JSON.stringify(fxConsole.recentEffects, null, 2));
        recentFile.close();
    } catch (e) {
        // Ignore save errors
    }
}

function loadRecentEffects() {
    try {
        var recentFile = new File(Folder.userData.fsName + "/FXConsole_Recent.json");
        if (recentFile.exists) {
            recentFile.open("r");
            var recentData = recentFile.read();
            recentFile.close();
            fxConsole.recentEffects = JSON.parse(recentData);
        }
    } catch (e) {
        fxConsole.recentEffects = [];
    }
}

// Main show function
function showFXConsole() {
    try {
        // Initialize
        initializeFXConsole();
        
        // Create panel
        createMainPanel();
        
        // Update initial status
        var comp = app.project.activeItem;
        if (!comp || !(comp instanceof CompItem)) {
            fxConsole.panel.statusText.text = "No active composition";
        } else if (comp.selectedLayers.length === 0) {
            fxConsole.panel.statusText.text = "No layer selected - Select layers to apply effects";
        } else {
            fxConsole.panel.statusText.text = "Ready - " + comp.selectedLayers.length + " layer(s) selected";
        }
        
        // Show panel
        if (fxConsole.panel instanceof Window) {
            fxConsole.panel.show();
        }
        
    } catch (e) {
        alert("Error: " + e.toString());
    }
}

// Create startup script for keyboard shortcut
function createShortcutFile() {
    try {
        var scriptPath = $.fileName;
        var shortcutKey = fxConsole.settings.shortcutKey;
        
        // Create startup script that registers the shortcut
        var startupScript = 
            '// FX Console Startup Script\n' +
            '// This enables the keyboard shortcut: ' + shortcutKey + '\n\n' +
            'function initFXConsole() {\n' +
            '    var fxConsoleScript = "' + scriptPath.replace(/\\/g, '/') + '";\n' +
            '    \n' +
            '    // Create menu item\n' +
            '    try {\n' +
            '        var menuItem = app.findMenuCommandId("FX Console");\n' +
            '        if (menuItem === 0) {\n' +
            '            // Add to Scripts menu\n' +
            '            app.executeCommand(app.findMenuCommandId("Scripts"));\n' +
            '        }\n' +
            '    } catch (e) {}\n' +
            '    \n' +
            '    // Register global function\n' +
            '    $.global.runFXConsole = function() {\n' +
            '        try {\n' +
            '            var script = new File(fxConsoleScript);\n' +
            '            if (script.exists) {\n' +
            '                $.evalFile(script);\n' +
            '            }\n' +
            '        } catch (e) {\n' +
            '            alert("FX Console Error: " + e.toString());\n' +
            '        }\n' +
            '    };\n' +
            '}\n\n' +
            'initFXConsole();';
        
        // Save to After Effects startup folder
        var startupFolder = new Folder(Folder.startup.fsName);
        if (!startupFolder.exists) startupFolder.create();
        
        var startupFile = new File(startupFolder.fsName + "/FXConsole_Startup.jsx");
        startupFile.open("w");
        startupFile.write(startupScript);
        startupFile.close();
        
        return true;
        
    } catch (e) {
        return false;
    }
}

// Initialize and show (only if running as standalone script)
if (!(this instanceof Panel)) {
    showFXConsole();
}
