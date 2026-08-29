var csInterface = (typeof CSInterface !== "undefined") ? new CSInterface() : null;
var activeAudio = null;

window.onload = function() {
    if (csInterface) {
        var host = csInterface.getHostEnvironment().appName;
        var badge = document.getElementById('hostBadge');
        if (badge) {
            badge.innerHTML = '<span class="pulse-dot"></span> ' + (host === 'PPRO' ? 'Premiere' : 'After Effects');
        }
    }
};

function switchTab(tabId) {
    var tabs = document.querySelectorAll('.tab-item');
    var panes = document.querySelectorAll('.tab-pane');
    
    for (var i = 0; i < tabs.length; i++) tabs[i].classList.remove('active');
    for (var j = 0; j < panes.length; j++) panes[j].classList.remove('active');

    if (window.event && window.event.currentTarget) {
        window.event.currentTarget.classList.add('active');
    }
    var targetPane = document.getElementById(tabId);
    if (targetPane) targetPane.classList.add('active');
}

function updateStatus(msg) {
    var statusEl = document.getElementById('statusMessage');
    if (statusEl) {
        statusEl.innerHTML = '<i class="fa-solid fa-circle-check"></i> ' + msg;
    }
}

function previewSfx(fileName) {
    if (activeAudio) {
        activeAudio.pause();
        activeAudio.currentTime = 0;
    }
    updateStatus("Çalınıyor: " + fileName);
    activeAudio = new Audio('audio/' + encodeURIComponent(fileName));
    activeAudio.play().catch(function(e) {
        updateStatus("Bulunamadı: audio/" + fileName);
    });
}

function applyMogrt(fileName) {
    updateStatus("MOGRT ekleniyor: " + fileName);
    if (csInterface) {
        var root = csInterface.getSystemPath(SystemPath.EXTENSION);
        var path = (root + "/client/mogrts/" + fileName).replace(/\\/g, "/");
        csInterface.evalScript('importMogrtToTimeline("' + path + '")', function(res) {
            updateStatus(res || "MOGRT eklendi.");
        });
    } else {
        updateStatus("Test: " + fileName);
    }
}

function importAudioToTimeline(fileName) {
    updateStatus("SFX ekleniyor: " + fileName);
    if (csInterface) {
        var root = csInterface.getSystemPath(SystemPath.EXTENSION);
        var path = (root + "/client/audio/" + fileName).replace(/\\/g, "/");
        csInterface.evalScript('importAudioFile("' + path + '")', function(res) {
            updateStatus(res || "SFX eklendi.");
        });
    } else {
        updateStatus("Test: " + fileName);
    }
}