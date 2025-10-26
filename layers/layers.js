var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Gedung_1 = new ol.format.GeoJSON();
var features_Gedung_1 = format_Gedung_1.readFeatures(json_Gedung_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Gedung_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Gedung_1.addFeatures(features_Gedung_1);
var lyr_Gedung_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Gedung_1, 
                style: style_Gedung_1,
                popuplayertitle: 'Gedung',
                interactive: true,
                title: '<img src="styles/legend/Gedung_1.png" /> Gedung'
            });
var format_Fasilitas_2 = new ol.format.GeoJSON();
var features_Fasilitas_2 = format_Fasilitas_2.readFeatures(json_Fasilitas_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fasilitas_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fasilitas_2.addFeatures(features_Fasilitas_2);
var lyr_Fasilitas_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fasilitas_2, 
                style: style_Fasilitas_2,
                popuplayertitle: 'Fasilitas',
                interactive: true,
                title: '<img src="styles/legend/Fasilitas_2.png" /> Fasilitas'
            });
var format_Koridor_3 = new ol.format.GeoJSON();
var features_Koridor_3 = format_Koridor_3.readFeatures(json_Koridor_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Koridor_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Koridor_3.addFeatures(features_Koridor_3);
var lyr_Koridor_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Koridor_3, 
                style: style_Koridor_3,
                popuplayertitle: 'Koridor',
                interactive: true,
                title: '<img src="styles/legend/Koridor_3.png" /> Koridor'
            });
var format_RuteUtama_4 = new ol.format.GeoJSON();
var features_RuteUtama_4 = format_RuteUtama_4.readFeatures(json_RuteUtama_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RuteUtama_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RuteUtama_4.addFeatures(features_RuteUtama_4);
var lyr_RuteUtama_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RuteUtama_4, 
                style: style_RuteUtama_4,
                popuplayertitle: 'Rute Utama',
                interactive: true,
                title: '<img src="styles/legend/RuteUtama_4.png" /> Rute Utama'
            });
var format_Titik_5 = new ol.format.GeoJSON();
var features_Titik_5 = format_Titik_5.readFeatures(json_Titik_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Titik_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Titik_5.addFeatures(features_Titik_5);
var lyr_Titik_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Titik_5, 
                style: style_Titik_5,
                popuplayertitle: 'Titik',
                interactive: true,
                title: '<img src="styles/legend/Titik_5.png" /> Titik'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Gedung_1.setVisible(true);lyr_Fasilitas_2.setVisible(true);lyr_Koridor_3.setVisible(true);lyr_RuteUtama_4.setVisible(true);lyr_Titik_5.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Gedung_1,lyr_Fasilitas_2,lyr_Koridor_3,lyr_RuteUtama_4,lyr_Titik_5];
lyr_Gedung_1.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'luas': 'luas', });
lyr_Fasilitas_2.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'luas': 'luas', });
lyr_Koridor_3.set('fieldAliases', {'id': 'id', 'panjang': 'panjang', });
lyr_RuteUtama_4.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'panjang': 'panjang', });
lyr_Titik_5.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'kordinat x': 'kordinat x', 'kordinat y': 'kordinat y', });
lyr_Gedung_1.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', 'luas': 'TextEdit', });
lyr_Fasilitas_2.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'luas': 'TextEdit', });
lyr_Koridor_3.set('fieldImages', {'id': '', 'panjang': '', });
lyr_RuteUtama_4.set('fieldImages', {'id': '', 'nama': '', 'panjang': '', });
lyr_Titik_5.set('fieldImages', {'id': '', 'Nama': '', 'kordinat x': '', 'kordinat y': '', });
lyr_Gedung_1.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'luas': 'no label', });
lyr_Fasilitas_2.set('fieldLabels', {'id': 'no label', 'nama': 'no label', 'luas': 'no label', });
lyr_Koridor_3.set('fieldLabels', {'id': 'no label', 'panjang': 'no label', });
lyr_RuteUtama_4.set('fieldLabels', {'id': 'no label', 'nama': 'no label', 'panjang': 'no label', });
lyr_Titik_5.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'kordinat x': 'no label', 'kordinat y': 'no label', });
lyr_Titik_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});