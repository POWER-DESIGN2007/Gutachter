/* ==========================================================================
   SGS Kfz-Sachverständiger Koblenz – Skripte
   Kein Tracking, keine Cookies, keine externen Bibliotheken.
   ========================================================================== */
(function () {
    'use strict';

    /* ---------- Header: Schatten beim Scrollen ---------- */
    var header = document.querySelector('[data-header]');
    if (header) {
        var onScroll = function () {
            header.classList.toggle('is-scrolled', window.scrollY > 12);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    /* ---------- Mobiles Menü ---------- */
    var burger = document.querySelector('.burger');
    var nav = document.getElementById('site-nav');
    function setMenu(open) {
        if (!header || !burger) return;
        header.classList.toggle('menu-open', open);
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        burger.setAttribute('aria-label', open ? burger.getAttribute('data-label-close') : burger.getAttribute('data-label-open'));
    }
    if (burger && nav) {
        burger.addEventListener('click', function () {
            setMenu(!header.classList.contains('menu-open'));
        });
        nav.addEventListener('click', function (e) {
            if (e.target.closest('a')) setMenu(false);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') setMenu(false);
        });
        window.addEventListener('resize', function () {
            if (window.innerWidth > 960) setMenu(false);
        });
    }

    /* ---------- Einblend-Animationen ---------- */
    var reveals = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -60px 0px', threshold: 0.08 });
        reveals.forEach(function (el) { io.observe(el); });
    } else {
        reveals.forEach(function (el) { el.classList.add('is-visible'); });
    }

    /* ---------- Fehlende Bilder: Platzhalter + Hinweis anzeigen ---------- */
    document.querySelectorAll('img[data-fallback]').forEach(function (img) {
        var box = img.closest('[data-media]');
        function fail() {
            if (box) box.classList.add('is-missing');
            else img.style.display = 'none';
        }
        if (img.complete && img.naturalWidth === 0) fail();
        else img.addEventListener('error', fail);
    });

    /* ---------- Öffnungszeiten: heutigen Tag markieren ---------- */
    var day = new Date().getDay(); // 0 = Sonntag
    var today = day === 0 ? 7 : day; // 1 = Montag … 7 = Sonntag
    document.querySelectorAll('[data-day="' + today + '"]').forEach(function (row) {
        row.classList.add('is-today');
    });

    /* ---------- Jahreszahl im Footer ---------- */
    document.querySelectorAll('[data-year]').forEach(function (el) {
        el.textContent = String(new Date().getFullYear());
    });

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Kosten & Erfahrung: rollendes „0 €“ und Jahres-Zähler ---------- */
    var costs = document.querySelector('[data-costs]');
    if (costs) {
        var counter = costs.querySelector('[data-count-since]');
        var target = counter ? Math.max(0, new Date().getFullYear() - parseInt(counter.getAttribute('data-count-since'), 10)) : 0;
        if (counter) counter.textContent = String(target);

        var startCosts = function () {
            costs.classList.add('is-active');
            if (!counter || reduceMotion) return;
            var t0 = null;
            var duration = 2200;
            var step = function (ts) {
                if (!t0) t0 = ts;
                var p = Math.min(1, (ts - t0) / duration);
                var eased = 1 - Math.pow(1 - p, 3);
                counter.textContent = String(Math.round(eased * target));
                if (p < 1) window.requestAnimationFrame(step);
            };
            counter.textContent = '0';
            window.requestAnimationFrame(step);
        };

        if ('IntersectionObserver' in window) {
            var costsObserver = new IntersectionObserver(function (entries) {
                if (entries[0].isIntersecting) {
                    startCosts();
                    costsObserver.disconnect();
                }
            }, { threshold: 0.3 });
            costsObserver.observe(costs);
        } else {
            startCosts();
        }
    }

    /* ---------- Schadensanalyse: Prüfpunkte im Takt der Laserlinie ---------- */
    var scan = document.querySelector('[data-scan]');
    if (scan) {
        var cycle = parseFloat(getComputedStyle(scan).getPropertyValue('--cycle')) || 7;
        scan.querySelectorAll('[data-scan-x]').forEach(function (el) {
            var x = Math.min(100, Math.max(0, parseFloat(el.getAttribute('data-scan-x')) || 0));
            el.style.setProperty('--delay', ((x / 100) * 0.6 * cycle).toFixed(2) + 's');
        });
    }

    /* ---------- Unfall-Check ---------- */
    var check = document.querySelector('[data-check]');
    if (check) {
        var panels = check.querySelectorAll('[data-step]');
        var panelsBox = check.querySelector('[data-check-panels]');
        var progressText = check.querySelector('[data-check-progress]');
        var bar = check.querySelector('[data-check-bar]');
        var hexes = check.querySelectorAll('.check__hex');
        var backBtn = check.querySelector('[data-check-back]');
        var restartBtn = check.querySelector('[data-check-restart]');
        var notDriveable = check.querySelector('[data-check-not-driveable]');
        var questionIndex = { q1: 1, q2: 2, q3: 3 };
        var checkSteps = ['q1'];

        var render = function () {
            var step = checkSteps[checkSteps.length - 1];
            var isQuestion = questionIndex.hasOwnProperty(step);
            var current = isQuestion ? questionIndex[step] : 3;
            panels.forEach(function (panel) {
                panel.hidden = panel.getAttribute('data-step') !== step;
            });
            progressText.textContent = isQuestion ? 'Frage ' + current + ' von 3' : 'Ihr Ergebnis';
            bar.style.transform = 'scaleX(' + (isQuestion ? (current - 1) / 3 : 1) + ')';
            hexes.forEach(function (hex, i) {
                var n = i + 1;
                hex.classList.toggle('is-done', !isQuestion || n < current);
                hex.classList.toggle('is-active', isQuestion && n === current);
            });
            backBtn.hidden = checkSteps.length < 2;
            restartBtn.hidden = isQuestion;
        };

        check.addEventListener('click', function (e) {
            var option = e.target.closest('[data-next]');
            if (!option) return;
            var driveable = option.getAttribute('data-driveable');
            if (driveable && notDriveable) notDriveable.hidden = driveable !== 'no';
            checkSteps.push(option.getAttribute('data-next'));
            render();
            panelsBox.focus({ preventScroll: true });
        });

        backBtn.addEventListener('click', function () {
            if (checkSteps.length > 1) checkSteps.pop();
            render();
        });

        restartBtn.addEventListener('click', function () {
            checkSteps = ['q1'];
            if (notDriveable) notDriveable.hidden = true;
            render();
        });

        render();
    }

    /* ---------- Mobile Aktionsleiste ---------- */
    var mobileBar = document.querySelector('[data-mobile-bar]');
    if (mobileBar) {
        var barLinks = mobileBar.querySelectorAll('a');
        var updateBar = function () {
            var doc = document.documentElement;
            var nearBottom = window.scrollY + window.innerHeight >= doc.scrollHeight - 160;
            var show = window.scrollY > 300 && !nearBottom;
            mobileBar.classList.toggle('is-visible', show);
            barLinks.forEach(function (a) {
                if (show) a.removeAttribute('tabindex');
                else a.setAttribute('tabindex', '-1');
            });
        };
        updateBar();
        window.addEventListener('scroll', updateBar, { passive: true });
        window.addEventListener('resize', updateBar);
    }

    var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    /* ---------- Intro: nach Ablauf entfernen ---------- */
    var root = document.documentElement;
    if (root.classList.contains('intro')) {
        window.setTimeout(function () { root.classList.remove('intro'); }, 1900);
    }

    /* ---------- Lesefortschritt + Nach-oben-Button ---------- */
    var progressBar = document.querySelector('[data-scroll-progress]');
    var toTop = document.querySelector('[data-to-top]');
    var ticking = false;
    function scrollUi() {
        ticking = false;
        var doc = document.documentElement;
        var max = doc.scrollHeight - window.innerHeight;
        var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        if (progressBar) progressBar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
        if (toTop) {
            toTop.style.setProperty('--p', p.toFixed(4));
            toTop.classList.toggle('is-visible', window.scrollY > 700);
        }
    }
    window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; window.requestAnimationFrame(scrollUi); }
    }, { passive: true });
    window.addEventListener('resize', scrollUi);
    scrollUi();

    /* ---------- Überschrift: Wort für Wort einblenden ---------- */
    document.querySelectorAll('[data-split]').forEach(function (el) {
        var i = 0;
        function word(text, extra) {
            var s = document.createElement('span');
            s.className = 'w' + (extra ? ' ' + extra : '');
            s.style.setProperty('--i', i++);
            s.textContent = text;
            return s;
        }
        var frag = document.createDocumentFragment();
        Array.prototype.slice.call(el.childNodes).forEach(function (node) {
            if (node.nodeType === 3) {
                node.textContent.split(/\s+/).forEach(function (t) {
                    if (!t) return;
                    frag.appendChild(word(t));
                    frag.appendChild(document.createTextNode(' '));
                });
            } else if (node.nodeType === 1 && node.classList.contains('accent')) {
                node.textContent.split(/\s+/).forEach(function (t) {
                    if (!t) return;
                    frag.appendChild(word(t, 'accent'));
                    frag.appendChild(document.createTextNode(' '));
                });
            } else if (node.nodeType === 1) {
                var w = word('', node.className);
                w.textContent = node.textContent;
                frag.appendChild(w);
                frag.appendChild(document.createTextNode(' '));
            }
        });
        el.textContent = '';
        el.appendChild(frag);
        var delay = root.classList.contains('intro') ? 1300 : 80;
        window.setTimeout(function () { el.classList.add('is-in'); }, delay);
    });

    /* ---------- Hero: Wabenmuster folgt der Maus ---------- */
    var hero = document.querySelector('.hero');
    if (hero && finePointer && !reduceMotion) {
        hero.addEventListener('pointermove', function (e) {
            var r = hero.getBoundingClientRect();
            hero.style.setProperty('--mx', (e.clientX - r.left) + 'px');
            hero.style.setProperty('--my', (e.clientY - r.top) + 'px');
            hero.classList.add('is-pointer');
        });
        hero.addEventListener('pointerleave', function () { hero.classList.remove('is-pointer'); });
    }

    /* ---------- Live-Status (Zeit in Koblenz) ---------- */
    /* Erreichbarkeit: [von, bis] in Stunden, null = nicht erreichbar. [0, 24] = rund um die Uhr */
    var HOURS = { 1: [0, 24], 2: [0, 24], 3: [0, 24], 4: [0, 24], 5: [0, 24], 6: [0, 24], 7: [0, 24] };
    var DAY_NAMES = { 1: 'Montag', 2: 'Dienstag', 3: 'Mittwoch', 4: 'Donnerstag', 5: 'Freitag', 6: 'Samstag', 7: 'Sonntag' };
    function berlinNow() {
        try {
            var parts = new Intl.DateTimeFormat('de-DE', {
                timeZone: 'Europe/Berlin', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
            }).formatToParts(new Date());
            var map = {};
            parts.forEach(function (p) { map[p.type] = p.value; });
            var wd = { 'Mo': 1, 'Di': 2, 'Mi': 3, 'Do': 4, 'Fr': 5, 'Sa': 6, 'So': 7 }[map.weekday.replace('.', '')];
            return { day: wd, min: parseInt(map.hour, 10) * 60 + parseInt(map.minute, 10) };
        } catch (err) {
            var d = new Date();
            return { day: d.getDay() === 0 ? 7 : d.getDay(), min: d.getHours() * 60 + d.getMinutes() };
        }
    }
    function liveStatus() {
        var now = berlinNow();
        var h = HOURS[now.day];
        if (h && h[0] === 0 && h[1] === 24) {
            return { open: true, text: 'Jetzt erreichbar · rund um die Uhr' };
        }
        if (h && now.min >= h[0] * 60 && now.min < h[1] * 60) {
            return { open: true, text: 'Jetzt erreichbar · bis ' + h[1] + ':00 Uhr' };
        }
        if (h && now.min < h[0] * 60) {
            return { open: false, text: 'Erreichbar heute ab 0' + h[0] + ':00 Uhr' };
        }
        for (var k = 1; k <= 7; k++) {
            var d = ((now.day - 1 + k) % 7) + 1;
            if (HOURS[d]) {
                var when = k === 1 ? 'morgen' : DAY_NAMES[d];
                return { open: false, text: 'Erreichbar ' + when + ' ab 0' + HOURS[d][0] + ':00 Uhr' };
            }
        }
        return { open: false, text: '' };
    }
    var lives = document.querySelectorAll('[data-live]');
    function renderLive() {
        var s = liveStatus();
        lives.forEach(function (el) {
            el.classList.toggle('is-open', s.open);
            el.classList.toggle('is-closed', !s.open);
            var t = el.querySelector('[data-live-text]');
            if (t && s.text) t.textContent = s.text;
        });
    }
    if (lives.length) {
        renderLive();
        window.setInterval(renderLive, 60000);
    }

    /* ---------- Leistungskarten: 3D-Neigung + Lichtpunkt ---------- */
    if (finePointer && !reduceMotion) {
        document.querySelectorAll('[data-tilt]').forEach(function (card) {
            card.addEventListener('pointermove', function (e) {
                var r = card.getBoundingClientRect();
                var x = (e.clientX - r.left) / r.width;
                var y = (e.clientY - r.top) / r.height;
                card.style.setProperty('--sx', (x * 100).toFixed(1) + '%');
                card.style.setProperty('--sy', (y * 100).toFixed(1) + '%');
                card.style.setProperty('--ry', ((x - 0.5) * 7).toFixed(2) + 'deg');
                card.style.setProperty('--rx', ((0.5 - y) * 7).toFixed(2) + 'deg');
                card.classList.add('is-tilting');
            });
            card.addEventListener('pointerleave', function () {
                card.classList.remove('is-tilting');
                card.style.setProperty('--rx', '0deg');
                card.style.setProperty('--ry', '0deg');
            });
        });
    }

    /* ---------- Ablauf: Zeitstrahl füllt sich beim Scrollen ---------- */
    var timeline = document.querySelector('[data-timeline]');
    if (timeline) {
        var fill = timeline.querySelector('[data-timeline-fill]');
        var steps = timeline.querySelectorAll('.step');
        var tlTick = false;
        var updateTimeline = function () {
            tlTick = false;
            var r = timeline.getBoundingClientRect();
            var vh = window.innerHeight;
            var p = (vh * 0.75 - r.top) / (r.height + vh * 0.25);
            if (reduceMotion) p = 1;
            p = Math.min(1, Math.max(0, p));
            if (fill) fill.style.setProperty('--fill', p.toFixed(4));
            var lit = Math.round(p * steps.length + 0.25);
            steps.forEach(function (s, i) { s.classList.toggle('is-lit', i < lit); });
        };
        window.addEventListener('scroll', function () {
            if (!tlTick) { tlTick = true; window.requestAnimationFrame(updateTimeline); }
        }, { passive: true });
        window.addEventListener('resize', updateTimeline);
        updateTimeline();
    }

    /* ---------- In die Zwischenablage kopieren ---------- */
    function copyText(text, done) {
        function fallback() {
            var ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try { if (document.execCommand('copy')) done(); } catch (err) { /* nichts */ }
            document.body.removeChild(ta);
        }
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text).then(done, fallback);
        } else {
            fallback();
        }
    }
    document.querySelectorAll('[data-copy]').forEach(function (btn) {
        var label = btn.textContent;
        btn.addEventListener('click', function () {
            copyText(btn.getAttribute('data-copy'), function () {
                btn.textContent = btn.getAttribute('data-copy-done');
                btn.classList.add('is-done');
                window.setTimeout(function () {
                    btn.textContent = label;
                    btn.classList.remove('is-done');
                }, 2200);
            });
        });
    });

    /* ---------- TikTok-Handy: Video nur abspielen, wenn sichtbar ---------- */
    var tt = document.querySelector('[data-tt]');
    if (tt) {
        var video = tt.querySelector('video');
        var soundBtn = tt.querySelector('.tt__sound');
        var bar = tt.querySelector('.tt__progress i');
        var hearts = tt.querySelector('.tt__hearts');
        var ttVisible = false;
        if (video) {
            video.addEventListener('loadeddata', function () {
                tt.classList.add('has-video');
                if (soundBtn) soundBtn.hidden = false;
                if (ttVisible && !reduceMotion) video.play().catch(function () {});
            });
            video.addEventListener('error', function () { tt.classList.remove('has-video'); }, true);
            video.addEventListener('timeupdate', function () {
                if (bar && video.duration) bar.style.width = (video.currentTime / video.duration * 100) + '%';
            });
        }
        if (soundBtn && video) {
            soundBtn.addEventListener('click', function () {
                video.muted = !video.muted;
                soundBtn.setAttribute('aria-pressed', video.muted ? 'false' : 'true');
                soundBtn.setAttribute('aria-label', video.muted ? 'Ton einschalten' : 'Ton ausschalten');
                if (video.paused) video.play().catch(function () {});
            });
        }
        var heartTimer = null;
        var spawnHeart = function () {
            if (!hearts) return;
            var s = document.createElement('span');
            s.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z" fill="currentColor"/></svg>';
            s.style.setProperty('--hx', (Math.random() * 40 - 30).toFixed(0) + 'px');
            hearts.appendChild(s);
            window.setTimeout(function () { s.remove(); }, 2700);
        };
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    ttVisible = entry.isIntersecting;
                    if (video && tt.classList.contains('has-video')) {
                        if (ttVisible && !reduceMotion) video.play().catch(function () {});
                        else video.pause();
                    }
                    if (ttVisible && !reduceMotion && !heartTimer) {
                        heartTimer = window.setInterval(spawnHeart, 900);
                    } else if (!ttVisible && heartTimer) {
                        window.clearInterval(heartTimer);
                        heartTimer = null;
                    }
                });
            }, { threshold: 0.35 }).observe(tt);
        }
    }
})();
