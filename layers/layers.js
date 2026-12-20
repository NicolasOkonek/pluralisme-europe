ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3035").setExtent([423593.277141, 1171598.400261, 7329124.449826, 5757046.199556]);
var wms_layers = [];

var format_HorsAnalyse_0 = new ol.format.GeoJSON();
var features_HorsAnalyse_0 = format_HorsAnalyse_0.readFeatures(json_HorsAnalyse_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3035'});
var jsonSource_HorsAnalyse_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HorsAnalyse_0.addFeatures(features_HorsAnalyse_0);
var lyr_HorsAnalyse_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HorsAnalyse_0, 
                style: style_HorsAnalyse_0,
                popuplayertitle: 'Hors Analyse',
                interactive: false,
                title: '<img src="styles/legend/HorsAnalyse_0.png" /> Hors Analyse'
            });
var format_volution20102025_1 = new ol.format.GeoJSON();
var features_volution20102025_1 = format_volution20102025_1.readFeatures(json_volution20102025_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3035'});
var jsonSource_volution20102025_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_volution20102025_1.addFeatures(features_volution20102025_1);
var lyr_volution20102025_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_volution20102025_1, 
                style: style_volution20102025_1,
                popuplayertitle: 'Évolution 2010–2025',
                interactive: true,
    title: 'Évolution 2010–2025<br />\
    <img src="styles/legend/volution20102025_1_0.png" /> −1 à −0,200<br />\
    <img src="styles/legend/volution20102025_1_1.png" /> −0,199 à −0,100<br />\
    <img src="styles/legend/volution20102025_1_2.png" /> −0,099 à −0,050<br />\
    <img src="styles/legend/volution20102025_1_3.png" /> −0,049 à 0<br />\
    <img src="styles/legend/volution20102025_1_4.png" /> +0,001 à +1<br />' });
var format_Indice2025_2 = new ol.format.GeoJSON();
var features_Indice2025_2 = format_Indice2025_2.readFeatures(json_Indice2025_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3035'});
var jsonSource_Indice2025_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Indice2025_2.addFeatures(features_Indice2025_2);
var lyr_Indice2025_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Indice2025_2, 
                style: style_Indice2025_2,
                popuplayertitle: 'Indice 2025',
                interactive: true,
    title: 'Indice 2025<br />\
    <img src="styles/legend/Indice2025_2_0.png" /> 0 - 0.6<br />\
    <img src="styles/legend/Indice2025_2_1.png" /> 0.6 - 0.75<br />\
    <img src="styles/legend/Indice2025_2_2.png" /> 0.75 - 0.85<br />\
    <img src="styles/legend/Indice2025_2_3.png" /> 0.85 - 0.9<br />\
    <img src="styles/legend/Indice2025_2_4.png" /> 0.9 - 0.94<br />\
    <img src="styles/legend/Indice2025_2_5.png" /> 0.94 - 1<br />' });
var format_Indice2020_3 = new ol.format.GeoJSON();
var features_Indice2020_3 = format_Indice2020_3.readFeatures(json_Indice2020_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3035'});
var jsonSource_Indice2020_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Indice2020_3.addFeatures(features_Indice2020_3);
var lyr_Indice2020_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Indice2020_3, 
                style: style_Indice2020_3,
                popuplayertitle: 'Indice 2020',
                interactive: true,
    title: 'Indice 2020<br />\
    <img src="styles/legend/Indice2020_3_0.png" /> 0 - 0.6<br />\
    <img src="styles/legend/Indice2020_3_1.png" /> 0.6 - 0.75<br />\
    <img src="styles/legend/Indice2020_3_2.png" /> 0.75 - 0.85<br />\
    <img src="styles/legend/Indice2020_3_3.png" /> 0.85 - 0.9<br />\
    <img src="styles/legend/Indice2020_3_4.png" /> 0.9 - 0.94<br />\
    <img src="styles/legend/Indice2020_3_5.png" /> 0.94 - 1<br />' });
var format_Indice2015_4 = new ol.format.GeoJSON();
var features_Indice2015_4 = format_Indice2015_4.readFeatures(json_Indice2015_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3035'});
var jsonSource_Indice2015_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Indice2015_4.addFeatures(features_Indice2015_4);
var lyr_Indice2015_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Indice2015_4, 
                style: style_Indice2015_4,
                popuplayertitle: 'Indice 2015',
                interactive: true,
    title: 'Indice 2015<br />\
    <img src="styles/legend/Indice2015_4_0.png" /> 0 - 0.6<br />\
    <img src="styles/legend/Indice2015_4_1.png" /> 0.6 - 0.75<br />\
    <img src="styles/legend/Indice2015_4_2.png" /> 0.75 - 0.85<br />\
    <img src="styles/legend/Indice2015_4_3.png" /> 0.85 - 0.9<br />\
    <img src="styles/legend/Indice2015_4_4.png" /> 0.9 - 0.94<br />\
    <img src="styles/legend/Indice2015_4_5.png" /> 0.94 - 1<br />' });
var format_Indice2010_5 = new ol.format.GeoJSON();
var features_Indice2010_5 = format_Indice2010_5.readFeatures(json_Indice2010_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3035'});
var jsonSource_Indice2010_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Indice2010_5.addFeatures(features_Indice2010_5);
var lyr_Indice2010_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Indice2010_5, 
                style: style_Indice2010_5,
                popuplayertitle: 'Indice 2010',
                interactive: true,
    title: 'Indice 2010<br />\
    <img src="styles/legend/Indice2010_5_0.png" /> 0 - 0.6<br />\
    <img src="styles/legend/Indice2010_5_1.png" /> 0.6 - 0.75<br />\
    <img src="styles/legend/Indice2010_5_2.png" /> 0.75 - 0.85<br />\
    <img src="styles/legend/Indice2010_5_3.png" /> 0.85 - 0.9<br />\
    <img src="styles/legend/Indice2010_5_4.png" /> 0.9 - 0.94<br />\
    <img src="styles/legend/Indice2010_5_5.png" /> 0.94 - 1<br />' });

lyr_HorsAnalyse_0.setVisible(true);lyr_volution20102025_1.setVisible(false);lyr_Indice2025_2.setVisible(true);lyr_Indice2020_3.setVisible(false);lyr_Indice2015_4.setVisible(false);lyr_Indice2010_5.setVisible(false);
var layersList = [lyr_HorsAnalyse_0,lyr_volution20102025_1,lyr_Indice2025_2,lyr_Indice2020_3,lyr_Indice2015_4,lyr_Indice2010_5];
lyr_HorsAnalyse_0.set('fieldAliases', {'fid': 'fid', 'nom': 'nom', });
lyr_volution20102025_1.set('fieldAliases', {'fid': 'fid', 'ISO3': 'ISO3', 'pays': 'pays', 'p2010': 'p2010', 'p2015': 'p2015', 'p2020': 'p2020', 'p2025': 'p2025', 'inf10': 'inf10', 'sup10': 'sup10', 'inf25': 'inf25', 'sup25': 'sup25', 'auto10': 'auto10', 'auto25': 'auto25', 'n25': 'n25', 'ecart': 'ecart', 'lecture': 'lecture', });
lyr_Indice2025_2.set('fieldAliases', {'fid': 'fid', 'ISO3': 'ISO3', 'pays': 'pays', 'p2010': 'p2010', 'p2015': 'p2015', 'p2020': 'p2020', 'p2025': 'p2025', 'inf10': 'inf10', 'sup10': 'sup10', 'inf25': 'inf25', 'sup25': 'sup25', 'auto10': 'auto10', 'auto25': 'auto25', 'n25': 'n25', 'ecart': 'ecart', 'lecture': 'lecture', });
lyr_Indice2020_3.set('fieldAliases', {'fid': 'fid', 'ISO3': 'ISO3', 'pays': 'pays', 'p2010': 'p2010', 'p2015': 'p2015', 'p2020': 'p2020', 'p2025': 'p2025', 'inf10': 'inf10', 'sup10': 'sup10', 'inf25': 'inf25', 'sup25': 'sup25', 'auto10': 'auto10', 'auto25': 'auto25', 'n25': 'n25', 'ecart': 'ecart', 'lecture': 'lecture', });
lyr_Indice2015_4.set('fieldAliases', {'fid': 'fid', 'ISO3': 'ISO3', 'pays': 'pays', 'p2010': 'p2010', 'p2015': 'p2015', 'p2020': 'p2020', 'p2025': 'p2025', 'inf10': 'inf10', 'sup10': 'sup10', 'inf25': 'inf25', 'sup25': 'sup25', 'auto10': 'auto10', 'auto25': 'auto25', 'n25': 'n25', 'ecart': 'ecart', 'lecture': 'lecture', });
lyr_Indice2010_5.set('fieldAliases', {'fid': 'fid', 'ISO3': 'ISO3', 'pays': 'pays', 'p2010': 'p2010', 'p2015': 'p2015', 'p2020': 'p2020', 'p2025': 'p2025', 'inf10': 'inf10', 'sup10': 'sup10', 'inf25': 'inf25', 'sup25': 'sup25', 'auto10': 'auto10', 'auto25': 'auto25', 'n25': 'n25', 'ecart': 'ecart', 'lecture': 'lecture', });
lyr_HorsAnalyse_0.set('fieldImages', {'fid': 'TextEdit', 'nom': 'TextEdit', });
lyr_volution20102025_1.set('fieldImages', {'fid': 'TextEdit', 'ISO3': 'TextEdit', 'pays': 'TextEdit', 'p2010': 'TextEdit', 'p2015': 'TextEdit', 'p2020': 'TextEdit', 'p2025': 'TextEdit', 'inf10': 'TextEdit', 'sup10': 'TextEdit', 'inf25': 'TextEdit', 'sup25': 'TextEdit', 'auto10': 'TextEdit', 'auto25': 'TextEdit', 'n25': 'Range', 'ecart': 'TextEdit', 'lecture': 'TextEdit', });
lyr_Indice2025_2.set('fieldImages', {'fid': 'TextEdit', 'ISO3': 'TextEdit', 'pays': 'TextEdit', 'p2010': 'TextEdit', 'p2015': 'TextEdit', 'p2020': 'TextEdit', 'p2025': 'TextEdit', 'inf10': 'TextEdit', 'sup10': 'TextEdit', 'inf25': 'TextEdit', 'sup25': 'TextEdit', 'auto10': 'TextEdit', 'auto25': 'TextEdit', 'n25': 'Range', 'ecart': 'TextEdit', 'lecture': 'TextEdit', });
lyr_Indice2020_3.set('fieldImages', {'fid': 'TextEdit', 'ISO3': 'TextEdit', 'pays': 'TextEdit', 'p2010': 'TextEdit', 'p2015': 'TextEdit', 'p2020': 'TextEdit', 'p2025': 'TextEdit', 'inf10': 'TextEdit', 'sup10': 'TextEdit', 'inf25': 'TextEdit', 'sup25': 'TextEdit', 'auto10': 'TextEdit', 'auto25': 'TextEdit', 'n25': 'Range', 'ecart': 'TextEdit', 'lecture': 'TextEdit', });
lyr_Indice2015_4.set('fieldImages', {'fid': 'TextEdit', 'ISO3': 'TextEdit', 'pays': 'TextEdit', 'p2010': 'TextEdit', 'p2015': 'TextEdit', 'p2020': 'TextEdit', 'p2025': 'TextEdit', 'inf10': 'TextEdit', 'sup10': 'TextEdit', 'inf25': 'TextEdit', 'sup25': 'TextEdit', 'auto10': 'TextEdit', 'auto25': 'TextEdit', 'n25': 'Range', 'ecart': 'TextEdit', 'lecture': 'TextEdit', });
lyr_Indice2010_5.set('fieldImages', {'fid': 'TextEdit', 'ISO3': 'TextEdit', 'pays': 'TextEdit', 'p2010': 'TextEdit', 'p2015': 'TextEdit', 'p2020': 'TextEdit', 'p2025': 'TextEdit', 'inf10': 'TextEdit', 'sup10': 'TextEdit', 'inf25': 'TextEdit', 'sup25': 'TextEdit', 'auto10': 'TextEdit', 'auto25': 'TextEdit', 'n25': 'Range', 'ecart': 'TextEdit', 'lecture': 'TextEdit', });
lyr_HorsAnalyse_0.set('fieldLabels', {'fid': 'no label', 'nom': 'no label', });
lyr_volution20102025_1.set('fieldLabels', {'fid': 'hidden field', 'ISO3': 'hidden field', 'pays': 'inline label - always visible', 'p2010': 'inline label - always visible', 'p2015': 'hidden field', 'p2020': 'hidden field', 'p2025': 'inline label - always visible', 'inf10': 'hidden field', 'sup10': 'hidden field', 'inf25': 'hidden field', 'sup25': 'hidden field', 'auto10': 'hidden field', 'auto25': 'hidden field', 'n25': 'hidden field', 'ecart': 'inline label - always visible', 'lecture': 'inline label - always visible', });
lyr_Indice2025_2.set('fieldLabels', {'fid': 'hidden field', 'ISO3': 'hidden field', 'pays': 'inline label - always visible', 'p2010': 'hidden field', 'p2015': 'hidden field', 'p2020': 'hidden field', 'p2025': 'inline label - always visible', 'inf10': 'hidden field', 'sup10': 'hidden field', 'inf25': 'hidden field', 'sup25': 'hidden field', 'auto10': 'hidden field', 'auto25': 'hidden field', 'n25': 'hidden field', 'ecart': 'hidden field', 'lecture': 'hidden field', });
lyr_Indice2020_3.set('fieldLabels', {'fid': 'hidden field', 'ISO3': 'hidden field', 'pays': 'inline label - always visible', 'p2010': 'hidden field', 'p2015': 'hidden field', 'p2020': 'inline label - always visible', 'p2025': 'hidden field', 'inf10': 'hidden field', 'sup10': 'hidden field', 'inf25': 'hidden field', 'sup25': 'hidden field', 'auto10': 'hidden field', 'auto25': 'hidden field', 'n25': 'hidden field', 'ecart': 'hidden field', 'lecture': 'hidden field', });
lyr_Indice2015_4.set('fieldLabels', {'fid': 'hidden field', 'ISO3': 'hidden field', 'pays': 'inline label - always visible', 'p2010': 'hidden field', 'p2015': 'inline label - always visible', 'p2020': 'hidden field', 'p2025': 'hidden field', 'inf10': 'hidden field', 'sup10': 'hidden field', 'inf25': 'hidden field', 'sup25': 'hidden field', 'auto10': 'hidden field', 'auto25': 'hidden field', 'n25': 'hidden field', 'ecart': 'hidden field', 'lecture': 'hidden field', });
lyr_Indice2010_5.set('fieldLabels', {'fid': 'hidden field', 'ISO3': 'hidden field', 'pays': 'inline label - always visible', 'p2010': 'inline label - always visible', 'p2015': 'hidden field', 'p2020': 'hidden field', 'p2025': 'hidden field', 'inf10': 'hidden field', 'sup10': 'hidden field', 'inf25': 'hidden field', 'sup25': 'hidden field', 'auto10': 'hidden field', 'auto25': 'hidden field', 'n25': 'hidden field', 'ecart': 'hidden field', 'lecture': 'hidden field', });
lyr_Indice2010_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});

// Aide facultative pour qgis2web + OpenLayers. À la fin de layers/layers.js.
(() => {
    // Le nom de chaque carte commence par "Indice" ou "Évolution".
    const cartes = layersList.filter(c => /^(Indice|Évolution|Evolution) /i.test(c.get('title') || ''));
    if (cartes.length !== 5) return; // Sinon, conserver le menu normal.
  
    for (const couche of cartes) {
      // Le sélecteur d’OpenLayers affiche une seule couche de type "base" à la fois.
      couche.set('type', 'base');
      const legende = couche.get('title');
      const nom = legende.split('<br')[0];
  
      // Garder uniquement la légende active et fermer la fiche à chaque changement.
      function actualiser() {
        couche.set('title', couche.getVisible() ? legende : nom);
        if (typeof overlayPopup !== 'undefined') overlayPopup.setPosition(undefined);
      }
      actualiser();
      couche.on('change:visible', actualiser);
    }
  })();
  