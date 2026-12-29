(function (global) {
    'use strict';

    var SECRET = 'BLACKLABEL-WIN-2026-7F3K9Q';
    var PRIZES = {
        D15: '₪15 הנחה',
        SLOT5: '5 כרטיסים לסלוטים',
        HALF: 'חצי אצבע (5 גרם)',
        KIT: 'ערכת עישון',
        D50: '₪50 הנחה',
        MED5: '5 שקיות רפואי — ג׳קפוט'
    };
    var ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

    function pad2(n) { return String(n).padStart(2, '0'); }

    function fnv1a(str) {
        var h = 0x811c9dc5;
        for (var i = 0; i < str.length; i++) {
            h ^= str.charCodeAt(i);
            h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
        }
        return h >>> 0;
    }

    function sig(payload) {
        var a = fnv1a(payload + '|' + SECRET).toString(36).toUpperCase();
        var b = fnv1a(SECRET + '|' + payload).toString(36).toUpperCase();
        return (a + b).replace(/[^A-Z0-9]/g, '').padEnd(6, '0').slice(0, 6);
    }

    function randChars(n) {
        var s = '';
        if (global.crypto && global.crypto.getRandomValues) {
            var arr = new Uint8Array(n);
            global.crypto.getRandomValues(arr);
            for (var i = 0; i < n; i++) s += ALPHABET[arr[i] % ALPHABET.length];
        } else {
            for (var j = 0; j < n; j++) s += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
        }
        return s;
    }

    function make(prizeCode) {
        if (!PRIZES[prizeCode]) return '';
        var d = new Date();
        var date = String(d.getFullYear()).slice(-2) + pad2(d.getMonth() + 1) + pad2(d.getDate());
        var payload = 'BLW-' + prizeCode + '-' + date + '-' + randChars(6);
        return payload + '-' + sig(payload);
    }

    function verify(input) {
        var s = String(input || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
        var m = s.match(/^BLW(D15|SLOT5|HALF|KIT|D50|MED5)(\d{6})([A-Z0-9]{6})([A-Z0-9]{6})$/);
        if (!m) return { ok: false, reason: 'format' };
        var payload = 'BLW-' + m[1] + '-' + m[2] + '-' + m[3];
        if (sig(payload) !== m[4]) return { ok: false, reason: 'signature' };
        var date = '20' + m[2].slice(0, 2) + '-' + m[2].slice(2, 4) + '-' + m[2].slice(4, 6);
        return {
            ok: true,
            prizeCode: m[1],
            prize: PRIZES[m[1]],
            date: date,
            code: payload + '-' + m[4]
        };
    }

    global.BLWin = { make: make, verify: verify, prizes: PRIZES };
})(window);
