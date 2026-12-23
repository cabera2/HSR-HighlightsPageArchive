(function () {
    var q = self[Object.keys(self).filter(function (k) {
        return k.indexOf("webpackChunk") === 0;
    }).pop()];
    var push = q.push;
    q.push = function (chunk) {
        var mods = chunk[1];
        Object.keys(mods).forEach(function (id) {
            var factory = mods[id];
            if (factory.toString().indexOf("IS_SEA") === -1) return;
            mods[id] = function (module, exports, require) {
                factory.apply(this, arguments);
                var ex = module.exports;
                if (!ex || typeof ex !== "object" || !("IS_SEA" in ex)) return;
                var desc = Object.getOwnPropertyDescriptors(ex);
                desc.IS_SEA = {enumerable: true, get: function () { return true; }};
                module.exports = Object.create(Object.getPrototypeOf(ex), desc);
                console.log("[force-sea] patched module", id);
            };
        });
        return push.apply(this, arguments);
    };
})();