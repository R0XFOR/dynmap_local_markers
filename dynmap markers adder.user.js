// ==UserScript==
// @name         Minecraft Dynmap Markers Manager
// @namespace    http://tampermonkey.net/
// @version      2026-01-06
// @description  Adding markers on minecraft dynmap
// @author       R0XFOR, Crocofurby
// @match        https://tfc.su:8155/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=tfc.su
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const icons = {
        campfire: L.icon({
            iconUrl: "https://minecraft.wiki/images/Invicon_Campfire.png",
            iconSize: [32, 32],
            // iconAnchor: [22, 94],
            // popupAnchor: [-3, -76]
        }),

        каолинит: L.icon({
            iconUrl: "https://ru.minecraft.wiki/images/%D0%9A%D0%B0%D0%BE%D0%BB%D0%B8%D0%BD%D0%B8%D1%82_%28TerraFirmaCraft%29.png",
            iconSize: [24, 24],
        }),

        cu_p: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Poor%20Native%20Copper%20Ore.png",
            iconSize: [24, 24],
        }),

        cu_n: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Native%20Copper%20Ore.png",
            iconSize: [24, 24],
        }),

        cu_r: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Rich%20Native%20Copper%20Ore.png",
            iconSize: [24, 24],
        }),

        sn_p: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Poor%20Cassiterite%20Ore.png",
            iconSize: [24, 24],
        }),

        sn_n: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Cassiterite%20Ore.png",
            iconSize: [24, 24],
        }),

        sn_r: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Rich%20Cassiterite%20Ore.png",
            iconSize: [24, 24],
        }),

        zn_p: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Poor%20Sphalerite%20Ore.png",
            iconSize: [24, 24],
        }),

        zn_n: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Sphalerite%20Ore.png",
            iconSize: [24, 24],
        }),

        zn_r: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Rich%20Sphalerite%20Ore.png",
            iconSize: [24, 24],
        }),

        bi_p: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Poor%20Bismuthinite%20Ore.png",
            iconSize: [24, 24],
        }),

        bi_n: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Bismuthinite%20Ore.png",
            iconSize: [24, 24],
        }),

        bi_r: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Rich%20Bismuthinite%20Ore.png",
            iconSize: [24, 24],
        }),

        fe_p: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Poor%20Hematite%20Ore.png",
            iconSize: [24, 24],
        }),

        fe_n: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Hematite%20Ore.png",
            iconSize: [24, 24],
        }),

        fe_r: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Rich%20Hematite%20Ore.png",
            iconSize: [24, 24],
        }),

        уголь: L.icon({
            iconUrl: "https://ru.minecraft.wiki/images/%D0%A3%D0%B3%D0%BE%D0%BB%D1%8C_JE4_BE3.png",
            iconSize: [24, 24],
        }),

        сера: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Sulfur%20Ore.png",
            iconSize: [24, 24],
        }),

        селитра: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Saltpeter%20Ore.png",
            iconSize: [24, 24],
        }),

        гипс: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Gypsum%20Ore.png",
            iconSize: [24, 24],
        }),

        киноварь: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Cinnabar%20Ore.png",
            iconSize: [24, 24],
        }),

        лазурит: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Lapis%20Lazuli%20Ore.png",
            iconSize: [24, 24],
        }),

        pt_p: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Poor%20Native%20Platinum%20Ore.png",
            iconSize: [24, 24],
        }),

        pt_n: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Native%20Platinum%20Ore.png",
            iconSize: [24, 24],
        }),

        pt_r: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Rich%20Native%20Platinum%20Ore.png",
            iconSize: [24, 24],
        }),

        au_p: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Poor%20Native%20Gold%20Ore.png",
            iconSize: [24, 24],
        }),

        au_n: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Native%20Gold%20Ore.png",
            iconSize: [24, 24],
        }),

        au_r: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Rich%20Native%20Gold%20Ore.png",
            iconSize: [24, 24],
        }),

        ag_p: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Poor%20Native%20Silver%20Ore.png",
            iconSize: [24, 24],
        }),

        ag_n: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Native%20Silver%20Ore.png",
            iconSize: [24, 24],
        }),

        ag_r: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Rich%20Native%20Silver%20Ore.png",
            iconSize: [24, 24],
        }),

        pb_p: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Poor%20Galena%20Ore.png",
            iconSize: [24, 24],
        }),

        pb_n: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Galena%20Ore.png",
            iconSize: [24, 24],
        }),

        pb_r: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Rich%20Galena%20Ore.png",
            iconSize: [24, 24],
        }),

        ni_p: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Poor%20Garnierite%20Ore.png",
            iconSize: [24, 24],
        }),

        ni_n: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Garnierite%20Ore.png",
            iconSize: [24, 24],
        }),

        ni_r: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Rich%20Garnierite%20Ore.png",
            iconSize: [24, 24],
        }),

        cu_d: L.icon({
            iconUrl: "https://raw.githubusercontent.com/R0XFOR/dynmap_local_markers/refs/heads/main/assets/ores/Cu_dunno.png",
            iconSize: [24, 24],
        }),

        sn_d: L.icon({
            iconUrl: "https://raw.githubusercontent.com/R0XFOR/dynmap_local_markers/refs/heads/main/assets/ores/Sn_dunno.png",
            iconSize: [24, 24],
        }),

        zn_d: L.icon({
            iconUrl: "https://raw.githubusercontent.com/R0XFOR/dynmap_local_markers/refs/heads/main/assets/ores/Zn_dunno.png",
            iconSize: [24, 24],
        }),

        bi_d: L.icon({
            iconUrl: "https://raw.githubusercontent.com/R0XFOR/dynmap_local_markers/refs/heads/main/assets/ores/Bs_dunno.png",
            iconSize: [24, 24],
        }),

        fe_d: L.icon({
            iconUrl: "https://raw.githubusercontent.com/R0XFOR/dynmap_local_markers/refs/heads/main/assets/ores/Fe_dunno.png",
            iconSize: [24, 24],
        }),

        графит: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/ore/Graphite%20Ore.png",
            iconSize: [24, 24],
        }),

        pt_d: L.icon({
            iconUrl: "https://raw.githubusercontent.com/R0XFOR/dynmap_local_markers/refs/heads/main/assets/ores/Pt_dunno.png",
            iconSize: [24, 24],
        }),

        au_d: L.icon({
            iconUrl: "https://raw.githubusercontent.com/R0XFOR/dynmap_local_markers/refs/heads/main/assets/ores/Au_dunno.png",
            iconSize: [24, 24],
        }),

        ag_d: L.icon({
            iconUrl: "https://raw.githubusercontent.com/R0XFOR/dynmap_local_markers/refs/heads/main/assets/ores/Ag_dunno.png",
            iconSize: [24, 24],
        }),

        pb_d: L.icon({
            iconUrl: "https://raw.githubusercontent.com/R0XFOR/dynmap_local_markers/refs/heads/main/assets/ores/Pb_dunno.png",
            iconSize: [24, 24],
        }),

        ni_d: L.icon({
            iconUrl: "https://raw.githubusercontent.com/R0XFOR/dynmap_local_markers/refs/heads/main/assets/ores/Ni_dunno.png",
            iconSize: [24, 24],
        }),

        ore: L.icon({
            iconUrl: "https://raw.githubusercontent.com/R0XFOR/dynmap_local_markers/refs/heads/main/assets/ores/ore_dunno.png",
            iconSize: [24, 24],
        }),

        other: L.icon({
            iconUrl: "https://raw.githubusercontent.com/R0XFOR/dynmap_local_markers/refs/heads/main/assets/ores/other.png",
            iconSize: [24, 24],
        }),

        кварц: L.icon({
            iconUrl: "https://static.wikia.nocookie.net/minecraft_gamepedia/images/6/64/Nether_Quartz_JE2_BE2.png",
            iconSize: [24, 24],
        }),

        вишня: L.icon({
            iconUrl: "https://raw.githubusercontent.com/Deadrik/TFCraft/refs/heads/master/src/Resources/assets/terrafirmacraft/textures/items/wood/fruit%20trees/Cherry%20Sapling.png",
            iconSize: [24, 24],
        }),
    }

    // массив меток
    const markers = [
        {x:200, y:144, z:100, label:"Дом", icon:"campfire"},
        // {x:, y:, z:, label:"", icon:""},
    ];

    function addMarkers() {
        if (typeof dynmap !== "undefined" && dynmap.map) {
            markers.forEach(m => {
                if (!icons[m.icon]) {
                    console.warn(`Иконка "${m.icon}" не найдена, метка "${m.label}" пропущена`);
                    return;
                }

                var pos = dynmap.getProjection().fromLocationToLatLng({x:m.x, y:m.y, z:m.z});
                L.marker(pos, {icon: icons[m.icon]})
                    .addTo(dynmap.map)
                    .bindPopup(`${m.label} [${m.x}, ${m.y}, ${m.z}]`);
            });
        } else {
            setTimeout(addMarkers, 1000);
        }
    }

    addMarkers();
})();
