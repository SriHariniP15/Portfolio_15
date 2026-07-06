/* ==========================================================================
   Sriharini Peddagolla - Projects Sandbox Simulators
   Fact Verifier, SevaSetu Router, and LifeLens XGBoost/SHAP
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initSandboxTabs();
    initFactVerifierDemo();
    initSevaSetuDemo();
    initLifeLensDemo();
});

/* ==========================================================================
   1. Sandbox Tab-Switching Mechanism
   ========================================================================== */
function initSandboxTabs() {
    const tabs = document.querySelectorAll('.sandbox-tab');
    const panels = document.querySelectorAll('.sandbox-panel');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active classes
            tabs.forEach(t => t.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));
            
            // Add active to current
            tab.classList.add('active');
            const targetProj = tab.getAttribute('data-project');
            const targetPanel = document.querySelector(`.sandbox-panel[id-panel="${targetProj}"]`);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
}

/* Helper to simulate console logging with timestamps and typing states */
function writeConsole(consoleId, text, type = '') {
    const consoleBody = document.getElementById(consoleId);
    if (!consoleBody) return;
    
    const line = document.createElement('div');
    line.className = `console-line ${type}`;
    
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    line.innerHTML = `<span style="color: #64748b;">[${time}]</span> ${text}`;
    
    consoleBody.appendChild(line);
    consoleBody.scrollTop = consoleBody.scrollHeight;
}

function clearConsole(consoleId) {
    const consoleBody = document.getElementById(consoleId);
    if (consoleBody) consoleBody.innerHTML = '';
}

/* ==========================================================================
   2. YouTube Fact Verifier Simulator
   ========================================================================== */
function initFactVerifierDemo() {
    const urlInput = document.getElementById('yt-url');
    const runBtn = document.getElementById('run-fact-check');
    const consoleId = 'fact-verifier-console';
    const visualId = 'fact-verifier-visual';
    const sampleBtns = document.querySelectorAll('#panel-fact-verifier .sample-btn, [id-panel="fact-verifier"] .sample-btn');
    
    // Setup sample click loaders
    sampleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            urlInput.value = btn.getAttribute('data-url');
        });
    });
    
    if (!runBtn) return;
    
    runBtn.addEventListener('click', () => {
        let url = urlInput.value.trim();
        if (!url) {
            url = "https://www.youtube.com/watch?v=ApolloMoonLandingFacts";
            urlInput.value = url;
        }
        
        // Block button during run
        runBtn.disabled = true;
        clearConsole(consoleId);
        document.getElementById(visualId).innerHTML = '';
        
        writeConsole(consoleId, `Initialising Fact Verification Pipeline for Target URL: ${url}`, 'info');
        
        // Timeout timeline to simulate loading stages
        setTimeout(() => {
            writeConsole(consoleId, "Stage 1/4: Downloading YouTube audio stream descriptor metadata...", 'info');
        }, 600);
        
        setTimeout(() => {
            writeConsole(consoleId, "Stage 2/4: Running OpenAI Whisper-medium speech-to-text translation engine...", 'info');
            writeConsole(consoleId, ">> Transcription: Completed. Character Count: 14,821 characters extracted.", 'success');
        }, 1500);
        
        setTimeout(() => {
            writeConsole(consoleId, "Stage 3/4: Parsing text blocks for active claims. Running NLP POS-tagger & chunker...", 'info');
            writeConsole(consoleId, ">> Found 3 major checkable assertions.", 'warning');
        }, 2400);

        setTimeout(() => {
            writeConsole(consoleId, "Stage 4/4: Connecting to Google Fact Check Explorer and local knowledge base...", 'info');
            writeConsole(consoleId, ">> Running Gemini 1.5 Pro evaluation on claims discrepancy metrics...", 'info');
        }, 3300);

        setTimeout(() => {
            writeConsole(consoleId, "Pipeline Completed Successfully. Manual effort saved: 86%. Rendering analysis dashboard.", 'success');
            runBtn.disabled = false;
            
            // Render claim report cards in output visual area
            renderFactReport(url);
        }, 4500);
    });
    
    function renderFactReport(url) {
        const visualContainer = document.getElementById(visualId);
        visualContainer.innerHTML = '';
        
        let claims = [];
        
        if (url.includes("Moon")) {
            claims = [
                {
                    text: "The Apollo 11 moon landing flag waves because of wind in space.",
                    status: "false",
                    explanation: "NASA astronauts rotated and shook the flag pole to stick it into the ground, which set the fabric in motion. There is no air or wind in the lunar vacuum."
                },
                {
                    text: "There are no stars in the background of Apollo moon photographs.",
                    status: "false",
                    explanation: "Lunar surface photos were taken during the lunar daytime. The camera exposure times were set fast to capture bright spacesuits and soil, making faint stars invisible."
                },
                {
                    text: "Factual lunar coordinates of the Apollo landing sites can be seen by modern telescopes.",
                    status: "verified",
                    explanation: "Lunar Reconnaissance Orbiter (LRO) has photographed all landing spots, showing footprints, lander modules, and equipment left behind."
                }
            ];
        } else {
            // Default or Climate change myths
            claims = [
                {
                    text: "Volcanic eruptions emit more CO2 annually than human industrial output.",
                    status: "false",
                    explanation: "Scientific consensus and USGS measurements show human activities emit roughly 60 times more carbon dioxide than all volcanic activity combined."
                },
                {
                    text: "The global temperature averages have risen steadily over the past century.",
                    status: "verified",
                    explanation: "NOAA, NASA, and global weather arrays show a clear, statistically significant temperature rise of approximately 1°C since the late 19th century."
                },
                {
                    text: "Greenhouse effect plays a minor role compared to solar radiation fluctuations.",
                    status: "unverified",
                    explanation: "While solar activity affects climate, modern warming trends show the sun's energy has been stable, whereas greenhouse gas retention has significantly accelerated."
                }
            ];
        }
        
        claims.forEach(c => {
            const card = document.createElement('div');
            card.className = 'fact-report-card';
            
            const statusLabel = c.status === 'verified' ? 'Verified' : (c.status === 'false' ? 'False/Misleading' : 'Undecided');
            
            card.innerHTML = `
                <div class="fact-report-header">
                    <span class="fact-claim">"${c.text}"</span>
                    <span class="fact-status status-${c.status}">${statusLabel}</span>
                </div>
                <div class="fact-explanation">${c.explanation}</div>
            `;
            visualContainer.appendChild(card);
        });
    }
}

/* ==========================================================================
   3. SevaSetu Grievance Classifier Simulator
   ========================================================================== */
function initSevaSetuDemo() {
    const textInput = document.getElementById('grievance-text');
    const runBtn = document.getElementById('run-sevasetu');
    const consoleId = 'sevasetu-console';
    const visualId = 'sevasetu-visual';
    const sampleBtns = document.querySelectorAll('#panel-sevasetu .sample-btn, [id-panel="sevasetu"] .sample-btn');
    
    sampleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            textInput.value = btn.getAttribute('data-text');
        });
    });
    
    if (!runBtn) return;
    
    runBtn.addEventListener('click', () => {
        const text = textInput.value.trim();
        if (!text) {
            writeConsole(consoleId, "Error: Grievance description field cannot be left blank.", "warning");
            return;
        }
        
        runBtn.disabled = true;
        clearConsole(consoleId);
        document.getElementById(visualId).innerHTML = '';
        
        writeConsole(consoleId, "Recieved citizen grievance ticket. Initializing Gemini classification nodes...", "info");
        
        // Stagger logs
        setTimeout(() => {
            writeConsole(consoleId, "Analysing linguistic context and semantic tokens...", "info");
        }, 500);
        
        setTimeout(() => {
            writeConsole(consoleId, "Matching target municipality classification catalog variables...", "info");
        }, 1200);
        
        setTimeout(() => {
            // Internal simple rules to select mock classification
            const result = classifyGrievance(text);
            writeConsole(consoleId, `>> Assigned Sector Tag: ${result.category.toUpperCase()}`, "success");
            writeConsole(consoleId, `>> Priority Score Generated: ${result.priority}/10.0`, result.priority > 7 ? "warning" : "info");
        }, 2000);
        
        setTimeout(() => {
            const result = classifyGrievance(text);
            writeConsole(consoleId, `Mapping workflow database tables...`, "info");
            writeConsole(consoleId, `>> Routed packet directly to the local: ${result.dept}`, "success");
        }, 2800);

        setTimeout(() => {
            const ticketId = 'SEVA-2026-' + Math.floor(1000 + Math.random() * 9000);
            writeConsole(consoleId, `Status Updated: In-Progress. Ticket database Reference ID: ${ticketId}`, "success");
            runBtn.disabled = false;
            
            // Render flow graphics
            renderRoutingFlow(text);
        }, 3600);
    });
    
    function classifyGrievance(text) {
        const t = text.toLowerCase();
        if (t.includes('water') || t.includes('flood') || t.includes('pipeline')) {
            return {
                category: 'Water & Sanitation',
                priority: 8.9,
                dept: 'Water Supply Board (HMWSSB)',
                icon: '💧'
            };
        } else if (t.includes('light') || t.includes('electric') || t.includes('dark')) {
            return {
                category: 'Electricity & Lighting',
                priority: 6.4,
                dept: 'Central Power Distribution (TSSPDCL)',
                icon: '💡'
            };
        } else {
            // Default Garbage or generic
            return {
                category: 'Solid Waste Management',
                priority: 7.2,
                dept: 'Municipal Corporation Sanitation Div (GHMC)',
                icon: '🗑️'
            };
        }
    }
    
    function renderRoutingFlow(text) {
        const container = document.getElementById(visualId);
        const classification = classifyGrievance(text);
        
        container.innerHTML = `
            <div class="routing-flow">
                <div class="routing-node" style="border-color: var(--cyan);">
                    <strong style="color: var(--cyan);">Citizen Request</strong>
                    <span style="font-size: 0.75rem; color: var(--text-muted);">Grievance Filed</span>
                </div>
                <div class="flow-arrow active"></div>
                <div class="routing-node" style="border-color: var(--purple);">
                    <strong style="color: var(--purple);">${classification.category}</strong>
                    <span style="font-size: 0.75rem; color: var(--text-muted);">Severity: ${classification.priority}/10</span>
                </div>
                <div class="flow-arrow active"></div>
            </div>
            <div class="routing-result">
                <h4>${classification.icon} Dispatched Notification</h4>
                <p>Assigned to: <strong>${classification.dept}</strong></p>
                <p style="font-size: 0.8rem; margin-top: 0.4rem; color: var(--text-muted);">
                    SMS notification dispatched to department supervisors. Ticket mapped for dashboard tracking.
                </p>
            </div>
        `;
    }
}

/* ==========================================================================
   4. LifeLens Event Predictor Simulator
   ========================================================================== */
function initLifeLensDemo() {
    const runBtn = document.getElementById('run-lifelens');
    const consoleId = 'lifelens-console';
    const visualId = 'lifelens-visual';
    
    // Sliders
    const supermarketInput = document.getElementById('spend-supermarket');
    const flightsInput = document.getElementById('flight-bookings');
    const furnitureInput = document.getElementById('furniture-purchases');
    const ageInput = document.getElementById('customer-age');
    
    // Sync slider output values in labels
    const sliders = [
        { el: supermarketInput, valId: 'spend-supermarket', format: (val) => `$${val}` },
        { el: flightsInput, valId: 'flight-bookings', format: (val) => `${val} booking${val != 1 ? 's' : ''}` },
        { el: furnitureInput, valId: 'furniture-purchases', format: (val) => `$${val}` },
        { el: ageInput, valId: 'customer-age', format: (val) => `${val} years` }
    ];
    
    sliders.forEach(slideObj => {
        if (!slideObj.el) return;
        slideObj.el.addEventListener('input', () => {
            const displaySpan = document.querySelector(`[id-val="${slideObj.valId}"]`);
            if (displaySpan) {
                displaySpan.textContent = slideObj.format(slideObj.el.value);
            }
        });
    });
    
    if (!runBtn) return;
    
    runBtn.addEventListener('click', () => {
        runBtn.disabled = true;
        clearConsole(consoleId);
        document.getElementById(visualId).innerHTML = '';
        
        writeConsole(consoleId, "Reading transaction vector array metrics...", "info");
        
        setTimeout(() => {
            writeConsole(consoleId, "Fitting features into XGBoost tree models...", "info");
        }, 400);
        
        setTimeout(() => {
            writeConsole(consoleId, "Running SHAP explainer matrix tree operations...", "info");
        }, 900);
        
        setTimeout(() => {
            writeConsole(consoleId, "Calculations Complete. Rendering customer event probability profiles.", "success");
            runBtn.disabled = false;
            
            // Execute mock predictions
            calculatePredictions();
        }, 1500);
    });
    
    function calculatePredictions() {
        const supermarket = parseFloat(supermarketInput.value);
        const flights = parseFloat(flightsInput.value);
        const furniture = parseFloat(furnitureInput.value);
        const age = parseFloat(ageInput.value);
        
        // Simple mock calculations reflecting realistic probabilities
        // 1. Relocation: correlated with flights (travel habits) and younger age
        let probRelocation = Math.min(95, Math.max(5, Math.round((flights * 8) + (70 - age) * 0.8)));
        
        // 2. Childbirth: correlated with higher supermarket spend and age 24-38
        let ageFactor = age >= 24 && age <= 38 ? 40 : 5;
        let probChildbirth = Math.min(95, Math.max(5, Math.round((supermarket * 0.05) + ageFactor)));
        
        // 3. Marriage: correlated with furniture spend, age 22-35
        let furnitureFactor = Math.min(35, furniture * 0.025);
        let ageMarriageFactor = age >= 22 && age <= 35 ? 30 : 5;
        let probMarriage = Math.min(95, Math.max(5, Math.round(furnitureFactor + ageMarriageFactor + 10)));
        
        // 4. Home Purchase: highly correlated with furniture purchase and age 28-50
        let ageHomeFactor = age >= 28 && age <= 55 ? 25 : 5;
        let probHome = Math.min(95, Math.max(3, Math.round((furniture * 0.02) + ageHomeFactor)));
        
        // Render Output Visual
        const visual = document.getElementById(visualId);
        visual.innerHTML = `
            <div class="predictions-container">
                <h4 style="color: var(--white); font-size: 0.95rem; margin-bottom: 0.5rem;">Predicted 12-Month Life Event Probability</h4>
                
                <div class="prediction-bar-wrapper">
                    <div class="pred-title">
                        <span>Relocation / Job Move</span>
                        <strong>${probRelocation}%</strong>
                    </div>
                    <div class="pred-bar-bg"><div class="pred-bar-fill" style="width: ${probRelocation}%;"></div></div>
                </div>

                <div class="prediction-bar-wrapper">
                    <div class="pred-title">
                        <span>Marriage</span>
                        <strong>${probMarriage}%</strong>
                    </div>
                    <div class="pred-bar-bg"><div class="pred-bar-fill" style="width: ${probMarriage}%;"></div></div>
                </div>

                <div class="prediction-bar-wrapper">
                    <div class="pred-title">
                        <span>Childbirth / Expanding Family</span>
                        <strong>${probChildbirth}%</strong>
                    </div>
                    <div class="pred-bar-bg"><div class="pred-bar-fill" style="width: ${probChildbirth}%;"></div></div>
                </div>

                <div class="prediction-bar-wrapper">
                    <div class="pred-title">
                        <span>Home Purchase</span>
                        <strong>${probHome}%</strong>
                    </div>
                    <div class="pred-bar-bg"><div class="pred-bar-fill" style="width: ${probHome}%;"></div></div>
                </div>
            </div>
            
            <!-- SHAP Explainability Plot representation -->
            <div class="shap-container">
                <div class="shap-title">SHAP Local Feature Contributions (Impact on Predictions)</div>
                <div class="shap-plot">
                    ${renderShapRow('Supermarket Spend', supermarket > 400 ? (supermarket - 400) * 0.1 : (supermarket - 400) * 0.1)}
                    ${renderShapRow('Flight Bookings', flights > 3 ? (flights - 3) * 12 : (flights - 3) * 12)}
                    ${renderShapRow('Furniture Spend', furniture > 600 ? (furniture - 600) * 0.04 : (furniture - 600) * 0.04)}
                    ${renderShapRow('Age Metric', age >= 25 && age <= 40 ? 15 : -10)}
                </div>
                <div style="display: flex; justify-content: space-between; font-size: 0.7rem; color: var(--text-muted); margin-top: 0.5rem;">
                    <span>◀ Pulls Prob Down (Negative)</span>
                    <span>Pushes Prob Up (Positive) ▶</span>
                </div>
            </div>
        `;
    }
    
    // Function to calculate SHAP bars
    function renderShapRow(featureName, shapValue) {
        // Normalize shap value to percentage width (max representation ±50%)
        const maxShap = 60;
        let percentWidth = Math.min(50, Math.max(0, Math.round((Math.abs(shapValue) / maxShap) * 50)));
        if (percentWidth === 0) percentWidth = 2; // Show tiny line if value close to zero
        
        let barStyle = '';
        if (shapValue >= 0) {
            barStyle = `class="shap-bar positive" style="width: ${percentWidth}%;"`;
        } else {
            barStyle = `class="shap-bar negative" style="width: ${percentWidth}%; right: 50%;"`;
        }
        
        return `
            <div class="shap-row">
                <span class="shap-feature">${featureName}</span>
                <div class="shap-track">
                    <div class="shap-center-line"></div>
                    <div ${barStyle}></div>
                </div>
            </div>
        `;
    }
}
