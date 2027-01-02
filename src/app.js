const categories = {
            student: { id: 'student', title: 'Education Algorithms', icon: 'fa-book-open' },
            developer: { id: 'developer', title: 'Developer Compute', icon: 'fa-terminal' },
            designer: { id: 'designer', title: 'Design & Aesthetics', icon: 'fa-bezier-curve' },
            freelancer: { id: 'freelancer', title: 'Business Operations', icon: 'fa-briefcase' }
        };

        const tools = [
            // Student
            { id: 'cgpa-calc', cat: 'student', title: 'CGPA Compiler', icon: 'fa-graduation-cap', desc: 'Compile cumulative academic records over customizable multi-semesters.', hasPdf: true },
            { id: 'gpa-calc', cat: 'student', title: 'Term GPA Estimator', icon: 'fa-calculator', desc: 'Predict individual term grades against precise weight assignments.', hasPdf: true },
            { id: 'attendance-calc', cat: 'student', title: 'Attendance Matrix', icon: 'fa-clipboard-user', desc: 'Track absence limits, attendance percentage, and target thresholds.', hasPdf: true },
            { id: 'grade-calc', cat: 'student', title: 'Assessment Predictor', icon: 'fa-check-double', desc: 'Weigh assignments, quiz blocks, and midterms against final marks.', hasPdf: true },
            { id: 'percentage-calc', cat: 'student', title: 'Percentage Logic', icon: 'fa-percent', desc: 'Perform multi-direction percentage calculations instantly.', hasPdf: true },
            { id: 'scientific-calc', cat: 'student', title: 'Scientific Calculator', icon: 'fa-square-root-variable', desc: 'Mathematical compiler with trigonometry, logarithms, and powers.', hasPdf: false },
            { id: 'study-planner', cat: 'student', title: 'Kanban Planner', icon: 'fa-list-check', desc: 'Organize study lists, curriculum task status, and milestone timelines.', hasPdf: true },
            { id: 'routine-planner', cat: 'student', title: 'Routine Matrix', icon: 'fa-table-cells', desc: 'Tabular time routing framework with automatic browser caching.', hasPdf: true },
            { id: 'pomodoro-timer', cat: 'student', title: 'Pomodoro Focus Timer', icon: 'fa-clock', desc: 'Stay focused with timed work sessions and short breaks.', hasPdf: false },
            { id: 'unit-converter', cat: 'student', title: 'Unit Converter', icon: 'fa-ruler', desc: 'Convert length, weight, temperature and volume instantly.', hasPdf: false },
            
            // Developer
            { id: 'json-formatter', cat: 'developer', title: 'JSON Validator', icon: 'fa-code', desc: 'Parse, validate, clean, and minify raw payload structures.' },
            { id: 'base64-tool', cat: 'developer', title: 'Base64 Cipher', icon: 'fa-shield-halved', desc: 'Securely translate raw strings to base64 encoding and back.' },
            { id: 'url-tool', cat: 'developer', title: 'URL Encode / Decode', icon: 'fa-link', desc: 'Format query strings, escape path elements, and clean params.' },
            { id: 'regex-tester', cat: 'developer', title: 'Regex Execution', icon: 'fa-asterisk', desc: 'Test structures against regular expressions with real-time match blocks.' },
            { id: 'uuid-gen', cat: 'developer', title: 'UUID v4 Engine', icon: 'fa-fingerprint', desc: 'Generate cryptographically unique identifiers at custom scale.' },
            { id: 'password-gen', cat: 'developer', title: 'High-Entropy Keygen', icon: 'fa-key', desc: 'Symmetrical entropy mapping to build bulletproof passwords.' },
            { id: 'password-strength', cat: 'developer', title: 'Entropy Evaluator', icon: 'fa-bolt', desc: 'Evaluate entropy density, characters composition, and crack complexity.' },
            { id: 'timestamp-conv', cat: 'developer', title: 'Epoch Translator', icon: 'fa-clock', desc: 'Convert UNIX epoch intervals to human dates and vice versa.' },
            { id: 'word-counter', cat: 'developer', title: 'Word Counter', icon: 'fa-font', desc: 'Count words, characters, sentences and reading time for any text.', hasPdf: true },

            // Designer
            { id: 'qr-generator', cat: 'designer', title: 'QR Synthesizer', icon: 'fa-qrcode', desc: 'Compile parameters and URLs into secure visual barcodes.', hasPdf: true },
            { id: 'color-palette', cat: 'designer', title: 'Palette Harmony', icon: 'fa-swatchbook', desc: 'Synthesize custom harmonious swatches with hex details.', hasPdf: true },
            { id: 'gradient-gen', cat: 'designer', title: 'Gradient Compiler', icon: 'fa-fill-drip', desc: 'Plot multi-stop linear color gradients and export raw styling.', hasPdf: true },
            { id: 'image-color', cat: 'designer', title: 'Raster Extraction', icon: 'fa-eye-dropper', desc: 'Analyze uploaded raster images and extract principal true colors.', hasPdf: true },

            // Freelancer
            { id: 'invoice-gen', cat: 'freelancer', title: 'Enterprise Billing', icon: 'fa-file-invoice', desc: 'Formal client billing compilation with premium PDF layout.', hasPdf: true },
            { id: 'quote-gen', cat: 'freelancer', title: 'Proposal Estimator', icon: 'fa-file-signature', desc: 'Prepare budget estimates, client proposals, and term requirements.', hasPdf: true },
            { id: 'expense-tracker', cat: 'freelancer', title: 'Expense Mapping', icon: 'fa-wallet', desc: 'Map operational costs, category ratios, and balance sheets.', hasPdf: true },
            { id: 'markdown-editor', cat: 'freelancer', title: 'Markdown Workspace', icon: 'fa-markdown', desc: 'Live workspace rendering markdown layout sheets directly.', hasPdf: true },
            { id: 'notes-editor', cat: 'freelancer', title: 'Secure Documents', icon: 'fa-file-lines', desc: 'Auto-saving local document suite with precise printed layouts.', hasPdf: true },
            { id: 'emi-calculator', cat: 'freelancer', title: 'EMI Calculator', icon: 'fa-money-bill-trend-up', desc: 'Calculate monthly EMI, total payment and total interest for any loan.', hasPdf: true }
        ];

        let appState = {
            recent: [],
            favs: []
        };
        
        try {
            const rawRecent = JSON.parse(localStorage.getItem('px_recent') || '[]');
            const rawFavs = JSON.parse(localStorage.getItem('px_favs') || '[]');
            // Safely filter out any old, broken, or mismatched IDs from local storage
            appState.recent = (Array.isArray(rawRecent) ? rawRecent : []).filter(id => tools.some(t => t.id === id));
            appState.favs = (Array.isArray(rawFavs) ? rawFavs : []).filter(id => tools.some(t => t.id === id));
        } catch(e) {
            console.error("Local storage initialization error:", e);
        }

        const EnterprisePDF = {
            hexToRgb: (hex) => {
                const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
                return result ? [parseInt(result[1], 16), parseInt(result[2], 16), parseInt(result[3], 16)] : [0,0,0];
            },
            export: (title, opts = {}) => {
                const { jsPDF } = window.jspdf;
                const doc = new jsPDF({ orientation: opts.layout || 'p', unit: 'mm', format: 'a4' });
                const w = doc.internal.pageSize.width;
                const h = doc.internal.pageSize.height;

                const cBlack = [0, 0, 0];
                const cGrey = [60, 60, 60];
                const cLight = [230, 230, 230];

                // Watermark
                doc.setTextColor(248, 248, 248);
                doc.setFontSize(opts.layout === 'l' ? 140 : 100);
                doc.setFont("courier", "bold");
                doc.text("PIIXEN", w/2, h/2 + 20, { angle: 45, align: "center" });

                // Barcode Function for Clinical Look
                const drawBarcode = (x, y, width, height) => {
                    doc.setDrawColor(...cBlack);
                    doc.setFillColor(...cBlack);
                    let currX = x;
                    while(currX < x + width) {
                        const barW = Math.random() * 1.5 + 0.2;
                        if(currX + barW <= x + width) doc.rect(currX, y, barW, height, 'F');
                        currX += barW + (Math.random() * 1.5 + 0.2);
                    }
                };

                // Rigid Header Rule
                doc.setDrawColor(...cBlack);
                doc.setLineWidth(0.8);
                doc.line(12, 12, w - 12, 12);
                doc.setLineWidth(0.3);
                doc.line(12, 14, w - 12, 14);

                // Branding
                doc.setTextColor(...cBlack);
                doc.setFontSize(16);
                doc.setFont("helvetica", "bold");
                doc.text("PIIXEN STUDIO", 12, 22);
                doc.setFontSize(7);
                doc.setFont("courier", "normal");
                doc.text("CLINICAL DIGITAL TOOLKIT | ENTERPRISE EDITION", 12, 26);

                // Fake Barcode
                drawBarcode(w - 52, 16, 40, 8);

                // Meta Parameters
                doc.setFontSize(12);
                doc.setFont("helvetica", "bold");
                doc.text(title.toUpperCase(), w - 12, 32, { align: "right" });
                doc.setFontSize(7);
                doc.setFont("courier", "normal");
                doc.text(`DATE: ${new Date().toISOString().split('T')[0]} | REF: PX-${Math.floor(Math.random()*100000)}`, w - 12, 36, { align: "right" });
                
                doc.setLineWidth(0.3);
                doc.line(12, 40, w - 12, 40);

                let y = 48;

                // Custom Render
                if (opts.customRender) y = opts.customRender(doc, w, y);

                // Strict Grid Table
                if (opts.columns && opts.rows) {
                    doc.autoTable({
                        startY: y,
                        head: [opts.columns],
                        body: opts.rows,
                        theme: 'grid',
                        styles: { font: 'courier', fontSize: 8, textColor: cBlack, lineColor: cBlack, lineWidth: 0.2, cellPadding: 4 },
                        headStyles: { fillColor: cLight, textColor: cBlack, fontStyle: 'bold' },
                        alternateRowStyles: { fillColor: [252, 252, 252] }
                    });
                    y = doc.lastAutoTable.finalY + 12;
                }

                // Summary Block
                if (opts.summary) {
                    const blockW = 85;
                    doc.setDrawColor(...cBlack);
                    doc.setLineWidth(0.5);
                    doc.rect(w - blockW - 12, y, blockW, opts.summary.length * 7 + 4);
                    doc.setFontSize(8);
                    opts.summary.forEach((item, index) => {
                        doc.setFont("courier", item.bold ? "bold" : "normal");
                        doc.text(item.k, w - blockW - 8, y + 6 + (index * 7));
                        doc.text(item.v, w - 16, y + 6 + (index * 7), { align: "right" });
                    });
                }

                // Professional Footer Timestamp Logic
                const now = new Date();
                const dateStr = now.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' }).toUpperCase();
                const timeStr = now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });

                // Footer Loop
                const pageTotal = doc.internal.getNumberOfPages();
                for (let pageNum = 1; pageNum <= pageTotal; pageNum++) {
                    doc.setPage(pageNum);
                    doc.setDrawColor(...cBlack);
                    doc.setLineWidth(0.5);
                    doc.line(12, h - 14, w - 12, h - 14);
                    
                    doc.setFontSize(6);
                    doc.setFont("courier", "bold");
                    doc.setTextColor(...cBlack); // Force text black globally for exports
                    doc.text(`PIIXEN STUDIO | AUTHORIZED EXPORT | DATE: ${dateStr} ${timeStr} | WWW.PIIXEN.COM`, 12, h - 10);
                    doc.text(`PAGE [ ${pageNum} / ${pageTotal} ]`, w - 12, h - 10, { align: "right" });
                }

                doc.save(`PX_${title.replace(/\s+/g, '_').toUpperCase()}_${Date.now()}.pdf`);
            }
        };

        const UI = {
            card: (tool, delayClass = '') => {
                if (!tool) return ''; // Failsafe
                const isFav = appState.favs.includes(tool.id);
                return `
                    <div class="premium-card p-6 rounded-xl cursor-pointer flex flex-col justify-between h-full relative group animate-blur-reveal ${delayClass}" role="button" tabindex="0" aria-label="Open ${tool.title} — ${tool.desc}" onclick="router.navigate('tool/${tool.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();router.navigate('tool/${tool.id}')}">
                        <div>
                            <div class="flex justify-between items-start mb-6">
                                <div class="w-10 h-10 rounded border border-zinc-800 bg-black flex items-center justify-center text-zinc-400 group-hover:bg-white group-hover:text-black transition-colors duration-300">
                                    <i class="fas ${tool.icon} text-sm"></i>
                                </div>
                                <div class="flex gap-2 items-center">
                                    <button onclick="UI.toggleFav('${tool.id}', event)" class="text-xs hover:text-white transition-colors" aria-label="${isFav ? 'Remove' : 'Add'} ${tool.title} ${isFav ? 'from' : 'to'} favorites" aria-pressed="${isFav}">
                                        <i class="${isFav ? 'fas fa-heart text-white' : 'far fa-heart text-zinc-600'}"></i>
                                    </button>
                                </div>
                            </div>
                            <h3 class="text-base font-semibold text-white tracking-tight mb-2">${tool.title}</h3>
                            <p class="text-xs text-zinc-500 leading-relaxed">${tool.desc}</p>
                        </div>
                        ${tool.hasPdf ? `<div class="mt-6 pt-4 border-t border-zinc-900"><span class="text-[9px] font-mono tracking-widest text-zinc-600 uppercase">PDF ENABLED</span></div>` : ''}
                    </div>
                `;
            },
            toggleFav: (id, ev) => {
                ev.stopPropagation();
                if (appState.favs.includes(id)) appState.favs = appState.favs.filter(x => x !== id);
                else appState.favs.push(id);
                localStorage.setItem('px_favs', JSON.stringify(appState.favs));
                router.reload();
            },
            showToast: (msg) => {
                const toast = document.createElement('div');
                toast.className = 'fixed bottom-8 right-8 bg-white text-black px-5 py-3 rounded-md font-medium text-sm z-50 shadow-2xl animate-spring-up flex items-center gap-3';
                toast.innerHTML = `<i class="fas fa-check-circle text-green-500"></i> ${msg}`;
                document.body.appendChild(toast);
                setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateY(10px)'; toast.style.transition = 'all 0.3s'; setTimeout(() => toast.remove(), 300); }, 2500);
            },
            toggleTheme: () => {
                const isLight = document.documentElement.getAttribute('data-theme') === 'light';
                const nextTheme = isLight ? 'dark' : 'light';
                document.documentElement.setAttribute('data-theme', nextTheme);
                localStorage.setItem('px_theme', nextTheme);
                document.getElementById('theme-icon').className = nextTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
                document.getElementById('theme-icon-mobile').className = nextTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
            }
        };

        const router = {
            current: 'home',
            navigate: (path, subTarget = null) => {
                router.current = path;
                const root = document.getElementById('main-frame-root');
                root.innerHTML = '';
                
                if(!subTarget) window.scrollTo({ top: 0, behavior: 'smooth' });
                
                if (path === 'home') {
                    root.innerHTML = `
                        <div class="py-16 md:py-24 text-center max-w-3xl mx-auto flex flex-col items-center animate-blur-reveal">
                            <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-950 text-[10px] font-mono text-zinc-400 mb-8 tracking-widest uppercase">
                                <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span> Client Sandbox Active
                            </div>
                            <h1 class="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tighter leading-tight text-gradient">
                                Uncompromising<br/>Digital Precision.
                            </h1>
                            <p class="text-sm md:text-base text-zinc-500 mb-10 max-w-xl leading-relaxed">
                                29 zero-latency, enterprise-grade utility engines. Executing entirely within your local environment for absolute privacy and blistering performance.
                            </p>
                            <div class="flex gap-4">
                                <button onclick="router.navigate('tools')" class="btn-primary">Initialize Directory</button>
                                <button onclick="router.navigate('about')" class="btn-secondary">View Architecture</button>
                            </div>
                        </div>

                        ${appState.recent.length ? `
                        <div class="mb-16">
                            <h2 class="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-6 border-b border-zinc-900 pb-2 animate-blur-reveal">Recent Executions</h2>
                            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                ${appState.recent.map((id, i) => UI.card(tools.find(t => t.id === id), `stagger-${i+1}`)).join('')}
                            </div>
                        </div>` : ''}

                        <div>
                            <h2 class="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-6 border-b border-zinc-900 pb-2 animate-blur-reveal">Infrastructure Domains</h2>
                            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-blur-reveal stagger-2">
                                ${Object.values(categories).map(cat => `
                                    <div class="p-6 border border-zinc-900 bg-zinc-950 rounded-xl cursor-pointer hover:bg-zinc-900 hover:border-zinc-700 transition-all group" role="button" tabindex="0" aria-label="Browse ${cat.title} — ${tools.filter(t => t.cat === cat.id).length} tools" onclick="router.navigate('tools', '${cat.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();router.navigate('tools', '${cat.id}')}">
                                        <i class="fas ${cat.icon} text-zinc-600 mb-4 text-xl group-hover:text-white transition-colors"></i>
                                        <h3 class="text-white text-sm font-semibold mb-1">${cat.title}</h3>
                                        <p class="text-[10px] font-mono text-zinc-500">${tools.filter(t => t.cat === cat.id).length} Engines</p>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    `;
                }
                else if (path === 'tools') {
                    let html = `<div class="mb-12 animate-blur-reveal"><h1 class="text-3xl font-bold tracking-tight mb-2 text-white text-gradient">Platform Directory</h1><p class="text-zinc-500 text-xs font-mono tracking-widest uppercase">Select an engine to execute</p></div>`;
                    Object.values(categories).forEach((cat, index) => {
                        const items = tools.filter(t => t.cat === cat.id);
                        if (items.length) {
                            html += `
                                <div id="cat-${cat.id}" class="mb-16 animate-blur-reveal stagger-${(index%4)+1} pt-4">
                                    <h2 class="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-6 border-b border-zinc-900 pb-2 flex items-center gap-2"><i class="fas ${cat.icon}"></i> ${cat.title}</h2>
                                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">${items.map(t => UI.card(t)).join('')}</div>
                                </div>
                            `;
                        }
                    });
                    root.innerHTML = html;

                    if (subTarget) {
                        setTimeout(() => {
                            const el = document.getElementById('cat-' + subTarget);
                            if(el) {
                                const yOffset = -80;
                                const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
                                window.scrollTo({top: y, behavior: 'smooth'});
                            }
                        }, 100);
                    }
                }
                else if (path.startsWith('tool/')) {
                    const id = path.split('/')[1];
                    const tool = tools.find(x => x.id === id);
                    if (!tool) return router.navigate('home');
                    
                    // Save recent
                    appState.recent = [id, ...appState.recent.filter(t => t !== id)].slice(0, 3);
                    localStorage.setItem('px_recent', JSON.stringify(appState.recent));

                    root.innerHTML = `
                        <div class="max-w-4xl mx-auto animate-blur-reveal">
                            <div class="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-900 pb-6">
                                <div>
                                    <button onclick="router.navigate('tools')" class="text-zinc-500 hover:text-white text-[10px] font-mono uppercase tracking-widest mb-4 transition-colors flex items-center gap-2"><i class="fas fa-arrow-left"></i> Directory Return</button>
                                    <h1 class="text-2xl font-bold tracking-tight text-white flex items-center gap-3"><i class="fas ${tool.icon} text-zinc-600"></i> ${tool.title}</h1>
                                </div>
                                ${tool.hasPdf ? `<button id="global-action-pdf" class="btn-primary text-xs py-2 px-4 shadow-lg"><i class="fas fa-file-pdf"></i> Compile Report</button>` : ''}
                            </div>
                            <div id="dynamic-tool-mount" class="premium-card p-6 md:p-10 rounded-2xl"></div>
                        </div>
                    `;
                    if (Logic[id]) Logic[id](document.getElementById('dynamic-tool-mount'));
                    else document.getElementById('dynamic-tool-mount').innerHTML = '<div class="text-center py-20 text-zinc-500 font-mono text-sm">MODULE INITIALIZATION ERROR.</div>';
                }
                else {
                    const pageText = Docs[path] || Docs.about;
                    root.innerHTML = `<div class="max-w-3xl mx-auto py-10 animate-blur-reveal prose prose-invert prose-p:text-zinc-400 prose-headings:text-white prose-headings:tracking-tight prose-li:text-zinc-400">${pageText}</div>`;
                }
            },
            reload: () => router.navigate(router.current)
        };

        const Logic = {
            
            // 1. CGPA Calculator
            'cgpa-calc': (el) => {
                el.innerHTML = `
                    <div id="semester-stack" class="space-y-4 mb-8"></div>
                    <div class="flex flex-wrap justify-between items-start gap-6 border-t border-zinc-900 pt-6">
                        <button id="add-semester-btn" class="text-xs font-mono text-zinc-500 hover:text-white uppercase tracking-widest transition-colors"><i class="fas fa-plus mr-1"></i> Term</button>
                        <div class="flex flex-wrap items-start gap-8 ml-auto">
                            <div class="text-right">
                                <div class="text-[10px] text-zinc-600 font-mono mb-2 tracking-widest uppercase">Per-Term GPA</div>
                                <div id="per-term-gpa-list" class="space-y-1 font-mono text-xs text-zinc-400" aria-live="polite"></div>
                            </div>
                            <div class="text-right">
                                <div class="text-[10px] text-zinc-600 font-mono mb-1 tracking-widest uppercase">Cumulative CGPA</div>
                                <div class="text-5xl font-bold tracking-tighter text-white" id="cgpa-val">0.00</div>
                            </div>
                        </div>
                    </div>
                `;
                let semesters = [{ credits: 0, gpa: 0 }];
                const calc = () => {
                    let totalC = 0, totalG = 0;
                    const perTerm = [];
                    document.querySelectorAll('.sem-row').forEach((row, i) => {
                        const c = parseFloat(row.querySelector('.sc').value) || 0;
                        const g = parseFloat(row.querySelector('.sg').value) || 0;
                        if (semesters[i]) { semesters[i].credits = c; semesters[i].gpa = g; }
                        totalC += c; totalG += (c * g);
                        perTerm.push({ term: i + 1, credits: c, gpa: g });
                    });
                    document.getElementById('cgpa-val').innerText = totalC > 0 ? (totalG / totalC).toFixed(2) : '0.00';
                    const list = document.getElementById('per-term-gpa-list');
                    if (list) list.innerHTML = perTerm.map(t => `
                        <div class="flex justify-end gap-3">
                            <span class="text-zinc-600 tracking-widest">T-0${t.term}</span>
                            <span class="text-white font-bold w-10">${t.gpa > 0 ? t.gpa.toFixed(2) : '0.00'}</span>
                            <span class="text-zinc-600 w-16">${t.credits > 0 ? t.credits + ' credits' : '— credits'}</span>
                        </div>`).join('');
                };
                const render = () => {
                    document.getElementById('semester-stack').innerHTML = semesters.map((s, i) => `
                        <div class="sem-row flex gap-4 items-center bg-black p-4 rounded-lg border border-zinc-900">
                            <div class="font-mono text-[10px] text-zinc-600 w-12 tracking-widest">T-0${i+1}</div>
                            <input type="number" class="premium-input sc flex-1" placeholder="Credits" value="${s.credits||''}">
                            <input type="number" class="premium-input sg flex-1" placeholder="GPA" value="${s.gpa||''}" step="0.01">
                            <button aria-label="Remove semester" data-remove-semester="${i}" class="text-zinc-700 hover:text-red-500 px-2 transition-colors"><i class="fas fa-times"></i></button>
                        </div>
                    `).join('');
                    document.querySelectorAll('.sc, .sg').forEach(inp => inp.addEventListener('input', calc));
                    document.querySelectorAll('[data-remove-semester]').forEach(btn => btn.addEventListener('click', () => {
                        calc();
                        semesters.splice(parseInt(btn.getAttribute('data-remove-semester'), 10), 1);
                        if (semesters.length === 0) semesters.push({ credits: 0, gpa: 0 });
                        render(); calc();
                    }));
                };
                document.getElementById('add-semester-btn').onclick = () => { calc(); semesters.push({ credits: 0, gpa: 0 }); render(); calc(); };
                render(); calc();

                const pdfBtn = document.getElementById('global-action-pdf');
                if(pdfBtn) pdfBtn.onclick = () => {
                    const rows = Array.from(document.querySelectorAll('.sem-row')).map((r, i) => [`Term 0${i+1}`, r.querySelector('.sc').value||'0', r.querySelector('.sg').value||'0.00']);
                    EnterprisePDF.export('CGPA Transcript', {
                        columns: ["TERM REFERENCE", "CREDITS", "GPA COMPUTED"],
                        rows: rows,
                        summary: [{ k: "CUMULATIVE CGPA:", v: document.getElementById('cgpa-val').innerText, bold: true }]
                    });
                };
            },

            // 2. GPA Calculator
            'gpa-calc': (el) => {
                el.innerHTML = `
                    <div id="course-stack" class="space-y-4 mb-8"></div>
                    <div class="flex justify-between items-center border-t border-zinc-900 pt-6">
                        <button id="add-course-btn" class="text-xs font-mono text-zinc-500 hover:text-white uppercase tracking-widest transition-colors"><i class="fas fa-plus mr-1"></i> Course</button>
                        <div class="text-right">
                            <div class="text-[10px] text-zinc-600 font-mono mb-1 tracking-widest uppercase">Term GPA</div>
                            <div class="text-5xl font-bold tracking-tighter text-white" id="term-gpa-val">0.00</div>
                        </div>
                    </div>
                `;
                // 4.0-scale grade presets: picking a letter grade fills in its points.
                const GRADE_PRESETS = [
                    { grade: 'A+', points: 4.00 }, { grade: 'A', points: 4.00 }, { grade: 'A-', points: 3.70 },
                    { grade: 'B+', points: 3.30 }, { grade: 'B', points: 3.00 }, { grade: 'B-', points: 2.70 },
                    { grade: 'C+', points: 2.30 }, { grade: 'C', points: 2.00 }, { grade: 'C-', points: 1.70 },
                    { grade: 'D+', points: 1.30 }, { grade: 'D', points: 1.00 }, { grade: 'F', points: 0.00 }
                ];
                let courses = [{ name: '', credits: '', grade: '', gradePoints: '' }];
                const escAttr = (s) => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
                const calc = () => {
                    let totalC = 0, totalG = 0;
                    document.querySelectorAll('.crs-row').forEach(row => {
                        const c = parseFloat(row.querySelector('.cc').value) || 0;
                        const p = parseFloat(row.querySelector('.cp').value) || 0;
                        totalC += c; totalG += (c * p);
                    });
                    document.getElementById('term-gpa-val').innerText = totalC > 0 ? (totalG / totalC).toFixed(2) : '0.00';
                };
                // Keep entered values when rows are added/removed (re-rendering used to wipe them).
                const syncCourses = () => {
                    const rows = document.querySelectorAll('.crs-row');
                    if (rows.length) courses = Array.from(rows).map(row => ({
                        name: row.querySelector('.cn').value,
                        credits: row.querySelector('.cc').value,
                        grade: row.querySelector('.cg').value,
                        gradePoints: row.querySelector('.cp').value
                    }));
                };
                const render = () => {
                    document.getElementById('course-stack').innerHTML = courses.map((c, i) => `
                        <div class="crs-row flex flex-wrap gap-4 items-center bg-black p-4 rounded-lg border border-zinc-900">
                            <input type="text" class="premium-input cn flex-2" placeholder="Course Name" value="${escAttr(c.name)}">
                            <input type="number" class="premium-input cc flex-1" placeholder="Credits" value="${escAttr(c.credits)}">
                            <select class="premium-input cg flex-1" aria-label="Grade preset (4.0 scale)">
                                <option value="" ${!c.grade ? 'selected' : ''}>Grade</option>
                                ${GRADE_PRESETS.map(g => `<option value="${g.grade}" ${c.grade === g.grade ? 'selected' : ''}>${g.grade} · ${g.points.toFixed(2)}</option>`).join('')}
                            </select>
                            <input type="number" class="premium-input cp flex-1" placeholder="Points" value="${escAttr(c.gradePoints)}" step="0.01" min="0" max="4">
                            <button aria-label="Remove course" class="crs-remove text-zinc-700 hover:text-red-500 px-2"><i class="fas fa-times"></i></button>
                        </div>
                    `).join('');
                    document.querySelectorAll('.crs-row').forEach((row, i) => {
                        const gradeSel = row.querySelector('.cg');
                        const pointsInp = row.querySelector('.cp');
                        gradeSel.addEventListener('change', () => {
                            const preset = GRADE_PRESETS.find(g => g.grade === gradeSel.value);
                            if (preset) pointsInp.value = preset.points.toFixed(2);
                            calc();
                        });
                        pointsInp.addEventListener('input', () => {
                            // Reflect a manually typed value in the picker when it matches one preset.
                            const typed = parseFloat(pointsInp.value);
                            const current = GRADE_PRESETS.find(g => g.grade === gradeSel.value);
                            if (!(current && current.points === typed)) {
                                const matches = GRADE_PRESETS.filter(g => g.points === typed);
                                gradeSel.value = matches.length === 1 ? matches[0].grade : '';
                            }
                            calc();
                        });
                        row.querySelector('.cc').addEventListener('input', calc);
                        row.querySelector('.crs-remove').addEventListener('click', () => {
                            syncCourses();
                            courses.splice(i, 1);
                            if (courses.length === 0) courses.push({ name: '', credits: '', grade: '', gradePoints: '' });
                            render(); calc();
                        });
                    });
                };
                document.getElementById('add-course-btn').onclick = () => { syncCourses(); courses.push({ name: '', credits: '', grade: '', gradePoints: '' }); render(); calc(); };
                render(); calc();

                const pdfBtn = document.getElementById('global-action-pdf');
                if(pdfBtn) pdfBtn.onclick = () => {
                    const rows = Array.from(document.querySelectorAll('.crs-row')).map((r, i) => [r.querySelector('input[type="text"]').value || `Course 0${i+1}`, r.querySelector('.cc').value||'0', r.querySelector('.cg').value||'—', r.querySelector('.cp').value||'0.00']);
                    EnterprisePDF.export('Term GPA Report', {
                        columns: ["COURSE IDENTIFIER", "CREDITS", "GRADE", "POINTS"],
                        rows: rows,
                        summary: [{ k: "COMPUTED GPA:", v: document.getElementById('term-gpa-val').innerText, bold: true }]
                    });
                };
            },

            // 3. Attendance Calculator
            'attendance-calc': (el) => {
                el.innerHTML = `
                    <div class="max-w-md mx-auto space-y-6">
                        <div><label class="block text-[10px] font-mono text-zinc-600 mb-2 tracking-widest uppercase">Classes Logged</label><input type="number" id="at-held" class="premium-input text-2xl font-bold py-4 text-center" value="0"></div>
                        <div><label class="block text-[10px] font-mono text-zinc-600 mb-2 tracking-widest uppercase">Classes Attended</label><input type="number" id="at-attended" class="premium-input text-2xl font-bold py-4 text-center" value="0"></div>
                        <div><label class="block text-[10px] font-mono text-zinc-600 mb-2 tracking-widest uppercase">Secure Threshold %</label><input type="number" id="at-target" class="premium-input text-2xl font-bold py-4 text-center border-zinc-700" value="75" min="0" max="100"></div>
                        <div><label class="block text-[10px] font-mono text-zinc-600 mb-2 tracking-widest uppercase">Classes Remaining (optional)</label><input type="number" id="at-remaining" class="premium-input text-2xl font-bold py-4 text-center" placeholder="—" min="0"></div>
                        <button id="calc-at-btn" class="btn-primary w-full py-4 text-sm mt-4">Compile Analysis</button>
                        
                        <div id="at-analysis-panel" class="hidden pt-8 border-t border-zinc-900 mt-8 text-center animate-blur-reveal">
                            <div class="text-[10px] font-mono text-zinc-600 mb-2 tracking-widest uppercase">Current Ratio</div>
                            <div id="at-ratio-output" class="text-6xl font-bold text-white mb-4 tracking-tighter">0.00%</div>
                            <div id="at-statement" class="text-sm text-zinc-400 p-4 bg-zinc-900 rounded-lg border border-zinc-800"></div>
                            <div id="at-target-plan" class="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 text-left"></div>
                        </div>
                    </div>
                `;
                // Target-classes calculator: how many classes must be attended to reach X%.
                // Closed-form math (the old loop never terminated for a 100% target).
                const calcAttendance = (showToast) => {
                    const held = Math.floor(parseFloat(document.getElementById('at-held').value)) || 0;
                    const attended = Math.floor(parseFloat(document.getElementById('at-attended').value)) || 0;
                    const target = parseFloat(document.getElementById('at-target').value);
                    const remainingRaw = document.getElementById('at-remaining').value.trim();
                    const remaining = remainingRaw === '' ? null : Math.floor(parseFloat(remainingRaw));
                    if (!held || attended < 0 || attended > held || !(target >= 0 && target <= 100) || (remaining !== null && !(remaining >= 0))) {
                        if (showToast) UI.showToast("Invalid parameters");
                        return false;
                    }

                    const ratio = (attended / held) * 100;
                    const out = document.getElementById('at-ratio-output');
                    out.innerText = ratio.toFixed(2) + '%';
                    out.className = `text-6xl font-bold mb-4 tracking-tighter ${ratio >= target ? 'text-white' : 'text-red-500'}`;

                    // Consecutive classes to attend from now to reach the target.
                    let mustAttend = 0, canMiss = 0, reachable = true;
                    if (ratio >= target) {
                        // Largest m with attended / (held + m) >= target%.
                        canMiss = target > 0 ? Math.max(0, Math.floor((100 * attended) / target - held)) : Infinity;
                    } else if (target >= 100) {
                        reachable = false; // a missed class can never be undone at 100%
                    } else {
                        // Smallest n with (attended + n) / (held + n) >= target%.
                        mustAttend = Math.ceil((target * held - 100 * attended) / (100 - target));
                    }

                    let statement = '';
                    if (!reachable) {
                        statement = `A <span class="text-white font-bold">100%</span> target is no longer reachable after a missed class. Lower the threshold to see the classes needed.`;
                    } else if (mustAttend > 0) {
                        statement = `Deficit detected. Must attend next <span class="text-white font-bold">${mustAttend}</span> consecutive class${mustAttend === 1 ? '' : 'es'} to reach <span class="text-white font-bold">${target}%</span>.`;
                    } else {
                        statement = `Threshold secure. You may skip the next <span class="text-white font-bold">${canMiss === Infinity ? 'any number of' : canMiss}</span> class${canMiss === 1 ? '' : 'es'} and stay at or above <span class="text-white font-bold">${target}%</span>.`;
                    }
                    document.getElementById('at-statement').innerHTML = statement;

                    const card = (label, value) => `<div class="p-4 bg-zinc-950 rounded-lg border border-zinc-900"><div class="text-[10px] font-mono text-zinc-600 mb-1 tracking-widest uppercase">${label}</div><div class="text-2xl font-bold text-white">${value}</div></div>`;
                    const cards = [card('Must attend in a row', reachable ? mustAttend : '—')];
                    if (remaining !== null) {
                        // Of the remaining classes, smallest k with (attended + k) / (held + remaining) >= target%.
                        const needOfRemaining = Math.max(0, Math.ceil((target * (held + remaining)) / 100 - attended));
                        const bestPossible = ((attended + remaining) / (held + remaining)) * 100;
                        if (needOfRemaining > remaining) {
                            cards.push(card(`Of ${remaining} remaining`, 'Not enough'));
                            cards.push(card('Best possible', bestPossible.toFixed(2) + '%'));
                        } else {
                            cards.push(card(`Attend of ${remaining} left`, needOfRemaining));
                            cards.push(card('Can still miss', remaining - needOfRemaining));
                        }
                    } else {
                        cards.push(card('Can skip in a row', canMiss === Infinity ? '∞' : canMiss));
                        cards.push(card('Target', target + '%'));
                    }
                    document.getElementById('at-target-plan').innerHTML = cards.join('');
                    document.getElementById('at-analysis-panel').classList.remove('hidden');
                    return true;
                };
                document.getElementById('calc-at-btn').onclick = () => calcAttendance(true);
                ['at-held', 'at-attended', 'at-target', 'at-remaining'].forEach(id =>
                    document.getElementById(id).addEventListener('input', () => calcAttendance(false)));

                const pdfBtn = document.getElementById('global-action-pdf');
                if(pdfBtn) pdfBtn.onclick = () => {
                    EnterprisePDF.export('Attendance Compliance', {
                        columns: ["SPECIFICATION", "VALUE"],
                        rows: [
                            ["Classes Logged", document.getElementById('at-held').value],
                            ["Classes Attended", document.getElementById('at-attended').value],
                            ["Current Ratio", document.getElementById('at-ratio-output').innerText],
                            ["Threshold Target", document.getElementById('at-target').value + '%'],
                            ["Classes Remaining", document.getElementById('at-remaining').value || '—'],
                            ["Target Plan", document.getElementById('at-target-plan').innerText.replace(/\s+/g, ' ').trim() || '—']
                        ],
                        summary: [{ k: "ANALYSIS:", v: document.getElementById('at-statement').innerText.replace(/<[^>]*>?/gm, ''), bold: true }]
                    });
                };
            },

            // 4. Grade Calculator
            'grade-calc': (el) => {
                el.innerHTML = `
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div class="col-span-2 space-y-4">
                            <div class="flex text-[10px] font-mono text-zinc-600 px-2 tracking-widest uppercase">
                                <div class="flex-2 w-full">Assessment Name</div>
                                <div class="flex-1 text-center w-32">Score %</div>
                                <div class="flex-1 text-center w-32">Weight %</div>
                                <div class="w-8"></div>
                            </div>
                            <div id="grade-rows-stack" class="space-y-3"></div>
                            <button id="add-grade-row" class="mt-4 text-xs font-mono text-zinc-500 hover:text-white uppercase tracking-widest transition-colors"><i class="fas fa-plus mr-1"></i> Add Block</button>
                        </div>
                        <div class="bg-black border border-zinc-900 rounded-xl p-8 flex flex-col justify-center text-center sticky top-24 h-64">
                            <div class="text-[10px] font-mono text-zinc-600 tracking-widest uppercase mb-3">Projected Grade</div>
                            <div id="predicted-grade" class="text-5xl font-bold text-white tracking-tighter">0.00%</div>
                            <div id="grade-weight-total" class="text-[10px] text-zinc-500 mt-4 font-mono tracking-widest uppercase">Total weight 0.00% / 100%</div>
                            <div id="grade-warn" role="alert" class="text-[10px] text-red-500 mt-2 font-mono hidden">WEIGHTS MUST TOTAL 100%</div>
                        </div>
                    </div>
                `;
                let grades = [{ n: 'Midterm', s: 80, w: 30 }, { n: 'Final', s: 90, w: 40 }];
                const fmtWeight = (v) => (Math.round(v * 100) / 100).toString();
                const calc = () => {
                    let score = 0, weight = 0;
                    document.querySelectorAll('.gr-row').forEach(row => {
                        const s = parseFloat(row.querySelector('.gs').value) || 0;
                        const w = parseFloat(row.querySelector('.gw').value) || 0;
                        score += (s * (w / 100)); weight += w;
                    });
                    document.getElementById('predicted-grade').innerText = score.toFixed(2) + '%';
                    const totalEl = document.getElementById('grade-weight-total');
                    const warnEl = document.getElementById('grade-warn');
                    const diff = weight - 100;
                    totalEl.innerText = 'Total weight ' + fmtWeight(weight) + '% / 100%';
                    if (Math.abs(diff) < 0.005) {
                        totalEl.style.color = '#22c55e';
                        warnEl.style.display = 'none';
                    } else {
                        totalEl.style.color = '#ef4444';
                        warnEl.innerText = diff < 0
                            ? 'WEIGHTS TOTAL ' + fmtWeight(weight) + '% — ' + fmtWeight(-diff) + '% UNACCOUNTED'
                            : 'WEIGHTS TOTAL ' + fmtWeight(weight) + '% — ' + fmtWeight(diff) + '% OVER 100%';
                        warnEl.style.display = 'block';
                    }
                    return weight;
                };
                const syncGrades = () => {
                    const rows = document.querySelectorAll('.gr-row');
                    if (rows.length) grades = Array.from(rows).map(row => ({
                        n: row.querySelector('.gn').value,
                        s: row.querySelector('.gs').value,
                        w: row.querySelector('.gw').value
                    }));
                };
                const render = () => {
                    document.getElementById('grade-rows-stack').innerHTML = grades.map((g, idx) => `
                        <div class="gr-row flex gap-3 items-center bg-zinc-950 p-3 rounded-lg border border-zinc-800">
                            <input type="text" class="premium-input gn flex-2" placeholder="Task Name" value="${g.n}">
                            <input type="number" class="premium-input gs flex-1 text-center" placeholder="0" value="${g.s}">
                            <input type="number" class="premium-input gw flex-1 text-center" placeholder="0" value="${g.w}">
                            <button aria-label="Remove grade row" data-idx="${idx}" class="gr-remove text-zinc-700 hover:text-red-500 px-2"><i class="fas fa-times"></i></button>
                        </div>
                    `).join('');
                    document.querySelectorAll('.gs, .gw').forEach(i => i.addEventListener('input', calc));
                    document.querySelectorAll('.gr-remove').forEach(btn => btn.onclick = () => {
                        syncGrades();
                        grades.splice(parseInt(btn.dataset.idx, 10), 1);
                        render();
                    });
                    calc();
                };
                document.getElementById('add-grade-row').onclick = () => { syncGrades(); grades.push({ n: '', s: 0, w: 0 }); render(); };
                render();

                const pdfBtn = document.getElementById('global-action-pdf');
                if(pdfBtn) pdfBtn.onclick = () => {
                    const rows = Array.from(document.querySelectorAll('.gr-row')).map(r => [r.querySelector('.gn').value||'Task', r.querySelector('.gs').value+'%', r.querySelector('.gw').value+'%']);
                    const totalWeight = calc();
                    const summary = [
                        { k: "TOTAL WEIGHT:", v: fmtWeight(totalWeight) + '% / 100%' },
                        { k: "PROJECTED TOTAL:", v: document.getElementById('predicted-grade').innerText, bold: true }
                    ];
                    if (Math.abs(totalWeight - 100) >= 0.005) summary.push({ k: "WARNING:", v: document.getElementById('grade-warn').innerText, bold: true });
                    EnterprisePDF.export('Assessment Projection', {
                        columns: ["ASSESSMENT BLOCK", "SCORE", "WEIGHT"],
                        rows: rows,
                        summary: summary
                    });
                };
            },

            // 5. Percentage Calculator
            'percentage-calc': (el) => {
                el.innerHTML = `
                    <div class="space-y-12 max-w-2xl mx-auto py-8">
                        <div class="bg-black border border-zinc-900 p-8 rounded-xl flex flex-col md:flex-row items-center gap-6 justify-center">
                            <div class="text-sm font-mono text-zinc-500">What is</div>
                            <input type="number" id="pc-p1" class="premium-input w-24 text-center text-lg" placeholder="%">
                            <div class="text-sm font-mono text-zinc-500">% of</div>
                            <input type="number" id="pc-v1" class="premium-input w-32 text-center text-lg" placeholder="Value">
                            <div class="text-sm font-mono text-zinc-500">=</div>
                            <div id="pc-res1" class="text-3xl font-bold text-white tracking-tighter w-32 text-right">0.00</div>
                        </div>
                        <div class="bg-black border border-zinc-900 p-8 rounded-xl flex flex-col md:flex-row items-center gap-6 justify-center">
                            <input type="number" id="pc-p2" class="premium-input w-32 text-center text-lg" placeholder="Val A">
                            <div class="text-sm font-mono text-zinc-500">is what % of</div>
                            <input type="number" id="pc-v2" class="premium-input w-32 text-center text-lg" placeholder="Val B">
                            <div class="text-sm font-mono text-zinc-500">=</div>
                            <div id="pc-res2" class="text-3xl font-bold text-white tracking-tighter w-32 text-right">0.00%</div>
                        </div>
                    </div>
                `;
                const r1 = () => {
                    const p = parseFloat(document.getElementById('pc-p1').value) || 0;
                    const v = parseFloat(document.getElementById('pc-v1').value) || 0;
                    document.getElementById('pc-res1').innerText = ((p / 100) * v).toFixed(2);
                };
                const r2 = () => {
                    const a = parseFloat(document.getElementById('pc-p2').value) || 0;
                    const b = parseFloat(document.getElementById('pc-v2').value) || 0;
                    document.getElementById('pc-res2').innerText = b !== 0 ? ((a / b) * 100).toFixed(2) + '%' : '0.00%';
                };
                document.getElementById('pc-p1').oninput = r1; document.getElementById('pc-v1').oninput = r1;
                document.getElementById('pc-p2').oninput = r2; document.getElementById('pc-v2').oninput = r2;

                const pdfBtn = document.getElementById('global-action-pdf');
                if(pdfBtn) pdfBtn.onclick = () => {
                    r1(); r2();
                    const p1 = parseFloat(document.getElementById('pc-p1').value) || 0;
                    const v1 = parseFloat(document.getElementById('pc-v1').value) || 0;
                    const p2 = parseFloat(document.getElementById('pc-p2').value) || 0;
                    const v2 = parseFloat(document.getElementById('pc-v2').value) || 0;
                    EnterprisePDF.export('Percentage Logic Report', {
                        columns: ["CALCULATION", "RESULT"],
                        rows: [
                            [p1 + '% of ' + v1, document.getElementById('pc-res1').innerText],
                            [p2 + ' is what % of ' + v2, document.getElementById('pc-res2').innerText]
                        ]
                    });
                };
            },

            // 6. Scientific Calculator
            'scientific-calc': (el) => {
                el.innerHTML = `
                    <div class="max-w-sm mx-auto bg-black p-6 rounded-2xl border border-zinc-800 shadow-2xl">
                        <input type="text" id="sc-screen" class="w-full bg-zinc-950 border border-zinc-900 text-right text-3xl font-mono tracking-widest mb-6 py-6 px-4 rounded text-white outline-none" readonly value="0">
                        <div class="grid grid-cols-4 gap-3 text-sm font-medium">
                            <button class="btn-secondary sc-btn bg-zinc-900 hover:bg-zinc-800 border-none">C</button>
                            <button class="btn-secondary sc-btn bg-zinc-900 hover:bg-zinc-800 border-none">sin</button>
                            <button class="btn-secondary sc-btn bg-zinc-900 hover:bg-zinc-800 border-none">cos</button>
                            <button class="btn-secondary sc-btn bg-zinc-900 hover:bg-zinc-800 border-none">tan</button>
                            
                            <button class="btn-secondary sc-btn bg-zinc-900 hover:bg-zinc-800 border-none">ln</button>
                            <button class="btn-secondary sc-btn bg-zinc-900 hover:bg-zinc-800 border-none">log</button>
                            <button class="btn-secondary sc-btn bg-zinc-900 hover:bg-zinc-800 border-none">^</button>
                            <button class="btn-secondary sc-btn bg-zinc-900 hover:bg-zinc-800 border-none">/</button>
                            
                            <button class="btn-secondary sc-btn border-zinc-800">7</button>
                            <button class="btn-secondary sc-btn border-zinc-800">8</button>
                            <button class="btn-secondary sc-btn border-zinc-800">9</button>
                            <button class="btn-secondary sc-btn bg-zinc-900 hover:bg-zinc-800 border-none">*</button>
                            
                            <button class="btn-secondary sc-btn border-zinc-800">4</button>
                            <button class="btn-secondary sc-btn border-zinc-800">5</button>
                            <button class="btn-secondary sc-btn border-zinc-800">6</button>
                            <button class="btn-secondary sc-btn bg-zinc-900 hover:bg-zinc-800 border-none">-</button>
                            
                            <button class="btn-secondary sc-btn border-zinc-800">1</button>
                            <button class="btn-secondary sc-btn border-zinc-800">2</button>
                            <button class="btn-secondary sc-btn border-zinc-800">3</button>
                            <button class="btn-secondary sc-btn bg-zinc-900 hover:bg-zinc-800 border-none">+</button>
                            
                            <button class="btn-secondary sc-btn border-zinc-800">0</button>
                            <button class="btn-secondary sc-btn border-zinc-800">.</button>
                            <button class="btn-primary sc-btn col-span-2">=</button>
                        </div>
                        <div class="mt-6 border-t border-zinc-900 pt-4">
                            <div class="flex justify-between items-center mb-3">
                                <h3 class="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">History</h3>
                                <button id="sc-history-clear" class="text-[10px] font-mono text-zinc-600 hover:text-red-500 uppercase tracking-widest">Clear</button>
                            </div>
                            <div id="sc-history" class="space-y-2"></div>
                        </div>
                    </div>
                `;
                const scr = document.getElementById('sc-screen');
                let history = [];
                try { history = JSON.parse(localStorage.getItem('px_sc_history_v1') || '[]'); } catch(e) { history = []; }
                if (!Array.isArray(history)) history = [];
                const renderHistory = () => {
                    const box = document.getElementById('sc-history');
                    box.innerHTML = '';
                    if (!history.length) {
                        const empty = document.createElement('p');
                        empty.className = 'text-xs text-zinc-600 font-mono';
                        empty.innerText = 'No calculations yet.';
                        box.appendChild(empty);
                        return;
                    }
                    history.forEach(entry => {
                        const row = document.createElement('button');
                        row.className = 'w-full text-right font-mono text-sm text-zinc-400 hover:text-white bg-zinc-950 border border-zinc-900 rounded px-3 py-2';
                        row.innerText = entry.expr + ' = ' + entry.result;
                        row.setAttribute('aria-label', 'Restore calculation ' + entry.expr);
                        row.onclick = () => { scr.value = entry.expr; };
                        box.appendChild(row);
                    });
                };
                document.getElementById('sc-history-clear').onclick = () => {
                    history = [];
                    localStorage.removeItem('px_sc_history_v1');
                    renderHistory();
                };
                renderHistory();
                document.querySelectorAll('.sc-btn').forEach(btn => {
                    btn.onclick = () => {
                        const v = btn.innerText;
                        if (v === 'C') scr.value = '0';
                        else if (v === '=') {
                            try {
                                let expr = scr.value.replace(/sin/g, 'Math.sin').replace(/cos/g, 'Math.cos')
                                                    .replace(/tan/g, 'Math.tan').replace(/log/g, 'Math.log10')
                                                    .replace(/ln/g, 'Math.log').replace(/\^/g, '**');
                                const result = eval(expr);
                                history.unshift({ expr: scr.value, result: String(result) });
                                history = history.slice(0, 20);
                                localStorage.setItem('px_sc_history_v1', JSON.stringify(history));
                                renderHistory();
                                scr.value = result;
                            } catch(e) { scr.value = 'ERROR'; }
                        } else {
                            if (scr.value === '0' || scr.value === 'ERROR') scr.value = v;
                            else scr.value += v;
                        }
                    };
                });
            },

            // 7. Study Planner
            'study-planner': (el) => {
                el.innerHTML = `
                    <div class="flex gap-3 mb-8">
                        <input type="text" id="std-task" class="premium-input flex-1 py-4 text-base" placeholder="Define a curriculum objective...">
                        <button id="add-std" class="btn-primary px-8"><i class="fas fa-arrow-right"></i></button>
                    </div>
                    <div class="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter tasks by status">
                        <button class="btn-secondary std-filter" data-filter="all" aria-pressed="true">All <span data-count="all"></span></button>
                        <button class="btn-secondary std-filter" data-filter="p" aria-pressed="false">To do <span data-count="p"></span></button>
                        <button class="btn-secondary std-filter" data-filter="a" aria-pressed="false">Doing <span data-count="a"></span></button>
                        <button class="btn-secondary std-filter" data-filter="r" aria-pressed="false">Done <span data-count="r"></span></button>
                    </div>
                    <div id="std-board" class="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div class="bg-black border border-zinc-900 rounded-xl p-5" id="std-col-p">
                            <h3 class="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-4 border-b border-zinc-900 pb-2">Pending</h3>
                            <div class="space-y-3" id="std-p"></div>
                        </div>
                        <div class="bg-black border border-zinc-900 rounded-xl p-5" id="std-col-a">
                            <h3 class="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-4 border-b border-zinc-900 pb-2 text-white">Active</h3>
                            <div class="space-y-3" id="std-a"></div>
                        </div>
                        <div class="bg-black border border-zinc-900 rounded-xl p-5 opacity-70" id="std-col-r">
                            <h3 class="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-4 border-b border-zinc-900 pb-2">Resolved</h3>
                            <div class="space-y-3" id="std-r"></div>
                        </div>
                    </div>
                `;
                let tasks = [];
                try {
                    const savedTasks = JSON.parse(localStorage.getItem('px_study_v2') || '[]');
                    if (Array.isArray(savedTasks)) tasks = savedTasks.filter(t => t && typeof t.title === 'string' && ['p', 'a', 'r'].includes(t.s));
                } catch (e) { tasks = []; }
                const escTask = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
                const save = () => localStorage.setItem('px_study_v2', JSON.stringify(tasks));
                // Status filter: 'all', or one column ('p' To do / 'a' Doing / 'r' Done).
                let filter = localStorage.getItem('px_study_filter') || 'all';
                if (!['all', 'p', 'a', 'r'].includes(filter)) filter = 'all';
                const applyFilter = () => {
                    ['p', 'a', 'r'].forEach(st => {
                        document.getElementById('std-col-' + st).classList.toggle('hidden', filter !== 'all' && filter !== st);
                    });
                    document.getElementById('std-board').className = 'grid grid-cols-1 gap-6 ' + (filter === 'all' ? 'md:grid-cols-3' : 'md:grid-cols-1');
                    document.querySelectorAll('.std-filter').forEach(b => {
                        const active = b.dataset.filter === filter;
                        b.setAttribute('aria-pressed', active ? 'true' : 'false');
                        b.classList.toggle('text-white', active);
                        b.classList.toggle('border-zinc-500', active);
                    });
                    document.querySelectorAll('[data-count]').forEach(sp => {
                        const n = sp.dataset.count === 'all' ? tasks.length : tasks.filter(t => t.s === sp.dataset.count).length;
                        sp.textContent = '(' + n + ')';
                    });
                };
                document.querySelectorAll('.std-filter').forEach(b => {
                    b.onclick = () => { filter = b.dataset.filter; localStorage.setItem('px_study_filter', filter); applyFilter(); };
                });
                
                const render = () => {
                    const p = document.getElementById('std-p'); const a = document.getElementById('std-a'); const r = document.getElementById('std-r');
                    p.innerHTML = ''; a.innerHTML = ''; r.innerHTML = '';
                    tasks.forEach((t, i) => {
                        const c = document.createElement('div');
                        c.className = 'p-4 bg-zinc-950 rounded-lg border border-zinc-800 text-sm flex justify-between items-start group shadow-md';
                        c.innerHTML = `
                            <span class="text-white flex-1 pr-2 leading-snug">${escTask(t.title)}</span>
                            <div class="flex gap-1 pt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onclick="Logic._spShift(${i}, -1)" class="text-zinc-600 hover:text-white" aria-label="Move task to previous column"><i class="fas fa-chevron-left text-[10px]"></i></button>
                                <button onclick="Logic._spShift(${i}, 1)" class="text-zinc-600 hover:text-white" aria-label="Move task to next column"><i class="fas fa-chevron-right text-[10px]"></i></button>
                                <button onclick="Logic._spDel(${i})" class="text-zinc-600 hover:text-red-500 pl-2" aria-label="Delete task"><i class="fas fa-times text-[10px]"></i></button>
                            </div>
                        `;
                        if (t.s === 'p') p.appendChild(c); else if (t.s === 'a') a.appendChild(c); else r.appendChild(c);
                    });
                    applyFilter();
                };
                
                document.getElementById('add-std').onclick = () => {
                    const v = document.getElementById('std-task').value.trim();
                    if (v) { tasks.push({ title: v, s: 'p' }); document.getElementById('std-task').value = ''; save(); render(); }
                };
                document.getElementById('std-task').onkeypress = (e) => { if(e.key === 'Enter') document.getElementById('add-std').click(); }

                Logic._spShift = (i, dir) => {
                    const states = ['p', 'a', 'r'];
                    let cI = states.indexOf(tasks[i].s);
                    if (dir === -1 && cI > 0) cI--; if (dir === 1 && cI < 2) cI++;
                    tasks[i].s = states[cI]; save(); render();
                };
                Logic._spDel = (i) => { tasks.splice(i, 1); save(); render(); };
                render();

                const pdfBtn = document.getElementById('global-action-pdf');
                if(pdfBtn) pdfBtn.onclick = () => {
                    EnterprisePDF.export('Kanban Task Protocol', {
                        columns: ["OBJECTIVE STATEMENT", "STATE"],
                        rows: tasks.map(t => [t.title, t.s === 'p' ? 'PENDING' : t.s === 'a' ? 'ACTIVE' : 'RESOLVED'])
                    });
                };
            },

            // 8. Routine Planner
            'routine-planner': (el) => {
                el.innerHTML = `
                    <div class="overflow-x-auto border border-zinc-900 rounded-xl shadow-2xl">
                        <table class="w-full text-sm text-left border-collapse table-matrix bg-black" id="routine-time-table">
                            <thead>
                                <tr class="bg-zinc-950 text-zinc-500 font-mono text-[10px] tracking-widest uppercase border-b border-zinc-900">
                                    <th class="p-4 w-24 border-r border-zinc-900 text-center">Time</th>
                                    <th class="p-4 border-r border-zinc-900 text-center">Mon</th><th class="p-4 border-r border-zinc-900 text-center">Tue</th>
                                    <th class="p-4 border-r border-zinc-900 text-center">Wed</th><th class="p-4 border-r border-zinc-900 text-center">Thu</th>
                                    <th class="p-4 border-r border-zinc-900 text-center">Fri</th><th class="p-4 border-r border-zinc-900 text-center text-zinc-700">Sat</th>
                                    <th class="p-4 text-center text-zinc-700">Sun</th>
                                </tr>
                            </thead>
                            <tbody id="routine-matrix-body"></tbody>
                        </table>
                    </div>
                    <div class="flex flex-wrap gap-4 mt-6">
                        <button id="rm-export" class="btn-secondary"><i class="fas fa-file-export mr-2"></i> Export JSON</button>
                        <button id="rm-import" class="btn-secondary"><i class="fas fa-file-import mr-2"></i> Import JSON</button>
                        <input type="file" id="rm-import-file" accept=".json,application/json" class="hidden">
                    </div>
                `;
                const slots = ["08:00 AM", "10:00 AM", "12:00 PM", "02:00 PM", "04:00 PM", "06:00 PM"];
                const data = {};
                try {
                    const savedRoutine = JSON.parse(localStorage.getItem('px_rout_v2') || '{}');
                    if (savedRoutine && typeof savedRoutine === 'object' && !Array.isArray(savedRoutine)) {
                        Object.keys(savedRoutine).forEach(k => { if (typeof savedRoutine[k] === 'string') data[k] = savedRoutine[k]; });
                    }
                } catch (e) { /* Corrupted storage: start with an empty routine instead of crashing the tool. */ }
                const escCell = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
                slots.forEach((s, r) => {
                    let tr = document.createElement('tr'); tr.className = 'border-b border-zinc-900';
                    let h = `<td class="p-4 font-mono text-zinc-600 bg-zinc-950/50 border-r border-zinc-900 text-[10px] text-center tracking-widest">${s}</td>`;
                    for (let c = 0; c < 7; c++) {
                        const id = `c_${r}_${c}`;
                        h += `<td class="p-0 border-r border-zinc-900"><div class="matrix-cell h-full flex items-center justify-center text-center p-2 text-white hover:bg-zinc-900/30 transition-colors cursor-text text-xs leading-relaxed" contenteditable="true" data-id="${id}">${escCell(data[id] || '')}</div></td>`;
                    }
                    tr.innerHTML = h; document.getElementById('routine-matrix-body').appendChild(tr);
                });

                document.getElementById('routine-matrix-body').addEventListener('input', e => {
                    if (e.target.dataset.id) { data[e.target.dataset.id] = e.target.innerText; localStorage.setItem('px_rout_v2', JSON.stringify(data)); }
                });

                // JSON export / import — download the routine as a file, or restore one from a file.
                document.getElementById('rm-export').onclick = () => {
                    const cells = {};
                    Object.keys(data).forEach(k => { if (data[k]) cells[k] = data[k]; });
                    const payload = { tool: 'routine-matrix', version: 1, exportedAt: new Date().toISOString(), slots, days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], cells };
                    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
                    const a = document.createElement('a');
                    a.href = URL.createObjectURL(blob);
                    a.download = `piixen-routine-matrix-${new Date().toISOString().slice(0, 10)}.json`;
                    document.body.appendChild(a); a.click(); document.body.removeChild(a);
                    URL.revokeObjectURL(a.href);
                    UI.showToast("Routine Exported as JSON");
                };
                document.getElementById('rm-import').onclick = () => document.getElementById('rm-import-file').click();
                document.getElementById('rm-import-file').addEventListener('change', e => {
                    const file = e.target.files[0]; if (!file) return;
                    const reader = new FileReader();
                    reader.onload = () => {
                        try {
                            const parsed = JSON.parse(reader.result);
                            const cells = parsed && parsed.cells ? parsed.cells : parsed;
                            if (!cells || typeof cells !== 'object' || Array.isArray(cells)) throw new Error('bad shape');
                            const valid = /^c_[0-5]_[0-6]$/;
                            const imported = {};
                            Object.keys(cells).forEach(k => { if (valid.test(k) && typeof cells[k] === 'string') imported[k] = cells[k]; });
                            if (!Object.keys(imported).length && Object.keys(cells).length) throw new Error('no valid cells');
                            Object.keys(data).forEach(k => delete data[k]);
                            Object.assign(data, imported);
                            localStorage.setItem('px_rout_v2', JSON.stringify(data));
                            document.querySelectorAll('#routine-matrix-body .matrix-cell').forEach(cell => { cell.innerText = data[cell.dataset.id] || ''; });
                            UI.showToast("Routine Imported");
                        } catch (err) { UI.showToast("Invalid routine file"); }
                        e.target.value = '';
                    };
                    reader.readAsText(file);
                });

                const pdfBtn = document.getElementById('global-action-pdf');
                if(pdfBtn) pdfBtn.onclick = () => {
                    const rows = slots.map((s, r) => [s, ...Array.from({ length: 7 }).map((_, c) => data[`c_${r}_${c}`] || '')]);
                    EnterprisePDF.export('Weekly Routine Matrix', { layout: 'l', columns: ["TIME", "MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"], rows: rows });
                };
            },

            // 9. JSON Formatter
            'json-formatter': (c) => {
                c.innerHTML = `
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[500px]">
                        <textarea id="jf-in" class="premium-input font-mono text-xs resize-none h-full bg-black border-zinc-800 p-6" placeholder='{"raw": "payload"}'></textarea>
                        <textarea id="jf-out" class="premium-input font-mono text-xs resize-none h-full bg-zinc-950 p-6" readonly placeholder="Output buffer..."></textarea>
                    </div>
                    <div class="flex gap-4 mt-6">
                        <button id="jf-fmt" class="btn-primary"><i class="fas fa-align-left mr-2"></i> Beautify</button>
                        <button id="jf-min" class="btn-secondary"><i class="fas fa-compress-alt mr-2"></i> Minify</button>
                        <button id="jf-copy" class="btn-secondary ml-auto" aria-label="Copy formatted JSON"><i class="fas fa-copy"></i></button>
                    </div>
                    <p id="jf-status" class="text-xs font-mono mt-4" aria-live="polite"></p>
                `;
                // Browsers report parse failures differently: Chrome gives a
                // character position for some errors (newer versions also
                // line/column) but none for "Unexpected token" errors,
                // Firefox gives line/column, Safari may give neither.
                // Normalise whatever is available to { pos, line, column },
                // falling back to a small scanner that re-walks the input
                // and returns the index of the first syntax error.
                const findJsonError = (input) => {
                    let i = 0;
                    const fail = () => { throw i; };
                    const skipWs = () => { while (i < input.length && ' \t\n\r'.includes(input[i])) i++; };
                    const parseString = () => {
                        if (input[i] !== '"') fail();
                        i++;
                        while (i < input.length) {
                            const ch = input[i];
                            if (ch === '"') { i++; return; }
                            if (ch < ' ') fail();
                            if (ch === '\\') {
                                i++;
                                if ('"\\/bfnrt'.includes(input[i])) i++;
                                else if (input[i] === 'u' && /^[0-9a-fA-F]{4}$/.test(input.slice(i + 1, i + 5))) i += 5;
                                else fail();
                            } else i++;
                        }
                        fail();
                    };
                    const parseNumber = () => {
                        const m = /^-?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?/.exec(input.slice(i));
                        if (!m) fail();
                        i += m[0].length;
                    };
                    const parseLiteral = (word) => {
                        for (let k = 0; k < word.length; k++) {
                            if (input[i + k] !== word[k]) { i += k; fail(); }
                        }
                        i += word.length;
                    };
                    const parseValue = () => {
                        skipWs();
                        const ch = input[i];
                        if (ch === '{') {
                            i++; skipWs();
                            if (input[i] === '}') { i++; return; }
                            while (true) {
                                skipWs(); parseString(); skipWs();
                                if (input[i] !== ':') fail();
                                i++; parseValue(); skipWs();
                                if (input[i] === ',') { i++; continue; }
                                if (input[i] === '}') { i++; return; }
                                fail();
                            }
                        } else if (ch === '[') {
                            i++; skipWs();
                            if (input[i] === ']') { i++; return; }
                            while (true) {
                                parseValue(); skipWs();
                                if (input[i] === ',') { i++; continue; }
                                if (input[i] === ']') { i++; return; }
                                fail();
                            }
                        } else if (ch === '"') parseString();
                        else if (ch === 't') parseLiteral('true');
                        else if (ch === 'f') parseLiteral('false');
                        else if (ch === 'n') parseLiteral('null');
                        else if (ch === '-' || (ch >= '0' && ch <= '9')) parseNumber();
                        else fail();
                    };
                    try {
                        parseValue(); skipWs();
                        return i < input.length ? i : null;
                    } catch (pos) {
                        return typeof pos === 'number' ? Math.min(pos, input.length) : null;
                    }
                };
                const locateError = (input, e) => {
                    const msg = e && e.message ? e.message : '';
                    let pos = null, line = null, column = null;
                    const posMatch = /position (\d+)/i.exec(msg);
                    if (posMatch) pos = Math.min(parseInt(posMatch[1], 10), input.length);
                    const lcMatch = /line (\d+) column (\d+)/i.exec(msg);
                    if (lcMatch) { line = parseInt(lcMatch[1], 10); column = parseInt(lcMatch[2], 10); }
                    if (line === null && pos === null) pos = findJsonError(input);
                    if (line === null && pos !== null) {
                        const before = input.slice(0, pos);
                        line = before.split('\n').length;
                        column = pos - before.lastIndexOf('\n');
                    }
                    if (pos === null && line !== null) {
                        const lines = input.split('\n');
                        pos = lines.slice(0, line - 1).reduce((sum, l) => sum + l.length + 1, 0) + column - 1;
                        pos = Math.min(pos, input.length);
                    }
                    return line === null ? null : { pos, line, column };
                };
                const run = (min) => {
                    const input = document.getElementById('jf-in');
                    const o = document.getElementById('jf-out');
                    const status = document.getElementById('jf-status');
                    try {
                        o.value = JSON.stringify(JSON.parse(input.value), null, min ? 0 : 4);
                        o.style.borderColor = 'var(--color-zinc-700)'; o.style.color = 'var(--color-text)';
                        status.textContent = 'Valid JSON';
                        status.style.color = '#22c55e';
                    } catch(e) {
                        o.style.borderColor = '#ef4444'; o.style.color = '#ef4444';
                        status.style.color = '#ef4444';
                        if (!input.value.trim()) {
                            o.value = 'ERR_PARSE: input is empty';
                            status.textContent = 'Invalid JSON — Line 1, Column 1 (input is empty)';
                            return;
                        }
                        const at = locateError(input.value, e);
                        if (!at) {
                            o.value = `ERR_PARSE: ${e.message}`;
                            status.textContent = 'Invalid JSON';
                            return;
                        }
                        const context = (input.value.split('\n')[at.line - 1] || '').replace(/\t/g, ' ');
                        o.value = `ERR_PARSE: ${e.message}\n\nLine ${at.line}, Column ${at.column}\n${context}\n${' '.repeat(Math.max(at.column - 1, 0))}^`;
                        status.textContent = `Invalid JSON — Line ${at.line}, Column ${at.column}`;
                        input.focus();
                        input.setSelectionRange(at.pos, Math.min(at.pos + 1, input.value.length));
                    }
                };
                document.getElementById('jf-fmt').onclick = () => run(false);
                document.getElementById('jf-min').onclick = () => run(true);
                document.getElementById('jf-copy').onclick = () => { navigator.clipboard.writeText(document.getElementById('jf-out').value); UI.showToast("Buffer Copied"); };
            },

            // 10. Base64 Cipher
            'base64-tool': (c) => {
                c.innerHTML = `
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 h-[300px]">
                        <textarea id="b6-in" class="premium-input font-mono text-xs resize-none h-full p-6 bg-black" placeholder="String or Base64..."></textarea>
                        <textarea id="b6-out" class="premium-input font-mono text-xs resize-none h-full p-6 bg-zinc-950" readonly placeholder="Result..."></textarea>
                    </div>
                    <div class="flex gap-4 mt-6 justify-center">
                        <button id="b6-e" class="btn-primary w-40"><i class="fas fa-lock mr-2"></i> Encode</button>
                        <button id="b6-d" class="btn-secondary w-40"><i class="fas fa-unlock mr-2"></i> Decode</button>
                        <button id="b6-copy" class="btn-secondary w-40"><i class="fas fa-copy mr-2"></i> Copy Result</button>
                    </div>
                    <div class="mt-8 p-6 bg-black border border-zinc-900 rounded-xl">
                        <label class="block text-[10px] font-mono text-zinc-600 mb-3 uppercase tracking-widest" for="b6-file">Encode a file to Base64</label>
                        <input type="file" id="b6-file" class="premium-input font-mono text-xs py-3">
                        <div id="b6-file-status" class="text-[11px] font-mono text-zinc-500 mt-3">Choose any file (max 10 MB) and its Base64 will appear in the result box.</div>
                    </div>
                `;
                document.getElementById('b6-e').onclick = () => { try { document.getElementById('b6-out').value = btoa(document.getElementById('b6-in').value); } catch(e) { document.getElementById('b6-out').value = "ERR_ENCODE"; } };
                document.getElementById('b6-d').onclick = () => { try { document.getElementById('b6-out').value = atob(document.getElementById('b6-in').value); } catch(e) { document.getElementById('b6-out').value = "ERR_DECODE"; } };
                document.getElementById('b6-copy').onclick = () => { const v = document.getElementById('b6-out').value; if (!v) { UI.showToast("Nothing to copy"); return; } navigator.clipboard.writeText(v); UI.showToast("Buffer Copied"); };
                document.getElementById('b6-file').onchange = (ev) => {
                    const file = ev.target.files && ev.target.files[0];
                    const status = document.getElementById('b6-file-status');
                    if (!file) return;
                    if (file.size > 10 * 1024 * 1024) {
                        document.getElementById('b6-out').value = "ERR_FILE_TOO_LARGE";
                        status.textContent = `${file.name} is ${(file.size / 1024 / 1024).toFixed(2)} MB — the limit is 10 MB.`;
                        UI.showToast("File too large (max 10 MB)");
                        return;
                    }
                    status.textContent = `Encoding ${file.name} (${(file.size / 1024).toFixed(1)} KB)...`;
                    const reader = new FileReader();
                    reader.onload = () => {
                        const dataUrl = String(reader.result || '');
                        const base64 = dataUrl.includes(',') ? dataUrl.slice(dataUrl.indexOf(',') + 1) : dataUrl;
                        document.getElementById('b6-out').value = base64;
                        status.textContent = `${file.name} · ${(file.size / 1024).toFixed(1)} KB → ${base64.length.toLocaleString()} Base64 characters. Use Copy Result to grab it.`;
                        UI.showToast("File encoded to Base64");
                    };
                    reader.onerror = () => {
                        document.getElementById('b6-out').value = "ERR_FILE_READ";
                        status.textContent = `Could not read ${file.name}. Please try again.`;
                    };
                    reader.readAsDataURL(file);
                };
            },

            // 11. URL Encode / Decode
            'url-tool': (c) => {
                c.innerHTML = `
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 h-[300px]">
                        <textarea id="ur-in" class="premium-input font-mono text-xs resize-none h-full p-6 bg-black" placeholder="Raw URL params..."></textarea>
                        <textarea id="ur-out" class="premium-input font-mono text-xs resize-none h-full p-6 bg-zinc-950" readonly></textarea>
                    </div>
                    <div class="flex gap-4 mt-6 justify-center">
                        <button id="ur-e" class="btn-primary w-40">URI Encode</button>
                        <button id="ur-d" class="btn-secondary w-40">URI Decode</button>
                    </div>
                    <div class="mt-8 p-6 bg-black border border-zinc-900 rounded-xl">
                        <div class="flex items-center justify-between mb-4">
                            <label class="block text-[10px] font-mono text-zinc-600 uppercase tracking-widest">Query Parameters</label>
                            <span id="ur-param-count" class="text-[10px] font-mono text-zinc-600"></span>
                        </div>
                        <div id="ur-params" class="overflow-x-auto"></div>
                    </div>
                `;
                const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
                const renderParams = () => {
                    const raw = document.getElementById('ur-in').value.trim();
                    const box = document.getElementById('ur-params');
                    const count = document.getElementById('ur-param-count');
                    let query = '';
                    if (raw.includes('?')) query = raw.slice(raw.indexOf('?') + 1).split('#')[0];
                    else if (raw.includes('=')) query = raw.replace(/^\?/, '').split('#')[0];
                    const rows = query ? [...new URLSearchParams(query).entries()] : [];
                    count.textContent = rows.length ? `${rows.length} parameter${rows.length === 1 ? '' : 's'}` : '';
                    if (!rows.length) {
                        box.innerHTML = '<div class="text-[11px] font-mono text-zinc-500">Paste a full URL or a query string (e.g. ?name=Ishraq&amp;city=Dhaka) and its decoded parameters will appear here.</div>';
                        return;
                    }
                    box.innerHTML = `
                        <table class="w-full text-left font-mono text-xs">
                            <thead><tr class="border-b border-zinc-900 text-zinc-600 uppercase tracking-widest text-[10px]">
                                <th class="py-2 pr-4 font-normal">Parameter</th><th class="py-2 font-normal">Value</th>
                            </tr></thead>
                            <tbody>${rows.map(([k, v]) => `<tr class="border-b border-zinc-900/60 align-top"><td class="py-2 pr-4 text-white break-all">${esc(k)}</td><td class="py-2 text-zinc-400 break-all">${v === '' ? '<span class="text-zinc-600">(empty)</span>' : esc(v)}</td></tr>`).join('')}</tbody>
                        </table>`;
                };
                document.getElementById('ur-in').oninput = renderParams;
                document.getElementById('ur-e').onclick = () => { document.getElementById('ur-out').value = encodeURIComponent(document.getElementById('ur-in').value); renderParams(); };
                document.getElementById('ur-d').onclick = () => { try { document.getElementById('ur-out').value = decodeURIComponent(document.getElementById('ur-in').value); } catch(e) { document.getElementById('ur-out').value = "ERR_DECODE"; } renderParams(); };
                renderParams();
            },

            // 12. Regex Tester
            'regex-tester': (c) => {
                c.innerHTML = `
                    <div class="space-y-6">
                        <div>
                            <label class="block text-[10px] font-mono text-zinc-600 mb-2 uppercase tracking-widest">Pattern Presets</label>
                            <div class="flex flex-wrap gap-3">
                                <button class="btn-secondary rg-preset" data-preset="email">Email</button>
                                <button class="btn-secondary rg-preset" data-preset="bd-phone">Bangladeshi Phone</button>
                                <button class="btn-secondary rg-preset" data-preset="url">URL</button>
                            </div>
                        </div>
                        <div class="grid grid-cols-5 gap-4">
                            <div class="col-span-4"><label class="block text-[10px] font-mono text-zinc-600 mb-2 uppercase tracking-widest">Expression</label><input type="text" id="rg-ex" class="premium-input font-mono text-sm py-4" value="[a-zA-Z]+"></div>
                            <div class="col-span-1"><label class="block text-[10px] font-mono text-zinc-600 mb-2 uppercase tracking-widest">Flags</label><input type="text" id="rg-fl" class="premium-input font-mono text-sm py-4 text-center" value="g"></div>
                        </div>
                        <div><label class="block text-[10px] font-mono text-zinc-600 mb-2 uppercase tracking-widest">Target String</label><textarea id="rg-st" class="premium-input font-mono text-sm h-32 p-4" placeholder="Test data..."></textarea></div>
                        <div class="p-6 bg-black border border-zinc-900 rounded-xl min-h-[100px]"><label class="block text-[10px] font-mono text-zinc-600 mb-4 uppercase tracking-widest">Rendered Matches</label><div id="rg-out" class="text-white whitespace-pre-wrap font-mono text-sm leading-loose"></div></div>
                    </div>
                `;
                const run = () => {
                    const ex = document.getElementById('rg-ex').value, fl = document.getElementById('rg-fl').value, st = document.getElementById('rg-st').value, out = document.getElementById('rg-out');
                    if (!ex || !st) { out.innerHTML = ''; return; }
                    try { out.innerHTML = st.replace(new RegExp(ex, fl), m => `<span class="bg-white text-black px-1.5 py-0.5 rounded-sm font-bold shadow-sm">${m}</span>`); } catch(e) { out.innerHTML = `<span class="text-red-500">${e.message}</span>`; }
                };
                const presets = {
                    'email': { ex: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}', sample: 'Contact hello@piixen.com or support@example.org for details.' },
                    'bd-phone': { ex: '(?:\\+?880|0)1[3-9]\\d{8}', sample: 'Call 01712345678 or +8801812345678 today.' },
                    'url': { ex: 'https?:\\/\\/[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}(?:\\/[^\\s]*)?', sample: 'Visit https://piixen.com/pricing/ or http://example.com today.' }
                };
                document.querySelectorAll('.rg-preset').forEach(btn => btn.onclick = () => {
                    const preset = presets[btn.dataset.preset];
                    if (!preset) return;
                    document.getElementById('rg-ex').value = preset.ex;
                    document.getElementById('rg-fl').value = 'g';
                    if (!document.getElementById('rg-st').value) document.getElementById('rg-st').value = preset.sample;
                    run();
                });
                document.getElementById('rg-ex').oninput = run; document.getElementById('rg-fl').oninput = run; document.getElementById('rg-st').oninput = run;
            },

            // 13. UUID Generator
            'uuid-gen': (c) => {
                c.innerHTML = `
                    <div class="max-w-md mx-auto text-center space-y-6 py-10">
                        <div class="flex justify-center gap-2" role="group" aria-label="Bulk UUID count">
                            ${[10, 50, 100].map(n => `<button class="uu-count btn-secondary py-2 px-5" data-count="${n}" aria-pressed="${n === 10}">${n}</button>`).join('')}
                        </div>
                        <textarea id="uu-out" class="w-full bg-black border border-zinc-800 text-zinc-300 text-center text-sm font-mono py-8 rounded-xl outline-none resize-none h-48 leading-loose tracking-widest" readonly aria-label="Generated UUIDs"></textarea>
                        <div id="uu-status" class="text-xs font-mono text-zinc-500" aria-live="polite"></div>
                        <div class="flex justify-center gap-4">
                            <button id="uu-g" class="btn-primary py-3 px-8 shadow-xl">Synthesize V4</button>
                            <button id="uu-c" class="btn-secondary py-3 px-6"><i class="fas fa-copy"></i> Copy All</button>
                        </div>
                    </div>
                `;
                let count = 10;
                const gen = () => {
                    const ids = new Set();
                    while (ids.size < count) ids.add(crypto.randomUUID());
                    document.getElementById('uu-out').value = [...ids].join('\n');
                    document.getElementById('uu-status').textContent = count + ' unique UUIDs generated';
                };
                c.querySelectorAll('.uu-count').forEach(btn => btn.onclick = () => {
                    count = Number(btn.dataset.count);
                    c.querySelectorAll('.uu-count').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
                    gen();
                });
                document.getElementById('uu-g').onclick = gen;
                document.getElementById('uu-c').onclick = () => { navigator.clipboard.writeText(document.getElementById('uu-out').value); UI.showToast(count + " UUIDs Copied"); };
                gen();
            },

            // 14. Password Generator
            'password-gen': (c) => {
                c.innerHTML = `
                    <div class="max-w-xl mx-auto space-y-8">
                        <div class="flex justify-center gap-2" role="group" aria-label="Key generation mode">
                            <button class="pw-mode btn-secondary py-2 px-5" data-mode="key" aria-pressed="true">Random Key</button>
                            <button class="pw-mode btn-secondary py-2 px-5" data-mode="phrase" aria-pressed="false">Passphrase</button>
                        </div>
                        <div class="relative">
                            <input type="text" id="pw-o" class="w-full bg-black border border-zinc-800 text-white text-center text-3xl font-mono py-8 rounded-xl tracking-widest outline-none shadow-2xl" readonly aria-label="Generated key">
                            <button id="pw-c" class="absolute right-6 top-9 text-zinc-600 hover:text-white transition-colors" aria-label="Copy generated key"><i class="fas fa-copy text-xl"></i></button>
                        </div>
                        <div id="pw-phrase-info" class="hidden bg-black p-8 rounded-xl border border-zinc-900 text-sm text-zinc-400 font-mono leading-relaxed">
                            4 random words joined with hyphens, picked with a secure random source from a 731-word list (about <span id="pw-phrase-bits" class="text-white"></span> bits of entropy). Easier to remember and type than a random key; for high-value accounts, prefer Random Key mode at a longer length.
                        </div>
                        <div id="pw-opts" class="space-y-6 bg-black p-8 rounded-xl border border-zinc-900">
                            <div>
                                <div class="flex justify-between mb-4 text-[10px] font-mono tracking-widest text-zinc-500 uppercase"><span>Entropy Depth</span><span id="pw-lv" class="text-white">16</span></div>
                                <input type="range" id="pw-l" min="8" max="128" value="16" class="w-full accent-white h-1 bg-zinc-800 appearance-none rounded">
                            </div>
                            <div class="grid grid-cols-2 gap-4 text-sm text-zinc-400 font-mono">
                                <label class="flex items-center gap-3 cursor-pointer"><input type="checkbox" id="pw-u" checked class="accent-white w-4 h-4 bg-zinc-900 border-none"> [A-Z] Upper</label>
                                <label class="flex items-center gap-3 cursor-pointer"><input type="checkbox" id="pw-lw" checked class="accent-white w-4 h-4 bg-zinc-900 border-none"> [a-z] Lower</label>
                                <label class="flex items-center gap-3 cursor-pointer"><input type="checkbox" id="pw-n" checked class="accent-white w-4 h-4 bg-zinc-900 border-none"> [0-9] Numeric</label>
                                <label class="flex items-center gap-3 cursor-pointer"><input type="checkbox" id="pw-s" checked class="accent-white w-4 h-4 bg-zinc-900 border-none"> [!@#] Symbol</label>
                            </div>
                        </div>
                        <button id="pw-g" class="btn-primary w-full py-4 text-base tracking-wide">Generate Key</button>
                    </div>
                `;
                // Passphrase word list (common, easy-to-type words).
                const PW_WORDS = 'acorn almond amber ant apple apricot arrow ash aspen atlas autumn axe badge balloon bamboo banana barley basil basket bay beach beacon bean bear bee bell belt bench berry birch bird bison blanket blossom book boot bottle boulder bowl box breeze bridge brook broom brush bucket buffalo butterfly button cabin cable cactus cage camel candle canvas canyon cap carpet castle cat cedar chain chair chalk chart cheetah cherry chest chestnut chicken chimney cinnamon circle cliff clock cloth clover coach coast cobra coconut comet compass copper coral cord corner cotton crab crane creek crow crown crystal cup curtain cushion dagger daisy dart dawn deer delta desert desk dew dice dolphin dome donkey door dragon drum duck dune dusk eagle earth elephant elk ember falcon feather fence fern ferret ferry fiddle fig fjord flag flame flask flint flower flute foam fog forest fork fountain fox frame frog frost furnace garden garlic gate gem ginger giraffe glacier glen glove glue goat goblet gold gondola gorilla grape grass gravel grove hammer hammock handle harbor hare harp harvest hat hawk hazel heath hedgehog helmet herb heron hill hinge holly honey hook horizon horn horse hose hotel ink iron island ivory jacket jaguar jasmine jewel juniper kangaroo kelp kettle key kite koala ladder lagoon lake lamp lantern latch laurel lava leaf leather lemon lens leopard lever lighthouse lilac lily lime linen lion lizard llama lobster lock loom lotus lynx magnet mail mansion map maple marble mask mast meadow medal melon mint mirror mist mitten mole monkey moon moose moss motor mountain mouse nectar needle nest net notebook nut oak oasis ocean octopus olive onyx opal orchard orchid otter oven owl paddle page paint palace palm pan panda panther paper parcel park path peach peak pearl pebble pencil penguin pepper piano picnic picture pig pigeon pillow pilot pine pipe pizza planet plate plaza plum pocket poem poet pond pony pool poplar porch portal poster pouch powder prairie prism pulley pumpkin puppet purse puzzle pyramid quarry quartz quilt quiver rabbit raccoon radio raft rail rain rainbow rake ramp ranch raven reed reef rhino ribbon rice riddle ridge ring river road robe rock rocket roof room rope rose rosemary round ruby saddle sage sail salad salmon salon salt sample sand sandal sapphire sash satellite sauce scale scarf school scissors scoop screen screw scroll sculpture sea seal seat seed segment sequoia shadow shark shawl sheep shelf shell shield ship shirt shoe shop shore shovel shower shrine shuttle signal silk silver singer sink siren sister skate sketch ski skill skin skirt skunk sky sled sleep sleeve slice slope slot smoke snack snail snake snow soap soccer sock sofa solar soldier song soup south space spade spark speaker spear spice spider spin spirit spoon sport spot spring spruce square squash squid squirrel stable stadium staff stage stair stamp stand star station statue steam steel stem step stew stick still sting stock stone stool store storm story stove strap straw stream street string stripe studio study stump style subject sugar suit summer summit sun sunflower sunset surf surgeon survey swamp swan sweater sweep sweet swim swing sword symbol syrup table tackle tail talent talk tank tape target task taste tattoo taxi tea team temple tent term terrace test text theater theme theory therapy thing thistle thorn thread throat throne throw thumb thunder ticket tide tiger tile timber time tin tissue title toad toast toe toilet token tomato tomb tone tongue tool tooth top topaz topic torch tornado tortoise toss tour tower town toy trace track trade trail train trap travel tray treasure tree trek trend trial tribe trick trigger trim trip troop trophy trout truck trumpet trunk trust truth tub tube tulip tuna tunnel turkey turtle tutor twin twirl twist type umbrella uncle union unit universe unlock update upper urban utensil utility vacuum valley valve van vanilla vapor variety vase vault vector velvet vendor venture venue verse vessel vest veteran vial vibrate victory video view village vine vintage violet violin viper virus visa vision visit voice volcano volume vote voyage vulture wagon waist walk wall walnut walrus wasp watch water waterfall wave wax wealth weapon weave web wedding wedge weed week weight west whale wheat wheel whip whisper whistle white willow wind window wine wing winter wire wisdom witness wolf woman wombat wood wool word work world worm wreck wrestle wrist yak yard yarn year yellow yield yoga yogurt zebra zenith zephyr zone zoo'.split(' ');
                document.getElementById('pw-phrase-bits').textContent = Math.round(4 * Math.log2(PW_WORDS.length));
                let mode = 'key';
                // Uniform secure random integer in [0, max) via rejection sampling.
                const randInt = (max) => {
                    const limit = Math.floor(4294967296 / max) * max;
                    const buf = new Uint32Array(1);
                    do { crypto.getRandomValues(buf); } while (buf[0] >= limit);
                    return buf[0] % max;
                };
                const gen = () => {
                    const out = document.getElementById('pw-o');
                    if (mode === 'phrase') {
                        const picked = new Set();
                        while (picked.size < 4) picked.add(PW_WORDS[randInt(PW_WORDS.length)]);
                        out.style.fontSize = '1.25rem'; out.style.letterSpacing = 'normal';
                        out.value = [...picked].join('-');
                        return;
                    }
                    out.style.fontSize = ''; out.style.letterSpacing = '';
                    const l=document.getElementById('pw-l').value; document.getElementById('pw-lv').innerText = l;
                    let ch = '';
                    if(document.getElementById('pw-u').checked) ch += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
                    if(document.getElementById('pw-lw').checked) ch += 'abcdefghijklmnopqrstuvwxyz';
                    if(document.getElementById('pw-n').checked) ch += '0123456789';
                    if(document.getElementById('pw-s').checked) ch += '!@#$%^&*()_+~|{}[];:?><,./';
                    if(!ch) { out.value = 'ERR_NO_SET'; return; }
                    let p = ''; for(let i=0; i<l; i++) p += ch[randInt(ch.length)];
                    out.value = p;
                };
                c.querySelectorAll('.pw-mode').forEach(btn => btn.onclick = () => {
                    mode = btn.dataset.mode;
                    c.querySelectorAll('.pw-mode').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
                    document.getElementById('pw-opts').classList.toggle('hidden', mode === 'phrase');
                    document.getElementById('pw-phrase-info').classList.toggle('hidden', mode !== 'phrase');
                    document.getElementById('pw-g').textContent = mode === 'phrase' ? 'Generate Passphrase' : 'Generate Key';
                    gen();
                });
                document.getElementById('pw-g').onclick = gen; document.getElementById('pw-l').oninput = gen;
                document.getElementById('pw-c').onclick = () => { navigator.clipboard.writeText(document.getElementById('pw-o').value); UI.showToast(mode === 'phrase' ? "Passphrase Copied" : "Key Copied"); };
                gen();
            },

            // 15. Password Evaluator
            'password-strength': (c) => {
                c.innerHTML = `
                    <div class="max-w-md mx-auto space-y-8 py-8">
                        <div><label class="block text-[10px] font-mono text-zinc-600 mb-2 uppercase tracking-widest">Input Passphrase</label><input type="password" id="ps-i" class="premium-input font-mono text-xl py-4 text-center tracking-widest" placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"></div>
                        <div class="p-6 bg-black border border-zinc-900 rounded-xl space-y-4">
                            <div class="flex justify-between text-[10px] font-mono tracking-widest uppercase"><span class="text-zinc-600">Metric Grade</span><span id="ps-m" class="font-bold text-white">NONE</span></div>
                            <div class="flex justify-between text-[10px] font-mono tracking-widest uppercase"><span class="text-zinc-600">Entropy</span><span id="ps-e" class="font-bold text-white">&mdash;</span></div>
                            <div class="flex justify-between text-[10px] font-mono tracking-widest uppercase"><span class="text-zinc-600">Est. Crack Time</span><span id="ps-t" class="font-bold text-white">&mdash;</span></div>
                            <div class="h-1.5 w-full bg-zinc-900 rounded overflow-hidden"><div id="ps-b" class="h-full bg-zinc-800 transition-all duration-500 w-0"></div></div>
                            <div class="text-[10px] font-mono text-zinc-500 leading-relaxed pt-2" id="ps-s">Awaiting input stream to calculate entropy density.</div>
                        </div>
                    </div>
                `;
                // Human-readable crack time from raw seconds (offline attack, ~10B guesses/sec).
                const fmtCrack = (sec) => {
                    if (!isFinite(sec) || sec < 1) return 'instantly';
                    const units = [['millennium', 'millennia', 31557600000], ['century', 'centuries', 3155760000], ['year', 'years', 31557600], ['month', 'months', 2592000], ['day', 'days', 86400], ['hour', 'hours', 3600], ['minute', 'minutes', 60], ['second', 'seconds', 1]];
                    if (sec / 31557600 >= 1e9) return 'over a billion years';
                    for (const [one, many, div] of units) {
                        if (sec >= div) {
                            const n = sec / div;
                            const v = n >= 100 ? Math.round(n) : Math.round(n * 10) / 10;
                            return `${v.toLocaleString('en-US')} ${v === 1 ? one : many}`;
                        }
                    }
                    return 'instantly';
                };
                document.getElementById('ps-i').oninput = (e) => {
                    const v = e.target.value; let sc = 0;
                    if(v.length >= 8) sc++; if(v.length >= 14) sc++; if(/[A-Z]/.test(v)) sc++; if(/[0-9]/.test(v)) sc++; if(/[^a-zA-Z0-9]/.test(v)) sc++;
                    const grades = ["WEAK", "WEAK", "MODERATE", "STRONG", "ENTERPRISE", "MILITARY"];
                    const b = document.getElementById('ps-b');
                    b.style.width = (sc/5)*100 + '%';
                    b.className = `h-full transition-all duration-500 ${sc <= 2 ? 'bg-red-500' : sc === 3 ? 'bg-yellow-500' : 'bg-green-500'}`;
                    document.getElementById('ps-m').innerText = v ? grades[sc] : 'NONE';
                    // Entropy bits + crack-time estimate from the character pool actually used.
                    let pool = 0;
                    if (/[a-z]/.test(v)) pool += 26;
                    if (/[A-Z]/.test(v)) pool += 26;
                    if (/[0-9]/.test(v)) pool += 10;
                    if (/[^a-zA-Z0-9]/.test(v)) pool += 32;
                    if (/[^\x00-\x7F]/.test(v)) pool += 128;
                    const bits = pool ? v.length * Math.log2(pool) : 0;
                    const secs = pool ? Math.pow(2, bits - 1) / 1e10 : 0;
                    document.getElementById('ps-e').innerText = v ? `${Math.round(bits)} bits` : '—';
                    document.getElementById('ps-t').innerText = v ? fmtCrack(secs) : '—';
                    document.getElementById('ps-s').innerText = v ? `String length: ${v.length}. Calculated entropy conditions met: ${sc}/5.` : 'Awaiting input stream...';
                };
            },

            // 16. Timestamp Converter
            'timestamp-conv': (c) => {
                c.innerHTML = `
                    <div class="p-8 bg-black border border-zinc-900 rounded-2xl space-y-4 mb-8 text-center">
                        <label class="block text-[10px] font-mono text-zinc-600 uppercase tracking-widest">Current Epoch Time</label>
                        <div id="tc-now" class="text-4xl font-mono text-white tracking-wider" aria-live="off">—</div>
                        <div id="tc-now-ms" class="text-xs font-mono text-zinc-500 tracking-wider"></div>
                        <div id="tc-now-local" class="text-sm font-mono text-zinc-400 tracking-wider"></div>
                        <div id="tc-now-utc" class="text-xs font-mono text-zinc-600 tracking-wider"></div>
                        <div class="flex flex-wrap justify-center gap-3 pt-2">
                            <button id="tc-use-now" class="btn-secondary px-5 py-2">Use Current Epoch</button>
                            <button id="tc-copy-now" class="btn-secondary px-5 py-2">Copy Epoch</button>
                        </div>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div class="p-8 bg-black border border-zinc-900 rounded-2xl space-y-6">
                            <label class="block text-[10px] font-mono text-zinc-600 uppercase tracking-widest">Epoch Payload</label>
                            <input type="number" id="tc-e" class="premium-input font-mono text-lg py-3 text-center" value="${Math.floor(Date.now()/1000)}">
                            <button id="tc-to-d" class="btn-primary w-full py-3">Resolve Date</button>
                            <div id="tc-rd" class="text-sm font-mono text-white text-center min-h-[20px] tracking-wider"></div>
                        </div>
                        <div class="p-8 bg-black border border-zinc-900 rounded-2xl space-y-6">
                            <label class="block text-[10px] font-mono text-zinc-600 uppercase tracking-widest">ISO Date String</label>
                            <input type="text" id="tc-d" class="premium-input font-mono text-sm py-3 text-center" placeholder="YYYY-MM-DDTHH:MM:SS">
                            <button id="tc-to-e" class="btn-primary w-full py-3">Extract Epoch</button>
                            <div id="tc-re" class="text-sm font-mono text-white text-center min-h-[20px] tracking-wider"></div>
                        </div>
                    </div>
                `;
                // Live current-time clock; stops itself once the tool view is replaced.
                const nowEl = document.getElementById('tc-now');
                const tickNow = () => {
                    const now = new Date();
                    nowEl.innerText = Math.floor(now.getTime() / 1000);
                    document.getElementById('tc-now-ms').innerText = now.getTime() + ' ms';
                    document.getElementById('tc-now-local').innerText = now.toLocaleString();
                    document.getElementById('tc-now-utc').innerText = now.toISOString() + ' (UTC)';
                };
                tickNow();
                const nowTimer = setInterval(() => {
                    if (!nowEl.isConnected) { clearInterval(nowTimer); return; }
                    tickNow();
                }, 250);
                document.getElementById('tc-use-now').onclick = () => {
                    document.getElementById('tc-e').value = Math.floor(Date.now() / 1000);
                    document.getElementById('tc-to-d').click();
                };
                document.getElementById('tc-copy-now').onclick = () => { navigator.clipboard.writeText(String(Math.floor(Date.now() / 1000))); UI.showToast("Epoch Copied"); };
                document.getElementById('tc-to-d').onclick = () => document.getElementById('tc-rd').innerText = new Date(parseInt(document.getElementById('tc-e').value)*1000).toISOString();
                document.getElementById('tc-to-e').onclick = () => { const p = Date.parse(document.getElementById('tc-d').value); document.getElementById('tc-re').innerText = isNaN(p) ? 'ERR_INVALID_DATE' : Math.floor(p/1000); };
            },

            // 17. QR Synthesizer (Upgraded to HD Generation)
            'qr-generator': (c) => {
                c.innerHTML = `
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div class="space-y-6">
                            <div><label class="block text-[10px] font-mono text-zinc-600 mb-2 uppercase tracking-widest">Target Payload</label><textarea id="q-in" class="premium-input h-32 p-4 text-sm" placeholder="https://www.piixen.com"></textarea></div>
                            <div class="grid grid-cols-2 gap-4">
                                <div><label class="block text-[10px] font-mono text-zinc-600 mb-2 uppercase tracking-widest">Foreground</label><input type="color" id="q-f" class="w-full h-12 bg-black border border-zinc-800 rounded cursor-pointer" value="#000000"></div>
                                <div><label class="block text-[10px] font-mono text-zinc-600 mb-2 uppercase tracking-widest">Background</label><input type="color" id="q-b" class="w-full h-12 bg-black border border-zinc-800 rounded cursor-pointer" value="#ffffff"></div>
                            </div>
                            <div><label class="block text-[10px] font-mono text-zinc-600 mb-2 uppercase tracking-widest" for="q-size">PNG Size</label><select id="q-size" class="premium-input w-full p-3 text-sm"><option value="256">256 × 256 px</option><option value="512">512 × 512 px</option><option value="1024" selected>1024 × 1024 px</option><option value="2048">2048 × 2048 px</option></select></div>
                            <button id="q-g" class="btn-primary w-full py-3 shadow-lg">Compile HD Matrix</button>
                        </div>
                        <div class="flex flex-col items-center">
                            <div class="bg-white p-6 rounded-2xl shadow-2xl flex items-center justify-center border border-zinc-200 overflow-hidden" id="q-out" style="width: 240px; height: 240px;"></div>
                            <button id="q-png" class="mt-8 text-xs font-mono tracking-widest uppercase text-zinc-400 hover:text-white transition-colors border-b border-zinc-800 pb-1 hover:border-white"><i class="fas fa-download mr-2"></i> Download PNG</button>
                        </div>
                    </div>
                `;
                const run = () => {
                    const txt = document.getElementById('q-in').value || 'https://www.piixen.com';
                    const size = parseInt(document.getElementById('q-size').value, 10) || 1024;
                    document.getElementById('q-out').innerHTML = '';

                    // Generate at the selected resolution so the PNG download is true to size
                    new QRCode(document.getElementById('q-out'), {
                        text: txt,
                        width: size,
                        height: size,
                        colorDark: document.getElementById('q-f').value, 
                        colorLight: document.getElementById('q-b').value, 
                        correctLevel: QRCode.CorrectLevel.H 
                    });

                    // Force the generated elements to scale down visually in the UI container
                    setTimeout(() => {
                        const cvs = document.querySelector('#q-out canvas');
                        const img = document.querySelector('#q-out img');
                        if (cvs) { cvs.style.width = '192px'; cvs.style.height = '192px'; }
                        if (img) { img.style.width = '192px'; img.style.height = '192px'; }
                    }, 50);
                };
                
                document.getElementById('q-g').onclick = run;
                document.getElementById('q-size').onchange = run;
                run();
                
                // PNG download at the selected size, with a quiet-zone border
                document.getElementById('q-png').onclick = () => {
                    const qrCanvas = document.querySelector('#q-out canvas');
                    if(!qrCanvas) return UI.showToast("Generate a QR code first.");
                    {
                        const size = qrCanvas.width;
                        const padding = Math.round(size * 0.1);
                        const newSize = size + (padding * 2);
                        
                        const tCanvas = document.createElement('canvas');
                        tCanvas.width = newSize;
                        tCanvas.height = newSize;
                        const ctx = tCanvas.getContext('2d');
                        
                        ctx.fillStyle = document.getElementById('q-b').value || '#ffffff';
                        ctx.fillRect(0, 0, newSize, newSize);
                        
                        // Disable smoothing to guarantee crisp edges upscaled
                        ctx.imageSmoothingEnabled = false; 
                        ctx.drawImage(qrCanvas, padding, padding, size, size);
                        
                        const a = document.createElement('a'); 
                        // Force max quality PNG buffer
                        a.href = tCanvas.toDataURL('image/png', 1.0); 
                        a.download = `PX_QR_${size}px_${Date.now()}.png`; 
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                        UI.showToast(`PNG Downloaded (${newSize} × ${newSize})`);
                    } 
                };

                const pdfBtn = document.getElementById('global-action-pdf');
                if(pdfBtn) pdfBtn.onclick = () => {
                    const qrCanvas = document.querySelector('#q-out canvas');
                    if(!qrCanvas) return UI.showToast("Generate a QR code first.");
                    
                    const size = qrCanvas.width;
                    const padding = Math.round(size * 0.1);
                    const newSize = size + (padding * 2);
                    
                    const tCanvas = document.createElement('canvas');
                    tCanvas.width = newSize; 
                    tCanvas.height = newSize;
                    const ctx = tCanvas.getContext('2d');
                    
                    ctx.fillStyle = document.getElementById('q-b').value || '#ffffff'; 
                    ctx.fillRect(0, 0, newSize, newSize);
                    ctx.imageSmoothingEnabled = false;
                    ctx.drawImage(qrCanvas, padding, padding, size, size);

                    EnterprisePDF.export('QR Barcode Asset', {
                        customRender: (doc, w, y) => {
                            doc.text("PAYLOAD CONFIGURATION:", 12, y);
                            doc.setFont("courier", "normal");
                            doc.text(doc.splitTextToSize(document.getElementById('q-in').value || 'https://www.piixen.com', w-24), 12, y+6);
                            // Draw the HD graphic perfectly into the PDF structure
                            doc.addImage(tCanvas.toDataURL('image/png', 1.0), 'PNG', w/2-40, y+20, 80, 80);
                            return y + 110;
                        }
                    });
                };
            },

            // 18. Color Palette
            'color-palette': (c) => {
                c.innerHTML = `
                    <div id="p-blocks" class="flex h-56 rounded-2xl border border-zinc-800 overflow-hidden mb-4 shadow-2xl"></div>
                    <p class="text-center text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-8">Click a swatch to copy its hex code</p>
                    <div class="text-center flex flex-wrap justify-center gap-3"><button id="p-g" class="btn-primary py-3 px-8 shadow-lg">Generate Harmony</button><button id="p-copy-all" class="btn-secondary py-3 px-8">Copy All</button></div>
                `;
                let cols = [];
                const copyHex = (hex) => {
                    navigator.clipboard.writeText(hex.toUpperCase())
                        .then(() => UI.showToast(`Copied: ${hex.toUpperCase()}`))
                        .catch(() => UI.showToast("Copy failed"));
                };
                const gen = () => {
                    cols = Array.from({length: 5}).map(() => '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0'));
                    document.getElementById('p-blocks').innerHTML = cols.map(c => `<div class="flex-1 h-full flex items-end justify-center pb-6 transition-all hover:flex-[1.5] cursor-pointer" style="background:${c}" role="button" tabindex="0" data-hex="${c}" aria-label="Copy hex code ${c.toUpperCase()}" title="Copy ${c.toUpperCase()}"><span class="bg-black text-white px-3 py-1.5 rounded-md font-mono text-xs tracking-widest shadow-xl">${c.toUpperCase()}</span></div>`).join('');
                    document.querySelectorAll('#p-blocks [data-hex]').forEach(el => {
                        el.onclick = () => copyHex(el.dataset.hex);
                        el.onkeydown = (e) => { if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); copyHex(el.dataset.hex); } };
                    });
                };
                document.getElementById('p-g').onclick = gen;
                document.getElementById('p-copy-all').onclick = () => { navigator.clipboard.writeText(cols.map(x => x.toUpperCase()).join(', ')).then(() => UI.showToast("Signatures Copied")).catch(() => UI.showToast("Copy failed")); };
                gen();

                const pdfBtn = document.getElementById('global-action-pdf');
                if(pdfBtn) pdfBtn.onclick = () => {
                    EnterprisePDF.export('Color Swatch Data', {
                        customRender: (doc, w, startY) => {
                            doc.setFontSize(10); doc.setFont("helvetica", "bold");
                            doc.text("GENERATED HARMONY:", 12, startY);
                            let y = startY + 10;
                            cols.forEach((c, i) => {
                                const rgb = EnterprisePDF.hexToRgb(c);
                                doc.setFillColor(...rgb);
                                doc.rect(12, y, 20, 20, 'F');
                                doc.setDrawColor(200, 200, 200); doc.rect(12, y, 20, 20, 'S');
                                
                                doc.setFontSize(10); 
                                doc.setFont("courier", "bold"); doc.setTextColor(0,0,0);
                                doc.text(c.toUpperCase(), 38, y + 10);
                                doc.setFontSize(8); doc.setFont("courier", "normal");
                                doc.text(`RGB: ${rgb.join(', ')}`, 38, y + 16);
                                y += 26;
                            });
                            return y;
                        }
                    });
                };
            },

            // 19. Gradient Generator
            'gradient-gen': (c) => {
                const presets = [
                    { name: 'Piixen Violet', a: '#5a1fd6', b: '#0e0e0e', d: 135 },
                    { name: 'Sunset', a: '#ff7e5f', b: '#feb47b', d: 90 },
                    { name: 'Ocean', a: '#1e3c72', b: '#2a5298', d: 45 }
                ];
                c.innerHTML = `
                    <div class="mb-8">
                        <label class="block text-[10px] font-mono text-zinc-600 mb-2 uppercase tracking-widest">Gradient Presets</label>
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            ${presets.map((p, i) => `<button type="button" class="g-preset h-12 rounded-lg border border-zinc-800 text-[10px] font-mono uppercase tracking-widest text-white shadow-lg hover:border-zinc-500 transition-colors" data-preset="${i}" aria-label="Apply ${p.name} gradient preset" style="background: linear-gradient(${p.d}deg, ${p.a} 0%, ${p.b} 100%); text-shadow: 0 1px 3px rgba(0,0,0,0.8);">${p.name}</button>`).join('')}
                        </div>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div class="space-y-6">
                            <div><label class="block text-[10px] font-mono text-zinc-600 mb-2 uppercase tracking-widest">Color Origin</label><input type="color" id="g-a" class="w-full h-12 bg-black border border-zinc-800 rounded cursor-pointer" value="#111111"></div>
                            <div><label class="block text-[10px] font-mono text-zinc-600 mb-2 uppercase tracking-widest">Color Terminus</label><input type="color" id="g-b" class="w-full h-12 bg-black border border-zinc-800 rounded cursor-pointer" value="#ffffff"></div>
                            <div><label class="block text-[10px] font-mono text-zinc-600 mb-4 uppercase tracking-widest flex justify-between"><span>Vector Angle</span><span id="g-av" class="text-white">90°</span></label><input type="range" id="g-d" min="0" max="360" value="90" class="w-full accent-white h-1 bg-zinc-800 appearance-none rounded"></div>
                        </div>
                        <div class="flex flex-col gap-6">
                            <div id="g-out" class="flex-1 rounded-2xl border border-zinc-800 min-h-[180px] shadow-2xl"></div>
                            <textarea id="g-css" class="premium-input font-mono text-[10px] tracking-widest h-16 resize-none bg-black text-center pt-5" readonly></textarea>
                        </div>
                    </div>
                `;
                const run = () => {
                    const a = document.getElementById('g-a').value, b = document.getElementById('g-b').value, d = document.getElementById('g-d').value;
                    document.getElementById('g-av').innerHTML = `${d}°`;
                    const css = `linear-gradient(${d}deg, ${a} 0%, ${b} 100%)`;
                    document.getElementById('g-out').style.background = css; document.getElementById('g-css').value = `background: ${css};`;
                };
                document.getElementById('g-a').oninput = run; document.getElementById('g-b').oninput = run; document.getElementById('g-d').oninput = run; run();
                c.querySelectorAll('.g-preset').forEach(btn => {
                    btn.onclick = () => {
                        const p = presets[Number(btn.dataset.preset)];
                        if (!p) return;
                        document.getElementById('g-a').value = p.a;
                        document.getElementById('g-b').value = p.b;
                        document.getElementById('g-d').value = p.d;
                        run();
                        UI.showToast(`${p.name} preset applied`);
                    };
                });

                const pdfBtn = document.getElementById('global-action-pdf');
                if(pdfBtn) pdfBtn.onclick = () => {
                    const tCanvas = document.createElement('canvas');
                    tCanvas.width = 600; tCanvas.height = 300;
                    const ctx = tCanvas.getContext('2d');
                    const ang = parseFloat(document.getElementById('g-d').value) * (Math.PI / 180);
                    
                    const x1 = 300 - Math.cos(ang) * 300;
                    const y1 = 150 - Math.sin(ang) * 150;
                    const x2 = 300 + Math.cos(ang) * 300;
                    const y2 = 150 + Math.sin(ang) * 150;
                    
                    const grd = ctx.createLinearGradient(x1, y1, x2, y2);
                    grd.addColorStop(0, document.getElementById('g-a').value);
                    grd.addColorStop(1, document.getElementById('g-b').value);
                    ctx.fillStyle = grd;
                    ctx.fillRect(0, 0, 600, 300);

                    EnterprisePDF.export('Linear Gradient Spec', {
                        customRender: (doc, w, y) => {
                            doc.setFontSize(10); doc.setFont("helvetica", "bold"); doc.setTextColor(0,0,0);
                            doc.text("GRADIENT PARAMETERS:", 12, y);
                            doc.setFontSize(8); doc.setFont("courier", "normal");
                            doc.text(`Origin Stop: ${document.getElementById('g-a').value}`, 12, y + 6);
                            doc.text(`Terminus Stop: ${document.getElementById('g-b').value}`, 12, y + 12);
                            doc.text(`Vector Angle: ${document.getElementById('g-d').value} degrees`, 12, y + 18);
                            doc.text(`CSS String: ${document.getElementById('g-css').value}`, 12, y + 24);
                            
                            doc.addImage(tCanvas.toDataURL('image/png'), 'PNG', 12, y + 32, w - 24, 60);
                            return y + 100;
                        }
                    });
                };
            },

            // 20. Image Color Picker
            'image-color': (c) => {
                c.innerHTML = `
                    <div class="space-y-8">
                        <div class="border-2 border-dashed border-zinc-800 rounded-2xl p-8 text-center bg-black hover:bg-zinc-950 transition-colors cursor-pointer relative" id="ic-drop">
                            <i class="fas fa-cloud-upload-alt text-3xl text-zinc-600 mb-4"></i>
                            <div class="text-sm font-medium text-white mb-1">Select Raster Asset</div>
                            <div class="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">PNG, JPG formats</div>
                            <input type="file" id="ic-in" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept="image/*">
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                            <div class="bg-black border border-zinc-800 rounded-xl p-4 flex justify-center min-h-[200px]"><canvas id="ic-c" class="max-w-full max-h-[250px] hidden rounded"></canvas></div>
                            <div id="ic-list" class="space-y-3 font-mono text-sm tracking-widest text-zinc-500 max-h-[250px] overflow-y-auto pr-2">Awaiting asset analysis...</div>
                        </div>
                        <div class="flex justify-end">
                            <button id="ic-export-json" class="btn-secondary"><i class="fas fa-file-export mr-2"></i> Export Palette JSON</button>
                        </div>
                    </div>
                `;
                let cols = [];
                
                const extractColors = (img, numColors = 10) => {
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    canvas.width = 150; canvas.height = Math.round(150 * (img.height / img.width));
                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
                    
                    const hexCounts = {};
                    for(let i = 0; i < data.length; i += 4) {
                        if(data[i+3] < 128) continue; 
                        
                        const r = data[i], g = data[i+1], b = data[i+2];
                        
                        // Finer binning (to the nearest 5) to preserve exact true colors while slightly reducing raster noise
                        const rB = Math.round(r / 5) * 5;
                        const gB = Math.round(g / 5) * 5;
                        const bB = Math.round(b / 5) * 5;
                        
                        const hex = '#' + [rB, gB, bB].map(x => Math.min(255, Math.max(0, x)).toString(16).padStart(2, '0')).join('');
                        hexCounts[hex] = (hexCounts[hex] || 0) + 1;
                    }
                    
                    const sorted = Object.entries(hexCounts).sort((a, b) => b[1] - a[1]);
                    const uniqueColors = [];
                    
                    for (const [hex, count] of sorted) {
                        if (uniqueColors.length >= numColors) break;
                        
                        // Prevent identical shades from clustering the palette
                        const rgb1 = EnterprisePDF.hexToRgb(hex);
                        let tooSimilar = false;
                        for(const uHex of uniqueColors) {
                            const rgb2 = EnterprisePDF.hexToRgb(uHex);
                            const dist = Math.sqrt(Math.pow(rgb1[0]-rgb2[0], 2) + Math.pow(rgb1[1]-rgb2[1], 2) + Math.pow(rgb1[2]-rgb2[2], 2));
                            if (dist < 40) { tooSimilar = true; break; }
                        }
                        if(!tooSimilar) uniqueColors.push(hex);
                    }
                    
                    // Fallback to fill the palette if distance filtering left empty slots
                    for (const [hex, count] of sorted) {
                        if (uniqueColors.length >= numColors) break;
                        if (!uniqueColors.includes(hex)) uniqueColors.push(hex);
                    }
                    
                    return uniqueColors;
                };

                document.getElementById('ic-in').onchange = (e) => {
                    const r = new FileReader();
                    r.onload = (ev) => {
                        const img = new Image();
                        img.onload = () => {
                            const c = document.getElementById('ic-c');
                            c.classList.remove('hidden');
                            c.width = img.width; c.height = img.height;
                            const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0);
                            
                            cols = extractColors(img, 10);
                            
                            document.getElementById('ic-list').innerHTML = cols.map(c => `
                                <div class="flex items-center justify-between bg-zinc-950 p-3 rounded border border-zinc-900 group hover:border-zinc-700 transition-colors cursor-pointer" role="button" tabindex="0" aria-label="Copy color ${c.toUpperCase()}" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();navigator.clipboard.writeText('${c.toUpperCase()}');UI.showToast('Copied: ${c.toUpperCase()}')}" onclick="navigator.clipboard.writeText('${c.toUpperCase()}');
                                UI.showToast('Copied: ${c.toUpperCase()}')">
                                    <div class="flex items-center gap-4">
                                        <div class="w-6 h-6 rounded shadow-sm border border-zinc-700" style="background:${c}"></div>
                                        <span class="text-white font-semibold">${c.toUpperCase()}</span>
                                    </div>
                                    <i class="fas fa-copy text-zinc-600 group-hover:text-white transition-colors"></i>
                                </div>
                            `).join('');
                        };
                        img.src = ev.target.result;
                    };
                    if(e.target.files[0]) r.readAsDataURL(e.target.files[0]);
                };

                // Export the extracted palette as JSON (hex + RGB per color).
                document.getElementById('ic-export-json').onclick = () => {
                    if(!cols.length) return UI.showToast("Upload an image first.");
                    const payload = {
                        tool: 'raster-extraction',
                        version: 1,
                        exportedAt: new Date().toISOString(),
                        count: cols.length,
                        colors: cols.map(hex => {
                            const [r, g, b] = EnterprisePDF.hexToRgb(hex);
                            return { hex: hex.toUpperCase(), rgb: { r, g, b } };
                        })
                    };
                    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
                    const a = document.createElement('a');
                    a.href = URL.createObjectURL(blob);
                    a.download = `piixen-raster-palette-${new Date().toISOString().slice(0, 10)}.json`;
                    document.body.appendChild(a); a.click(); document.body.removeChild(a);
                    URL.revokeObjectURL(a.href);
                    UI.showToast("Palette Exported as JSON");
                };

                const pdfBtn = document.getElementById('global-action-pdf');
                if(pdfBtn) pdfBtn.onclick = () => {
                    if(!cols.length) return UI.showToast("Upload an image first.");
                    
                    EnterprisePDF.export('Raster Signature Extract', {
                        customRender: (doc, w, startY) => {
                            doc.setFontSize(10); doc.setFont("helvetica", "bold"); doc.setTextColor(0,0,0);
                            doc.text("EXTRACTED DOMINANT SIGNATURES:", 12, startY);
                            
                            let y = startY + 10;
                            const icCanvas = document.getElementById('ic-c');
                            
                            if (icCanvas) {
                                try {
                                    let thumbW = 80;
                                    let thumbH = (icCanvas.height / icCanvas.width) * thumbW;
                                    doc.addImage(icCanvas.toDataURL('image/jpeg', 0.5), 'JPEG', w - thumbW - 12, y, thumbW, thumbH);
                                } catch(e) {}
                            }
                            
                            cols.forEach((c, i) => {
                                const rgb = EnterprisePDF.hexToRgb(c);
                                doc.setFillColor(...rgb);
                                doc.rect(12, y, 16, 16, 'F');
                                doc.setDrawColor(200, 200, 200); doc.rect(12, y, 16, 16, 'S');
                                
                                doc.setFontSize(9); doc.setFont("courier", "bold"); doc.setTextColor(0,0,0);
                                doc.text(c.toUpperCase(), 34, y + 7);
                                doc.setFontSize(7); doc.setFont("courier", "normal");
                                doc.text(`RGB: ${rgb.join(', ')}`, 34, y + 13);
                                y += 22;
                            });
                            
                            return y > (startY + 10 + 80) ? y : startY + 10 + 80;
                        }
                    });
                };
            },

            // 21. Invoice Generator
            'invoice-gen': (c) => {
                c.innerHTML = `
                    <div class="bg-black border border-zinc-800 p-8 md:p-12 rounded-2xl shadow-2xl max-w-4xl mx-auto">
                        <div class="flex flex-col md:flex-row justify-between border-b border-zinc-800 pb-8 mb-8 gap-6">
                            <div><h2 class="text-3xl font-bold tracking-tighter text-white mb-2">COMMERCIAL INVOICE</h2><input type="text" id="i-no" class="bg-transparent border-b border-zinc-800 font-mono text-sm text-zinc-400 outline-none focus:border-white transition-colors w-32 pb-1" value="INV-0001"></div>
                            <div class="md:text-right"><input type="date" id="i-dt" class="bg-transparent border-b border-zinc-800 font-mono text-sm text-zinc-400 outline-none focus:border-white transition-colors pb-1"></div>
                        </div>
                        <div class="flex flex-col md:flex-row justify-between gap-8 mb-12 text-sm">
                            <div class="flex-1"><label class="block text-[10px] font-mono text-zinc-600 mb-3 uppercase tracking-widest">Issuer Identity</label><textarea id="i-f" class="w-full h-24 bg-zinc-950 border border-zinc-800 rounded p-4 text-zinc-300 outline-none resize-none focus:border-zinc-500 leading-relaxed" placeholder="Issuer Name\nAddress Line"></textarea></div>
                            <div class="flex-1"><label class="block text-[10px] font-mono text-zinc-600 mb-3 uppercase tracking-widest">Client Identity</label><textarea id="i-t" class="w-full h-24 bg-zinc-950 border border-zinc-800 rounded p-4 text-zinc-300 outline-none resize-none focus:border-zinc-500 leading-relaxed" placeholder="Client Name\nAddress Line"></textarea></div>
                        </div>
                        <table class="w-full text-sm border-collapse mb-6">
                            <thead><tr class="border-b border-zinc-800 text-left"><th class="pb-4 font-mono text-[10px] text-zinc-600 uppercase tracking-widest">Description</th><th class="pb-4 w-20 text-right font-mono text-[10px] text-zinc-600 uppercase tracking-widest">Qty</th><th class="pb-4 w-28 text-right font-mono text-[10px] text-zinc-600 uppercase tracking-widest">Rate</th><th class="pb-4 w-32 text-right font-mono text-[10px] text-zinc-600 uppercase tracking-widest">Amount</th></tr></thead>
                            <tbody id="i-items"></tbody>
                        </table>
                        <button id="i-add" class="text-[10px] font-mono uppercase tracking-widest text-zinc-500 hover:text-white transition-colors mb-12"><i class="fas fa-plus mr-2"></i> Append Line</button>
                        <div class="flex justify-end border-t border-zinc-800 pt-8">
                            <div class="w-72 space-y-4">
                                <div class="flex justify-between text-sm"><span class="font-mono text-zinc-500 tracking-widest uppercase text-[10px] pt-1">Subtotal</span><span id="i-s" class="font-mono text-white">$0.00</span></div>
                                <div class="flex justify-between items-center text-sm"><span class="font-mono text-zinc-500 tracking-widest uppercase text-[10px]">Tax Ratio (%)</span><input type="number" id="i-tx" class="bg-zinc-950 border border-zinc-800 w-20 text-right font-mono text-white p-1 rounded outline-none" value="0"></div>
                                <div class="flex justify-between pt-4 border-t border-zinc-800 mt-4"><span class="font-bold text-white tracking-widest text-sm">TOTAL DUE</span><span id="i-tot" class="font-mono text-xl font-bold text-white tracking-tighter">$0.00</span></div>
                            </div>
                        </div>
                    </div>
                `;
                const tbody = document.getElementById('i-items');
                const calc = () => {
                    let sub = 0;
                    document.querySelectorAll('.i-row').forEach(tr => {
                        const q = parseFloat(tr.querySelector('.q').value) || 0;
                        const r = parseFloat(tr.querySelector('.r').value) || 0;
                        const a = q * r;
                        tr.querySelector('.a').innerText = '$' + a.toFixed(2); sub += a;
                    });
                    document.getElementById('i-s').innerText = '$' + sub.toFixed(2);
                    const tax = parseFloat(document.getElementById('i-tx').value) || 0;
                    document.getElementById('i-tot').innerText = '$' + (sub + (sub * (tax / 100))).toFixed(2);
                };
                const addR = () => {
                    const tr = document.createElement('tr'); tr.className = 'i-row border-b border-zinc-900';
                    tr.innerHTML = `
                        <td class="py-4"><input type="text" class="w-full bg-transparent outline-none text-white text-sm" placeholder="Service item..."></td>
                        <td class="py-4"><input type="number" class="q w-full bg-transparent outline-none text-right font-mono text-zinc-300" value="1" min="1"></td>
                        <td class="py-4"><input type="number" class="r w-full bg-transparent outline-none text-right font-mono text-zinc-300" value="0.00"></td>
                        <td class="py-4 text-right a font-mono text-white">$0.00</td>
                    `;
                    tr.querySelectorAll('input').forEach(i => i.oninput = calc); tbody.appendChild(tr); calc();
                };
                document.getElementById('i-add').onclick = addR; document.getElementById('i-tx').oninput = calc; addR(); document.getElementById('i-dt').valueAsDate = new Date();

                const pdfBtn = document.getElementById('global-action-pdf');
                if(pdfBtn) pdfBtn.onclick = () => {
                    const rows = Array.from(document.querySelectorAll('.i-row')).map(tr => [tr.querySelector('td input').value || 'Service', tr.querySelector('.q').value, '$'+parseFloat(tr.querySelector('.r').value||0).toFixed(2), tr.querySelector('.a').innerText]);
                    EnterprisePDF.export(`INVOICE ${document.getElementById('i-no').value}`, {
                        customRender: (doc, w, y) => {
                            doc.setFontSize(9); doc.setFont("helvetica", "bold");
                            doc.text("ISSUER CONFIG:", 12, y); doc.text("CLIENT CONFIG:", w/2, y);
                            doc.setFontSize(8); doc.setFont("courier", "normal"); 
                            doc.text(doc.splitTextToSize(document.getElementById('i-f').value || '-', (w/2)-20), 12, y + 5);
                            doc.text(doc.splitTextToSize(document.getElementById('i-t').value || '-', (w/2)-20), w/2, y + 5);
                            return y + 35;
                        },
                        columns: ["DESCRIPTION", "QTY", "RATE", "AMOUNT"], rows: rows,
                        summary: [
                            { k: "SUBTOTAL:", v: document.getElementById('i-s').innerText },
                            { k: `TAX (${document.getElementById('i-tx').value}%):`, v: '$'+(parseFloat(document.getElementById('i-tot').innerText.substring(1)) - parseFloat(document.getElementById('i-s').innerText.substring(1))).toFixed(2) },
                            { k: "NET TOTAL:", v: document.getElementById('i-tot').innerText, bold: true }
                        ]
                    });
                };
            },

            // 22. Quote Generator
            'quote-gen': (c) => {
                c.innerHTML = `
                    <div class="max-w-3xl mx-auto space-y-8">
                        <div><label class="block text-[10px] font-mono text-zinc-600 mb-2 uppercase tracking-widest">Proposal Title</label><input type="text" id="qt-t" class="premium-input py-4 text-lg font-medium" value="Digital Infrastructure Overhaul"></div>
                        <div class="bg-black p-6 rounded-xl border border-zinc-800">
                            <div class="flex text-[10px] font-mono text-zinc-600 mb-4 uppercase tracking-widest px-2"><div class="flex-1">Phase / Objective</div><div class="w-32 text-right">Cost Estimation</div><div class="w-8"></div></div>
                            <div id="qt-lines" class="space-y-2"></div>
                            <button id="qt-add" class="mt-4 text-[10px] font-mono text-zinc-500 hover:text-white uppercase tracking-widest transition-colors"><i class="fas fa-plus mr-1"></i> Add Phase</button>
                        </div>
                        <div class="flex justify-end p-6 bg-zinc-950 rounded-xl border border-zinc-900"><div class="text-right"><div class="text-[10px] font-mono text-zinc-600 mb-1 uppercase tracking-widest">Total Projection</div><div id="qt-tot" class="text-4xl font-bold text-white tracking-tighter">$0.00</div></div></div>
                    </div>
                `;
                const run = () => {
                    let t = 0; document.querySelectorAll('.qt-row').forEach(r => t += parseFloat(r.querySelector('.c').value) || 0);
                    document.getElementById('qt-tot').innerText = '$' + t.toFixed(2);
                };
                const add = () => {
                    const d = document.createElement('div'); d.className = 'qt-row flex gap-4 items-center';
                    d.innerHTML = `<input type="text" class="premium-input flex-1 bg-zinc-950 text-sm" placeholder="e.g. Discovery Phase"><input type="number" class="premium-input w-32 bg-zinc-950 text-right font-mono text-sm c" placeholder="0.00"><button class="text-zinc-700 hover:text-red-500" aria-label="Remove line item" onclick="this.parentElement.remove(); run()"><i class="fas fa-times"></i></button>`;
                    d.querySelector('.c').addEventListener('input', run); document.getElementById('qt-lines').appendChild(d);
                };
                document.getElementById('qt-add').onclick = add; add(); add();

                const pdfBtn = document.getElementById('global-action-pdf');
                if(pdfBtn) pdfBtn.onclick = () => {
                    const rows = Array.from(document.querySelectorAll('.qt-row')).map(r => [r.querySelector('input[type="text"]').value || 'Phase', '$'+parseFloat(r.querySelector('.c').value||0).toFixed(2)]);
                    EnterprisePDF.export('Proposal Estimate', {
                        customRender: (doc, w, y) => { doc.setFontSize(8); doc.setFont("helvetica", "bold"); doc.text("SCOPE:", 12, y); doc.setFont("courier", "normal"); doc.text(document.getElementById('qt-t').value, 12, y+5); return y+15; },
                        columns: ["DELIVERABLE OBJECTIVE", "BUDGET ALLOCATION"], rows: rows, summary: [{ k: "NET PROJECTION:", v: document.getElementById('qt-tot').innerText, bold: true }]
                    });
                };
            },

            // 23. Expense Tracker
            'expense-tracker': (c) => {
                const EX_CATS = ['Operations', 'Software', 'Marketing', 'Travel', 'Utilities', 'Other'];
                c.innerHTML = `
                    <div class="max-w-5xl mx-auto space-y-8">
                        <div class="bg-black border border-zinc-900 rounded-2xl p-8 shadow-2xl grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div class="flex flex-col justify-center">
                                <div class="text-[10px] font-mono text-zinc-600 mb-2 uppercase tracking-widest">Monthly Total · <span id="ex-month-label"></span></div>
                                <div id="ex-month-tot" class="text-4xl font-bold text-white tracking-tighter">$0.00</div>
                                <div id="ex-month-count" class="text-xs text-zinc-500 mt-2">No expenses this month</div>
                            </div>
                            <div class="md:col-span-2">
                                <div class="text-[10px] font-mono text-zinc-600 mb-4 uppercase tracking-widest">Category Summary (This Month)</div>
                                <div id="ex-cat-summary" class="space-y-3"></div>
                            </div>
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div class="col-span-2 space-y-6">
                                <div class="flex flex-wrap gap-4"><input type="text" id="ex-d" class="premium-input flex-2 py-4" placeholder="Outflow description..." aria-label="Expense description"><input type="number" id="ex-c" class="premium-input flex-1 py-4 font-mono text-right" placeholder="0.00" min="0" step="0.01" aria-label="Expense amount"><select id="ex-cat" class="premium-input py-4" aria-label="Expense category">${EX_CATS.map(cat => `<option value="${cat}">${cat}</option>`).join('')}</select><input type="date" id="ex-date" class="premium-input py-4 font-mono" aria-label="Expense date"><button id="ex-add" class="btn-primary px-6" aria-label="Add expense"><i class="fas fa-plus"></i></button></div>
                                <div id="ex-list" class="space-y-3"></div>
                            </div>
                            <div class="bg-black border border-zinc-900 rounded-2xl p-8 flex flex-col justify-center text-center h-48 sticky top-24 shadow-2xl">
                                <div class="text-[10px] font-mono text-zinc-600 mb-2 uppercase tracking-widest">Total Outflows</div>
                                <div id="ex-tot" class="text-4xl font-bold text-white tracking-tighter">$0.00</div>
                            </div>
                        </div>
                    </div>
                `;
                const pad = (n) => String(n).padStart(2, '0');
                const now = new Date();
                const today = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
                const monthKey = today.slice(0, 7);
                const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
                let items = [];
                try {
                    const saved = JSON.parse(localStorage.getItem('px_expenses_v1') || '[]');
                    if (Array.isArray(saved)) items = saved.filter(x => x && typeof x.d === 'string' && isFinite(x.c)).map(x => ({ d: x.d, c: Number(x.c), cat: EX_CATS.includes(x.cat) ? x.cat : 'Other', date: /^\d{4}-\d{2}-\d{2}$/.test(x.date || '') ? x.date : today }));
                } catch (e) { items = []; }
                const save = () => localStorage.setItem('px_expenses_v1', JSON.stringify(items));
                document.getElementById('ex-date').value = today;
                document.getElementById('ex-month-label').innerText = now.toLocaleString('en-US', { month: 'long', year: 'numeric' });
                const render = () => {
                    const l = document.getElementById('ex-list'); l.innerHTML = ''; let t = 0;
                    items.forEach((x, i) => {
                        t += x.c;
                        const d = document.createElement('div'); d.className = 'flex justify-between items-center p-4 bg-zinc-950 border border-zinc-800 rounded-xl';
                        d.innerHTML = `<span><span class="block text-white text-sm font-medium">${esc(x.d)}</span><span class="block text-[11px] font-mono text-zinc-500 mt-1">${esc(x.cat)} · ${esc(x.date)}</span></span><div class="flex items-center gap-6"><span class="font-mono text-zinc-400 text-sm">$${x.c.toFixed(2)}</span><button class="text-zinc-700 hover:text-red-500" aria-label="Delete expense" onclick="Logic._exD(${i})"><i class="fas fa-times"></i></button></div>`;
                        l.appendChild(d);
                    });
                    document.getElementById('ex-tot').innerText = '$' + t.toFixed(2);
                    const monthItems = items.filter(x => x.date.slice(0, 7) === monthKey);
                    const monthTotal = monthItems.reduce((sum, x) => sum + x.c, 0);
                    document.getElementById('ex-month-tot').innerText = '$' + monthTotal.toFixed(2);
                    document.getElementById('ex-month-count').innerText = monthItems.length ? monthItems.length + (monthItems.length === 1 ? ' expense' : ' expenses') + ' this month' : 'No expenses this month';
                    const byCat = {};
                    monthItems.forEach(x => { byCat[x.cat] = (byCat[x.cat] || 0) + x.c; });
                    const catRows = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
                    document.getElementById('ex-cat-summary').innerHTML = catRows.length ? catRows.map(([cat, amt]) => {
                        const pct = monthTotal > 0 ? (amt / monthTotal) * 100 : 0;
                        return `<div><div class="flex justify-between text-sm mb-1"><span class="text-zinc-300">${esc(cat)}</span><span class="font-mono text-zinc-400">$${amt.toFixed(2)} · ${pct.toFixed(0)}%</span></div><div class="h-1.5 bg-zinc-900 rounded-full overflow-hidden"><div class="h-full bg-violet-600 rounded-full" style="width:${pct.toFixed(1)}%"></div></div></div>`;
                    }).join('') : '<div class="text-sm text-zinc-500">Add an expense below and its category will appear here.</div>';
                };
                document.getElementById('ex-add').onclick = () => { const d = document.getElementById('ex-d').value.trim(), amt = parseFloat(document.getElementById('ex-c').value), cat = document.getElementById('ex-cat').value, date = document.getElementById('ex-date').value || today; if (d && amt > 0) { items.push({ d, c: amt, cat, date }); save(); document.getElementById('ex-d').value = ''; document.getElementById('ex-c').value = ''; render(); } };
                Logic._exD = (i) => { items.splice(i, 1); save(); render(); };
                render();

                const pdfBtn = document.getElementById('global-action-pdf');
                if(pdfBtn) pdfBtn.onclick = () => {
                    EnterprisePDF.export('Expense Audit', { columns: ["EXPENDITURE SIGNATURE", "CATEGORY", "DATE", "OUTFLOW"], rows: items.map(x => [x.d, x.cat, x.date, '$'+x.c.toFixed(2)]), summary: [{ k: "MONTHLY TOTAL:", v: document.getElementById('ex-month-tot').innerText }, { k: "TOTAL BALANCE DEBITS:", v: document.getElementById('ex-tot').innerText, bold: true }] });
                };
            },

            // 24. Markdown Editor
            'markdown-editor': (c) => {
                c.innerHTML = `
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 h-[600px]">
                        <textarea id="m-in" class="premium-input font-mono text-sm resize-none h-full bg-black border-zinc-800 p-6 leading-relaxed" placeholder="# Documentation Workspace"></textarea>
                        <div id="m-out" class="p-8 rounded-2xl border border-zinc-900 bg-zinc-950 overflow-y-auto max-w-none text-sm prose prose-invert prose-p:text-zinc-400 prose-headings:text-white prose-headings:tracking-tight shadow-inner"></div>
                    </div>
                `;
                const run = () => document.getElementById('m-out').innerHTML = marked.parse(document.getElementById('m-in').value);
                document.getElementById('m-in').oninput = run;
                document.getElementById('m-in').value = "# System Specification\n\n- Zero latency architecture.\n- Pure **client-side** execution.\n\n### Features\n1. Secure compilation\n2. Abstract design mapping"; run();

                const pdfBtn = document.getElementById('global-action-pdf');
                if(pdfBtn) pdfBtn.onclick = () => {
                    EnterprisePDF.export('Compiled Document', { customRender: (doc, w, y) => { doc.setFont("courier", "normal"); doc.setFontSize(8); const lines = doc.splitTextToSize(document.getElementById('m-in').value, w - 24); doc.text(lines, 12, y); return y + (lines.length * 4) + 10; } });
                };
            },

            // 25. Notes Editor
            'notes-editor': (c) => {
                c.innerHTML = `
                    <div class="space-y-6 max-w-4xl mx-auto">
                        <textarea id="n-in" class="premium-input font-mono text-sm h-[500px] bg-black border-zinc-800 p-8 leading-loose tracking-wide resize-none shadow-xl" placeholder="Initialize secure drafting..."></textarea>
                        <div class="flex justify-between items-center px-2 border-t border-zinc-900 pt-4">
                            <span id="n-m" class="text-[10px] font-mono text-zinc-600 tracking-widest uppercase">WORDS: 0 | CHARACTERS: 0</span>
                            <span class="text-[10px] font-mono text-green-600 tracking-widest uppercase"><i class="fas fa-circle text-[8px] mr-1"></i> Autosave Active</span>
                        </div>
                    </div>
                `;
                const area = document.getElementById('n-in');
                area.value = localStorage.getItem('px_notes_v2') || '';
                const run = () => {
                    const txt = area.value;
                    document.getElementById('n-m').innerText = `WORDS: ${txt.trim() === "" ? 0 : txt.trim().split(/\s+/).length} | CHARACTERS: ${txt.length}`;
                    localStorage.setItem('px_notes_v2', txt);
                };
                area.oninput = run; run();

                const pdfBtn = document.getElementById('global-action-pdf');
                if(pdfBtn) pdfBtn.onclick = () => {
                    EnterprisePDF.export('Draft Document Note', { customRender: (doc, w, y) => { doc.setFont("courier", "normal"); doc.setFontSize(9); const lines = doc.splitTextToSize(area.value, w - 24); doc.text(lines, 12, y); return y + (lines.length * 5) + 10; } });
                };
            },

            // 26. Pomodoro Focus Timer
            'pomodoro-timer': (el) => {
                if (window.__pxPomo) { clearInterval(window.__pxPomo); window.__pxPomo = null; }
                el.innerHTML = `
                    <div class="space-y-8 max-w-2xl mx-auto py-4 text-center">
                        <div>
                            <div id="pomo-mode" class="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-4">Focus Session</div>
                            <div id="pomo-time" class="text-7xl font-bold tracking-tighter text-white">25:00</div>
                            <div class="mt-6 h-2 bg-zinc-900 rounded-full overflow-hidden max-w-md mx-auto"><div id="pomo-bar" class="h-full bg-white rounded-full transition-all duration-1000" style="width: 0%"></div></div>
                        </div>
                        <div class="grid grid-cols-2 gap-4 max-w-md mx-auto">
                            <div>
                                <div class="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-2">Work (min)</div>
                                <input type="number" id="pomo-work" class="premium-input text-center" value="25" min="1" max="180">
                            </div>
                            <div>
                                <div class="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-2">Break (min)</div>
                                <input type="number" id="pomo-break" class="premium-input text-center" value="5" min="1" max="60">
                            </div>
                        </div>
                        <div class="flex gap-4 justify-center">
                            <button id="pomo-toggle" class="btn-primary px-8"><i class="fas fa-play"></i> Start</button>
                            <button id="pomo-reset" class="btn-secondary px-8"><i class="fas fa-rotate-left"></i> Reset</button>
                        </div>
                        <div class="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">Completed Focus Cycles: <span id="pomo-cycles" class="text-white">0</span></div>
                    </div>
                `;
                let mode = 'work';
                let total = 25 * 60;
                let remaining = total;
                let cycles = 0;
                let running = false;
                const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
                const paint = () => {
                    const t = document.getElementById('pomo-time');
                    if (!t) { if (window.__pxPomo) { clearInterval(window.__pxPomo); window.__pxPomo = null; } return; }
                    t.innerText = fmt(remaining);
                    document.getElementById('pomo-mode').innerText = mode === 'work' ? 'Focus Session' : 'Short Break';
                    document.getElementById('pomo-bar').style.width = (total > 0 ? ((total - remaining) / total) * 100 : 0) + '%';
                    document.getElementById('pomo-cycles').innerText = cycles;
                };
                const switchMode = () => {
                    if (mode === 'work') {
                        cycles++;
                        mode = 'break';
                        total = (parseInt(document.getElementById('pomo-break').value) || 5) * 60;
                        UI.showToast('Focus session complete. Break time.');
                    } else {
                        mode = 'work';
                        total = (parseInt(document.getElementById('pomo-work').value) || 25) * 60;
                        UI.showToast('Break over. Focus time.');
                    }
                    remaining = total;
                    paint();
                };
                const tick = () => {
                    remaining--;
                    if (remaining <= 0) { switchMode(); return; }
                    paint();
                };
                const toggleBtn = document.getElementById('pomo-toggle');
                toggleBtn.onclick = () => {
                    running = !running;
                    if (running) {
                        total = (mode === 'work' ? (parseInt(document.getElementById('pomo-work').value) || 25) : (parseInt(document.getElementById('pomo-break').value) || 5)) * 60;
                        if (remaining > total) remaining = total;
                        window.__pxPomo = setInterval(tick, 1000);
                        toggleBtn.innerHTML = '<i class="fas fa-pause"></i> Pause';
                    } else {
                        clearInterval(window.__pxPomo); window.__pxPomo = null;
                        toggleBtn.innerHTML = '<i class="fas fa-play"></i> Resume';
                    }
                };
                document.getElementById('pomo-reset').onclick = () => {
                    clearInterval(window.__pxPomo); window.__pxPomo = null;
                    running = false; mode = 'work'; cycles = 0;
                    total = (parseInt(document.getElementById('pomo-work').value) || 25) * 60;
                    remaining = total;
                    toggleBtn.innerHTML = '<i class="fas fa-play"></i> Start';
                    paint();
                };
                document.getElementById('pomo-work').onchange = () => { if (!running && mode === 'work') { total = (parseInt(document.getElementById('pomo-work').value) || 25) * 60; remaining = total; paint(); } };
                document.getElementById('pomo-break').onchange = () => { if (!running && mode === 'break') { total = (parseInt(document.getElementById('pomo-break').value) || 5) * 60; remaining = total; paint(); } };
                paint();
            },

            // 27. Unit Converter
            'unit-converter': (el) => {
                const UNITS = {
                    length: { label: 'Length', units: { m: ['Meters', 1], km: ['Kilometers', 1000], cm: ['Centimeters', 0.01], mm: ['Millimeters', 0.001], mi: ['Miles', 1609.344], yd: ['Yards', 0.9144], ft: ['Feet', 0.3048], in: ['Inches', 0.0254] } },
                    weight: { label: 'Weight', units: { g: ['Grams', 1], kg: ['Kilograms', 1000], mg: ['Milligrams', 0.001], t: ['Tonnes', 1000000], lb: ['Pounds', 453.59237], oz: ['Ounces', 28.349523125] } },
                    temperature: { label: 'Temperature', units: { c: ['Celsius', 0], f: ['Fahrenheit', 0], k: ['Kelvin', 0] } },
                    volume: { label: 'Volume', units: { l: ['Liters', 1], ml: ['Milliliters', 0.001], m3: ['Cubic Meters', 1000], gal: ['Gallons (US)', 3.785411784], cup: ['Cups (US)', 0.2365882365], floz: ['Fluid Ounces (US)', 0.0295735295625] } }
                };
                el.innerHTML = `
                    <div class="space-y-8 max-w-2xl mx-auto py-4">
                        <div class="flex flex-wrap gap-2 justify-center" id="uc-cats"></div>
                        <div class="bg-black border border-zinc-900 p-8 rounded-xl space-y-6">
                            <div class="flex flex-col md:flex-row gap-4 items-center justify-center">
                                <input type="number" id="uc-val" class="premium-input text-center text-lg" placeholder="Value" value="1">
                                <select id="uc-from" class="premium-input md:w-48"></select>
                                <div class="text-zinc-500 font-mono text-sm">=</div>
                                <select id="uc-to" class="premium-input md:w-48"></select>
                            </div>
                            <div class="text-center">
                                <div class="text-[10px] text-zinc-600 font-mono mb-1 tracking-widest uppercase">Converted Result</div>
                                <div id="uc-res" class="text-4xl font-bold text-white tracking-tighter">-</div>
                            </div>
                        </div>
                    </div>
                `;
                let cat = 'length';
                const toBase = (v, u) => {
                    if (cat === 'temperature') {
                        if (u === 'c') return v;
                        if (u === 'f') return (v - 32) * 5 / 9;
                        return v - 273.15;
                    }
                    return v * UNITS[cat].units[u][1];
                };
                const fromBase = (v, u) => {
                    if (cat === 'temperature') {
                        if (u === 'c') return v;
                        if (u === 'f') return (v * 9 / 5) + 32;
                        return v + 273.15;
                    }
                    return v / UNITS[cat].units[u][1];
                };
                const fmtNum = (n) => {
                    if (!isFinite(n)) return '-';
                    const r = parseFloat(n.toFixed(6));
                    return r.toLocaleString('en-US', { maximumFractionDigits: 6 });
                };
                const convert = () => {
                    const v = parseFloat(document.getElementById('uc-val').value);
                    const f = document.getElementById('uc-from').value;
                    const t = document.getElementById('uc-to').value;
                    if (isNaN(v)) { document.getElementById('uc-res').innerText = '-'; return; }
                    document.getElementById('uc-res').innerText = fmtNum(fromBase(toBase(v, f), t)) + ' ' + UNITS[cat].units[t][0];
                };
                const renderCats = () => {
                    document.getElementById('uc-cats').innerHTML = Object.keys(UNITS).map(k => `<button data-cat="${k}" class="uc-cat-btn ${k === cat ? 'btn-primary' : 'btn-secondary'} text-xs">${UNITS[k].label}</button>`).join('');
                    document.querySelectorAll('.uc-cat-btn').forEach(b => b.onclick = () => { cat = b.dataset.cat; renderCats(); renderUnits(); convert(); });
                };
                const renderUnits = () => {
                    const opts = Object.keys(UNITS[cat].units).map(k => `<option value="${k}">${UNITS[cat].units[k][0]}</option>`).join('');
                    document.getElementById('uc-from').innerHTML = opts;
                    document.getElementById('uc-to').innerHTML = opts;
                    document.getElementById('uc-to').selectedIndex = 1;
                };
                document.getElementById('uc-val').oninput = convert;
                document.getElementById('uc-from').onchange = convert;
                document.getElementById('uc-to').onchange = convert;
                renderCats(); renderUnits(); convert();
            },

            // 28. Word Counter
            'word-counter': (el) => {
                el.innerHTML = `
                    <div class="space-y-6 max-w-4xl mx-auto">
                        <textarea id="wc-in" class="premium-input font-mono text-sm h-[300px] bg-black border-zinc-800 p-8 leading-loose tracking-wide resize-none shadow-xl" placeholder="Paste or type your text here..."></textarea>
                        <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <div class="bg-black border border-zinc-900 rounded-xl p-6 text-center"><div class="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-2">Words</div><div id="wc-words" class="text-3xl font-bold text-white tracking-tighter">0</div></div>
                            <div class="bg-black border border-zinc-900 rounded-xl p-6 text-center"><div class="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-2">Characters</div><div id="wc-chars" class="text-3xl font-bold text-white tracking-tighter">0</div></div>
                            <div class="bg-black border border-zinc-900 rounded-xl p-6 text-center"><div class="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-2">Characters (no spaces)</div><div id="wc-chars-ns" class="text-3xl font-bold text-white tracking-tighter">0</div></div>
                            <div class="bg-black border border-zinc-900 rounded-xl p-6 text-center"><div class="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-2">Sentences</div><div id="wc-sent" class="text-3xl font-bold text-white tracking-tighter">0</div></div>
                            <div class="bg-black border border-zinc-900 rounded-xl p-6 text-center"><div class="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-2">Paragraphs</div><div id="wc-para" class="text-3xl font-bold text-white tracking-tighter">0</div></div>
                            <div class="bg-black border border-zinc-900 rounded-xl p-6 text-center"><div class="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-2">Reading Time</div><div id="wc-read" class="text-3xl font-bold text-white tracking-tighter">0 sec</div></div>
                        </div>
                    </div>
                `;
                const area = document.getElementById('wc-in');
                const stats = () => {
                    const txt = area.value;
                    const words = txt.trim() === '' ? 0 : txt.trim().split(/\s+/).length;
                    const chars = txt.length;
                    const charsNs = txt.replace(/\s/g, '').length;
                    const sentences = (txt.match(/[^.!?]+[.!?]+["')\]]*\s*/g) || []).length;
                    const paras = txt.trim() === '' ? 0 : txt.split(/\n+/).filter(p => p.trim() !== '').length;
                    const mins = words / 200;
                    const read = words === 0 ? '0 sec' : (mins < 1 ? `${Math.ceil(mins * 60)} sec` : `${Math.floor(mins)} min ${Math.round((mins % 1) * 60)} sec`);
                    document.getElementById('wc-words').innerText = words;
                    document.getElementById('wc-chars').innerText = chars;
                    document.getElementById('wc-chars-ns').innerText = charsNs;
                    document.getElementById('wc-sent').innerText = sentences;
                    document.getElementById('wc-para').innerText = paras;
                    document.getElementById('wc-read').innerText = read;
                    return { words, chars, charsNs, sentences, paras, read };
                };
                area.oninput = stats; stats();

                const pdfBtn = document.getElementById('global-action-pdf');
                if(pdfBtn) pdfBtn.onclick = () => {
                    const s = stats();
                    EnterprisePDF.export('Word Count Report', {
                        columns: ["METRIC", "VALUE"],
                        rows: [["Words", String(s.words)], ["Characters (with spaces)", String(s.chars)], ["Characters (no spaces)", String(s.charsNs)], ["Sentences", String(s.sentences)], ["Paragraphs", String(s.paras)], ["Reading Time", s.read]],
                        summary: [{ k: "TOTAL WORDS:", v: String(s.words), bold: true }]
                    });
                };
            },

            // 29. EMI Calculator
            'emi-calculator': (el) => {
                el.innerHTML = `
                    <div class="space-y-8 max-w-2xl mx-auto py-4">
                        <div class="bg-black border border-zinc-900 p-8 rounded-xl space-y-6">
                            <div>
                                <div class="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-2">Loan Amount (BDT)</div>
                                <input type="number" id="emi-p" class="premium-input text-lg" placeholder="e.g. 500000" value="500000" min="0">
                            </div>
                            <div class="grid grid-cols-2 gap-4">
                                <div>
                                    <div class="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-2">Annual Interest Rate (%)</div>
                                    <input type="number" id="emi-r" class="premium-input text-lg" placeholder="e.g. 9.5" value="9.5" min="0" step="0.01">
                                </div>
                                <div>
                                    <div class="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-2">Tenure (Months)</div>
                                    <input type="number" id="emi-n" class="premium-input text-lg" placeholder="e.g. 60" value="60" min="1">
                                </div>
                            </div>
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                            <div class="bg-black border border-zinc-900 rounded-xl p-6"><div class="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-2">Monthly EMI</div><div id="emi-val" class="text-3xl font-bold text-white tracking-tighter">৳0.00</div></div>
                            <div class="bg-black border border-zinc-900 rounded-xl p-6"><div class="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-2">Total Payment</div><div id="emi-tot" class="text-3xl font-bold text-white tracking-tighter">৳0.00</div></div>
                            <div class="bg-black border border-zinc-900 rounded-xl p-6"><div class="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-2">Total Interest</div><div id="emi-int" class="text-3xl font-bold text-white tracking-tighter">৳0.00</div></div>
                        </div>
                    </div>
                `;
                const fmtBDT = (n) => '৳' + n.toFixed(2);
                const calc = () => {
                    const p = parseFloat(document.getElementById('emi-p').value) || 0;
                    const annual = parseFloat(document.getElementById('emi-r').value) || 0;
                    const n = parseInt(document.getElementById('emi-n').value) || 0;
                    let emi = 0;
                    if (n > 0) {
                        const r = annual / 12 / 100;
                        emi = r === 0 ? p / n : (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
                    }
                    const total = emi * n;
                    document.getElementById('emi-val').innerText = fmtBDT(emi);
                    document.getElementById('emi-tot').innerText = fmtBDT(total);
                    document.getElementById('emi-int').innerText = fmtBDT(total - p);
                    return { p, annual, n, emi, total };
                };
                ['emi-p', 'emi-r', 'emi-n'].forEach(id => document.getElementById(id).oninput = calc);
                calc();

                const pdfBtn = document.getElementById('global-action-pdf');
                if(pdfBtn) pdfBtn.onclick = () => {
                    const s = calc();
                    EnterprisePDF.export('EMI Calculation Report', {
                        columns: ["PARAMETER", "VALUE"],
                        rows: [["Loan Amount", fmtBDT(s.p)], ["Annual Interest Rate", s.annual.toFixed(2) + '%'], ["Tenure", s.n + ' months'], ["Monthly EMI", fmtBDT(s.emi)], ["Total Payment", fmtBDT(s.total)], ["Total Interest", fmtBDT(s.total - s.p)]],
                        summary: [{ k: "MONTHLY EMI:", v: fmtBDT(s.emi), bold: true }]
                    });
                };
            }
        };

        const Docs = {
            about: `
                <div class="border-b border-zinc-900 pb-8 mb-10">
                    <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-zinc-900 text-[10px] font-mono text-white tracking-widest uppercase mb-6">
                        <i class="fas fa-microchip"></i> System Architecture
                    </div>
                    <h1 class="text-5xl font-bold mb-6 tracking-tighter text-white">Engineering Standard.</h1>
                    <p class="text-lg leading-relaxed text-zinc-400"><strong>Piixen Studio</strong> represents a paradigm shift in web utilities. Engineered for the demanding professional, it operates strictly on zero-latency, edge-capable infrastructure. Owned and maintained by <strong>Piixen BD Agency</strong>.</p>
                </div>
                
                <h2 class="text-2xl font-bold mt-12 mb-4 text-white">Zero-Server Computation Model</h2>
                <p class="leading-relaxed mb-6 text-zinc-400">Standard SaaS tools rely on backend processing, exposing data to transit vulnerabilities and latency. Piixen Studio compiles, processes, and encrypts strictly within your browser's local execution context. <strong>No data transmission. Absolute operational privacy.</strong></p>
                
                <h2 class="text-2xl font-bold mt-12 mb-4 text-white">Clinical Aesthetics</h2>
                <p class="leading-relaxed mb-8 text-zinc-400">We reject generic templates. This environment utilizes strict typographic alignments, physics-based spatial animations, and absolute monochrome palettes designed to reduce cognitive friction and emulate a billion-dollar enterprise terminal.</p>
                
                <div class="mt-12 p-8 border border-zinc-900 bg-black rounded-xl relative overflow-hidden group">
                    <div class="absolute top-0 right-0 w-32 h-32 bg-zinc-900 rounded-full blur-3xl group-hover:bg-zinc-800 transition-colors opacity-50"></div>
                    <div class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                            <p class="font-mono text-[10px] tracking-widest uppercase text-zinc-500 mb-2">Developed By</p>
                            <p class="text-white font-medium text-xl">Ishraq Ahmed</p>
                            <a href="https://www.ishraq.piixen.com" target="_blank" class="text-zinc-500 hover:text-white transition-colors text-sm font-mono mt-1 inline-block">www.ishraq.piixen.com</a>
                        </div>
                        <a href="https://www.supportkori.com/ishraq" target="_blank" class="bg-white text-black px-6 py-3 rounded-md font-semibold text-sm hover:bg-zinc-200 transition-colors flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                            <i class="fas fa-coffee"></i> Support the Architect
                        </a>
                    </div>
                </div>
            `,
            privacy: `<h1 class="text-4xl font-bold mb-8">Privacy Doctrine</h1><p>Effective: January 2026</p><p class="mt-6">This platform employs a <strong>Data Isolation Protocol</strong>. All tool inputs are held volatilely in active memory and destroyed upon session end, unless explicit local caching is utilized. We deploy zero telemetry tracking for user inputs.</p>`,
            terms: `<h1 class="text-4xl font-bold mb-8">Terms of Infrastructure</h1><p>By executing any module within Piixen Studio, you accept the following terms:</p><ul class="mt-6 space-y-4"><li><strong>1. Scope of Use:</strong> As-is basis for professional execution. Automated API scraping of our local logic is a violation.</li><li><strong>2. Liability:</strong> Financial modules (Invoices) and calculations are estimates and do not override certified accounting software.</li></ul>`,
            copyright: `<h1 class="text-4xl font-bold mb-8">Intellectual Property</h1><p>The visual framework, compilation algorithms, and Piixen Studio branding are the protected property of <strong>Piixen BD</strong>. Official PDF documents bear an embedded watermark to verify cryptographic generation origin.</p>`,
            disclaimer: `<h1 class="text-4xl font-bold mb-8">System Disclaimer</h1><p>Tools are for educational and utility deployment. Academic calculators are structural estimates, not institutional guarantees.</p>`,
            cookies: `<h1 class="text-4xl font-bold mb-8">Cookie Protocol</h1><p>We utilize localized browser storage (` + "`localStorage`" + `) strictly for session preservation (e.g., Matrix states, Notes). We do not deploy external profiling cookies.</p>`
        };

        window.onload = () => {
            if (localStorage.getItem('px_theme') === 'light') {
                document.documentElement.setAttribute('data-theme', 'light');
                document.getElementById('theme-icon').className = 'fas fa-moon';
                document.getElementById('theme-icon-mobile').className = 'fas fa-moon';
            }
            
            const setupSearch = (inputId, resultsBoxId, onSelect) => {
                const searchInp = document.getElementById(inputId);
                const resultsDiv = document.getElementById(resultsBoxId);
                
                if(!searchInp || !resultsDiv) return;

                searchInp.addEventListener('input', (e) => {
                    const term = e.target.value.trim().toLowerCase();
                    if(term.length < 2) { resultsDiv.classList.add('hidden'); return; }
                    
                    const matches = tools.filter(t => t.title.toLowerCase().includes(term) || t.desc.toLowerCase().includes(term) || t.cat.includes(term));
                    
                    if(matches.length > 0) {
                        resultsDiv.innerHTML = matches.map(t => `
                            <div data-search-result="${t.id}" class="p-4 hover:bg-zinc-900 cursor-pointer border-b border-zinc-900 flex items-center gap-4 transition-colors" onclick="document.getElementById('${resultsBoxId}').classList.add('hidden'); router.navigate('tool/${t.id}')">
                                <div class="w-8 h-8 rounded bg-black border border-zinc-800 flex items-center justify-center text-zinc-500"><i class="fas ${t.icon} text-xs"></i></div>
                                <div><div class="font-medium text-white text-sm">${t.title}</div><div class="text-[9px] font-mono uppercase tracking-widest text-zinc-600">${categories[t.cat]?.title || 'Tool'}</div></div>
                            </div>
                        `).join('');
                        resultsDiv.classList.remove('hidden');
                    } else {
                        resultsDiv.innerHTML = '<div class="p-4 text-center text-zinc-600 font-mono text-[10px] uppercase tracking-widest">No matching engines</div>';
                        resultsDiv.classList.remove('hidden');
                    }
                });
                
                document.addEventListener('click', (e) => {
                    if(!searchInp.contains(e.target) && !resultsDiv.contains(e.target)) resultsDiv.classList.add('hidden');
                });

                // Keyboard navigation: Arrow keys move, Enter opens, Escape closes.
                searchInp.addEventListener('keydown', (e) => {
                    const items = [...resultsDiv.querySelectorAll('[data-search-result]')];
                    if (e.key === 'Escape') { resultsDiv.classList.add('hidden'); searchInp.blur(); return; }
                    if (!items.length || resultsDiv.classList.contains('hidden')) return;
                    let idx = items.findIndex(el => el.dataset.active === 'true');
                    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                        e.preventDefault();
                        idx = e.key === 'ArrowDown' ? Math.min(idx + 1, items.length - 1) : Math.max(idx - 1, 0);
                        items.forEach((el, i) => { el.dataset.active = i === idx ? 'true' : 'false'; el.classList.toggle('bg-zinc-900', i === idx); });
                    } else if (e.key === 'Enter' && idx >= 0) {
                        e.preventDefault();
                        resultsDiv.classList.add('hidden');
                        if (onSelect) onSelect();
                        router.navigate('tool/' + items[idx].dataset.searchResult);
                    }
                });

                if (onSelect) resultsDiv.addEventListener('click', (e) => { if (e.target.closest('[onclick]')) onSelect(); });
            };

            setupSearch('tool-search', 'search-results-box');
            // Press / anywhere (outside a field) to jump to tool search.
            document.addEventListener('keydown', (e) => {
                const tag = document.activeElement?.tagName;
                if (e.key === '/' && !['INPUT','TEXTAREA','SELECT'].includes(tag) && !document.activeElement?.isContentEditable) {
                    const inp = document.getElementById('tool-search');
                    if (inp && inp.offsetParent !== null) { e.preventDefault(); inp.focus(); }
                }
            });
            setupSearch('tool-search-mobile', 'search-results-box-mobile', () => {
                document.getElementById('mobile-nav-panel').classList.add('hidden');
            });
            
            router.navigate('home');
        };
