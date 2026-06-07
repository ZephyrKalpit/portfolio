/* ============================================
   Kalpit Baduwal — Leaflet WebGIS Dashboard
   Nepal District Choropleth Map
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  const mapContainer = document.getElementById('map');
  if (!mapContainer) return;

  /* ------------------------------------------
     District Administrative Data (2021 Census)
     ------------------------------------------ */
  const DISTRICT_DATA = {
    'Achham':            { province: 'Sudurpashchim', population: 244898,  area: 1680, literacy: 58.3 },
    'Arghakhanchi':      { province: 'Lumbini',       population: 195605,  area: 1193, literacy: 67.4 },
    'Baglung':           { province: 'Gandaki',       population: 245819,  area: 1784, literacy: 70.2 },
    'Baitadi':           { province: 'Sudurpashchim', population: 282063,  area: 1519, literacy: 59.8 },
    'Bajhang':           { province: 'Sudurpashchim', population: 200478,  area: 3422, literacy: 51.5 },
    'Bajura':            { province: 'Sudurpashchim', population: 140009,  area: 2188, literacy: 47.8 },
    'Banke':             { province: 'Lumbini',       population: 571801,  area: 2337, literacy: 66.7 },
    'Bara':              { province: 'Madhesh',       population: 755757,  area: 1190, literacy: 56.5 },
    'Bardiya':           { province: 'Lumbini',       population: 444225,  area: 2025, literacy: 59.4 },
    'Bhaktapur':         { province: 'Bagmati',       population: 432330,  area: 119,  literacy: 83.1 },
    'Bhojpur':           { province: 'Koshi',         population: 157476,  area: 1507, literacy: 64.8 },
    'Chitwan':           { province: 'Bagmati',       population: 719466,  area: 2218, literacy: 78.9 },
    'Dadeldhura':        { province: 'Sudurpashchim', population: 152397,  area: 1538, literacy: 61.2 },
    'Dailekh':           { province: 'Karnali',       population: 273125,  area: 1502, literacy: 55.7 },
    'Dang':              { province: 'Lumbini',       population: 637557,  area: 2955, literacy: 68.2 },
    'Darchula':          { province: 'Sudurpashchim', population: 141532,  area: 2322, literacy: 56.9 },
    'Dhading':           { province: 'Bagmati',       population: 331558,  area: 1926, literacy: 63.4 },
    'Dhankuta':          { province: 'Koshi',         population: 153211,  area: 891,  literacy: 73.9 },
    'Dhanusha':          { province: 'Madhesh',       population: 838374,  area: 1180, literacy: 55.6 },
    'Dolakha':           { province: 'Bagmati',       population: 172712,  area: 2191, literacy: 65.3 },
    'Dolpa':             { province: 'Karnali',       population: 42487,   area: 7889, literacy: 48.2 },
    'Doti':              { province: 'Sudurpashchim', population: 222816,  area: 2025, literacy: 56.4 },
    'Eastern Rukum':     { province: 'Karnali',       population: 53491,   area: 1161, literacy: 58.1 },
    'Gorkha':            { province: 'Gandaki',       population: 245714,  area: 3610, literacy: 68.1 },
    'Gulmi':             { province: 'Lumbini',       population: 253427,  area: 1149, literacy: 69.8 },
    'Humla':             { province: 'Karnali',       population: 56363,   area: 5655, literacy: 42.3 },
    'Ilam':              { province: 'Koshi',         population: 296378,  area: 1703, literacy: 76.1 },
    'Jajarkot':          { province: 'Karnali',       population: 191344,  area: 2230, literacy: 52.4 },
    'Jhapa':             { province: 'Koshi',         population: 928525,  area: 1606, literacy: 76.3 },
    'Jumla':             { province: 'Karnali',       population: 113078,  area: 2531, literacy: 49.6 },
    'Kailali':           { province: 'Sudurpashchim', population: 912799,  area: 3235, literacy: 66.8 },
    'Kalikot':           { province: 'Karnali',       population: 155987,  area: 1741, literacy: 47.1 },
    'Kanchanpur':        { province: 'Sudurpashchim', population: 545519,  area: 1610, literacy: 70.1 },
    'Kapilvastu':        { province: 'Lumbini',       population: 628243,  area: 1738, literacy: 55.1 },
    'Kaski':             { province: 'Gandaki',       population: 531894,  area: 2017, literacy: 79.3 },
    'Kathmandu':         { province: 'Bagmati',       population: 2017532, area: 395,  literacy: 87.6 },
    'Kavrepalanchok':    { province: 'Bagmati',       population: 381937,  area: 1396, literacy: 69.5 },
    'Khotang':           { province: 'Koshi',         population: 185820,  area: 1591, literacy: 62.3 },
    'Lalitpur':          { province: 'Bagmati',       population: 548401,  area: 385,  literacy: 83.8 },
    'Lamjung':           { province: 'Gandaki',       population: 153936,  area: 1692, literacy: 71.5 },
    'Mahottari':         { province: 'Madhesh',       population: 672231,  area: 1002, literacy: 52.8 },
    'Makwanpur':         { province: 'Bagmati',       population: 449263,  area: 2426, literacy: 66.4 },
    'Manang':            { province: 'Gandaki',       population: 5645,    area: 2246, literacy: 73.4 },
    'Morang':            { province: 'Koshi',         population: 1094533, area: 1855, literacy: 72.1 },
    'Mugu':              { province: 'Karnali',       population: 62754,   area: 3535, literacy: 44.5 },
    'Mustang':           { province: 'Gandaki',       population: 14103,   area: 3573, literacy: 68.7 },
    'Myagdi':            { province: 'Gandaki',       population: 99468,   area: 2297, literacy: 71.3 },
    'Nawalparasi East':  { province: 'Gandaki',       population: 349108,  area: 990,  literacy: 68.3 },
    'Nawalparasi West':  { province: 'Lumbini',       population: 352972,  area: 1043, literacy: 65.7 },
    'Nuwakot':           { province: 'Bagmati',       population: 268275,  area: 1121, literacy: 64.8 },
    'Okhaldhunga':       { province: 'Koshi',         population: 133696,  area: 1074, literacy: 65.7 },
    'Palpa':             { province: 'Lumbini',       population: 234468,  area: 1373, literacy: 72.5 },
    'Panchthar':         { province: 'Koshi',         population: 186899,  area: 1241, literacy: 69.4 },
    'Parbat':            { province: 'Gandaki',       population: 132438,  area: 494,  literacy: 74.1 },
    'Parsa':             { province: 'Madhesh',       population: 675798,  area: 1353, literacy: 55.9 },
    'Pyuthan':           { province: 'Lumbini',       population: 224990,  area: 1309, literacy: 62.1 },
    'Ramechhap':         { province: 'Bagmati',       population: 195797,  area: 1546, literacy: 59.8 },
    'Rasuwa':            { province: 'Bagmati',       population: 45209,   area: 1544, literacy: 57.2 },
    'Rautahat':          { province: 'Madhesh',       population: 750048,  area: 1126, literacy: 49.7 },
    'Rolpa':             { province: 'Lumbini',       population: 237940,  area: 1879, literacy: 58.6 },
    'Rupandehi':         { province: 'Lumbini',       population: 1060391, area: 1360, literacy: 71.4 },
    'Rukum West':        { province: 'Lumbini',       population: 138189,  area: 1341, literacy: 60.3 },
    'Salyan':            { province: 'Karnali',       population: 249723,  area: 1462, literacy: 59.5 },
    'Sankhuwasabha':     { province: 'Koshi',         population: 147250,  area: 3480, literacy: 66.2 },
    'Saptari':           { province: 'Madhesh',       population: 731130,  area: 1363, literacy: 56.8 },
    'Sarlahi':           { province: 'Madhesh',       population: 831067,  area: 1259, literacy: 52.4 },
    'Sindhuli':          { province: 'Bagmati',       population: 279693,  area: 2491, literacy: 57.9 },
    'Sindhupalchok':     { province: 'Bagmati',       population: 270898,  area: 2542, literacy: 60.1 },
    'Siraha':            { province: 'Madhesh',       population: 707638,  area: 1188, literacy: 53.2 },
    'Solukhumbu':        { province: 'Koshi',         population: 103772,  area: 3312, literacy: 66.8 },
    'Sunsari':           { province: 'Koshi',         population: 879784,  area: 1257, literacy: 72.8 },
    'Surkhet':           { province: 'Karnali',       population: 395164,  area: 2451, literacy: 65.4 },
    'Syangja':           { province: 'Gandaki',       population: 267697,  area: 1164, literacy: 74.8 },
    'Tanahun':           { province: 'Gandaki',       population: 302897,  area: 1546, literacy: 72.3 },
    'Taplejung':         { province: 'Koshi',         population: 114103,  area: 3646, literacy: 66.5 },
    'Terhathum':         { province: 'Koshi',         population: 91880,   area: 679,  literacy: 72.6 },
    'Udayapur':          { province: 'Koshi',         population: 304660,  area: 2063, literacy: 63.5 },
  };

  /* ------------------------------------------
     Name Normalization & Lookup
     ------------------------------------------ */

  // Build a normalized lookup: lowercase trimmed → original key
  const normalizedLookup = {};
  Object.keys(DISTRICT_DATA).forEach((key) => {
    normalizedLookup[key.trim().toLowerCase()] = key;
  });

  // Common GeoJSON ↔ lookup spelling mismatches
  const NAME_ALIASES = {
    'rukum east':          'Eastern Rukum',
    'rukum_east':          'Eastern Rukum',
    'purba rukum':         'Eastern Rukum',
    'rukum(east)':         'Eastern Rukum',
    'rukum (east)':        'Eastern Rukum',
    'rukum west':          'Rukum West',
    'rukum_west':          'Rukum West',
    'rukum(west)':         'Rukum West',
    'rukum (west)':        'Rukum West',
    'paschim rukum':       'Rukum West',
    'nawalparasi_east':    'Nawalparasi East',
    'nawalparasi_west':    'Nawalparasi West',
    'parasi':              'Nawalparasi West',
    'nawalpur':            'Nawalparasi East',
    'kavre':               'Kavrepalanchok',
    'kavrepalanchowk':     'Kavrepalanchok',
    'tanahu':              'Tanahun',
    'tanahuu':             'Tanahun',
    'panchtar':            'Panchthar',
    'panchthar':           'Panchthar',
    'sindhupalchowk':      'Sindhupalchok',
    'kabhrepalanchok':     'Kavrepalanchok',
    'kabhre':              'Kavrepalanchok',
    'dhanusa':             'Dhanusha',
    'kapilbastu':          'Kapilvastu',
    'achham':              'Achham',
    'acham':               'Achham',
  };

  function lookupDistrict(name) {
    if (!name) return null;
    const trimmed = name.trim();

    // Direct match
    if (DISTRICT_DATA[trimmed]) return DISTRICT_DATA[trimmed];

    // Normalized (case-insensitive) match
    const key = normalizedLookup[trimmed.toLowerCase()];
    if (key) return DISTRICT_DATA[key];

    // Alias match
    const alias = NAME_ALIASES[trimmed.toLowerCase()];
    if (alias && DISTRICT_DATA[alias]) return DISTRICT_DATA[alias];

    return null;
  }

  /* ------------------------------------------
     Choropleth Color Scale
     ------------------------------------------ */
  function getColor(density) {
    return density > 2000 ? '#4A0E0E'
         : density > 1000 ? '#5C1A1A'
         : density >  500 ? '#8B3A3A'
         : density >  200 ? '#A0522D'
         : density >  100 ? '#C97B5D'
         : density >   50 ? '#D4956A'
         : density >   20 ? '#E8C4A0'
         :                  '#FAEBD7';
  }

  /* ------------------------------------------
     Feature Style
     ------------------------------------------ */
  function featureStyle(feature) {
    const density = (feature.properties && feature.properties._density) || 0;
    return {
      fillColor: getColor(density),
      weight: 1.5,
      color: '#5C534A',
      opacity: 0.7,
      fillOpacity: 0.75,
    };
  }

  /* ------------------------------------------
     Initialize Map
     ------------------------------------------ */
  const nepalBounds = L.latLngBounds(
    L.latLng(26.3, 80.0),
    L.latLng(30.5, 88.2)
  );

  const map = L.map('map', {
    center: [28.3949, 84.1240],
    zoom: 7,
    minZoom: 6,
    maxZoom: 12,
    maxBounds: nepalBounds,
    maxBoundsViscosity: 1.0,
    scrollWheelZoom: true,
    attributionControl: true,
  });

  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> ' +
      '&copy; <a href="https://carto.com/">CARTO</a> | ' +
      'Data: Nepal Census 2021 | GeoJSON: mesaugat/geoJSON-Nepal',
    subdomains: 'abcd',
    maxZoom: 19,
  }).addTo(map);

  /* ------------------------------------------
     Info Control (top-right)
     ------------------------------------------ */
  const info = L.control({ position: 'topright' });

  info.onAdd = function () {
    this._div = L.DomUtil.create('div', 'map-info-control');
    this.update();
    return this._div;
  };

  info.update = function (props) {
    if (!props) {
      this._div.innerHTML = '<p class="map-info-hint">Hover over a district</p>';
      return;
    }

    const pop   = props._population  ? props._population.toLocaleString()  : 'N/A';
    const area  = props._area        ? props._area.toLocaleString()        : 'N/A';
    const dens  = props._density     ? props._density.toFixed(1)           : 'N/A';
    const lit   = props._literacy    ? props._literacy + '%'               : 'N/A';

    this._div.innerHTML = `
      <h4 class="map-info-name">${props._districtName || props.DIST_EN || 'Unknown'}</h4>
      <p class="map-info-province">${props._province || '—'}</p>
      <table class="map-info-table">
        <tr><td>Population</td><td><strong>${pop}</strong></td></tr>
        <tr><td>Area</td><td><strong>${area} km²</strong></td></tr>
        <tr><td>Density</td><td><strong>${dens} /km²</strong></td></tr>
        <tr><td>Literacy</td><td><strong>${lit}</strong></td></tr>
      </table>
    `;
  };

  info.addTo(map);

  /* ------------------------------------------
     Legend Control (bottom-right)
     ------------------------------------------ */
  const legend = L.control({ position: 'bottomright' });

  legend.onAdd = function () {
    const div = L.DomUtil.create('div', 'map-legend-control');

    const grades = [0, 20, 50, 100, 200, 500, 1000, 2000];
    const labels = ['< 20', '20–50', '50–100', '100–200', '200–500', '500–1k', '1k–2k', '> 2k'];

    let html = '<h4 class="map-legend-title">Population Density<span>(per km²)</span></h4>';

    for (let i = 0; i < grades.length; i++) {
      html +=
        '<div class="map-legend-row">' +
        '<span class="map-legend-swatch" style="background:' + getColor(grades[i] + 1) + '"></span>' +
        '<span class="map-legend-label">' + labels[i] + '</span>' +
        '</div>';
    }

    div.innerHTML = html;
    return div;
  };

  legend.addTo(map);

  /* ------------------------------------------
     Interaction Handlers
     ------------------------------------------ */
  let geojsonLayer;

  function highlightFeature(e) {
    const layer = e.target;
    layer.setStyle({
      weight: 3,
      color: '#2D2A26',
      fillOpacity: 0.9,
      dashArray: '',
    });

    if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
      layer.bringToFront();
    }

    info.update(layer.feature.properties);
  }

  function resetHighlight(e) {
    if (geojsonLayer) {
      geojsonLayer.resetStyle(e.target);
    }
    info.update();
  }

  function zoomToFeature(e) {
    map.fitBounds(e.target.getBounds(), { padding: [20, 20] });
  }

  function onEachFeature(feature, layer) {
    layer.on({
      mouseover: highlightFeature,
      mouseout: resetHighlight,
      click: zoomToFeature,
    });
  }

  /* ------------------------------------------
     Load GeoJSON & Build Choropleth
     ------------------------------------------ */
  fetch('data/nepal-districts.geojson')
    .then((response) => {
      if (!response.ok) throw new Error(`GeoJSON fetch failed: ${response.status}`);
      return response.json();
    })
    .then((data) => {
      // Enrich each feature with census data
      data.features.forEach((feature) => {
        const distName = feature.properties.DIST_EN;
        const distData = lookupDistrict(distName);

        if (distData) {
          feature.properties._districtName = distName;
          feature.properties._province    = distData.province;
          feature.properties._population  = distData.population;
          feature.properties._area        = distData.area;
          feature.properties._literacy    = distData.literacy;
          feature.properties._density     = distData.population / distData.area;
        } else {
          // Fallback for unmatched districts
          feature.properties._districtName = distName || 'Unknown';
          feature.properties._province    = '—';
          feature.properties._population  = 0;
          feature.properties._area        = 1;
          feature.properties._literacy    = 0;
          feature.properties._density     = 0;
        }
      });

      geojsonLayer = L.geoJson(data, {
        style: featureStyle,
        onEachFeature: onEachFeature,
      }).addTo(map);

      // Fit map to the actual data bounds
      map.fitBounds(geojsonLayer.getBounds(), { padding: [10, 10] });
    })
    .catch((err) => {
      console.error('Error loading Nepal GeoJSON:', err);
      mapContainer.insertAdjacentHTML(
        'beforeend',
        '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;' +
        'background:rgba(250,245,240,0.9);z-index:1000;font-family:Inter,sans-serif;color:#5C534A;' +
        'flex-direction:column;gap:8px;pointer-events:none;">' +
        '<strong>Unable to load map data</strong>' +
        '<small>Please ensure data/nepal-districts.geojson is available.</small></div>'
      );
    });

  /* ------------------------------------------
     Inject Control Styles
     (keeps map.js self-contained)
     ------------------------------------------ */
  const controlStyles = document.createElement('style');
  controlStyles.textContent = `
    /* ----- Info Control ----- */
    .map-info-control {
      background: rgba(250, 245, 240, 0.95);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      padding: 16px 20px;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(92, 83, 74, 0.12);
      border: 1px solid rgba(92, 83, 74, 0.08);
      font-family: 'Inter', sans-serif;
      color: #2D2A26;
      min-width: 200px;
      max-width: 260px;
      line-height: 1.5;
    }

    .map-info-hint {
      margin: 0;
      font-size: 0.875rem;
      color: #8B8178;
      font-style: italic;
    }

    .map-info-name {
      margin: 0 0 2px;
      font-family: 'Playfair Display', serif;
      font-size: 1.2rem;
      font-weight: 700;
      color: #2D2A26;
      letter-spacing: -0.01em;
    }

    .map-info-province {
      margin: 0 0 10px;
      font-size: 0.8rem;
      color: #8B3A3A;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .map-info-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.82rem;
    }

    .map-info-table td {
      padding: 3px 0;
      border: none;
    }

    .map-info-table td:first-child {
      color: #8B8178;
      padding-right: 12px;
    }

    .map-info-table td:last-child {
      text-align: right;
      font-variant-numeric: tabular-nums;
    }

    /* ----- Legend Control ----- */
    .map-legend-control {
      background: rgba(250, 245, 240, 0.95);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      padding: 14px 16px;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(92, 83, 74, 0.12);
      border: 1px solid rgba(92, 83, 74, 0.08);
      font-family: 'Inter', sans-serif;
      line-height: 1.5;
      color: #2D2A26;
    }

    .map-legend-title {
      margin: 0 0 10px;
      font-size: 0.82rem;
      font-weight: 600;
      color: #2D2A26;
      letter-spacing: -0.01em;
    }

    .map-legend-title span {
      display: block;
      font-size: 0.7rem;
      font-weight: 400;
      color: #8B8178;
      margin-top: 1px;
    }

    .map-legend-row {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 4px;
    }

    .map-legend-swatch {
      display: inline-block;
      width: 18px;
      height: 14px;
      border-radius: 3px;
      border: 1px solid rgba(92, 83, 74, 0.15);
      flex-shrink: 0;
    }

    .map-legend-label {
      font-size: 0.75rem;
      color: #5C534A;
    }

    /* ----- Responsive tweaks ----- */
    @media (max-width: 640px) {
      .map-info-control {
        min-width: 160px;
        max-width: 200px;
        padding: 12px 14px;
        font-size: 0.8rem;
      }

      .map-info-name {
        font-size: 1rem;
      }

      .map-legend-control {
        padding: 10px 12px;
      }

      .map-legend-swatch {
        width: 14px;
        height: 11px;
      }

      .map-legend-label {
        font-size: 0.7rem;
      }
    }
  `;
  document.head.appendChild(controlStyles);

});
