// 3-Level Nested Quiz Object:
// quizVault -> domainKey -> moduleKey -> questionsArray
var quizVault = {
    systems: {
        title: "Systems & Computing",
        tagline: "Data structures, state & browser mechanics",
        modules: {
            nested_objects: {
                title: "Nested Objects & Traversal",
                questions: [
                    {
                        question: "Given var vault = { tech: { js: { level: 'Core' } } }, how do you read 'Core'?",
                        options: [
                            "vault.tech.js.level",
                            "vault[tech, js, level]",
                            "vault->tech->js->level",
                            "getKey(vault, 'level')"
                        ],
                        answerIndex: 0,
                        explanation: "Chained dot notation accesses nested object properties layer by layer."
                    },
                    {
                        question: "Which loop iterates over enumerable property keys inside a JavaScript object?",
                        options: [
                            "for...in",
                            "<style>...</style>",
                            "CSS :root",
                            "HTML <hr>"
                        ],
                        answerIndex: 0,
                        explanation: "A for...in loop visits each key name in an object."
                    },
                    {
                        question: "Which method opens a new browser window for a quiz session?",
                        options: [
                            "window.open('', 'MeridianQuizWin', 'width=820,height=700')",
                            "Math.floor(4.8)",
                            "Array.isArray(5)",
                            "document.writeLn()"
                        ],
                        answerIndex: 0,
                        explanation: "window.open() opens a new window/pop-up and returns a reference to it."
                    }
                ]
            },
            dom_events: {
                title: "Events & UI State",
                questions: [
                    {
                        question: "Which event fires when a user changes the selected option in a <select> dropdown?",
                        options: [
                            "onchange",
                            "onkeydown",
                            "ondblclick",
                            "onresize"
                        ],
                        answerIndex: 0,
                        explanation: "onchange triggers when a form control like <select> commits a new value."
                    },
                    {
                        question: "What does event.preventDefault() stop on a form submission?",
                        options: [
                            "The browser's default page reload",
                            "JavaScript variable declarations",
                            "CSS flexbox wrapping",
                            "Local memory allocation"
                        ],
                        answerIndex: 0,
                        explanation: "preventDefault() cancels default browser behavior such as reloading on form submit."
                    }
                ]
            }
        }
    },

    earth_cosmos: {
        title: "Earth & Cosmos",
        tagline: "Astrophysics, climate systems & planetary science",
        modules: {
            orbital_science: {
                title: "Orbits & Light",
                questions: [
                    {
                        question: "Approximately how long does light from the Sun take to reach Earth?",
                        options: [
                            "About 8 minutes 20 seconds",
                            "About 2 seconds",
                            "About 6 hours",
                            "About 3 days"
                        ],
                        answerIndex: 0,
                        explanation: "Sunlight travels ~150 million km to Earth in roughly 8 minutes and 20 seconds."
                    },
                    {
                        question: "Which layer of Earth's atmosphere contains the ozone layer that absorbs most UV-B radiation?",
                        options: [
                            "Stratosphere",
                            "Troposphere",
                            "Exosphere",
                            "Thermosphere"
                        ],
                        answerIndex: 0,
                        explanation: "The stratospheric ozone layer sits above the troposphere and shields surface life from UV radiation."
                    }
                ]
            }
        }
    },

    design_craft: {
        title: "Design & Visual Craft",
        tagline: "Color contrast, layout rhythm & typography",
        modules: {
            ui_systems: {
                title: "Contrast & Hierarchy",
                questions: [
                    {
                        question: "Why do high-contrast text colors over dark surfaces improve readability?",
                        options: [
                            "They make letterforms distinct and reduce eye strain",
                            "They automatically compress image files",
                            "They disable browser scrolling",
                            "They replace HTML semantic tags"
                        ],
                        answerIndex: 0,
                        explanation: "Clear luminance contrast between foreground text and background surfaces aids legibility."
                    },
                    {
                        question: "What is the primary role of visual hierarchy on a screen?",
                        options: [
                            "Guiding the user's eye to the primary action and key information first",
                            "Hiding all buttons inside footers",
                            "Using ten different fonts in one card",
                            "Removing spacing between sections"
                        ],
                        answerIndex: 0,
                        explanation: "Size, weight, contrast, and placement signal what matters most at a glance."
                    }
                ]
            }
        }
    }
};

// Populate Domain Dropdown
function initDomains() {
    var domainSelect = document.getElementById("domain-select");
    domainSelect.innerHTML = '<option value="all">All Domains</option>';

    for (var domainKey in quizVault) {
        var opt = document.createElement("option");
        opt.value = domainKey;
        opt.innerText = quizVault[domainKey].title;
        domainSelect.appendChild(opt);
    }

    syncModules();
}

// Populate Nested Modules Based on Selected Domain
function syncModules() {
    var domainVal = document.getElementById("domain-select").value;
    var moduleSelect = document.getElementById("module-select");
    moduleSelect.innerHTML = '<option value="all">All Modules</option>';

    if (domainVal !== "all" && quizVault[domainVal]) {
        var mods = quizVault[domainVal].modules;
        for (var modKey in mods) {
            var opt = document.createElement("option");
            opt.value = modKey;
            opt.innerText = mods[modKey].title;
            moduleSelect.appendChild(opt);
        }
    }

    updateDeckSummary();
}

// Gather Questions from Nested Object
function getSelectedQuestions() {
    var domainVal = document.getElementById("domain-select").value;
    var moduleVal = document.getElementById("module-select").value;
    var collected = [];

    for (var dKey in quizVault) {
        if (domainVal !== "all" && domainVal !== dKey) {
            continue;
        }
        var dObj = quizVault[dKey];

        for (var mKey in dObj.modules) {
            if (moduleVal !== "all" && moduleVal !== mKey) {
                continue;
            }
            var mObj = dObj.modules[mKey];

            for (var i = 0; i < mObj.questions.length; i++) {
                var q = mObj.questions[i];
                collected.push({
                    domain: dObj.title,
                    module: mObj.title,
                    question: q.question,
                    options: q.options,
                    answerIndex: q.answerIndex,
                    explanation: q.explanation
                });
            }
        }
    }

    return collected;
}

// Update Right-Side Inspector Card
function updateDeckSummary() {
    var domainVal = document.getElementById("domain-select").value;
    var moduleVal = document.getElementById("module-select").value;
    var questions = getSelectedQuestions();

    var titleEl = document.getElementById("deck-title");
    var subEl = document.getElementById("deck-subtitle");

    if (domainVal === "all") {
        titleEl.innerText = "All Domains";
        subEl.innerText = "Complete multi-domain nested object bank";
    } else {
        var dObj = quizVault[domainVal];
        titleEl.innerText = dObj.title;
        if (moduleVal !== "all" && dObj.modules[moduleVal]) {
            subEl.innerText = "Module: " + dObj.modules[moduleVal].title;
        } else {
            subEl.innerText = dObj.tagline;
        }
    }

    document.getElementById("deck-q-count").innerText =
        questions.length + (questions.length === 1 ? " Question" : " Questions");

    var listEl = document.getElementById("deck-question-preview");
    listEl.innerHTML = "";

    for (var i = 0; i < questions.length; i++) {
        var item = questions[i];
        var div = document.createElement("div");
        div.className = "preview-item";
        div.innerHTML = "<span>" + item.domain + " • " + item.module + "</span>" + (i + 1) + ". " + item.question;
        listEl.appendChild(div);
    }
}

// Render Quiz Runner Into a Target Document (Docked Section)
function mountQuizSession(targetDoc, mountEl, sessionConfig, onCloseCallback) {
    var index = 0;
    var answers = [];
    var timerHandle = null;
    var remaining = sessionConfig.secondsPerQ;

    for (var i = 0; i < sessionConfig.questions.length; i++) {
        answers.push(null);
    }

    function currentScore() {
        var total = 0;
        for (var i = 0; i < sessionConfig.questions.length; i++) {
            if (answers[i] === sessionConfig.questions[i].answerIndex) {
                total++;
            }
        }
        return total;
    }

    function stopTimer() {
        if (timerHandle !== null) {
            clearInterval(timerHandle);
            timerHandle = null;
        }
    }

    function startQuestionTimer() {
        stopTimer();
        if (sessionConfig.secondsPerQ <= 0) {
            return;
        }
        remaining = sessionConfig.secondsPerQ;
        var badge = targetDoc.getElementById("q-timer-badge");
        if (badge) {
            badge.innerText = remaining + "s";
        }

        timerHandle = setInterval(function () {
            remaining--;
            var tBadge = targetDoc.getElementById("q-timer-badge");
            if (tBadge) {
                tBadge.innerText = remaining + "s";
            }
            if (remaining <= 0) {
                stopTimer();
                if (answers[index] === null) {
                    answers[index] = -1;
                    draw();
                }
            }
        }, 1000);
    }

    function draw() {
        var qs = sessionConfig.questions;
        if (index >= qs.length) {
            stopTimer();
            drawSummary();
            return;
        }

        var q = qs[index];
        var pct = Math.round(((index + 1) / qs.length) * 100);
        var letters = ["A", "B", "C", "D"];

        var optionsHtml = "";
        for (var i = 0; i < q.options.length; i++) {
            var cls = "q-opt";
            var disabledAttr = "";
            if (answers[index] !== null) {
                disabledAttr = " disabled";
                if (i === q.answerIndex) {
                    cls += " is-correct";
                } else if (i === answers[index]) {
                    cls += " is-wrong";
                }
            }
            optionsHtml +=
                '<button type="button" class="' + cls + '" data-opt="' + i + '"' + disabledAttr + '>' +
                    '<span class="q-key">' + letters[i] + '</span>' +
                    '<span>' + q.options[i] + '</span>' +
                '</button>';
        }

        var feedbackHtml = "";
        if (answers[index] !== null) {
            var isRight = answers[index] === q.answerIndex;
            var heading = isRight ? "Correct" : (answers[index] === -1 ? "Time Expired" : "Incorrect");
            feedbackHtml =
                '<div class="q-feedback">' +
                    '<strong>' + heading + '</strong>' +
                    '<p>' + q.explanation + '</p>' +
                '</div>';
        }

        var timerChip = sessionConfig.secondsPerQ > 0
            ? '<span id="q-timer-badge" class="q-pill timer-pill">' + remaining + 's</span>'
            : '';

        mountEl.innerHTML =
            '<div class="q-top-meta">' +
                '<span class="q-pill">' + q.domain + ' / ' + q.module + '</span>' +
                '<div class="q-meta-right">' +
                    timerChip +
                    '<span class="q-pill score-pill">Score: ' + currentScore() + '</span>' +
                '</div>' +
            '</div>' +
            '<div class="q-progress-track"><div class="q-progress-bar" style="width:' + pct + '%"></div></div>' +
            '<div class="q-step-label">' + sessionConfig.name + ' • Question ' + (index + 1) + ' of ' + qs.length + '</div>' +
            '<h2 class="q-prompt">' + q.question + '</h2>' +
            '<div class="q-options-stack">' + optionsHtml + '</div>' +
            feedbackHtml +
            '<div class="q-footer-nav">' +
                '<button type="button" id="q-prev-btn" class="q-btn-sec"' + (index === 0 ? ' disabled' : '') + '>Previous</button>' +
                '<button type="button" id="q-next-btn" class="q-btn-pri"' + (answers[index] === null ? ' disabled' : '') + '>' +
                    (index === qs.length - 1 ? 'View Results' : 'Next Question') +
                '</button>' +
            '</div>';

        var optButtons = mountEl.querySelectorAll(".q-opt");
        for (var b = 0; b < optButtons.length; b++) {
            optButtons[b].onclick = function () {
                if (answers[index] !== null) {
                    return;
                }
                stopTimer();
                answers[index] = parseInt(this.getAttribute("data-opt"), 10);
                draw();
            };
        }

        var prevBtn = targetDoc.getElementById("q-prev-btn");
        if (prevBtn) {
            prevBtn.onclick = function () {
                if (index > 0) {
                    index--;
                    draw();
                }
            };
        }

        var nextBtn = targetDoc.getElementById("q-next-btn");
        if (nextBtn) {
            nextBtn.onclick = function () {
                index++;
                draw();
            };
        }

        if (answers[index] === null) {
            startQuestionTimer();
        }
    }

    function drawSummary() {
        var qs = sessionConfig.questions;
        var pts = currentScore();
        var pct = qs.length > 0 ? Math.round((pts / qs.length) * 100) : 0;

        var rowsHtml = "";
        for (var i = 0; i < qs.length; i++) {
            var item = qs[i];
            var ok = answers[i] === item.answerIndex;
            rowsHtml +=
                '<div class="sum-row">' +
                    '<div class="sum-q">' + (i + 1) + '. ' + item.question + '</div>' +
                    '<div class="sum-a ' + (ok ? 'ok' : 'err') + '">' +
                        (ok ? 'Correct' : 'Incorrect') + ' • Answer: ' + item.options[item.answerIndex] +
                    '</div>' +
                '</div>';
        }

        mountEl.innerHTML =
            '<div class="sum-box">' +
                '<span class="q-pill score-pill">COMPLETED</span>' +
                '<h2 class="sum-title">Result for ' + sessionConfig.name + '</h2>' +
                '<div class="sum-score">' + pts + ' / ' + qs.length + ' <span>(' + pct + '%)</span></div>' +
                '<div class="sum-list">' + rowsHtml + '</div>' +
                '<div class="sum-actions">' +
                    '<button type="button" id="q-restart-btn" class="q-btn-pri">Restart Quiz</button>' +
                    '<button type="button" id="q-exit-btn" class="q-btn-sec">Close Window</button>' +
                '</div>' +
            '</div>';

        targetDoc.getElementById("q-restart-btn").onclick = function () {
            index = 0;
            for (var i = 0; i < answers.length; i++) {
                answers[i] = null;
            }
            draw();
        };

        targetDoc.getElementById("q-exit-btn").onclick = function () {
            stopTimer();
            if (onCloseCallback) {
                onCloseCallback();
            }
        };
    }

    draw();
}

function getRunnerStyles() {
    return (
        '*{box-sizing:border-box;margin:0;padding:0;font-family:"Inter","Segoe UI",system-ui,sans-serif;}' +
        'body{background:#0b0f17;color:#f3f6fc;min-height:100vh;padding:24px 16px;}' +
        '.q-card{max-width:740px;margin:0 auto;background:#141b2b;border:1px solid rgba(230,190,138,.22);border-radius:20px;padding:26px;box-shadow:0 24px 60px rgba(0,0,0,.5);}' +
        '.q-top-meta{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px;}' +
        '.q-meta-right{display:flex;gap:8px;}' +
        '.q-pill{font-size:.75rem;font-weight:700;padding:4px 11px;border-radius:999px;background:rgba(255,255,255,.07);color:#9aa6be;}' +
        '.score-pill{background:rgba(230,190,138,.16);color:#e6be8a;}' +
        '.timer-pill{background:rgba(78,168,222,.18);color:#4ea8de;}' +
        '.q-progress-track{height:7px;background:#0b0f17;border-radius:999px;overflow:hidden;margin-bottom:18px;}' +
        '.q-progress-bar{height:100%;background:linear-gradient(90deg,#4ea8de,#e6be8a);transition:width .25s ease;}' +
        '.q-step-label{font-size:.76rem;color:#9aa6be;font-weight:600;margin-bottom:6px;}' +
        '.q-prompt{font-size:1.25rem;line-height:1.4;margin-bottom:18px;color:#f3f6fc;}' +
        '.q-options-stack{display:flex;flex-direction:column;gap:10px;}' +
        '.q-opt{width:100%;text-align:left;padding:13px 15px;border-radius:12px;border:1px solid rgba(255,255,255,.11);background:#1b2438;color:#f3f6fc;font-size:.92rem;font-weight:500;display:flex;align-items:center;gap:12px;cursor:pointer;transition:border-color .18s ease,background .18s ease;}' +
        '.q-opt:hover:not(:disabled){border-color:#e6be8a;background:#232f49;}' +
        '.q-opt:disabled{cursor:default;}' +
        '.q-key{width:26px;height:26px;border-radius:8px;background:#0b0f17;color:#e6be8a;font-size:.78rem;font-weight:800;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;}' +
        '.q-opt.is-correct{border-color:#38d399;background:rgba(56,211,153,.14);}' +
        '.q-opt.is-wrong{border-color:#f87171;background:rgba(248,113,113,.14);}' +
        '.q-feedback{margin-top:16px;padding:13px 15px;border-radius:12px;background:#0b0f17;border-left:4px solid #4ea8de;font-size:.86rem;}' +
        '.q-feedback strong{display:block;color:#e6be8a;margin-bottom:3px;}' +
        '.q-feedback p{color:#9aa6be;}' +
        '.q-footer-nav{display:flex;justify-content:space-between;gap:12px;margin-top:22px;}' +
        '.q-btn-pri{background:linear-gradient(135deg,#e6be8a,#c49558);color:#0b0f17;border:none;border-radius:10px;padding:10px 18px;font-weight:800;font-size:.88rem;cursor:pointer;}' +
        '.q-btn-pri:disabled{opacity:.4;cursor:not-allowed;}' +
        '.q-btn-sec{background:#1b2438;color:#f3f6fc;border:1px solid rgba(255,255,255,.14);border-radius:10px;padding:10px 18px;font-weight:600;font-size:.88rem;cursor:pointer;}' +
        '.q-btn-sec:disabled{opacity:.4;cursor:not-allowed;}' +
        '.sum-box{text-align:center;}' +
        '.sum-title{margin-top:10px;font-size:1.4rem;}' +
        '.sum-score{font-size:2.2rem;font-weight:800;color:#e6be8a;margin:12px 0 18px;}' +
        '.sum-score span{font-size:1.1rem;color:#4ea8de;}' +
        '.sum-list{text-align:left;display:flex;flex-direction:column;gap:8px;max-height:280px;overflow-y:auto;margin-bottom:20px;}' +
        '.sum-row{background:#0b0f17;border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:10px 12px;font-size:.84rem;}' +
        '.sum-a.ok{color:#38d399;margin-top:3px;font-weight:600;}' +
        '.sum-a.err{color:#f87171;margin-top:3px;font-weight:600;}' +
        '.sum-actions{display:flex;gap:12px;justify-content:center;}'
    );
}

function buildSessionConfig() {
    var nameInput = document.getElementById("candidate-name").value.trim();
    var secVal = parseInt(document.getElementById("timer-select").value, 10);
    return {
        name: nameInput || "Participant",
        secondsPerQ: isNaN(secVal) ? 0 : secVal,
        questions: getSelectedQuestions()
    };
}

// Primary Action: Open & Start Quiz in a New Browser Window (Self-Contained Script + Timer)
function startQuizInNewWindow() {
    var cfg = buildSessionConfig();
    var statusEl = document.getElementById("status-banner");

    if (cfg.questions.length === 0) {
        statusEl.innerText = "No questions in this selection.";
        return;
    }

    var quizWin = window.open("", "MeridianQuizWindow", "width=820,height=700,resizable=yes,scrollbars=yes");
    if (!quizWin) {
        statusEl.innerText = "Pop-up blocked—opening in docked window view below.";
        openDockedWindow();
        return;
    }

    var safePayload = JSON.stringify(cfg).replace(/</g, "\\u003c");
    var closingScriptTag = "</" + "script>";

    var popupScript =
        "var cfg=" + safePayload + ";" +
        "var idx=0;var ans=[];var timerId=null;var rem=cfg.secondsPerQ;" +
        "for(var i=0;i<cfg.questions.length;i++){ans.push(null);}" +
        "function scoreCount(){var s=0;for(var i=0;i<ans.length;i++){if(ans[i]===cfg.questions[i].answerIndex)s++;}return s;}" +
        "function clearClk(){if(timerId!==null){clearInterval(timerId);timerId=null;}}" +
        "function startClk(){clearClk();if(cfg.secondsPerQ<=0)return;rem=cfg.secondsPerQ;" +
        "timerId=setInterval(function(){rem--;var el=document.getElementById('clk');if(el)el.innerText=rem+'s';" +
        "if(rem<=0){clearClk();if(ans[idx]===null){ans[idx]=-1;renderQ();}}},1000);}" +
        "function renderQ(){" +
        "if(idx>=cfg.questions.length){clearClk();renderSum();return;}" +
        "var q=cfg.questions[idx];var n=cfg.questions.length;var pct=Math.round(((idx+1)/n)*100);" +
        "var letters=['A','B','C','D'];var opts='';" +
        "for(var i=0;i<q.options.length;i++){" +
        "var cls='q-opt';var dis='';" +
        "if(ans[idx]!==null){dis=' disabled';if(i===q.answerIndex)cls+=' is-correct';else if(i===ans[idx])cls+=' is-wrong';}" +
        "opts+='<button type=\"button\" class=\"'+cls+'\" data-i=\"'+i+'\"'+dis+'><span class=\"q-key\">'+letters[i]+'</span><span>'+q.options[i]+'</span></button>';" +
        "}" +
        "var fb='';" +
        "if(ans[idx]!==null){" +
        "var lbl=ans[idx]===q.answerIndex?'Correct':(ans[idx]===-1?'Time Expired':'Incorrect');" +
        "fb='<div class=\"q-feedback\"><strong>'+lbl+'</strong><p>'+q.explanation+'</p></div>';" +
        "}" +
        "var clkChip=cfg.secondsPerQ>0?'<span id=\"clk\" class=\"q-pill timer-pill\">'+rem+'s</span>':'';" +
        "document.getElementById('win-stage').innerHTML=" +
        "'<div class=\"q-top-meta\"><span class=\"q-pill\">'+q.domain+' / '+q.module+'</span><div class=\"q-meta-right\">'+clkChip+'<span class=\"q-pill score-pill\">Score: '+scoreCount()+'</span></div></div>'+" +
        "'<div class=\"q-progress-track\"><div class=\"q-progress-bar\" style=\"width:'+pct+'%\"></div></div>'+" +
        "'<div class=\"q-step-label\">'+cfg.name+' • Question '+(idx+1)+' of '+n+'</div>'+" +
        "'<h2 class=\"q-prompt\">'+q.question+'</h2>'+" +
        "'<div class=\"q-options-stack\">'+opts+'</div>'+fb+" +
        "'<div class=\"q-footer-nav\">'+" +
        "'<button type=\"button\" id=\"prevBtn\" class=\"q-btn-sec\"'+(idx===0?' disabled':'')+'>Previous</button>'+" +
        "'<button type=\"button\" id=\"nextBtn\" class=\"q-btn-pri\"'+(ans[idx]===null?' disabled':'')+'>'+(idx===n-1?'View Results':'Next Question')+'</button>'+" +
        "'</div>';" +
        "var btns=document.querySelectorAll('.q-opt');" +
        "for(var k=0;k<btns.length;k++){btns[k].onclick=function(){if(ans[idx]!==null)return;clearClk();ans[idx]=parseInt(this.getAttribute('data-i'),10);renderQ();};}" +
        "document.getElementById('prevBtn').onclick=function(){if(idx>0){idx--;renderQ();}};" +
        "document.getElementById('nextBtn').onclick=function(){idx++;renderQ();};" +
        "if(ans[idx]===null)startClk();" +
        "}" +
        "function renderSum(){" +
        "var pts=scoreCount();var n=cfg.questions.length;var pct=n?Math.round((pts/n)*100):0;var rows='';" +
        "for(var i=0;i<n;i++){var it=cfg.questions[i];var ok=ans[i]===it.answerIndex;" +
        "rows+='<div class=\"sum-row\"><div class=\"sum-q\">'+(i+1)+'. '+it.question+'</div><div class=\"sum-a '+(ok?'ok':'err')+'\">'+(ok?'Correct':'Incorrect')+' • Answer: '+it.options[it.answerIndex]+'</div></div>';}" +
        "document.getElementById('win-stage').innerHTML=" +
        "'<div class=\"sum-box\"><span class=\"q-pill score-pill\">COMPLETED</span><h2 class=\"sum-title\">Result for '+cfg.name+'</h2>'+" +
        "'<div class=\"sum-score\">'+pts+' / '+n+' <span>('+pct+'%)</span></div><div class=\"sum-list\">'+rows+'</div>'+" +
        "'<div class=\"sum-actions\"><button type=\"button\" id=\"reBtn\" class=\"q-btn-pri\">Restart Quiz</button><button type=\"button\" id=\"exBtn\" class=\"q-btn-sec\">Close Window</button></div></div>';" +
        "document.getElementById('reBtn').onclick=function(){idx=0;for(var i=0;i<ans.length;i++){ans[i]=null;}renderQ();};" +
        "document.getElementById('exBtn').onclick=function(){clearClk();window.close();};" +
        "}" +
        "renderQ();";

    quizWin.document.open();
    quizWin.document.write(
        "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\">" +
        "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">" +
        "<title>Meridian Quiz — " + cfg.name + "</title>" +
        "<style>" + getRunnerStyles() + "</style></head><body>" +
        "<div id=\"win-stage\" class=\"q-card\"></div>" +
        "<script>" + popupScript + closingScriptTag +
        "</body></html>"
    );
    quizWin.document.close();
    quizWin.focus();
    statusEl.innerText = "Quiz started in a new window (" + cfg.questions.length + " questions).";
}

// Secondary Action: Docked Window Container on Page
function openDockedWindow() {
    var cfg = buildSessionConfig();
    var statusEl = document.getElementById("status-banner");
    if (cfg.questions.length === 0) {
        statusEl.innerText = "No questions in this selection.";
        return;
    }

    var section = document.getElementById("docked-window-section");
    var stage = document.getElementById("docked-quiz-stage");

    section.classList.remove("hidden");
    stage.innerHTML =
        '<style>' + getRunnerStyles() + '</style>' +
        '<div id="docked-card" class="q-card"></div>';

    var dockedCard = document.getElementById("docked-card");
    mountQuizSession(document, dockedCard, cfg, function () {
        closeDockedWindow();
    });
    section.scrollIntoView({ behavior: "smooth" });
    statusEl.innerText = "Quiz active in docked window view.";
}

function closeDockedWindow() {
    document.getElementById("docked-quiz-stage").innerHTML = "";
    document.getElementById("docked-window-section").classList.add("hidden");
}

// Initialize
initDomains();