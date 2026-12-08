(() => {
    const STORAGE_KEY = "remus_site_lang";

    const translations = {
        en: {
            brand: "Remus Tang",
            nav_research: "Research",
            nav_photography: "Photography",
            nav_blog: "Blog",
            hero_eyebrow: "RESEARCH & PHOTOGRAPHY",
            hero_title: "Remus (Haotian) Tang",
            hero_p1:
                "I work at the boundary where physical dynamics meet perception—studying how nonlinear circuits and biological brains live with, and perhaps compute through, structured noise, while using the camera to probe what sits just outside ordinary vision.",
            hero_p2:
                'Technical notes, builds, and essays live on my <a href="https://www.mavericreate.top/Blogs" target="_blank" rel="noopener" class="inline-link">Blog ↗</a>. Below are my recent paper and three photographic series.',
            link_blog: "Blog",
            link_email: "Email",
            research_label: "01 / RESEARCH",
            paper_meta: "FIRST-AUTHOR PAPER · CHAOS, SOLITONS & FRACTALS · DEC 2026",
            paper_summary_1:
                "Conventional engineering treats noise as a nuisance to filter out, yet biological brains operate amid ubiquitous 1/f-like fluctuations. Using simulation and physical hardware to expose blind spots in each other, I decoupled numerical solver steps from noise sampling rates to preserve true spectral slopes, and built an active zero-loading tracking-and-injection stage so physical single-transistor oscillators kept their chaos under external perturbation.",
            paper_callout:
                "<strong>“Noise color sets dynamical susceptibility, while correlation sets direction.”</strong> Common noise synchronized two structurally uncoupled oscillators without suppressing chaos, whereas independent noise broke fragile locking. Crucially, physical circuits proved far more sensitive to high-frequency (blue/violet) noise and less sensitive to sparse impulses than reduced equations predicted—revealing how real transistor nonlinearities reshape noise in hardware.",
            osc_eyebrow: "LIVE ODE · EQ. (4)",
            osc_mode_common: "Common Noise",
            osc_mode_independent: "Independent Noise",
            osc_mode_noiseless: "Noiseless",
            osc_cap_common: "Uncoupled nodes (Rc → ∞) driven by identical 1/f noise synchronize inside chaos.",
            osc_cap_independent: "Coupled nodes (Rc = 4 kΩ) driven by independent 1/f noise break phase locking.",
            osc_cap_noiseless: "Uncoupled baseline at Vs = 3.25 V with 10% C1 mismatch: periodic limit cycles.",
            photo_label: "02 / PHOTOGRAPHY",
            photo_hint: "Click any image to view full screen",
            filter_all: "All",
            filter_infrared: "Infrared Intrusion",
            filter_zooming: "Zooming",
            filter_light: "Symphony of Light & Shadow",
            s1_title: "Infrared Intrusion",
            s1_note: "Thermal and near-infrared strata inserted into ordinary landscapes—probing what sits beyond human vision.",
            s2_title: "Zooming",
            s2_note: "Frames nested inside frames—isolating scale, texture, and the act of looking itself.",
            s3_title: "Symphony of Light & Shadow",
            s3_badge: "First Prize, Milan Design Week China National Finals",
            s3_note: "Architecture reduced to geometry, hard sunlight, and solitary human motion.",
            footer_name: "Remus (Haotian) Tang",
            copy_btn: "Copy",
            copied_btn: "Copied"
        },
        zh: {
            brand: "唐浩天",
            nav_research: "研究",
            nav_photography: "摄影",
            nav_blog: "博客",
            hero_eyebrow: "研究与摄影",
            hero_title: "唐浩天 · Remus Tang",
            hero_p1:
                "我关注物理动力学与感知交汇的边界——一边研究非线性电路与生物大脑如何与有结构的噪声共存（甚至借它计算），一边用相机试探日常视觉之外的缝隙。",
            hero_p2:
                '硬核的技术随笔与项目记录都放在 <a href="https://www.mavericreate.top/Blogs" target="_blank" rel="noopener" class="inline-link">博客 ↗</a>。这里只留下一篇论文和三组摄影作品。',
            link_blog: "博客",
            link_email: "邮件",
            research_label: "01 / 研究",
            paper_meta: "第一作者论文 · CHAOS, SOLITONS & FRACTALS · 2026年12月",
            paper_summary_1:
                "传统工程总试图把噪声滤除，而生物大脑却在无处不在的 1/f 涨落中运转。我将仿真与实体硬件互为对照：在数值计算中解耦求解步长与噪声采样率以保持真实的频谱斜率；在物理电路上搭建零负载主动追踪注入级，使单晶体管混沌振荡器在受扰时仍保有自身混沌。",
            paper_callout:
                "<strong>「噪声的颜色决定动力学敏感度，相关性决定演化方向。」</strong>共源噪声能让两个结构无耦合的振荡器在不抑制混沌的前提下实现同步，而独立噪声会打断脆弱的锁定。物理电路对高频（蓝/紫）噪声远比简化方程预言的更敏感、对稀疏脉冲则更钝感——揭示了真实器件非线性对噪声的重塑。",
            osc_eyebrow: "实时方程 · EQ. (4)",
            osc_mode_common: "共源噪声",
            osc_mode_independent: "独立噪声",
            osc_mode_noiseless: "无噪基线",
            osc_cap_common: "无结构耦合（Rc → ∞）的双节点在共源 1/f 噪声驱动下于混沌中实现同步。",
            osc_cap_independent: "耦合节点（Rc = 4 kΩ）在独立 1/f 噪声驱动下打破相位锁定。",
            osc_cap_noiseless: "Vs = 3.25 V 且 C1 存在 10% 失配的无耦合基线：稳定的周期极限环。",
            photo_label: "02 / 摄影",
            photo_hint: "点击任意照片可全屏浏览",
            filter_all: "全部",
            filter_infrared: "红外入侵",
            filter_zooming: "框",
            filter_light: "光影交响",
            s1_title: "红外入侵",
            s1_note: "把热红外与近红外波段嵌回日常风景——探看人眼视觉阈值之外的世界。",
            s2_title: "框",
            s2_note: "画中之框——把尺度、肌理与「观看」这一动作本身重新隔离出来。",
            s3_title: "光影交响",
            s3_badge: "米兰设计周摄影非命题赛道全国决赛一等奖",
            s3_note: "建筑被退回到纯粹的几何、硬朗日光与独行的人影。",
            footer_name: "唐浩天 · Remus Tang",
            copy_btn: "复制",
            copied_btn: "已复制"
        }
    };

    const seriesTitles = {
        en: {
            infrared: "Infrared Intrusion",
            zooming: "Zooming",
            light: "Symphony of Light & Shadow"
        },
        zh: {
            infrared: "红外入侵",
            zooming: "框",
            light: "光影交响"
        }
    };

    let currentLang = "en";
    let lightboxIndex = 0;
    let visibleFrames = [];
    let updateOscCaption = null;

    const langToggleBtn = document.getElementById("lang-toggle");
    const filterButtons = Array.from(document.querySelectorAll(".filter-pill"));
    const seriesBlocks = Array.from(document.querySelectorAll(".series-block"));
    const allFrames = Array.from(document.querySelectorAll(".photo-frame"));
    const copyEmailBtn = document.getElementById("copy-email");

    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxSeries = document.getElementById("lightbox-series");
    const lightboxCounter = document.getElementById("lightbox-counter");
    const lightboxClose = document.getElementById("lightbox-close");
    const lightboxPrev = document.getElementById("lightbox-prev");
    const lightboxNext = document.getElementById("lightbox-next");

    function setLanguage(lang) {
        currentLang = lang === "zh" ? "zh" : "en";
        const dict = translations[currentLang];
        document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";

        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            if (dict[key] !== undefined) {
                el.textContent = dict[key];
            }
        });

        document.querySelectorAll("[data-i18n-html]").forEach((el) => {
            const key = el.getAttribute("data-i18n-html");
            if (dict[key] !== undefined) {
                el.innerHTML = dict[key];
            }
        });

        if (langToggleBtn) {
            langToggleBtn.textContent = currentLang === "en" ? "中文" : "EN";
        }

        if (typeof updateOscCaption === "function") {
            updateOscCaption();
        }

        if (lightbox.classList.contains("is-open") && visibleFrames[lightboxIndex]) {
            updateLightboxDisplay();
        }

        try {
            localStorage.setItem(STORAGE_KEY, currentLang);
        } catch (_) {
            // Ignore storage restrictions
        }
    }

    function getVisibleFrames() {
        return allFrames.filter((frame) => {
            const block = frame.closest(".series-block");
            return block && !block.classList.contains("is-hidden");
        });
    }

    function applyFilter(filterKey) {
        filterButtons.forEach((btn) => {
            btn.classList.toggle("is-active", btn.getAttribute("data-filter") === filterKey);
        });

        seriesBlocks.forEach((block) => {
            const series = block.getAttribute("data-series");
            const shouldShow = filterKey === "all" || series === filterKey;
            block.classList.toggle("is-hidden", !shouldShow);
        });
    }

    function updateLightboxDisplay() {
        const frame = visibleFrames[lightboxIndex];
        if (!frame) return;

        const src = frame.getAttribute("data-src");
        const alt = frame.getAttribute("data-alt") || "";
        const seriesKey = frame.getAttribute("data-series-key");

        lightboxImg.src = src;
        lightboxImg.alt = alt;
        lightboxSeries.textContent = seriesTitles[currentLang][seriesKey] || "";

        const num = String(lightboxIndex + 1).padStart(2, "0");
        const total = String(visibleFrames.length).padStart(2, "0");
        lightboxCounter.textContent = `${num} / ${total}`;
    }

    function openLightbox(frame) {
        visibleFrames = getVisibleFrames();
        const idx = visibleFrames.indexOf(frame);
        lightboxIndex = idx >= 0 ? idx : 0;

        updateLightboxDisplay();
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.classList.add("lightbox-open");
    }

    function closeLightbox() {
        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.classList.remove("lightbox-open");
    }

    function stepLightbox(delta) {
        if (!visibleFrames.length) return;
        lightboxIndex = (lightboxIndex + delta + visibleFrames.length) % visibleFrames.length;
        updateLightboxDisplay();
    }

    if (langToggleBtn) {
        langToggleBtn.addEventListener("click", () => {
            setLanguage(currentLang === "en" ? "zh" : "en");
        });
    }

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            applyFilter(btn.getAttribute("data-filter") || "all");
        });
    });

    allFrames.forEach((frame) => {
        frame.addEventListener("click", () => openLightbox(frame));
    });

    if (lightboxClose) {
        lightboxClose.addEventListener("click", closeLightbox);
    }
    if (lightboxPrev) {
        lightboxPrev.addEventListener("click", (e) => {
            e.stopPropagation();
            stepLightbox(-1);
        });
    }
    if (lightboxNext) {
        lightboxNext.addEventListener("click", (e) => {
            e.stopPropagation();
            stepLightbox(1);
        });
    }

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox || e.target.classList.contains("lightbox-stage")) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("is-open")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") stepLightbox(-1);
        if (e.key === "ArrowRight") stepLightbox(1);
    });

    if (copyEmailBtn) {
        copyEmailBtn.addEventListener("click", async () => {
            const email = "thtmaverick@gmail.com";
            try {
                await navigator.clipboard.writeText(email);
            } catch (_) {
                const temp = document.createElement("textarea");
                temp.value = email;
                document.body.appendChild(temp);
                temp.select();
                document.execCommand("copy");
                document.body.removeChild(temp);
            }
            copyEmailBtn.classList.add("is-copied");
            copyEmailBtn.textContent = translations[currentLang].copied_btn;
            setTimeout(() => {
                copyEmailBtn.classList.remove("is-copied");
                copyEmailBtn.textContent = translations[currentLang].copy_btn;
            }, 1800);
        });
    }

    /* Live Single-Transistor Chaotic Oscillator Simulation (Eq. 4) */
    function initOscillatorSimulation() {
        const canvas = document.getElementById("oscillator-canvas");
        const captionEl = document.getElementById("osc-caption");
        const modeButtons = Array.from(document.querySelectorAll(".osc-btn"));
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        const trailCanvas = document.createElement("canvas");
        const trailCtx = trailCanvas.getContext("2d");
        if (!ctx || !trailCtx) return;

        // Rescaled circuit parameters in us, V, mA, kOhm, nF, uH
        const Vs = 3.25;
        const R = 1.0;
        const L1 = 0.015;
        const L2 = 0.22;
        const C1_1 = 0.27;
        const C1_2 = 0.297; // 10% mismatch
        const C2 = 0.005;
        const beta = 200.0;
        const Vth = 0.6;
        const twoVth = 2.0 * Vth;

        const dt = 2e-5;
        const sdt = Math.sqrt(dt);
        const NOISE_HOLD = 500; // 100 MSa/s source sampling decoupled from 50 GHz solver step

        const MODES = {
            common: { sigma: 15.0, rc: null, commonNoise: true, capKey: "osc_cap_common" },
            independent: { sigma: 15.0, rc: 4.0, commonNoise: false, capKey: "osc_cap_independent" },
            noiseless: { sigma: 0.0, rc: null, commonNoise: true, capKey: "osc_cap_noiseless" }
        };

        let activeMode = "common";
        let s1 = [0.5, 0.5, 1.0, 1.0];
        let s2 = [0.8, 0.2, 2.0, 0.5];
        let pinkA = [0, 0, 0];
        let pinkB = [0, 0, 0];
        let noiseCounter = 0;
        let heldZ1 = 0;
        let heldZ2 = 0;

        let width = 0;
        let height = 0;
        let dpr = 1;
        let rafId = null;
        let isInView = true;
        let isPageVisible = !document.hidden;

        const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        // Box-Muller Gaussian sample
        function randn() {
            let u = 0;
            let v = 0;
            while (u === 0) u = Math.random();
            while (v === 0) v = Math.random();
            return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
        }

        // Paul Kellet pink noise filter normalized to ~unit variance
        function nextPink(state) {
            const w = randn();
            state[0] = 0.99765 * state[0] + w * 0.0990460;
            state[1] = 0.96300 * state[1] + w * 0.2965164;
            state[2] = 0.57000 * state[2] + w * 1.0526913;
            return (state[0] + state[1] + state[2] + w * 0.1848) * 0.45;
        }

        function stepSystem(steps) {
            const cfg = MODES[activeMode];
            const sigUs = cfg.sigma * 1e-3;
            const rc = cfg.rc;

            for (let k = 0; k < steps; k++) {
                if (noiseCounter === 0) {
                    if (cfg.sigma > 0) {
                        heldZ1 = nextPink(pinkA);
                        heldZ2 = cfg.commonNoise ? heldZ1 : nextPink(pinkB);
                    } else {
                        heldZ1 = 0;
                        heldZ2 = 0;
                    }
                }
                noiseCounter = (noiseCounter + 1) % NOISE_HOLD;

                const u11 = s1[0], u21 = s1[1], i11 = s1[2], i21 = s1[3];
                const u12 = s2[0], u22 = s2[1], i12 = s2[2], i22 = s2[3];

                const coup1 = rc ? (u12 - u11) / (rc * C1_1) : 0.0;
                const coup2 = rc ? (u11 - u12) / (rc * C1_2) : 0.0;

                const du11 = (Vs - u11) / (R * C1_1) - (i11 + i21) / C1_1 + coup1;
                const du21 = (i21 - beta * (i11 > 0 ? i11 : 0) * Math.tanh(u21 / twoVth)) / C2;
                const di11 = (u11 - Vth) / L1;
                const di21 = (u11 - u21) / L2;

                const du12 = (Vs - u12) / (R * C1_2) - (i12 + i22) / C1_2 + coup2;
                const du22 = (i22 - beta * (i12 > 0 ? i12 : 0) * Math.tanh(u22 / twoVth)) / C2;
                const di12 = (u12 - Vth) / L1;
                const di22 = (u12 - u22) / L2;

                s1[0] = u11 + du11 * dt + sigUs * sdt * heldZ1;
                s1[1] = u21 + du21 * dt;
                s1[2] = i11 + di11 * dt;
                s1[3] = i21 + di21 * dt;

                s2[0] = u12 + du12 * dt + sigUs * sdt * heldZ2;
                s2[1] = u22 + du22 * dt;
                s2[2] = i12 + di12 * dt;
                s2[3] = i22 + di22 * dt;

                if (!Number.isFinite(s1[0]) || !Number.isFinite(s2[0]) || Math.abs(s1[0]) > 20 || Math.abs(s2[0]) > 20) {
                    s1 = [0.5, 0.5, 1.0, 1.0];
                    s2 = [0.8, 0.2, 2.0, 0.5];
                }
            }
        }

        function mapX(uC1) {
            const padX = width * 0.08;
            return padX + ((uC1 + 0.75) / 2.8) * (width - 2 * padX);
        }

        function mapY(iL1) {
            const padY = height * 0.1;
            return height - padY - ((iL1 + 1.6) / 12.2) * (height - 2 * padY);
        }

        function clearTrail() {
            if (!width || !height) return;
            trailCtx.fillStyle = "#0f0f11";
            trailCtx.fillRect(0, 0, width, height);
            ctx.fillStyle = "#0f0f11";
            ctx.fillRect(0, 0, width, height);
        }

        function drawBatch(batches, sampleStep, fadeAlpha) {
            if (!width || !height) return;

            if (fadeAlpha > 0) {
                trailCtx.fillStyle = `rgba(15, 15, 17, ${fadeAlpha})`;
                trailCtx.fillRect(0, 0, width, height);
            }

            trailCtx.lineWidth = 1.15;
            trailCtx.lineCap = "round";
            trailCtx.lineJoin = "round";

            const pts1 = [];
            const pts2 = [];
            pts1.push([mapX(s1[0]), mapY(s1[2])]);
            pts2.push([mapX(s2[0]), mapY(s2[2])]);

            for (let b = 0; b < batches; b++) {
                stepSystem(sampleStep);
                pts1.push([mapX(s1[0]), mapY(s1[2])]);
                pts2.push([mapX(s2[0]), mapY(s2[2])]);
            }

            // Osc 1 trail (warm off-white)
            trailCtx.strokeStyle = "rgba(242, 239, 233, 0.58)";
            trailCtx.beginPath();
            trailCtx.moveTo(pts1[0][0], pts1[0][1]);
            for (let i = 1; i < pts1.length; i++) {
                trailCtx.lineTo(pts1[i][0], pts1[i][1]);
            }
            trailCtx.stroke();

            // Osc 2 trail (terracotta)
            trailCtx.strokeStyle = "rgba(212, 115, 94, 0.68)";
            trailCtx.beginPath();
            trailCtx.moveTo(pts2[0][0], pts2[0][1]);
            for (let i = 1; i < pts2.length; i++) {
                trailCtx.lineTo(pts2[i][0], pts2[i][1]);
            }
            trailCtx.stroke();

            // Composite trail onto display canvas
            ctx.drawImage(trailCanvas, 0, 0, width, height);

            // Draw crisp leading dots on top
            const end1 = pts1[pts1.length - 1];
            const end2 = pts2[pts2.length - 1];

            ctx.fillStyle = "#f2efe9";
            ctx.beginPath();
            ctx.arc(end1[0], end1[1], 2.5, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#d4735e";
            ctx.beginPath();
            ctx.arc(end2[0], end2[1], 2.5, 0, Math.PI * 2);
            ctx.fill();
        }

        function resizeCanvas() {
            const rect = canvas.getBoundingClientRect();
            if (!rect.width || !rect.height) return;

            dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = rect.width;
            height = rect.height;

            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            trailCanvas.width = Math.round(width * dpr);
            trailCanvas.height = Math.round(height * dpr);

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            trailCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

            clearTrail();
            drawBatch(prefersReducedMotion ? 1600 : 280, 20, 0);
        }

        updateOscCaption = () => {
            if (!captionEl) return;
            const key = MODES[activeMode].capKey;
            captionEl.textContent = translations[currentLang][key] || "";
        };

        function resetMode(mode) {
            if (!MODES[mode]) return;
            activeMode = mode;

            modeButtons.forEach((btn) => {
                btn.classList.toggle("is-active", btn.getAttribute("data-mode") === mode);
            });

            s1 = [0.5, 0.5, 1.0, 1.0];
            s2 = [0.8, 0.2, 2.0, 0.5];
            pinkA = [0, 0, 0];
            pinkB = [0, 0, 0];
            noiseCounter = 0;

            stepSystem(15000);
            clearTrail();
            drawBatch(prefersReducedMotion ? 1600 : 280, 20, 0);
            updateOscCaption();
        }

        function tick() {
            if (!isInView || !isPageVisible || prefersReducedMotion) {
                rafId = null;
                return;
            }
            drawBatch(60, 20, 0.032);
            rafId = requestAnimationFrame(tick);
        }

        function syncLoop() {
            if (isInView && isPageVisible && !prefersReducedMotion && rafId === null) {
                rafId = requestAnimationFrame(tick);
            } else if ((!isInView || !isPageVisible) && rafId !== null) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
        }

        modeButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                const mode = btn.getAttribute("data-mode");
                if (mode) resetMode(mode);
            });
        });

        if ("ResizeObserver" in window) {
            const ro = new ResizeObserver(() => resizeCanvas());
            ro.observe(canvas);
        } else {
            window.addEventListener("resize", resizeCanvas);
        }

        if ("IntersectionObserver" in window) {
            const io = new IntersectionObserver(
                (entries) => {
                    isInView = entries[0] ? entries[0].isIntersecting : true;
                    syncLoop();
                },
                { threshold: 0.05 }
            );
            io.observe(canvas);
        }

        document.addEventListener("visibilitychange", () => {
            isPageVisible = !document.hidden;
            syncLoop();
        });

        resizeCanvas();
        resetMode("common");
        syncLoop();
    }

    initOscillatorSimulation();

    let initialLang = "en";
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === "zh" || saved === "en") {
            initialLang = saved;
        }
    } catch (_) {
        // Default to English
    }
    setLanguage(initialLang);
})();
