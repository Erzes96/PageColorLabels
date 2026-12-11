/**
 * @name         PageColorLabels
 * @description  Toggles InDesign's native page color labels via keyboard shortcuts.
 * @version      1.0.0
 * @author       Erzes96
 * @authorURI    https://github.com/Erzes96/PageColorLabels
 * @license      GNU General Public License v3.0 (GPL-3.0)
 * @copyright    © 2026 Erzes96
 * @homepage     https://github.com/Erzes96/PageColorLabels
 * @requires     Adobe InDesign 2022 (17.0) or later, macOS / Windows
 * @install      Place in Scripts/Startup Scripts/ and restart InDesign
 * @changelog    See README.md
 */

#targetengine "PageColorLabels"

var PCL = {
    VERSION: "1.0.0",
    MENU_TITLE: "PageColorLabel",

    // ---- Settings -------------------------------------------------------
    COLORS: [
        { key: 1, name: "Rot",     ui: UIColors.RED },
        { key: 2, name: "Gelb",  ui: UIColors.ORANGE },
        { key: 3, name: "Grün",  ui: UIColors.YELLOW },
        { key: 4, name: "Orange",   ui: UIColors.GREEN },
        { key: 5, name: "Blau",    ui: UIColors.BLUE },
        { key: 6, name: "Violett",  ui: UIColors.VIOLET },
        { key: 7, name: "Magenta", ui: UIColors.MAGENTA },
        { key: 8, name: "Grau",    ui: UIColors.GRAY },
        { key: 9, name: "Schwarz",   ui: UIColors.BLACK }
    ],
    // What "off" means: PageColorOptions.NOTHING or PageColorOptions.USE_MASTER_COLOR
    CLEAR: PageColorOptions.NOTHING,
    // --------------------------------------------------------------------

    actionCache: {},
    warned: false
};


// ---------- Menu installation ----------------------------------------------

PCL.install = function () {
    var layoutMenu = app.menus.item("$ID/Main").submenus.item("$ID/&Layout");

    var sub = layoutMenu.submenus.item(PCL.MENU_TITLE);
    if (sub.isValid) sub.remove();
    sub = layoutMenu.submenus.add(PCL.MENU_TITLE, LocationOptions.AT_END);

    var entries = [{ key: 0, name: "Keine Farbe", ui: PCL.CLEAR }].concat(PCL.COLORS);
    for (var i = 0; i < entries.length; i++) {
        var title = "Farbetikett-" + entries[i].key + "_" + entries[i].name;

        var old = app.scriptMenuActions.itemByName(title);
        while (old.isValid) { old.remove(); old = app.scriptMenuActions.itemByName(title); }

        var action = app.scriptMenuActions.add(title);
        action.addEventListener("onInvoke", PCL.makeHandler(entries[i]));
        sub.menuItems.add(action);
    }
};

PCL.makeHandler = function (entry) {
    return function () {
        if (app.documents.length === 0) return;
        app.doScript(function () { PCL.apply(entry); },
            ScriptLanguage.JAVASCRIPT, undefined, UndoModes.ENTIRE_SCRIPT, "PageColorLabel");
    };
};


// ---------- Core -----------------------------------------------------------

PCL.apply = function (entry) {
    var doc = app.activeDocument;
    var pages = PCL.panelSelectedPages(doc);
    if (!pages) pages = PCL.layoutPages();
    if (!pages.length) return;

    var target = entry.ui;
    var allHaveIt = (entry.key !== 0);
    for (var i = 0; i < pages.length && allHaveIt; i++) {
        if (String(pages[i].pageColor) !== String(target)) allHaveIt = false;
    }
    var value = allHaveIt ? PCL.CLEAR : target;
    for (i = 0; i < pages.length; i++) pages[i].pageColor = value;
};

/*
    Scripts can't read the Pages panel selection directly, so this uses the panel's
    own Color Label commands to find it: apply Red, then Green, and see which pages
    changed. Those pages are the selected ones. Their original colours are then put back.
*/

PCL.panelSelectedPages = function (doc) {
    var red = PCL.findLabelAction("Red"), green = PCL.findLabelAction("Green");
    if (!red || !green) {
        if (!PCL.warned) {
            PCL.warned = true;
           alert("PageColorLabels " + PCL.VERSION + ": Farbetikett-Befehle nicht gefunden.");
        }
        return null;
    }
    if (!red.enabled || !green.enabled) return null;

    var all = PCL.allPages(doc);
    var original = [], before = [];
    for (var i = 0; i < all.length; i++) {
        original.push(all[i].pageColor);
        before.push(String(original[i]));
    }
    try { red.invoke(); } catch (e) { return null; }
    var afterRed = PCL.readColors(all);
    try { green.invoke(); } catch (e) {}
    var afterGreen = PCL.readColors(all);

    var selected = [];
    for (i = 0; i < all.length; i++) {
        if (afterRed[i] !== afterGreen[i]) selected.push(all[i]);
        if (afterGreen[i] !== before[i]) all[i].pageColor = original[i];   // restore
    }
    return selected.length ? selected : null;
};

// Colours as strings, so enums and custom RGB arrays compare reliably
PCL.readColors = function (pages) {
    var out = [];
    for (var i = 0; i < pages.length; i++) out.push(String(pages[i].pageColor));
    return out;
};

PCL.allPages = function (doc) {
    var list = doc.pages.everyItem().getElements();
    var masters = doc.masterSpreads.everyItem().getElements();
    for (var i = 0; i < masters.length; i++) {
        list = list.concat(masters[i].pages.everyItem().getElements());
    }
    return list;
};


PCL.findLabelAction = function (englishName) {
    if (PCL.actionCache[englishName]) {
        var cached = app.menuActions.itemByID(PCL.actionCache[englishName]);
        if (cached.isValid) return cached;
    }
    var localName = app.translateKeyString("$ID/" + englishName);
    var localPages = app.translateKeyString("$ID/Pages");
    var acts = app.menuActions.everyItem();
    var names = acts.name, areas = acts.area, ids = acts.id;

    for (var i = 0; i < names.length; i++) {
        var n = String(names[i]).replace(/&/g, "");
        if (n !== englishName && n !== localName) continue;
        var a = String(areas[i]);
        if (a.indexOf(localPages) !== -1 || /pages/i.test(a)) {
            PCL.actionCache[englishName] = ids[i];
            return app.menuActions.itemByID(ids[i]);
        }
    }
    return null;
};

// Fallback: pages under selected objects/text, otherwise the visible spread
PCL.layoutPages = function () {
    var result = [], seen = {};
    var sel = app.selection;
    for (var i = 0; i < sel.length; i++) {
        var p = null;
        try {
            if (sel[i].hasOwnProperty("parentTextFrames") && sel[i].parentTextFrames.length) {
                p = sel[i].parentTextFrames[0].parentPage;
            } else if (sel[i].hasOwnProperty("parentPage")) {
                p = sel[i].parentPage;
            }
        } catch (e) {}
        if (p && p.isValid && !seen[p.id]) { seen[p.id] = true; result.push(p); }
    }
    if (!result.length) {
        try { result = app.activeWindow.activeSpread.pages.everyItem().getElements(); } catch (e) {}
    }
    return result;
};


PCL.install();
