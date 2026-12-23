var wms_layers = [];


        var lyr__0 = new ol.layer.Tile({
            'title': '国土地理院淡色地図',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png'
            })
        });
var format_sendaikoazamap_1 = new ol.format.GeoJSON();
var features_sendaikoazamap_1 = format_sendaikoazamap_1.readFeatures(json_sendaikoazamap_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sendaikoazamap_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sendaikoazamap_1.addFeatures(features_sendaikoazamap_1);
var lyr_sendaikoazamap_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sendaikoazamap_1, 
                style: style_sendaikoazamap_1,
                popuplayertitle: '小字',
                interactive: true,
    title: 'sendai-koaza-map<br />\
    <img src="styles/legend/sendaikoazamap_1_0.png" /> 仙台<br />\
    <img src="styles/legend/sendaikoazamap_1_1.png" /> 南小泉<br />\
    <img src="styles/legend/sendaikoazamap_1_2.png" /> 蒲町<br />\
    <img src="styles/legend/sendaikoazamap_1_3.png" /> 伊在<br />\
    <img src="styles/legend/sendaikoazamap_1_4.png" /> 六丁目<br />\
    <img src="styles/legend/sendaikoazamap_1_5.png" /> 霞目<br />\
    <img src="styles/legend/sendaikoazamap_1_6.png" /> 長喜城<br />\
    <img src="styles/legend/sendaikoazamap_1_7.png" /> 南目<br />\
    <img src="styles/legend/sendaikoazamap_1_8.png?v=20261223" /> 小田原<br />\
    <img src="styles/legend/sendaikoazamap_1_9.png" /> 苦竹<br />' });
var format_sendaioazamap_2 = new ol.format.GeoJSON();
var features_sendaioazamap_2 = format_sendaioazamap_2.readFeatures(json_sendaioazamap_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sendaioazamap_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sendaioazamap_2.addFeatures(features_sendaioazamap_2);
var lyr_sendaioazamap_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sendaioazamap_2, 
                style: style_sendaioazamap_2,
                popuplayertitle: '大字',
                interactive: false,
                title: '<img src="styles/legend/sendaioazamap_2.png" /> 大字'
            });

lyr__0.setVisible(true);lyr_sendaikoazamap_1.setVisible(true);lyr_sendaioazamap_2.setVisible(true);
var layersList = [lyr__0,lyr_sendaikoazamap_1,lyr_sendaioazamap_2];
lyr_sendaikoazamap_1.set('fieldAliases', {'大字': '大字', '小字': '小字', });
lyr_sendaioazamap_2.set('fieldAliases', {'大字': '大字', });
lyr_sendaikoazamap_1.set('fieldImages', {'大字': 'TextEdit', '小字': 'TextEdit', });
lyr_sendaioazamap_2.set('fieldImages', {'大字': 'TextEdit', });
lyr_sendaikoazamap_1.set('fieldLabels', {'大字': 'inline label - visible with data', '小字': 'inline label - visible with data', });
lyr_sendaioazamap_2.set('fieldLabels', {'大字': 'no label', });
lyr_sendaioazamap_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
