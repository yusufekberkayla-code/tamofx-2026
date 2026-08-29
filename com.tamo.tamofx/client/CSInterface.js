function CSInterface() {}
CSInterface.prototype.evalScript = function(script, callback) {
    if (window.__adobe_cep__) {
        window.__adobe_cep__.evalScript(script, callback);
    } else {
        if (callback) callback("Hata: CEP ortamı bulunamadı.");
    }
};
CSInterface.prototype.getHostEnvironment = function() {
    if (window.__adobe_cep__) {
        var envStr = window.__adobe_cep__.getHostEnvironment();
        return JSON.parse(envStr);
    }
    return { appName: "PPRO" };
};
CSInterface.prototype.getSystemPath = function(pathType) {
    var path = "";
    if (window.__adobe_cep__) {
        path = window.__adobe_cep__.getSystemPath(pathType);
    }
    return path;
};
var SystemPath = { USER_DATA: "userData", EXTENSION: "extension" };