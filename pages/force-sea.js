(function () {
    var q = self[Object.keys(self).filter(function (k) {
        return k.indexOf("webpackChunk") === 0;
    }).pop()];
    var push = q.push;
    q.push = function (chunk) {
        var mods = chunk[1];
        Object.keys(mods).forEach(function (id) {
            var factory = mods[id];
            if (factory.toString().indexOf("IS_SEA:function") === -1) return;
            mods[id] = function (module, exports, require) {
                var req = Object.assign(function (i) { return require(i); }, require);
                req.d = function (target, defs) {
                    if (defs.IS_SEA) defs.IS_SEA = function () { return true; };
                    require.d(target, defs);
                };
                return factory.call(this, module, exports, req);
            };
        });
        return push.apply(this, arguments);
    };
})();